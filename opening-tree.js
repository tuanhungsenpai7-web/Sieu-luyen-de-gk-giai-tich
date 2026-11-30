/**
 * opening-tree.js — Opening Repertoire Compiler, Transposition Indexer & Puzzle Registry
 * Compiles human-readable opening trees into validated FEN-indexed graphs.
 */
(function (global) {
  'use strict';

  const { ChessGame, START_FEN } = global.ChessCore;

  const TAG_META = {
    root: { label: 'Khởi đầu', badgeClass: 'badge-neutral' },
    best: { label: 'Chuẩn chỉnh', badgeClass: 'badge-best' },
    solid: { label: 'Chắc chắn', badgeClass: 'badge-solid' },
    trap: { label: 'Bẫy / Tấn công', badgeClass: 'badge-trap' },
    sideline: { label: 'Hay gặp <1700', badgeClass: 'badge-sideline' },
    blunder: { label: 'Sai lầm & Phạt', badgeClass: 'badge-blunder' }
  };

  class OpeningRegistry {
    constructor() {
      this.openings = [];
      this.openingsById = new Map();
      this.positionIndex = new Map(); // simpleFen -> [{ opening, node, isMainline }]
      this.nodeById = new Map();
      this.puzzles = [];
      this.validationErrors = [];
    }

    /**
     * Registers an opening module and compiles its move tree.
     * Supports prefix moves (`setupMoves: ["e4", "e5", ...]`) or direct root tree.
     */
    registerOpening(def) {
      const game = new ChessGame(def.startFen || START_FEN);
      const compiled = {
        ...def,
        nodes: [],
        nodeCount: 0,
        trapCount: 0,
        blunderCount: 0,
        drillLines: []
      };

      const rootNode = {
        id: `${def.id}__root`,
        openingId: def.id,
        parentId: null,
        move: null,
        san: null,
        fromAlg: null,
        toAlg: null,
        ply: 0,
        moveNumber: 1,
        side: 'w',
        tag: 'root',
        tagLabel: TAG_META.root.label,
        title: def.name,
        intent: def.rootIntent || def.summary,
        plan: def.rootPlan || (def.coreGoals ? def.coreGoals.join(' • ') : ''),
        eval: '0.0',
        arrows: def.rootArrows || [],
        highlights: def.rootHighlights || [],
        pieceGoals: def.rootPieceGoals || null,
        fen: game.getFen(),
        simpleFen: game.getSimpleFen(),
        children: []
      };

      compiled.rootNode = rootNode;
      this.nodeById.set(rootNode.id, rootNode);
      compiled.nodes.push(rootNode);

      // If opening has shared setupMoves before branching, compile them sequentially as a spine
      let attachParent = rootNode;
      if (Array.isArray(def.setupMoves) && def.setupMoves.length > 0) {
        for (let i = 0; i < def.setupMoves.length; i++) {
          const step = typeof def.setupMoves[i] === 'string'
            ? { move: def.setupMoves[i], tag: 'best' }
            : def.setupMoves[i];
          const child = this._compileStep(game, attachParent, step, compiled, true);
          if (!child) return;
          attachParent = child;
        }
      }

      if (Array.isArray(def.branches)) {
        for (let i = 0; i < def.branches.length; i++) {
          this._compileBranch(game, attachParent, def.branches[i], compiled, i === 0);
        }
      }

      // Register custom puzzles attached to this opening
      if (Array.isArray(def.puzzles)) {
        for (let i = 0; i < def.puzzles.length; i++) {
          const p = def.puzzles[i];
          const verified = this._compilePuzzle(def, p, i);
          if (verified) this.puzzles.push(verified);
        }
      }

      this.openings.push(compiled);
      this.openingsById.set(compiled.id, compiled);
    }

    _compileStep(game, parentNode, step, compiled, isMainBranch) {
      const ply = parentNode.ply + 1;
      const side = game.turn === 1 ? 'w' : 'b';
      const moveNumber = Math.ceil(ply / 2);

      const moveRes = game.makeMove(step.move);
      if (!moveRes) {
        const err = `[${compiled.id}] Illegal move "${step.move}" after "${parentNode.san || 'START'}" at FEN ${game.getFen()}`;
        this.validationErrors.push(err);
        console.error(err);
        return null;
      }

      const tag = step.tag || 'best';
      const nodeId = `${compiled.id}__${compiled.nodes.length}_${moveRes.uci}`;
      const node = {
        id: nodeId,
        openingId: compiled.id,
        parentId: parentNode.id,
        move: moveRes.san,
        san: moveRes.san,
        uci: moveRes.uci,
        fromAlg: moveRes.fromAlg,
        toAlg: moveRes.toAlg,
        ply,
        moveNumber,
        side,
        tag,
        tagLabel: (TAG_META[tag] || TAG_META.best).label,
        title: step.title || '',
        intent: step.intent || '',
        plan: step.plan || '',
        eval: step.eval || '',
        arrows: step.arrows || [],
        highlights: step.highlights || [],
        pieceGoals: step.pieceGoals || null,
        fen: game.getFen(),
        simpleFen: game.getSimpleFen(),
        children: []
      };

      parentNode.children.push(node);
      this.nodeById.set(node.id, node);
      compiled.nodes.push(node);
      compiled.nodeCount++;
      if (tag === 'trap') compiled.trapCount++;
      if (tag === 'blunder') compiled.blunderCount++;

      // Index position for instant transposition lookup
      const sFen = node.simpleFen;
      if (!this.positionIndex.has(sFen)) this.positionIndex.set(sFen, []);
      this.positionIndex.get(sFen).push({
        opening: compiled,
        node,
        isMainline: isMainBranch && tag === 'best'
      });

      // Extract auto-puzzle if flagged
      if (step.puzzleSolution && Array.isArray(step.puzzleSolution)) {
        const pz = this._compilePuzzle(compiled, {
          id: `${nodeId}_pz`,
          title: step.puzzleTitle || `${compiled.name}: Phạt sai lầm ${moveRes.san}`,
          prompt: step.puzzlePrompt || `Đối phương vừa đi sai lầm ${moveRes.san}! Hãy tìm đòn trừng phạt chính xác.`,
          fen: node.fen,
          solution: step.puzzleSolution,
          hint: step.puzzleHint || step.plan || 'Kiểm tra các đòn chiếu, bắt quân hoặc tấn công kép!',
          difficulty: step.puzzleDifficulty || 2,
          theme: step.puzzleTheme || 'Phạt sai lầm khai cuộc'
        }, this.puzzles.length);
        if (pz) this.puzzles.push(pz);
      }

      return node;
    }

    _compileBranch(game, parentNode, branch, compiled, isMainBranch) {
      // Support shorthand `line: ["e4", "e5", ...]` on leaf or intermediate sequences
      const node = this._compileStep(game, parentNode, branch, compiled, isMainBranch);
      if (!node) return;

      let tailNode = node;
      let pushedLineMoves = 0;

      if (Array.isArray(branch.line)) {
        for (let i = 0; i < branch.line.length; i++) {
          const item = typeof branch.line[i] === 'string'
            ? { move: branch.line[i], tag: branch.tag === 'blunder' ? 'best' : (branch.tag || 'best') }
            : branch.line[i];
          const next = this._compileStep(game, tailNode, item, compiled, isMainBranch);
          if (!next) break;
          tailNode = next;
          pushedLineMoves++;
        }
      }

      if (Array.isArray(branch.children)) {
        for (let i = 0; i < branch.children.length; i++) {
          this._compileBranch(game, tailNode, branch.children[i], compiled, isMainBranch && i === 0);
        }
      }

      for (let i = 0; i < pushedLineMoves; i++) game.undoMove();
      game.undoMove();
    }

    _compilePuzzle(opening, pDef, idx) {
      const g = new ChessGame(pDef.fen || START_FEN);
      if (Array.isArray(pDef.setupMoves)) {
        for (const sm of pDef.setupMoves) {
          if (!g.makeMove(sm)) {
            this.validationErrors.push(`[Puzzle ${opening.id}] Bad setup move: ${sm}`);
            return null;
          }
        }
      }
      const startFen = g.getFen();
      const playerSide = g.turn === 1 ? 'w' : 'b';
      const solutionSan = [];
      for (const mv of pDef.solution) {
        const res = g.makeMove(mv);
        if (!res) {
          this.validationErrors.push(`[Puzzle ${opening.id}] Bad solution move: ${mv} at ${g.getFen()}`);
          return null;
        }
        solutionSan.push(res.san);
      }
      return {
        id: pDef.id || `${opening.id}_pz_${idx}`,
        openingId: opening.id,
        openingName: opening.name,
        title: pDef.title,
        prompt: pDef.prompt,
        hint: pDef.hint,
        theme: pDef.theme || 'Chiến thuật khai cuộc',
        difficulty: pDef.difficulty || 2,
        playerSide,
        fen: startFen,
        solution: solutionSan,
        explanation: pDef.explanation || ''
      };
    }

    /**
     * Looks up a position in the entire compiled knowledge base.
     */
    lookupPosition(simpleFen, preferredOpeningId = null) {
      const hits = this.positionIndex.get(simpleFen);
      if (!hits || hits.length === 0) return null;
      if (preferredOpeningId) {
        const exact = hits.find(h => h.opening.id === preferredOpeningId);
        if (exact) return { ...exact, isTransposition: false, allMatches: hits };
      }
      return { ...hits[0], isTransposition: true, allMatches: hits };
    }

    getPathToNode(nodeId) {
      const path = [];
      let cur = this.nodeById.get(nodeId);
      while (cur) {
        path.push(cur);
        cur = cur.parentId ? this.nodeById.get(cur.parentId) : null;
      }
      return path.reverse();
    }

    getMainlinePath(openingId) {
      const op = this.openingsById.get(openingId);
      if (!op) return [];
      const path = [op.rootNode];
      let cur = op.rootNode;
      while (cur.children && cur.children.length > 0) {
        const next = cur.children.find(c => c.tag === 'best') || cur.children[0];
        path.push(next);
        cur = next;
      }
      return path;
    }
  }

  global.OpeningDB = new OpeningRegistry();
  global.OPENING_TAG_META = TAG_META;
})(window);
