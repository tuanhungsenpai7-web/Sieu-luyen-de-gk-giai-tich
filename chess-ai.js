/**
 * chess-ai.js — Alpha-Beta Negamax Engine + Multi-PV Candidate Finder
 * + Vietnamese Dynamic Strategic Advisor & Piece Role Inspector
 */
(function (global) {
  'use strict';

  const {
    ChessGame, WHITE, BLACK, PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING,
    PIECE_VN, SAN_LETTER, sqToAlg, pieceColor
  } = global.ChessCore;

  const PIECE_VALUES = [0, 100, 320, 330, 500, 900, 20000];
  const EG_VALUES = [0, 115, 310, 335, 520, 920, 20000];

  // Piece-Square Tables (from White's perspective, index 0 = a8 .. 63 = h1)
  const PST_PAWN_MG = [
     0,  0,  0,  0,  0,  0,  0,  0,
    50, 50, 50, 50, 50, 50, 50, 50,
    12, 14, 22, 30, 30, 22, 14, 12,
     5,  6, 14, 28, 28, 14,  6,  5,
     0,  0,  8, 26, 26,  8,  0,  0,
     5, -4,-10,  2,  2,-10, -4,  5,
     5, 10, 10,-22,-22, 10, 10,  5,
     0,  0,  0,  0,  0,  0,  0,  0
  ];

  const PST_KNIGHT_MG = [
    -50,-40,-30,-30,-30,-30,-40,-50,
    -40,-20,  0,  4,  4,  0,-20,-40,
    -30,  4, 14, 18, 18, 14,  4,-30,
    -30,  6, 16, 22, 22, 16,  6,-30,
    -30,  2, 16, 20, 20, 16,  2,-30,
    -30,  6, 12, 14, 14, 12,  6,-30,
    -40,-20,  0,  6,  6,  0,-20,-40,
    -50,-38,-28,-30,-30,-28,-38,-50
  ];

  const PST_BISHOP_MG = [
    -20,-10,-10,-10,-10,-10,-10,-20,
    -10,  4,  0,  0,  0,  0,  4,-10,
    -10, 10, 10, 12, 12, 10, 10,-10,
    -10,  2, 14, 14, 14, 14,  2,-10,
    -10,  6, 12, 14, 14, 12,  6,-10,
    -10, 12, 10, 10, 10, 10, 12,-10,
    -10,  8,  0,  0,  0,  0,  8,-10,
    -20,-10,-12,-10,-10,-12,-10,-20
  ];

  const PST_ROOK_MG = [
     0,  0,  0,  2,  2,  0,  0,  0,
     8, 14, 14, 14, 14, 14, 14,  8,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
    -5,  0,  0,  0,  0,  0,  0, -5,
     0,  0,  2,  8,  8,  4,  0,  0
  ];

  const PST_QUEEN_MG = [
    -20,-10,-10, -5, -5,-10,-10,-20,
    -10,  0,  0,  0,  0,  0,  0,-10,
    -10,  0,  5,  5,  5,  5,  0,-10,
     -5,  0,  5,  5,  5,  5,  0, -5,
      0,  0,  5,  5,  5,  5,  0, -5,
    -10,  5,  5,  5,  5,  5,  0,-10,
    -10,  0,  5,  0,  0,  0,  0,-10,
    -20,-10,-10, -5, -5,-10,-10,-20
  ];

  const PST_KING_MG = [
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -20,-30,-30,-40,-40,-30,-30,-20,
    -10,-20,-20,-20,-20,-20,-20,-10,
     20, 20,  0,  0,  0,  0, 20, 20,
     20, 32, 10,  0,  0, 12, 34, 20
  ];

  const PST_KING_EG = [
    -50,-40,-30,-20,-20,-30,-40,-50,
    -30,-20,-10,  0,  0,-10,-20,-30,
    -30,-10, 20, 30, 30, 20,-10,-30,
    -30,-10, 30, 40, 40, 30,-10,-30,
    -30,-10, 30, 40, 40, 30,-10,-30,
    -30,-10, 20, 30, 30, 20,-10,-30,
    -30,-30,  0,  0,  0,  0,-30,-30,
    -50,-30,-30,-30,-30,-30,-30,-50
  ];

  const PST_MG = [null, PST_PAWN_MG, PST_KNIGHT_MG, PST_BISHOP_MG, PST_ROOK_MG, PST_QUEEN_MG, PST_KING_MG];

  const MATE_SCORE = 30000;
  const TT_EXACT = 0;
  const TT_LOWER = 1;
  const TT_UPPER = 2;

  function flipSq(sq) {
    return (7 - (sq >> 3)) * 8 + (sq & 7);
  }

  /**
   * Static evaluation from side-to-move's perspective (centipawns).
   */
  function evaluate(game) {
    let mgScore = 0;
    let egScore = 0;
    let phase = 0; // max 24 (4*1 + 4*1 + 4*2 + 2*4)

    let wBishops = 0;
    let bBishops = 0;
    const wPawnFiles = [0, 0, 0, 0, 0, 0, 0, 0];
    const bPawnFiles = [0, 0, 0, 0, 0, 0, 0, 0];
    const wPawnRanks = [[], [], [], [], [], [], [], []];
    const bPawnRanks = [[], [], [], [], [], [], [], []];

    let wKingSq = 60;
    let bKingSq = 4;

    for (let sq = 0; sq < 64; sq++) {
      const p = game.board[sq];
      if (p === 0) continue;
      const type = Math.abs(p);
      const isW = p > 0;
      const pstSq = isW ? sq : flipSq(sq);

      if (type === KNIGHT || type === BISHOP) phase += 1;
      else if (type === ROOK) phase += 2;
      else if (type === QUEEN) phase += 4;

      if (type === BISHOP) {
        if (isW) wBishops++;
        else bBishops++;
      } else if (type === PAWN) {
        const f = sq & 7;
        const r = sq >> 3;
        if (isW) {
          wPawnFiles[f]++;
          wPawnRanks[f].push(r);
        } else {
          bPawnFiles[f]++;
          bPawnRanks[f].push(r);
        }
      } else if (type === KING) {
        if (isW) wKingSq = sq;
        else bKingSq = sq;
      }

      const sign = isW ? 1 : -1;
      mgScore += sign * (PIECE_VALUES[type] + PST_MG[type][pstSq]);
      const egPst = type === KING ? PST_KING_EG[pstSq] : PST_MG[type][pstSq];
      egScore += sign * (EG_VALUES[type] + egPst);
    }

    // Bishop pair bonus
    if (wBishops >= 2) { mgScore += 30; egScore += 45; }
    if (bBishops >= 2) { mgScore -= 30; egScore -= 45; }

    // Pawn structure (doubled, isolated, passed)
    for (let f = 0; f < 8; f++) {
      if (wPawnFiles[f] > 1) {
        mgScore -= 14 * (wPawnFiles[f] - 1);
        egScore -= 18 * (wPawnFiles[f] - 1);
      }
      if (bPawnFiles[f] > 1) {
        mgScore += 14 * (bPawnFiles[f] - 1);
        egScore += 18 * (bPawnFiles[f] - 1);
      }

      const wAdj = (f > 0 ? wPawnFiles[f - 1] : 0) + (f < 7 ? wPawnFiles[f + 1] : 0);
      const bAdj = (f > 0 ? bPawnFiles[f - 1] : 0) + (f < 7 ? bPawnFiles[f + 1] : 0);

      if (wPawnFiles[f] > 0 && wAdj === 0) {
        mgScore -= 15 * wPawnFiles[f];
        egScore -= 18 * wPawnFiles[f];
      }
      if (bPawnFiles[f] > 0 && bAdj === 0) {
        mgScore += 15 * bPawnFiles[f];
        egScore += 18 * bPawnFiles[f];
      }

      // Passed pawns
      for (const r of wPawnRanks[f]) {
        let passed = true;
        for (let df = Math.max(0, f - 1); df <= Math.min(7, f + 1); df++) {
          for (const br of bPawnRanks[df]) {
            if (br < r) { passed = false; break; }
          }
          if (!passed) break;
        }
        if (passed) {
          const advance = 7 - r;
          mgScore += 10 + advance * 6;
          egScore += 20 + advance * 14;
        }
      }
      for (const r of bPawnRanks[f]) {
        let passed = true;
        for (let df = Math.max(0, f - 1); df <= Math.min(7, f + 1); df++) {
          for (const wr of wPawnRanks[df]) {
            if (wr > r) { passed = false; break; }
          }
          if (!passed) break;
        }
        if (passed) {
          const advance = r;
          mgScore -= 10 + advance * 6;
          egScore -= 20 + advance * 14;
        }
      }
    }

    // Rook open/semi-open file & King safety pawn shield
    for (let sq = 0; sq < 64; sq++) {
      const p = game.board[sq];
      if (p === ROOK) {
        const f = sq & 7;
        if (wPawnFiles[f] === 0 && bPawnFiles[f] === 0) { mgScore += 22; egScore += 18; }
        else if (wPawnFiles[f] === 0) { mgScore += 12; egScore += 8; }
      } else if (p === -ROOK) {
        const f = sq & 7;
        if (wPawnFiles[f] === 0 && bPawnFiles[f] === 0) { mgScore -= 22; egScore -= 18; }
        else if (bPawnFiles[f] === 0) { mgScore -= 12; egScore -= 8; }
      }
    }

    // Center control pawns bonus (d4, e4, d5, e5)
    if (game.board[27] === PAWN) mgScore += 16;
    if (game.board[28] === PAWN) mgScore += 16;
    if (game.board[35] === PAWN) mgScore += 18;
    if (game.board[36] === PAWN) mgScore += 18;
    if (game.board[27] === -PAWN) mgScore -= 18;
    if (game.board[28] === -PAWN) mgScore -= 18;
    if (game.board[35] === -PAWN) mgScore -= 16;
    if (game.board[36] === -PAWN) mgScore -= 16;

    // Undeveloped minor pieces penalty in early/middlegame
    if (game.fullmove <= 14) {
      if (game.board[57] === KNIGHT) mgScore -= 10;
      if (game.board[62] === KNIGHT) mgScore -= 10;
      if (game.board[58] === BISHOP) mgScore -= 8;
      if (game.board[61] === BISHOP) mgScore -= 8;
      if (game.board[1] === -KNIGHT) mgScore += 10;
      if (game.board[6] === -KNIGHT) mgScore += 10;
      if (game.board[2] === -BISHOP) mgScore += 8;
      if (game.board[5] === -BISHOP) mgScore += 8;
    }

    // King safety shield in middlegame
    if (phase > 8) {
      const wf = wKingSq & 7;
      if (wKingSq >> 3 === 7 && (wf >= 6 || wf <= 2)) {
        for (let df = Math.max(0, wf - 1); df <= Math.min(7, wf + 1); df++) {
          if (game.board[6 * 8 + df] === PAWN) mgScore += 12;
          else if (game.board[5 * 8 + df] === PAWN) mgScore += 6;
          else mgScore -= 12;
        }
      }
      const bf = bKingSq & 7;
      if (bKingSq >> 3 === 0 && (bf >= 6 || bf <= 2)) {
        for (let df = Math.max(0, bf - 1); df <= Math.min(7, bf + 1); df++) {
          if (game.board[1 * 8 + df] === -PAWN) mgScore -= 12;
          else if (game.board[2 * 8 + df] === -PAWN) mgScore -= 6;
          else mgScore += 12;
        }
      }
    }

    const clampedPhase = Math.min(24, phase);
    const scoreWhite = ((mgScore * clampedPhase) + (egScore * (24 - clampedPhase))) / 24;
    return Math.round(game.turn === WHITE ? scoreWhite : -scoreWhite);
  }

  class ChessAI {
    constructor() {
      this.tt = new Map();
      this.killers = Array.from({ length: 64 }, () => [null, null]);
      this.history = new Int32Array(12 * 64);
      this.nodes = 0;
      this.stopTime = 0;
      this.aborted = false;
    }

    resetTables() {
      if (this.tt.size > 120000) this.tt.clear();
      for (let i = 0; i < 64; i++) {
        this.killers[i][0] = null;
        this.killers[i][1] = null;
      }
      this.history.fill(0);
    }

    moveKey(m) {
      return (m.from << 10) | (m.to << 4) | m.promo;
    }

    scoreMoves(moves, ttBestKey, ply, game) {
      const scored = new Array(moves.length);
      for (let i = 0; i < moves.length; i++) {
        const m = moves[i];
        const key = this.moveKey(m);
        let s = 0;
        if (key === ttBestKey) {
          s = 10000000;
        } else if (m.captured !== 0) {
          const victim = PIECE_VALUES[Math.abs(m.captured)];
          const attacker = PIECE_VALUES[Math.abs(m.piece)];
          s = 1000000 + victim * 10 - attacker;
        } else if (m.promo) {
          s = 900000 + PIECE_VALUES[m.promo];
        } else {
          const k0 = this.killers[ply] && this.killers[ply][0];
          const k1 = this.killers[ply] && this.killers[ply][1];
          if (k0 === key) s = 800000;
          else if (k1 === key) s = 700000;
          else {
            const pIdx = m.piece > 0 ? m.piece - 1 : 5 - m.piece;
            s = this.history[pIdx * 64 + m.to];
            if (m.isCastle) s += 150;
          }
        }
        scored[i] = { m, s, key };
      }
      scored.sort((a, b) => b.s - a.s);
      return scored;
    }

    quiescence(game, alpha, beta, qDepth) {
      this.nodes++;
      if ((this.nodes & 2047) === 0 && performance.now() > this.stopTime) {
        this.aborted = true;
        return 0;
      }

      const standPat = evaluate(game);
      if (qDepth >= 6) return standPat;
      if (standPat >= beta) return beta;
      if (alpha < standPat) alpha = standPat;

      const captures = game.generateLegalMoves(true);
      const scored = this.scoreMoves(captures, -1, 63, game);

      for (let i = 0; i < scored.length; i++) {
        const m = scored[i].m;
        // Delta pruning
        if (standPat + PIECE_VALUES[Math.abs(m.captured)] + 220 < alpha && !m.promo) continue;
        game.makeMoveRaw(m);
        const score = -this.quiescence(game, -beta, -alpha, qDepth + 1);
        game.unmakeMoveRaw();
        if (this.aborted) return 0;
        if (score >= beta) return beta;
        if (score > alpha) alpha = score;
      }
      return alpha;
    }

    negamax(game, depth, alpha, beta, ply) {
      this.nodes++;
      if ((this.nodes & 2047) === 0 && performance.now() > this.stopTime) {
        this.aborted = true;
        return 0;
      }

      // Check threefold repetition / 50-move inside search
      if (ply > 0) {
        if (game.halfmove >= 100) return 0;
      }

      const ttKey = game.getHashKey();
      const ttEntry = this.tt.get(ttKey);
      let ttBestKey = -1;
      if (ttEntry) {
        ttBestKey = ttEntry.bestKey;
        if (ttEntry.depth >= depth && ply > 0) {
          if (ttEntry.flag === TT_EXACT) return ttEntry.score;
          if (ttEntry.flag === TT_LOWER && ttEntry.score > alpha) alpha = ttEntry.score;
          else if (ttEntry.flag === TT_UPPER && ttEntry.score < beta) beta = ttEntry.score;
          if (alpha >= beta) return ttEntry.score;
        }
      }

      const inCheck = game.inCheck(game.turn);
      if (inCheck && depth < 1) depth = 1; // Check extension at horizon

      if (depth <= 0) {
        return this.quiescence(game, alpha, beta, 0);
      }

      const legal = game.generateLegalMoves(false);
      if (legal.length === 0) {
        if (inCheck) return -MATE_SCORE + ply;
        return 0;
      }

      const scored = this.scoreMoves(legal, ttBestKey, ply, game);
      let bestScore = -Infinity;
      let bestKey = scored[0].key;
      const origAlpha = alpha;

      for (let i = 0; i < scored.length; i++) {
        const m = scored[i].m;
        game.makeMoveRaw(m);
        let score;
        // Simple PVS + LMR for late quiet moves
        if (i === 0) {
          score = -this.negamax(game, depth - 1, -beta, -alpha, ply + 1);
        } else {
          let reduction = 0;
          if (depth >= 3 && i >= 4 && m.captured === 0 && !m.promo && !inCheck && !game.inCheck(game.turn)) {
            reduction = 1;
          }
          score = -this.negamax(game, depth - 1 - reduction, -alpha - 1, -alpha, ply + 1);
          if (score > alpha && (reduction > 0 || score < beta)) {
            score = -this.negamax(game, depth - 1, -beta, -alpha, ply + 1);
          }
        }
        game.unmakeMoveRaw();

        if (this.aborted) return 0;

        if (score > bestScore) {
          bestScore = score;
          bestKey = scored[i].key;
        }
        if (score > alpha) {
          alpha = score;
          if (alpha >= beta) {
            if (m.captured === 0 && !m.promo && ply < 64) {
              if (this.killers[ply][0] !== scored[i].key) {
                this.killers[ply][1] = this.killers[ply][0];
                this.killers[ply][0] = scored[i].key;
              }
              const pIdx = m.piece > 0 ? m.piece - 1 : 5 - m.piece;
              this.history[pIdx * 64 + m.to] += depth * depth;
            }
            break;
          }
        }
      }

      let flag = TT_EXACT;
      if (bestScore <= origAlpha) flag = TT_UPPER;
      else if (bestScore >= beta) flag = TT_LOWER;

      this.tt.set(ttKey, { depth, score: bestScore, flag, bestKey });
      return bestScore;
    }

    extractPv(game, maxLen = 5) {
      const pv = [];
      const made = [];
      const seen = new Set();
      for (let i = 0; i < maxLen; i++) {
        const key = game.getHashKey();
        if (seen.has(key)) break;
        seen.add(key);
        const entry = this.tt.get(key);
        if (!entry || entry.bestKey < 0) break;
        const legal = game.generateLegalMoves();
        const m = legal.find(x => this.moveKey(x) === entry.bestKey);
        if (!m) break;
        pv.push(game.moveToSan(m, legal));
        game.makeMoveRaw(m);
        made.push(m);
      }
      for (let i = 0; i < made.length; i++) game.unmakeMoveRaw();
      return pv;
    }

    /**
     * Finds top N distinct candidate moves with evaluations and predicted lines.
     */
    findTopMoves(sourceGame, count = 3, maxDepth = 4, timeBudgetMs = 360) {
      const game = sourceGame.clone();
      const legal = game.generateLegalMoves();
      if (legal.length === 0) return [];

      this.resetTables();
      this.nodes = 0;
      this.aborted = false;
      this.stopTime = performance.now() + timeBudgetMs;

      // Iterative deepening at root across all legal moves so Multi-PV stays stable
      const candidates = legal.map(m => ({
        move: m,
        san: game.moveToSan(m, legal),
        fromAlg: sqToAlg(m.from),
        toAlg: sqToAlg(m.to),
        score: -99999,
        pv: []
      }));

      for (let d = 1; d <= maxDepth; d++) {
        const roundResults = [];
        for (let i = 0; i < candidates.length; i++) {
          const c = candidates[i];
          game.makeMoveRaw(c.move);
          const sc = -this.negamax(game, d - 1, -MATE_SCORE, MATE_SCORE, 1);
          const pvTail = this.extractPv(game, 4);
          game.unmakeMoveRaw();
          if (this.aborted) break;
          roundResults.push({ ...c, score: sc, pv: [c.san, ...pvTail] });
        }
        if (this.aborted && d > 1) break;
        roundResults.sort((a, b) => b.score - a.score);
        for (let i = 0; i < roundResults.length; i++) candidates[i] = roundResults[i];
        if (performance.now() > this.stopTime * 0.99 && d >= 2) break;
      }

      const sideMult = sourceGame.turn === WHITE ? 1 : -1;
      return candidates.slice(0, count).map(c => ({
        ...c,
        whiteCp: c.score * sideMult, // Always White perspective for eval bar
        sideCp: c.score
      }));
    }

    /**
     * Picks an AI move calibrated to target Elo (1000, 1350, 1600, 1750).
     */
    pickMoveForElo(sourceGame, elo = 1600) {
      const topCount = elo >= 1650 ? 1 : elo >= 1450 ? 3 : 5;
      const depth = elo >= 1700 ? 5 : elo >= 1500 ? 4 : elo >= 1200 ? 3 : 2;
      const budget = elo >= 1700 ? 480 : elo >= 1450 ? 320 : 180;
      const cands = this.findTopMoves(sourceGame, topCount, depth, budget);
      if (cands.length === 0) return null;
      if (elo >= 1700 || cands.length === 1) return cands[0];

      const best = cands[0].sideCp;
      const maxDrop = elo >= 1550 ? 35 : elo >= 1300 ? 95 : 195;
      const pool = cands.filter(c => best - c.sideCp <= maxDrop);
      if (pool.length <= 1) return cands[0];

      // Weighted pick favoring better moves
      const weights = pool.map((c, idx) => Math.max(1, (pool.length - idx) * (elo >= 1400 ? 3 : 2)));
      const total = weights.reduce((a, b) => a + b, 0);
      let r = Math.random() * total;
      for (let i = 0; i < pool.length; i++) {
        r -= weights[i];
        if (r <= 0) return pool[i];
      }
      return pool[0];
    }
  }

  /**
   * ChessAdvisor: Dynamic tactical/strategic analyzer in Vietnamese.
   * Works even on arbitrary off-book positions!
   */
  const ChessAdvisor = {
    formatEval(whiteCp) {
      if (Math.abs(whiteCp) > 25000) {
        const plies = Math.max(1, MATE_SCORE - Math.abs(whiteCp));
        const moves = Math.ceil(plies / 2);
        return (whiteCp > 0 ? '+M' : '-M') + moves;
      }
      const pawns = (whiteCp / 100).toFixed(2);
      return whiteCp >= 0 ? '+' + pawns : pawns;
    },

    /**
     * Analyzes what EVERY piece on the board is doing right now (targets, defense, pins, outposts).
     */
    analyzePieceRoles(game) {
      const roles = [];
      const us = game.turn;

      for (let sq = 0; sq < 64; sq++) {
        const p = game.board[sq];
        if (p === 0) continue;
        const type = Math.abs(p);
        if (type === PAWN) continue; // Focus piece-inspector on minor/major pieces + king

        const color = pieceColor(p);
        const alg = sqToAlg(sq);
        const name = `${SAN_LETTER[type]}${alg}`;
        const label = `${PIECE_VN[type]} ${alg}`;
        const ctrl = game.getPieceControlSquares(sq);

        const targetsEnemy = [];
        const defendsFriend = [];
        let aimsAtWeakSquare = false;

        for (const tsq of ctrl) {
          const tp = game.board[tsq];
          const tAlg = sqToAlg(tsq);
          if (tp !== 0) {
            if (pieceColor(tp) !== color) {
              targetsEnemy.push(`${SAN_LETTER[Math.abs(tp)] || 'Tốt '}${tAlg}`);
            } else {
              defendsFriend.push(`${SAN_LETTER[Math.abs(tp)] || 'Tốt '}${tAlg}`);
            }
          }
          if ((color === WHITE && (tAlg === 'f7' || tAlg === 'd5' || tAlg === 'e5')) ||
              (color === BLACK && (tAlg === 'f2' || tAlg === 'd4' || tAlg === 'e4'))) {
            aimsAtWeakSquare = tAlg;
          }
        }

        const pinner = game.getPinnerSquare(sq);
        const attackedBy = game.getAttackers(sq, -color);
        const defendedBy = game.getAttackers(sq, color);

        const notes = [];
        const targetArrows = [];

        if (pinner !== -1) {
          notes.push(`Đang bị ghim bởi ${sqToAlg(pinner)} về phía Vua — cẩn thận bảo vệ!`);
        }
        if (attackedBy.length > defendedBy.length && attackedBy.length > 0) {
          notes.push(`⚠️ Đang bị uy hiếp (${attackedBy.length} tấn công / ${defendedBy.length} phòng thủ)!`);
        }

        if (type === KING) {
          const r = sq >> 3;
          const c = sq & 7;
          const homeRow = color === WHITE ? 7 : 0;
          if (r === homeRow && (c >= 6 || c <= 2)) {
            notes.push('Đã nhập thành an toàn; giữ nguyên tốt chắn trước mặt.');
          } else if (r === homeRow && c === 4) {
            notes.push('Còn đứng ở trung tâm — ưu tiên nhập thành (O-O) sớm để nối 2 Xe.');
          } else {
            notes.push('Vua đang di chuyển/lộ — cần kiểm tra các đòn chiếu bất ngờ.');
          }
        } else {
          // Home square check
          const isBackRank = (color === WHITE && (sq >> 3) === 7) || (color === BLACK && (sq >> 3) === 0);
          if (isBackRank && (type === KNIGHT || type === BISHOP)) {
            notes.push('Chưa phát triển khỏi hàng đầu — tìm đường ra trung tâm.');
          } else {
            if (aimsAtWeakSquare) {
              notes.push(`Gây áp lực trực tiếp lên điểm chiến lược ${aimsAtWeakSquare}.`);
              targetArrows.push({ from: alg, to: aimsAtWeakSquare, color: 'gold' });
            }
            if (targetsEnemy.length > 0) {
              notes.push(`Đang nhắm/tấn công: ${targetsEnemy.slice(0, 3).join(', ')}.`);
              for (const t of targetsEnemy.slice(0, 2)) {
                const toSq = t.slice(-2);
                targetArrows.push({ from: alg, to: toSq, color: 'red' });
              }
            } else if (defendsFriend.length > 0) {
              notes.push(`Đang bảo vệ: ${defendsFriend.slice(0, 3).join(', ')} và kiểm soát ${ctrl.length} ô.`);
            } else {
              notes.push(`Kiểm soát ${ctrl.length} ô thoáng.`);
            }
          }
        }

        roles.push({
          sq: alg,
          color: color === WHITE ? 'w' : 'b',
          type,
          name,
          label,
          isTurnSide: color === us,
          isHanging: attackedBy.length > defendedBy.length,
          isPinned: pinner !== -1,
          summary: notes.join(' '),
          arrows: targetArrows
        });
      }

      // Sort: side-to-move first, then Queens/Bishops/Knights/Rooks/Kings
      roles.sort((a, b) => {
        if (a.isTurnSide !== b.isTurnSide) return a.isTurnSide ? -1 : 1;
        return b.type - a.type;
      });
      return roles;
    },

    /**
     * Generates tactical & strategic advice when opponent goes off-book (or at any position).
     */
    analyzeDeviation(game, ai, lastMoveInfo, bookMatch) {
      // Fast instant response on starting board (avoids delaying initial page load)
      if (game.history.length === 0 && !lastMoveInfo &&
          game.getSimpleFen() === 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -') {
        const startCands = [
          { san: 'e4', fromAlg: 'e2', toAlg: 'e4', evalStr: '+0.25', pvStr: 'e4 e5 Nf3 Nc6 Bc4', roleTag: '✅ Khai cuộc thoáng chủ đạo', badgeType: 'best', diffCp: 0 },
          { san: 'd4', fromAlg: 'd2', toAlg: 'd4', evalStr: '+0.25', pvStr: 'd4 d5 c4 e6 Nc3', roleTag: '📘 Khai cuộc kín chắc chắn', badgeType: 'solid', diffCp: 0 },
          { san: 'c4', fromAlg: 'c2', toAlg: 'c4', evalStr: '+0.20', pvStr: 'c4 e5 Nc3 Nf6', roleTag: '⚔️ Khai cuộc Anh linh hoạt', badgeType: 'sideline', diffCp: 5 }
        ];
        return {
          status: 'start',
          headline: 'Thế cờ xuất phát — Sẵn sàng thử nước lạ hoặc đấu Máy',
          opponentAnalysis: 'Bạn có thể tự đi nước lạ của đối phương ở chế độ Thử tự do, hoặc chọn đấu với Máy để thực chiến.',
          goalShift: '🎯 Mục tiêu khởi đầu: Chiếm trung tâm (1.e4 hoặc 1.d4), phát triển Mã Tượng nhanh và nhập thành sớm.',
          candidates: startCands,
          arrows: startCands.slice(0, 2).map((c, idx) => ({
            from: c.fromAlg, to: c.toAlg, color: idx === 0 ? 'green' : 'blue', label: String(idx + 1)
          })),
          sideLabel: 'Trắng',
          evalCp: 25
        };
      }

      const topCands = ai.findTopMoves(game, 3, 4, 340);
      if (topCands.length === 0) {
        return {
          status: 'game_over',
          headline: 'Ván cờ đã kết thúc.',
          opponentAnalysis: '',
          goalShift: '',
          candidates: [],
          arrows: []
        };
      }

      const best = topCands[0];
      const side = game.turn;
      const sideLabel = side === WHITE ? 'Trắng' : 'Đen';
      const oppLabel = side === WHITE ? 'Đen' : 'Trắng';

      // Evaluate position features
      const hangingEnemy = [];
      const hangingUs = [];
      for (let sq = 0; sq < 64; sq++) {
        const p = game.board[sq];
        if (p === 0 || Math.abs(p) === KING) continue;
        const c = pieceColor(p);
        const att = game.getAttackers(sq, -c);
        const def = game.getAttackers(sq, c);
        if (att.length > def.length) {
          const desc = `${PIECE_VN[Math.abs(p)]} ${sqToAlg(sq)}`;
          if (c === side) hangingUs.push(desc);
          else hangingEnemy.push(desc);
        }
      }

      const oppKingSq = game.findKing(-side);
      const oppKingUncastled = (side === WHITE && oppKingSq === 4) || (side === BLACK && oppKingSq === 60);
      const usKingSq = game.findKing(side);
      const usKingUncastled = (side === WHITE && usKingSq === 60) || (side === BLACK && usKingSq === 4);

      // Classify how favorable the position is for side-to-move
      const advantage = best.sideCp;
      let status = 'off_book_solid';
      let headline = `Ngoài giáo án — Thế cờ cân bằng (${this.formatEval(best.whiteCp)})`;
      let opponentAnalysis = '';
      let goalShift = '';

      if (bookMatch && bookMatch.node) {
        status = bookMatch.isTransposition ? 'transposition' : 'in_book';
        headline = bookMatch.isTransposition
          ? `Chuyển biến vào giáo án: ${bookMatch.opening.name}`
          : `Trong giáo án chuẩn: ${bookMatch.opening.name}`;
      } else {
        if (advantage >= 220) {
          status = 'off_book_blunder';
          headline = `🔥 Đối phương (${oppLabel}) vừa mắc SAI LẦM LỚN! (${this.formatEval(best.whiteCp)})`;
        } else if (advantage >= 85) {
          status = 'off_book_inaccuracy';
          headline = `⚡ Đối phương đi nước lệch chuẩn / mất nhịp (${this.formatEval(best.whiteCp)})`;
        } else if (advantage <= -120) {
          status = 'off_book_warning';
          headline = `🛡️ Cần cẩn trọng — đối phương đang có ưu thế (${this.formatEval(best.whiteCp)})`;
        }
      }

      // Build human-readable tactical reason & Goal Shift
      const reasons = [];
      if (lastMoveInfo && lastMoveInfo.san) {
        const san = lastMoveInfo.san;
        if (san.includes('h6') || san.includes('a6') || san.includes('h3') || san.includes('a3')) {
          reasons.push(`Nước tốt biên (${san}) hơi chậm nhịp phát triển quân ở trung tâm.`);
        } else if (san.startsWith('Q') && game.fullmove <= 6) {
          reasons.push(`Đối phương đưa Hậu (${san}) ra quá sớm — có thể vừa phát triển quân nhẹ vừa đuổi Hậu để kiếm nhịp!`);
        } else if (san.includes('f6') || san.includes('f3')) {
          reasons.push(`Đẩy tốt cánh f (${san}) làm suy yếu đường chéo chí mạng dẫn vào Vua.`);
        }
      }

      if (hangingEnemy.length > 0) {
        reasons.push(`Quân đối phương đang bị treo/lộ: ${hangingEnemy.join(', ')}.`);
      }
      if (hangingUs.length > 0) {
        reasons.push(`Chú ý quân của bạn đang bị uy hiếp: ${hangingUs.join(', ')} — cần xử lý ngay.`);
      }
      if (oppKingUncastled && advantage >= 75) {
        reasons.push(`Vua ${oppLabel} vẫn kẹt ở trung tâm.`);
      }

      if (reasons.length === 0) {
        if (bookMatch && bookMatch.node) {
          reasons.push(bookMatch.node.intent || 'Thế cờ nằm trong hệ thống lý thuyết chuẩn.');
        } else if (advantage >= 80) {
          reasons.push(`Nước đi ngoài sách của ${oppLabel} tạo sơ hở về không gian hoặc phát triển quân.`);
        } else {
          reasons.push(`Đối phương đi nước chắc chắn ngoài biến chính — không mắc sai lầm rõ rệt.`);
        }
      }
      opponentAnalysis = reasons.join(' ');

      // Goal Shift recommendation (tactical punishment takes precedence over passive retreat!)
      if (advantage >= 180) {
        const threatNote = hangingUs.length > 0
          ? `Dù ${hangingUs[0]} đang bị hỏi thăm, bạn có đòn phản công mạnh hơn! `
          : '';
        goalShift = `🎯 Chuyển mục tiêu → TRỪNG PHẠT NGAY: ${threatNote}Tận dụng đòn chiến thuật (${best.san}) để ăn quân, chiếu mở hoặc đánh thẳng vào Vua đối phương!`;
      } else if (hangingUs.length > 0) {
        goalShift = `🎯 Chuyển mục tiêu → PHÒNG THỦ CHỦ ĐỘNG: Bảo vệ hoặc rút ${hangingUs[0]} bằng nước phát triển (${best.san}), giữ vững cấu trúc trước khi phản công.`;
      } else if (oppKingUncastled && advantage >= 70) {
        goalShift = `🎯 Chuyển mục tiêu → MỞ TRUNG TÂM & TẤN CÔNG NHANH: Đừng chơi bị động! Mở cột trung tâm (d4/e4 hoặc e5/d5) trước khi đối phương kịp nhập thành.`;
      } else if (usKingUncastled && game.fullmove >= 5) {
        goalShift = `🎯 Chuyển mục tiêu → CỦNG CỐ & NHẬP THÀNH: Hoàn tất phát triển quân nhẹ, nhập thành an toàn rồi mới mở chiến dịch tấn công cánh.`;
      } else if (advantage >= 50) {
        goalShift = `🎯 Chuyển mục tiêu → TÍCH LŨY ƯU THẾ VỊ TRÍ: Chiếm các ô trung tâm mạnh, đẩy tốt phá cấu trúc và dồn áp lực lên cánh yếu của đối phương.`;
      } else {
        goalShift = `🎯 Đối phương không mắc lỗi → ĐÁNH CHẮC CHẮN & TÌM ĐÒN PHÁ: Đưa Xe ra cột mở, đặt Mã vào tiền đồn và chuẩn bị đòn đẩy tốt phá trung tâm.`;
      }

      // Label top 3 candidate moves clearly
      const labeledCandidates = topCands.map((c, idx) => {
        const diff = best.sideCp - c.sideCp;
        let roleTag = '';
        let badgeType = 'solid';
        if (idx === 0) {
          roleTag = advantage >= 150 ? '🔥 Trừng phạt mạnh nhất' : '✅ Nước tối ưu nhất';
          badgeType = advantage >= 150 ? 'trap' : 'best';
        } else if (diff <= 45) {
          roleTag = c.san.includes('O-O') ? '🛡️ Nhập thành an toàn' : '📘 Phương án chắc chắn';
          badgeType = 'solid';
        } else {
          roleTag = '⚔️ Phương án thay thế';
          badgeType = 'sideline';
        }
        return {
          san: c.san,
          fromAlg: c.fromAlg,
          toAlg: c.toAlg,
          evalStr: this.formatEval(c.whiteCp),
          pvStr: c.pv.join(' '),
          roleTag,
          badgeType,
          diffCp: diff
        };
      });

      const arrows = labeledCandidates.slice(0, 2).map((c, idx) => ({
        from: c.fromAlg,
        to: c.toAlg,
        color: idx === 0 ? (advantage >= 150 ? 'red' : 'green') : 'blue',
        label: idx === 0 ? '1' : '2'
      }));

      return {
        status,
        headline,
        opponentAnalysis,
        goalShift,
        candidates: labeledCandidates,
        arrows,
        sideLabel,
        evalCp: best.whiteCp
      };
    }
  };

  global.ChessAIModule = {
    ChessAI,
    ChessAdvisor,
    evaluate
  };
})(window);
