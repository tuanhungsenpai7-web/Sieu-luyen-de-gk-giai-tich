/**
 * app.js — Interactive UI Controller for Kỳ Đạo Master
 * Manages Curriculum Explorer, Interactive Study Lab, AI Deviation Sandbox,
 * Spaced Repertoire Drills, Opening Tactical Puzzles & Progress Persistence.
 */
(function (global) {
  'use strict';

  const { ChessGame, WHITE, BLACK, START_FEN, sqToAlg, pieceCode, PIECE_VN } = global.ChessCore;
  const { ChessAI, ChessAdvisor } = global.ChessAIModule;
  const { PIECE_SVGS, SoundFX } = global.ChessAssets;
  const DB = global.OpeningDB;
  const TAG_META = global.OPENING_TAG_META;

  const STORAGE_KEY = 'kydao_master_progress_v1';
  const aiEngine = new ChessAI();

  // =========================================================================
  // PERSISTENCE (localStorage)
  // =========================================================================
  const Progress = {
    data: {
      solvedPuzzles: [],
      masteredLines: [],
      drillAttempts: 0,
      drillCorrect: 0,
      drillStreak: 0,
      theme: 'emerald',
      muted: false
    },
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) Object.assign(this.data, JSON.parse(raw));
      } catch (e) { /* ignore storage errors */ }
      SoundFX.muted = !!this.data.muted;
    },
    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) { /* ignore */ }
      updateGlobalProgressUI();
    },
    markPuzzleSolved(id) {
      if (!this.data.solvedPuzzles.includes(id)) {
        this.data.solvedPuzzles.push(id);
        this.save();
      }
    },
    markLineMastered(lineKey) {
      if (!this.data.masteredLines.includes(lineKey)) {
        this.data.masteredLines.push(lineKey);
        this.save();
      }
    }
  };

  function updateGlobalProgressUI() {
    const el = document.getElementById('global-progress-text');
    if (el) {
      el.textContent = `${Progress.data.solvedPuzzles.length}/${DB.puzzles.length} câu đố • ${Progress.data.masteredLines.length} biến`;
    }
    const masteredEl = document.getElementById('drill-mastered');
    if (masteredEl) masteredEl.textContent = Progress.data.masteredLines.length;
    const streakEl = document.getElementById('drill-streak');
    if (streakEl) streakEl.textContent = Progress.data.drillStreak;
    const accEl = document.getElementById('drill-accuracy');
    if (accEl) {
      const pct = Progress.data.drillAttempts > 0
        ? Math.round((Progress.data.drillCorrect / Progress.data.drillAttempts) * 100)
        : 100;
      accEl.textContent = pct + '%';
    }
  }

  // =========================================================================
  // PROMOTION PICKER MODAL
  // =========================================================================
  function askPromotionChoice(colorChar) {
    return new Promise(resolve => {
      const modal = document.getElementById('promo-modal');
      const box = document.getElementById('promo-choices');
      box.innerHTML = '';
      const opts = [
        { code: 'q', name: 'Hậu (Q)', svgKey: colorChar + 'Q' },
        { code: 'r', name: 'Xe (R)', svgKey: colorChar + 'R' },
        { code: 'b', name: 'Tượng (B)', svgKey: colorChar + 'B' },
        { code: 'n', name: 'Mã (N)', svgKey: colorChar + 'N' }
      ];
      opts.forEach(o => {
        const btn = document.createElement('button');
        btn.className = 'promo-btn';
        btn.innerHTML = `${PIECE_SVGS[o.svgKey]}<span>${o.name}</span>`;
        btn.onclick = () => {
          modal.classList.add('hidden');
          resolve(o.code);
        };
        box.appendChild(btn);
      });
      modal.classList.remove('hidden');
    });
  }

  // =========================================================================
  // REUSABLE INTERACTIVE CHESSBOARD WIDGET
  // =========================================================================
  function createBoardWidget(containerEl, opts = {}) {
    const state = {
      game: new ChessGame(),
      flipped: !!opts.flipped,
      selectedSq: -1,
      legalFromSelected: [],
      lastMove: null, // { fromAlg, toAlg }
      arrows: [],
      highlights: [],
      inspectedSq: null,
      hintSq: null,
      showArrows: true,
      interactive: opts.interactive !== false,
      onMove: opts.onMove || (() => {}),
      onPieceInspect: opts.onPieceInspect || null
    };

    containerEl.innerHTML = '';
    const gridEl = document.createElement('div');
    gridEl.className = 'board-grid';
    const svgNS = 'http://www.w3.org/2000/svg';
    const svgEl = document.createElementNS(svgNS, 'svg');
    svgEl.setAttribute('viewBox', '0 0 800 800');
    svgEl.classList.add('arrow-overlay');

    // Arrowhead markers for each color
    const defs = document.createElementNS(svgNS, 'defs');
    const arrowColors = {
      green: '#22c55e',
      gold: '#f59e0b',
      red: '#f43f5e',
      blue: '#38bdf8',
      purple: '#a855f7'
    };
    Object.entries(arrowColors).forEach(([name, hex]) => {
      const marker = document.createElementNS(svgNS, 'marker');
      marker.setAttribute('id', `arrowhead-${containerEl.id}-${name}`);
      marker.setAttribute('markerWidth', '4');
      marker.setAttribute('markerHeight', '4');
      marker.setAttribute('refX', '2.5');
      marker.setAttribute('refY', '2');
      marker.setAttribute('orient', 'auto');
      const poly = document.createElementNS(svgNS, 'polygon');
      poly.setAttribute('points', '0 0.3, 3.3 2, 0 3.7');
      poly.setAttribute('fill', hex);
      marker.appendChild(poly);
      defs.appendChild(marker);
    });
    svgEl.appendChild(defs);

    const arrowLayer = document.createElementNS(svgNS, 'g');
    svgEl.appendChild(arrowLayer);

    containerEl.appendChild(gridEl);
    containerEl.appendChild(svgEl);

    function algToCenterXY(alg) {
      const col = 'abcdefgh'.indexOf(alg[0]);
      const row = '87654321'.indexOf(alg[1]);
      const viewCol = state.flipped ? 7 - col : col;
      const viewRow = state.flipped ? 7 - row : row;
      return {
        x: viewCol * 100 + 50,
        y: viewRow * 100 + 50
      };
    }

    function renderArrows() {
      arrowLayer.innerHTML = '';
      if (!state.showArrows || !state.arrows || state.arrows.length === 0) return;

      for (const a of state.arrows) {
        if (!a.from || !a.to || a.from === a.to) continue;
        const p1 = algToCenterXY(a.from);
        const p2 = algToCenterXY(a.to);
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy);
        if (len < 1) continue;
        const ux = dx / len;
        const uy = dy / len;
        const sx = p1.x + ux * 16;
        const sy = p1.y + uy * 16;
        const ex = p2.x - ux * 22;
        const ey = p2.y - uy * 22;

        const colorName = arrowColors[a.color] ? a.color : 'green';
        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', sx);
        line.setAttribute('y1', sy);
        line.setAttribute('x2', ex);
        line.setAttribute('y2', ey);
        line.setAttribute('stroke', arrowColors[colorName]);
        line.setAttribute('stroke-width', '14');
        line.setAttribute('stroke-linecap', 'round');
        line.setAttribute('opacity', '0.84');
        line.setAttribute('marker-end', `url(#arrowhead-${containerEl.id}-${colorName})`);
        arrowLayer.appendChild(line);

        if (a.label) {
          const cx = p1.x + dx * 0.44;
          const cy = p1.y + dy * 0.44;
          const circ = document.createElementNS(svgNS, 'circle');
          circ.setAttribute('cx', cx);
          circ.setAttribute('cy', cy);
          circ.setAttribute('r', '14');
          circ.setAttribute('fill', '#0f172a');
          circ.setAttribute('stroke', arrowColors[colorName]);
          circ.setAttribute('stroke-width', '3');
          const txt = document.createElementNS(svgNS, 'text');
          txt.setAttribute('x', cx);
          txt.setAttribute('y', cy + 5);
          txt.setAttribute('text-anchor', 'middle');
          txt.setAttribute('fill', '#ffffff');
          txt.setAttribute('font-size', '16');
          txt.setAttribute('font-weight', '800');
          txt.textContent = a.label;
          arrowLayer.appendChild(circ);
          arrowLayer.appendChild(txt);
        }
      }
    }

    async function attemptMove(fromSq, toSq) {
      const legal = state.game.generateLegalMoves();
      const candidates = legal.filter(m => m.from === fromSq && m.to === toSq);
      if (candidates.length === 0) return false;

      let promo = 0;
      if (candidates.some(c => c.promo !== 0)) {
        const colorChar = state.game.turn === WHITE ? 'w' : 'b';
        const chosen = await askPromotionChoice(colorChar);
        promo = chosen;
      }

      state.selectedSq = -1;
      state.legalFromSelected = [];
      state.onMove({
        from: sqToAlg(fromSq),
        to: sqToAlg(toSq),
        promo
      });
      return true;
    }

    function handleSquareClick(sq) {
      if (!state.interactive) return;

      const p = state.game.board[sq];
      if (state.onPieceInspect && p !== 0 && state.selectedSq === -1) {
        state.onPieceInspect(sqToAlg(sq));
      }

      if (state.selectedSq !== -1) {
        if (state.selectedSq === sq) {
          state.selectedSq = -1;
          state.legalFromSelected = [];
          render();
          return;
        }
        if (state.legalFromSelected.some(m => m.to === sq)) {
          attemptMove(state.selectedSq, sq);
          return;
        }
      }

      if (p !== 0 && (p > 0 ? WHITE : BLACK) === state.game.turn) {
        state.selectedSq = sq;
        state.legalFromSelected = state.game.generateLegalMoves().filter(m => m.from === sq);
        render();
      } else {
        state.selectedSq = -1;
        state.legalFromSelected = [];
        render();
      }
    }

    // Drag & Drop support
    let dragFromSq = -1;

    function render() {
      gridEl.innerHTML = '';
      const checkKingSq = state.game.inCheck(state.game.turn)
        ? state.game.findKing(state.game.turn)
        : -1;
      const legalTargets = new Set(state.legalFromSelected.map(m => m.to));
      const hlMap = new Map();
      if (Array.isArray(state.highlights)) {
        for (const h of state.highlights) hlMap.set(h.sq, h.color);
      }

      for (let vr = 0; vr < 8; vr++) {
        for (let vc = 0; vc < 8; vc++) {
          const r = state.flipped ? 7 - vr : vr;
          const c = state.flipped ? 7 - vc : vc;
          const sq = r * 8 + c;
          const alg = sqToAlg(sq);
          const isLight = ((r + c) & 1) === 0;

          const sqEl = document.createElement('div');
          sqEl.className = `sq ${isLight ? 'sq-light' : 'sq-dark'}`;
          sqEl.dataset.sq = sq;
          sqEl.dataset.alg = alg;

          if (state.lastMove && (state.lastMove.fromAlg === alg || state.lastMove.toAlg === alg)) {
            sqEl.classList.add('sq-last');
          }
          if (state.selectedSq === sq) sqEl.classList.add('sq-selected');
          if (checkKingSq === sq) sqEl.classList.add('sq-check');
          if (state.inspectedSq === alg) sqEl.classList.add('sq-inspected');
          if (state.hintSq === alg) sqEl.classList.add('sq-hint');
          if (hlMap.has(alg)) sqEl.classList.add(`sq-hl-${hlMap.get(alg)}`);

          // Coordinates on left edge & bottom edge
          if (vc === 0) {
            const rankLbl = document.createElement('span');
            rankLbl.className = 'coord-rank';
            rankLbl.textContent = '87654321'[r];
            sqEl.appendChild(rankLbl);
          }
          if (vr === 7) {
            const fileLbl = document.createElement('span');
            fileLbl.className = 'coord-file';
            fileLbl.textContent = 'abcdefgh'[c];
            sqEl.appendChild(fileLbl);
          }

          const p = state.game.board[sq];
          if (p !== 0) {
            const code = pieceCode(p);
            const pWrap = document.createElement('div');
            pWrap.className = 'piece-wrap';
            pWrap.draggable = state.interactive && ((p > 0 ? WHITE : BLACK) === state.game.turn);
            pWrap.innerHTML = PIECE_SVGS[code];

            pWrap.addEventListener('dragstart', e => {
              if (!state.interactive || (p > 0 ? WHITE : BLACK) !== state.game.turn) {
                e.preventDefault();
                return;
              }
              dragFromSq = sq;
              state.selectedSq = sq;
              state.legalFromSelected = state.game.generateLegalMoves().filter(m => m.from === sq);
              if (e.dataTransfer) {
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', String(sq));
              }
            });
            sqEl.appendChild(pWrap);
          }

          if (legalTargets.has(sq)) {
            const ind = document.createElement('div');
            ind.className = p !== 0 ? 'legal-capture' : 'legal-dot';
            sqEl.appendChild(ind);
          }

          sqEl.addEventListener('dragover', e => {
            if (dragFromSq !== -1) e.preventDefault();
          });

          sqEl.addEventListener('drop', async e => {
            e.preventDefault();
            const from = dragFromSq;
            dragFromSq = -1;
            if (from !== -1 && from !== sq) {
              const moved = await attemptMove(from, sq);
              if (!moved) {
                state.selectedSq = -1;
                state.legalFromSelected = [];
                render();
              }
            }
          });

          sqEl.addEventListener('click', () => handleSquareClick(sq));
          gridEl.appendChild(sqEl);
        }
      }

      renderArrows();
    }

    return {
      setPosition(fen, lastMove = null, arrows = [], highlights = []) {
        state.game.loadFen(fen);
        state.selectedSq = -1;
        state.legalFromSelected = [];
        state.lastMove = lastMove;
        state.arrows = arrows || [];
        state.highlights = highlights || [];
        state.hintSq = null;
        render();
      },
      setGame(gameInstance, lastMove = null, arrows = [], highlights = []) {
        state.game = gameInstance.clone();
        state.selectedSq = -1;
        state.legalFromSelected = [];
        state.lastMove = lastMove;
        state.arrows = arrows || [];
        state.highlights = highlights || [];
        state.hintSq = null;
        render();
      },
      setArrows(arrows) {
        state.arrows = arrows || [];
        renderArrows();
      },
      setShowArrows(val) {
        state.showArrows = !!val;
        renderArrows();
      },
      setFlipped(val) {
        state.flipped = !!val;
        render();
      },
      isFlipped() {
        return state.flipped;
      },
      setInspectedSq(alg) {
        state.inspectedSq = alg;
        render();
      },
      setHintSq(alg) {
        state.hintSq = alg;
        render();
      },
      setInteractive(val) {
        state.interactive = !!val;
      },
      render
    };
  }

  // =========================================================================
  // HELPER: EVAL BAR + PIECE INSPECTOR RENDERER
  // =========================================================================
  function parseEvalToCp(evalStr, fallbackGame) {
    if (evalStr) {
      if (evalStr.includes('+M')) return 2000;
      if (evalStr.includes('-M')) return -2000;
      const num = parseFloat(evalStr);
      if (!Number.isNaN(num)) return Math.round(num * 100);
    }
    if (fallbackGame) {
      const staticCp = global.ChessAIModule.evaluate(fallbackGame);
      return fallbackGame.turn === WHITE ? staticCp : -staticCp;
    }
    return 20;
  }

  function updateEvalBar(fillEl, textEl, whiteCp, labelOverride = null) {
    // Sigmoid clamp [-800..+800] into [6%..94%]
    const clamped = Math.max(-800, Math.min(800, whiteCp));
    const pct = 50 + (clamped / 800) * 44;
    fillEl.style.height = `${pct.toFixed(1)}%`;
    textEl.textContent = labelOverride || ChessAdvisor.formatEval(whiteCp);
    textEl.style.color = pct < 22 ? '#f8fafc' : '#0f172a';
  }

  function renderPieceRolesPanel(game, rolesGridEl, detailEl, boardWidget, baseArrows, customPieceGoals = null) {
    const roles = ChessAdvisor.analyzePieceRoles(game);
    rolesGridEl.innerHTML = '';

    // Merge curated goals if matching square/piece
    roles.forEach(r => {
      if (customPieceGoals && customPieceGoals[r.sq]) {
        r.summary = customPieceGoals[r.sq] + ' ' + r.summary;
      }
      const btn = document.createElement('button');
      btn.className = `piece-role-chip ${r.isHanging ? 'hanging' : ''}`;
      btn.textContent = `${r.color === 'w' ? '⬜' : '⬛'} ${r.name}`;
      btn.title = r.label;

      const activate = () => {
        rolesGridEl.querySelectorAll('.piece-role-chip').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        detailEl.innerHTML = `<strong>${r.label} (${r.color === 'w' ? 'Trắng' : 'Đen'}):</strong> ${r.summary}`;
        boardWidget.setInspectedSq(r.sq);
        const mergedArrows = [...(baseArrows || []), ...r.arrows];
        boardWidget.setArrows(mergedArrows);
      };

      btn.addEventListener('click', activate);
      btn.addEventListener('mouseenter', activate);
      rolesGridEl.appendChild(btn);
    });

    if (roles.length === 0) {
      detailEl.textContent = 'Không có quân nặng/nhẹ nào trên bàn cờ.';
    }
  }

  function playMoveSound(moveRes, game) {
    if (!moveRes) return;
    if (game.inCheck(game.turn)) SoundFX.play('check');
    else if (moveRes.capturedPiece) SoundFX.play('capture');
    else SoundFX.play('move');
  }

  // =========================================================================
  // VIEW SWITCHING
  // =========================================================================
  function switchView(viewId) {
    document.querySelectorAll('.tab-btn').forEach(b => {
      const active = b.dataset.view === viewId;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.view-section').forEach(s => {
      s.classList.toggle('active', s.id === `view-${viewId}`);
    });
  }

  // =========================================================================
  // VIEW 1: CURRICULUM EXPLORER
  // =========================================================================
  const curriculumFilter = { color: 'all', category: 'all', search: '' };

  function renderCurriculum() {
    const grid = document.getElementById('openings-grid');
    grid.innerHTML = '';

    const q = curriculumFilter.search.trim().toLowerCase();
    const filtered = DB.openings.filter(op => {
      if (curriculumFilter.color !== 'all' && op.color !== curriculumFilter.color) return false;
      if (curriculumFilter.category === 'italian_pro') {
        if (!op.isItalianPro) return false;
      } else if (curriculumFilter.category !== 'all' && op.category !== curriculumFilter.category) {
        return false;
      }
      if (q) {
        const hay = `${op.name} ${op.englishName} ${op.eco} ${op.summary}`.toLowerCase();
        const nodeMatch = op.nodes.some(n => (n.title || '').toLowerCase().includes(q) || (n.intent || '').toLowerCase().includes(q));
        if (!hay.includes(q) && !nodeMatch) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="pedagogy-card">Không tìm thấy khai cuộc nào phù hợp bộ lọc.</div>`;
      return;
    }

    filtered.forEach(op => {
      const card = document.createElement('div');
      card.className = `opening-card ${op.isItalianPro ? 'italian-pro' : ''}`;

      const sideText = op.color === 'w' ? '⬜ Cầm Trắng' : '⬛ Cầm Đen';
      const sideCls = op.color === 'w' ? 'op-side-w' : 'op-side-b';
      const proBadge = op.isItalianPro ? '<span class="badge badge-trap">🇮🇹 S-Rank Ý</span>' : '';

      card.innerHTML = `
        <div class="op-card-top">
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="op-side-pill ${sideCls}">${sideText}</span>
            ${proBadge}
          </div>
          <span class="op-eco">ECO: ${op.eco} • ${op.eloRange}</span>
        </div>
        <h3>${op.name}</h3>
        <div class="op-eng">${op.englishName}</div>
        <p class="op-desc">${op.summary}</p>
        <div class="op-stats-row">
          <span class="op-stat-chip">🌳 ${op.nodeCount} nước lý thuyết</span>
          <span class="op-stat-chip">⚡ ${op.trapCount} đòn bẫy</span>
          <span class="op-stat-chip">❌ ${op.blunderCount} lỗi phạt</span>
        </div>
        <div class="op-card-actions">
          <button class="btn btn-primary btn-sm act-study">🎓 Học Lý Thuyết</button>
          <button class="btn btn-outline btn-sm act-drill">⚡ Luyện Nhớ</button>
        </div>
      `;

      card.querySelector('.act-study').onclick = () => {
        Study.loadOpening(op.id);
        switchView('study');
      };
      card.querySelector('.act-drill').onclick = () => {
        Practice.startDrillForOpening(op.id);
        switchView('practice');
      };

      grid.appendChild(card);
    });
  }

  // =========================================================================
  // VIEW 2: INTERACTIVE STUDY LAB
  // =========================================================================
  const Study = {
    opening: null,
    currentNode: null,
    offbookGame: null,
    offbookMoves: [],
    inspectMode: false,
    treeFilter: 'all',
    treeSearch: '',
    board: null,

    init() {
      this.board = createBoardWidget(document.getElementById('study-board'), {
        onMove: mv => this.handleBoardMove(mv),
        onPieceInspect: alg => {
          if (this.inspectMode) {
            const chip = Array.from(document.querySelectorAll('#study-piece-roles .piece-role-chip'))
              .find(el => el.textContent.includes(alg));
            if (chip) chip.click();
          }
        }
      });

      const select = document.getElementById('study-opening-select');
      select.innerHTML = '';
      DB.openings.forEach(op => {
        const opt = document.createElement('option');
        opt.value = op.id;
        opt.textContent = `${op.color === 'w' ? '⬜' : '⬛'} ${op.name}`;
        select.appendChild(opt);
      });
      select.addEventListener('change', () => this.loadOpening(select.value));

      // Left panel sub-tabs
      document.querySelectorAll('[data-lefttab]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-lefttab]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          document.getElementById('lefttab-tree').classList.toggle('active', btn.dataset.lefttab === 'tree');
          document.getElementById('lefttab-overview').classList.toggle('active', btn.dataset.lefttab === 'overview');
        });
      });

      // Transport buttons
      document.getElementById('study-btn-first').onclick = () => {
        if (this.opening) this.selectNode(this.opening.rootNode);
      };
      document.getElementById('study-btn-prev').onclick = () => this.stepBack();
      document.getElementById('study-btn-next').onclick = () => this.stepForward();
      document.getElementById('study-btn-last').onclick = () => this.stepEnd();
      document.getElementById('study-btn-flip').onclick = () => {
        this.board.setFlipped(!this.board.isFlipped());
        this.updateSideLabels();
      };
      document.getElementById('study-btn-arrows').onclick = e => {
        const next = !e.currentTarget.classList.contains('active');
        e.currentTarget.classList.toggle('active', next);
        this.board.setShowArrows(next);
      };
      document.getElementById('study-btn-inspect').onclick = e => {
        this.inspectMode = !this.inspectMode;
        e.currentTarget.classList.toggle('active', this.inspectMode);
        if (!this.inspectMode) {
          this.board.setInspectedSq(null);
          this.refreshArrows();
        } else {
          const firstChip = document.querySelector('#study-piece-roles .piece-role-chip');
          if (firstChip) firstChip.click();
        }
      };
      document.getElementById('study-return-book-btn').onclick = () => {
        this.offbookGame = null;
        this.offbookMoves = [];
        this.selectNode(this.currentNode);
      };
      document.getElementById('study-btn-deviate').onclick = () => {
        const activeGame = this.offbookGame ? this.offbookGame.clone() : new ChessGame(this.currentNode.fen);
        const path = DB.getPathToNode(this.currentNode.id).filter(n => n.san).map(n => n.san);
        const allMoves = [...path, ...this.offbookMoves];
        Deviate.loadFromExternal(activeGame, allMoves, this.opening.color === 'b');
        switchView('deviate');
      };

      // Keyboard navigation in Study Lab
      document.addEventListener('keydown', e => {
        if (!document.getElementById('view-study').classList.contains('active')) return;
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); this.stepBack(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); this.stepForward(); }
      });

      // Tree search & tag filter controls
      const treeSearchEl = document.getElementById('study-tree-search');
      if (treeSearchEl) {
        treeSearchEl.addEventListener('input', e => {
          this.treeSearch = e.target.value;
          if (this.opening) this.renderVariationTree();
        });
      }
      document.querySelectorAll('#study-tree-filters .mini-filter').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#study-tree-filters .mini-filter').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.treeFilter = btn.dataset.tfilter;
          if (this.opening) this.renderVariationTree();
        });
      });

      if (DB.openings.length > 0) this.loadOpening(DB.openings[0].id);
    },

    loadOpening(openingId) {
      const op = DB.openingsById.get(openingId);
      if (!op) return;
      this.opening = op;
      this.offbookGame = null;
      this.offbookMoves = [];
      document.getElementById('study-opening-select').value = op.id;

      // Badges & overview
      const badgesEl = document.getElementById('study-opening-badges');
      badgesEl.innerHTML = `
        <span class="badge ${op.color === 'w' ? 'badge-neutral' : 'badge-solid'}">${op.color === 'w' ? 'Cầm Trắng' : 'Cầm Đen'}</span>
        <span class="badge badge-sideline">${op.eco}</span>
        <span class="badge badge-trap">${op.eloRange}</span>
      `;
      document.getElementById('study-opening-eco').textContent = `ECO ${op.eco}`;

      const goalsEl = document.getElementById('study-core-goals');
      goalsEl.innerHTML = (op.coreGoals || []).map(g => `<li>${g}</li>`).join('');

      const bpEl = document.getElementById('study-piece-blueprint');
      const bpEntries = op.pieceBlueprint ? Object.entries(op.pieceBlueprint) : [];
      bpEl.innerHTML = bpEntries.length > 0
        ? bpEntries.map(([k, v]) => `<div class="bp-item"><strong>${k}</strong><span>${v}</span></div>`).join('')
        : '<span class="muted-small">Xem phần "Mục tiêu từng quân cờ" bên phải khi duyệt từng nước.</span>';

      this.board.setFlipped(op.color === 'b');
      this.updateSideLabels();
      this.renderVariationTree();

      // Jump to first meaningful milestone (or root + setupMoves)
      const mainPath = DB.getMainlinePath(op.id);
      const jumpNode = mainPath.find(n => n.title && n.ply > 0) || mainPath[Math.min(mainPath.length - 1, 3)] || op.rootNode;
      this.selectNode(jumpNode);
    },

    updateSideLabels() {
      const flipped = this.board.isFlipped();
      const youWhite = !flipped;
      document.getElementById('study-top-label').textContent = youWhite ? 'Đen' : 'Trắng';
      document.getElementById('study-bottom-label').textContent = youWhite ? 'Trắng' : 'Đen';
      document.querySelector('#study-top-strip .side-badge').className = `side-badge ${youWhite ? 'black-dot' : 'white-dot'}`;
      document.querySelector('#study-bottom-strip .side-badge').className = `side-badge ${youWhite ? 'white-dot' : 'black-dot'}`;
    },

    renderVariationTree() {
      const container = document.getElementById('study-tree-container');
      container.innerHTML = '';

      const q = (this.treeSearch || '').trim().toLowerCase();
      const tf = this.treeFilter || 'all';
      const isFiltered = q.length > 0 || tf !== 'all';

      const matchesNode = node => {
        if (node.ply === 0) return false;
        if (tf === 'trap' && node.tag !== 'trap') return false;
        if (tf === 'blunder' && node.tag !== 'blunder') return false;
        if (tf === 'milestone' && !node.title) return false;
        if (q) {
          const hay = `${node.moveNumber}${node.side === 'w' ? '.' : '...'}${node.san} ${node.san} ${node.title || ''} ${node.intent || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      };

      let shownCount = 0;
      const walk = (node, depth) => {
        if (node.ply > 0 && (!isFiltered || matchesNode(node))) {
          shownCount++;
          const row = document.createElement('div');
          row.className = 'tree-row';
          row.dataset.nodeId = node.id;
          row.style.paddingLeft = `${8 + (isFiltered ? 0 : Math.min(depth, 7) * 12)}px`;

          const prefix = node.side === 'w' ? `${node.moveNumber}.` : `${node.moveNumber}...`;
          row.innerHTML = `
            <span class="dot dot-${node.tag}"></span>
            <span class="tree-san">${prefix}${node.san}</span>
            ${node.title ? `<span class="tree-title" title="${node.title}">${node.title}</span>` : ''}
          `;
          row.onclick = () => {
            this.offbookGame = null;
            this.offbookMoves = [];
            this.selectNode(node);
          };
          container.appendChild(row);
        }
        for (const ch of node.children) walk(ch, depth + (node.children.length > 1 ? 1 : 0));
      };

      walk(this.opening.rootNode, 0);
      if (isFiltered && shownCount === 0) {
        container.innerHTML = '<div class="muted-small">Không có biến nào khớp bộ lọc trong bài này.</div>';
      } else if (this.currentNode) {
        const activeRow = container.querySelector(`[data-node-id="${this.currentNode.id}"]`);
        if (activeRow) activeRow.classList.add('active');
      }
    },

    getNodeArrows(node) {
      const arrows = [...(node.arrows || [])];
      if (arrows.length === 0 && node.fromAlg && node.toAlg) {
        const col = node.tag === 'blunder' ? 'red' : node.tag === 'trap' ? 'gold' : 'green';
        arrows.push({ from: node.fromAlg, to: node.toAlg, color: col });
      }
      return arrows;
    },

    refreshArrows() {
      if (this.offbookGame) return;
      this.board.setArrows(this.getNodeArrows(this.currentNode));
    },

    selectNode(node) {
      this.currentNode = node;
      this.offbookGame = null;
      this.offbookMoves = [];
      document.getElementById('study-offbook-banner').classList.add('hidden');

      const g = new ChessGame(node.fen);
      const lastMove = node.fromAlg ? { fromAlg: node.fromAlg, toAlg: node.toAlg } : null;
      const arrows = this.getNodeArrows(node);
      this.board.setGame(g, lastMove, arrows, node.highlights || []);
      this.board.setInspectedSq(null);

      // Highlight tree row
      document.querySelectorAll('#study-tree-container .tree-row').forEach(r => {
        const act = r.dataset.nodeId === node.id;
        r.classList.toggle('active', act);
        if (act) r.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });

      // Turn indicator & Eval bar
      document.getElementById('study-turn-indicator').textContent = g.turn === WHITE ? 'Lượt Trắng' : 'Lượt Đen';
      const evalCp = parseEvalToCp(node.eval, g);
      updateEvalBar(document.getElementById('study-eval-fill'), document.getElementById('study-eval-text'), evalCp, node.eval || null);

      // Move Breadcrumb Line
      const path = DB.getPathToNode(node.id);
      const lineEl = document.getElementById('study-move-line');
      lineEl.innerHTML = path.filter(n => n.ply > 0).map(n => {
        const num = n.side === 'w' ? `${n.moveNumber}.` : (n === path[1] ? `${n.moveNumber}...` : '');
        const cls = n.id === node.id ? 'move-pill-inline current' : 'move-pill-inline';
        return `<span class="${cls}" data-nid="${n.id}">${num}${n.san}</span>`;
      }).join(' ') || 'Thế cờ xuất phát';
      lineEl.querySelectorAll('.move-pill-inline').forEach(sp => {
        sp.onclick = () => this.selectNode(DB.nodeById.get(sp.dataset.nid));
      });

      // Right card content
      const tagInfo = TAG_META[node.tag] || TAG_META.best;
      document.getElementById('study-node-move').textContent = node.san
        ? `${node.moveNumber}${node.side === 'w' ? '.' : '...'}${node.san}`
        : 'Khởi đầu';
      const tagBadge = document.getElementById('study-node-tag');
      tagBadge.textContent = tagInfo.label;
      tagBadge.className = `badge ${tagInfo.badgeClass}`;
      document.getElementById('study-node-eval').textContent = node.eval || ChessAdvisor.formatEval(evalCp);
      document.getElementById('study-node-title').textContent = node.title || (node.san ? `Nước đi ${node.san}` : this.opening.name);

      document.getElementById('study-node-intent').textContent = node.intent
        || 'Phát triển quân hợp lý theo nguyên tắc kiểm soát trung tâm và chuẩn bị nhập thành.';
      document.getElementById('study-node-plan').textContent = node.plan
        || (node.children.length > 0
          ? `Tiếp theo hướng về phương án ${node.children[0].san}. Nếu đối phương đánh chắc chắn không mắc lỗi, tập trung hoàn thiện phát triển Xe và tìm đòn phá tốt trung tâm.`
          : 'Kết thúc phần lý thuyết nhánh này — chuyển sang trung cuộc với kế hoạch đẩy tốt phá cấu trúc và phối hợp Xe Hậu tấn công.');

      // Piece roles
      renderPieceRolesPanel(
        g,
        document.getElementById('study-piece-roles'),
        document.getElementById('study-piece-detail'),
        this.board,
        arrows,
        node.pieceGoals
      );

      // Next Branches
      const brEl = document.getElementById('study-branches-list');
      brEl.innerHTML = '';
      if (node.children.length === 0) {
        brEl.innerHTML = `<div class="muted-small">Đây là cuối nhánh lý thuyết. Bấm <strong>"🧪 Thử nước lạ từ đây"</strong> để đấu tiếp với Máy!</div>`;
      } else {
        node.children.forEach(ch => {
          const btn = document.createElement('button');
          btn.className = 'branch-btn';
          const cMeta = TAG_META[ch.tag] || TAG_META.best;
          const prefix = ch.side === 'w' ? `${ch.moveNumber}.` : `${ch.moveNumber}...`;
          btn.innerHTML = `
            <div class="branch-top">
              <span class="branch-san">${prefix}${ch.san} ${ch.title ? '— ' + ch.title : ''}</span>
              <span class="badge ${cMeta.badgeClass}">${cMeta.label}</span>
            </div>
            ${ch.intent ? `<div class="branch-desc">${ch.intent}</div>` : ''}
          `;
          btn.onclick = () => this.selectNode(ch);
          brEl.appendChild(btn);
        });
      }
    },

    stepBack() {
      if (this.offbookGame) {
        this.offbookGame = null;
        this.offbookMoves = [];
        this.selectNode(this.currentNode);
        return;
      }
      if (this.currentNode && this.currentNode.parentId) {
        this.selectNode(DB.nodeById.get(this.currentNode.parentId));
      }
    },

    stepForward() {
      if (this.offbookGame) return;
      if (this.currentNode && this.currentNode.children.length > 0) {
        const next = this.currentNode.children.find(c => c.tag === 'best') || this.currentNode.children[0];
        this.selectNode(next);
      }
    },

    stepEnd() {
      if (!this.currentNode) return;
      let cur = this.currentNode;
      while (cur.children && cur.children.length > 0) {
        cur = cur.children.find(c => c.tag === 'best') || cur.children[0];
      }
      this.selectNode(cur);
    },

    handleBoardMove(moveInput) {
      const g = this.offbookGame ? this.offbookGame.clone() : new ChessGame(this.currentNode.fen);
      const res = g.makeMove(moveInput);
      if (!res) return;
      playMoveSound(res, g);

      // Check if matches a known child in current Study tree
      if (!this.offbookGame && this.currentNode) {
        const matchedChild = this.currentNode.children.find(c => c.uci === res.uci || c.san === res.san);
        if (matchedChild) {
          this.selectNode(matchedChild);
          return;
        }
      }

      // Check transposition in entire DB
      const bookHit = DB.lookupPosition(g.getSimpleFen(), this.opening.id);
      if (bookHit && bookHit.opening.id === this.opening.id && !this.offbookGame) {
        this.selectNode(bookHit.node);
        return;
      }

      // Off-book experimental move inside Study Lab!
      this.offbookGame = g;
      this.offbookMoves.push(res.san);
      const advice = ChessAdvisor.analyzeDeviation(g, aiEngine, res, bookHit);

      this.board.setGame(g, { fromAlg: res.fromAlg, toAlg: res.toAlg }, advice.arrows);
      updateEvalBar(document.getElementById('study-eval-fill'), document.getElementById('study-eval-text'), advice.evalCp);
      document.getElementById('study-turn-indicator').textContent = g.turn === WHITE ? 'Lượt Trắng' : 'Lượt Đen';

      const banner = document.getElementById('study-offbook-banner');
      banner.classList.remove('hidden');
      document.getElementById('study-offbook-summary').innerHTML = `<strong>${advice.headline}</strong><br>${advice.opponentAnalysis}`;
      document.getElementById('study-offbook-goal').textContent = advice.goalShift;

      const candsEl = document.getElementById('study-offbook-cands');
      candsEl.innerHTML = '';
      advice.candidates.forEach(c => {
        const b = document.createElement('button');
        b.className = 'cand-btn';
        b.innerHTML = `
          <div class="branch-top">
            <span class="branch-san">${c.san}</span>
            <span class="badge badge-${c.badgeType}">${c.roleTag} (${c.evalStr})</span>
          </div>
          <div class="branch-desc">Dự kiến: ${c.pvStr}</div>
        `;
        b.onclick = () => this.handleBoardMove(c.san);
        candsEl.appendChild(b);
      });

      renderPieceRolesPanel(
        g,
        document.getElementById('study-piece-roles'),
        document.getElementById('study-piece-detail'),
        this.board,
        advice.arrows
      );
    }
  };

  // =========================================================================
  // VIEW 3: DEVIATE LAB & PLAY AGAINST ENGINE
  // =========================================================================
  const Deviate = {
    game: new ChessGame(),
    moveHistory: [], // [{ san, fromAlg, toAlg, fen }]
    mode: 'sandbox',
    elo: 1600,
    aiBusy: false,
    board: null,

    init() {
      this.board = createBoardWidget(document.getElementById('dev-board'), {
        onMove: mv => this.handlePlayerMove(mv)
      });

      const loadSel = document.getElementById('dev-load-opening');
      loadSel.innerHTML = '';
      DB.openings.forEach(op => {
        const opt = document.createElement('option');
        opt.value = op.id;
        opt.textContent = `${op.color === 'w' ? '⬜' : '⬛'} ${op.name}`;
        loadSel.appendChild(opt);
      });

      document.getElementById('dev-mode-select').addEventListener('change', e => {
        this.mode = e.target.value;
        this.board.setFlipped(this.mode === 'play_b');
        this.updateSideLabels();
        this.maybeTriggerAiTurn();
      });

      document.getElementById('dev-elo-select').addEventListener('change', e => {
        this.elo = parseInt(e.target.value, 10) || 1600;
      });

      document.getElementById('dev-load-btn').onclick = () => {
        const op = DB.openingsById.get(loadSel.value);
        if (!op) return;
        const path = DB.getMainlinePath(op.id).filter(n => n.ply > 0).slice(0, 6);
        const g = new ChessGame(op.startFen || START_FEN);
        const sans = [];
        for (const n of path) {
          if (g.makeMove(n.san)) sans.push(n.san);
        }
        this.loadFromExternal(g, sans, op.color === 'b');
      };

      document.getElementById('dev-btn-undo').onclick = () => this.undo();
      document.getElementById('dev-btn-reset').onclick = () => this.reset();
      document.getElementById('dev-btn-flip').onclick = () => {
        this.board.setFlipped(!this.board.isFlipped());
        this.updateSideLabels();
      };
      document.getElementById('dev-btn-arrows').onclick = e => {
        const next = !e.currentTarget.classList.contains('active');
        e.currentTarget.classList.toggle('active', next);
        this.board.setShowArrows(next);
      };
      document.getElementById('dev-btn-ai-move').onclick = () => this.executeAiMove(true);

      this.refreshUI();
    },

    updateSideLabels() {
      const flipped = this.board.isFlipped();
      const topIsBlack = !flipped;
      document.getElementById('dev-top-label').textContent = topIsBlack
        ? (this.mode === 'play_w' ? `Máy Đen (${this.elo} Elo)` : 'Đen')
        : (this.mode === 'play_b' ? `Máy Trắng (${this.elo} Elo)` : 'Trắng');
      document.getElementById('dev-bottom-label').textContent = topIsBlack ? 'Trắng' : 'Đen';
      document.getElementById('dev-top-dot').className = `side-badge ${topIsBlack ? 'black-dot' : 'white-dot'}`;
      document.getElementById('dev-bottom-dot').className = `side-badge ${topIsBlack ? 'white-dot' : 'black-dot'}`;
    },

    loadFromExternal(gameInstance, sanList, flipBoard) {
      this.game = new ChessGame(START_FEN);
      this.moveHistory = [];
      for (const san of sanList) {
        const res = this.game.makeMove(san);
        if (res) {
          this.moveHistory.push({
            san: res.san,
            fromAlg: res.fromAlg,
            toAlg: res.toAlg,
            fen: this.game.getFen()
          });
        }
      }
      // Fallback if custom starting FEN was used
      if (this.game.getSimpleFen() !== gameInstance.getSimpleFen()) {
        this.game = gameInstance.clone();
        this.moveHistory = [];
      }
      this.board.setFlipped(!!flipBoard);
      this.updateSideLabels();
      this.refreshUI();
      this.maybeTriggerAiTurn();
    },

    reset() {
      this.game = new ChessGame();
      this.moveHistory = [];
      this.aiBusy = false;
      document.getElementById('dev-thinking').classList.add('hidden');
      this.refreshUI();
      this.maybeTriggerAiTurn();
    },

    undo() {
      if (this.aiBusy || this.moveHistory.length === 0) return;
      const steps = this.mode === 'sandbox' ? 1 : (this.moveHistory.length >= 2 ? 2 : 1);
      for (let i = 0; i < steps; i++) {
        this.game.undoMove();
        this.moveHistory.pop();
      }
      this.refreshUI();
    },

    handlePlayerMove(moveInput) {
      if (this.aiBusy) return;
      if (this.mode === 'play_w' && this.game.turn !== WHITE) return;
      if (this.mode === 'play_b' && this.game.turn !== BLACK) return;

      const res = this.game.makeMove(moveInput);
      if (!res) return;
      playMoveSound(res, this.game);
      this.moveHistory.push({
        san: res.san,
        fromAlg: res.fromAlg,
        toAlg: res.toAlg,
        fen: this.game.getFen()
      });
      this.refreshUI();
      this.maybeTriggerAiTurn();
    },

    maybeTriggerAiTurn() {
      const status = this.game.getGameStatus();
      if (status.isGameOver) return;
      if ((this.mode === 'play_w' && this.game.turn === BLACK) ||
          (this.mode === 'play_b' && this.game.turn === WHITE)) {
        this.executeAiMove(false);
      }
    },

    executeAiMove(forceEvenInSandbox) {
      if (this.aiBusy) return;
      const status = this.game.getGameStatus();
      if (status.isGameOver) return;
      if (!forceEvenInSandbox && this.mode === 'sandbox') return;

      this.aiBusy = true;
      document.getElementById('dev-thinking').classList.remove('hidden');

      setTimeout(() => {
        // Check if AI has a book move when Elo >= 1500
        let chosenSan = null;
        if (this.elo >= 1500) {
          const hit = DB.lookupPosition(this.game.getSimpleFen());
          if (hit && hit.node.children && hit.node.children.length > 0) {
            const validBook = hit.node.children.filter(c => c.tag !== 'blunder');
            if (validBook.length > 0) {
              chosenSan = validBook[Math.floor(Math.random() * validBook.length)].san;
            }
          }
        }
        if (!chosenSan) {
          const pick = aiEngine.pickMoveForElo(this.game, this.elo);
          if (pick) chosenSan = pick.san;
        }

        if (chosenSan) {
          const res = this.game.makeMove(chosenSan);
          if (res) {
            playMoveSound(res, this.game);
            this.moveHistory.push({
              san: res.san,
              fromAlg: res.fromAlg,
              toAlg: res.toAlg,
              fen: this.game.getFen()
            });
          }
        }

        this.aiBusy = false;
        document.getElementById('dev-thinking').classList.add('hidden');
        this.refreshUI();
      }, 40);
    },

    refreshUI() {
      const last = this.moveHistory.length > 0 ? this.moveHistory[this.moveHistory.length - 1] : null;
      const status = this.game.getGameStatus();

      // Render history
      const histEl = document.getElementById('dev-move-history');
      if (this.moveHistory.length === 0) {
        histEl.innerHTML = '<span class="muted-small">Chưa có nước đi nào.</span>';
      } else {
        let html = '';
        for (let i = 0; i < this.moveHistory.length; i += 2) {
          const num = Math.floor(i / 2) + 1;
          const w = this.moveHistory[i];
          const b = this.moveHistory[i + 1];
          html += `<span><strong>${num}.</strong> ${w.san} ${b ? b.san : ''}</span> `;
        }
        histEl.innerHTML = html;
        histEl.scrollTop = histEl.scrollHeight;
      }

      document.getElementById('dev-turn-indicator').textContent = status.isGameOver
        ? status.reason
        : (this.game.turn === WHITE ? 'Lượt Trắng' : 'Lượt Đen');

      if (status.isGameOver) {
        this.board.setGame(this.game, last ? { fromAlg: last.fromAlg, toAlg: last.toAlg } : null, []);
        document.getElementById('dev-headline').textContent = `🏁 ${status.reason}`;
        document.getElementById('dev-opp-analysis').textContent = status.winner
          ? `${status.winner === 'w' ? 'Trắng' : 'Đen'} giành chiến thắng!`
          : 'Ván cờ kết thúc hòa.';
        document.getElementById('dev-candidates-list').innerHTML = '';
        return;
      }

      this.board.setGame(this.game, last ? { fromAlg: last.fromAlg, toAlg: last.toAlg } : null, []);

      // Run AI advisor asynchronously so board draws immediately
      setTimeout(() => {
        const bookMatch = DB.lookupPosition(this.game.getSimpleFen());
        const advice = ChessAdvisor.analyzeDeviation(this.game, aiEngine, last, bookMatch);

        this.board.setArrows(advice.arrows);
        updateEvalBar(document.getElementById('dev-eval-fill'), document.getElementById('dev-eval-text'), advice.evalCp);
        document.getElementById('dev-adv-eval').textContent = ChessAdvisor.formatEval(advice.evalCp);

        const badge = document.getElementById('dev-book-badge');
        if (advice.status === 'start') {
          badge.textContent = 'Khởi đầu';
          badge.className = 'badge badge-neutral';
        } else if (advice.status === 'in_book' || advice.status === 'transposition') {
          badge.textContent = advice.status === 'transposition' ? 'Chuyển biến giáo án' : 'Trong giáo án';
          badge.className = 'badge badge-best';
        } else if (advice.status === 'off_book_blunder') {
          badge.textContent = 'Ngoài giáo án • Sai lầm';
          badge.className = 'badge badge-blunder';
        } else {
          badge.textContent = 'Ngoài giáo án';
          badge.className = 'badge badge-sideline';
        }

        document.getElementById('dev-headline').textContent = advice.headline;
        document.getElementById('dev-opp-analysis').textContent = advice.opponentAnalysis;
        document.getElementById('dev-goal-shift').textContent = advice.goalShift;

        const candsEl = document.getElementById('dev-candidates-list');
        candsEl.innerHTML = '';
        advice.candidates.forEach(c => {
          const btn = document.createElement('button');
          btn.className = 'cand-btn';
          btn.innerHTML = `
            <div class="branch-top">
              <span class="branch-san">${c.san}</span>
              <span class="badge badge-${c.badgeType}">${c.roleTag} • ${c.evalStr}</span>
            </div>
            <div class="branch-desc">Chuỗi dự kiến: ${c.pvStr}</div>
          `;
          btn.onclick = () => this.handlePlayerMove(c.san);
          candsEl.appendChild(btn);
        });

        renderPieceRolesPanel(
          this.game,
          document.getElementById('dev-piece-roles'),
          document.getElementById('dev-piece-detail'),
          this.board,
          advice.arrows
        );
      }, 20);
    }
  };

  // =========================================================================
  // VIEW 4: PRACTICE (DRILLS & PUZZLES)
  // =========================================================================
  const Practice = {
    // Drill state
    drillBoard: null,
    drillOpening: null,
    drillLine: [], // array of nodes from root
    drillStepIdx: 0,
    drillGame: new ChessGame(),
    drillWrongAttempted: false,

    // Puzzle state
    pzBoard: null,
    filteredPuzzles: [],
    currentPuzzle: null,
    pzGame: new ChessGame(),
    pzStep: 0,
    pzSolved: false,

    init() {
      // Submode switcher
      document.querySelectorAll('[data-pmode]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-pmode]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const mode = btn.dataset.pmode;
          document.getElementById('practice-drill-pane').classList.toggle('hidden', mode !== 'drill');
          document.getElementById('practice-puzzles-pane').classList.toggle('hidden', mode !== 'puzzles');
        });
      });

      // Drill setup
      this.drillBoard = createBoardWidget(document.getElementById('drill-board'), {
        onMove: mv => this.handleDrillMove(mv)
      });
      const dSel = document.getElementById('drill-opening-select');
      dSel.innerHTML = '';
      DB.openings.forEach(op => {
        const opt = document.createElement('option');
        opt.value = op.id;
        opt.textContent = `${op.color === 'w' ? '⬜' : '⬛'} ${op.name}`;
        dSel.appendChild(opt);
      });
      document.getElementById('drill-start-btn').onclick = () => this.startDrillForOpening(dSel.value);
      document.getElementById('drill-skip-btn').onclick = () => this.startDrillForOpening(dSel.value);
      document.getElementById('drill-hint-btn').onclick = () => {
        const targetNode = this.drillLine[this.drillStepIdx];
        if (targetNode) {
          this.drillBoard.setArrows([{ from: targetNode.fromAlg, to: targetNode.toAlg, color: 'gold' }]);
          this.drillBoard.setHintSq(targetNode.fromAlg);
        }
      };

      // Puzzle setup
      this.pzBoard = createBoardWidget(document.getElementById('puzzle-board'), {
        onMove: mv => this.handlePuzzleMove(mv)
      });
      document.getElementById('puzzle-diff-filter').addEventListener('change', () => this.renderPuzzleList());
      document.getElementById('pz-hint-btn').onclick = () => this.showPuzzleHint();
      document.getElementById('pz-retry-btn').onclick = () => {
        if (this.currentPuzzle) this.loadPuzzle(this.currentPuzzle);
      };
      document.getElementById('pz-solution-btn').onclick = () => this.showPuzzleSolution();
      document.getElementById('pz-next-btn').onclick = () => this.nextPuzzle();

      if (DB.openings.length > 0) this.startDrillForOpening(DB.openings[0].id);
      this.renderPuzzleList();
      if (this.filteredPuzzles.length > 0) this.loadPuzzle(this.filteredPuzzles[0]);
    },

    collectLines(op, filterType) {
      const lines = [];
      const playerSide = op.color;

      const dfs = (node, acc) => {
        if (node.ply > 0) {
          // Never force the player to play their OWN blunder when drilling
          if (node.side === playerSide && node.tag === 'blunder') return;
        }
        const nextAcc = [...acc, node];
        if (!node.children || node.children.length === 0) {
          // Must contain at least 2 player moves
          const playerMoves = nextAcc.filter(n => n.ply > 0 && n.side === playerSide);
          if (playerMoves.length === 0) return;
          const hasBlunderOpp = nextAcc.some(n => n.ply > 0 && n.side !== playerSide && n.tag === 'blunder');
          const hasTrap = nextAcc.some(n => n.tag === 'trap');

          if (filterType === 'blunders' && !hasBlunderOpp) return;
          if (filterType === 'main_trap' && hasBlunderOpp && !hasTrap) return;
          lines.push(nextAcc);
          return;
        }

        let branched = false;
        for (const ch of node.children) {
          if (ch.side === playerSide && ch.tag === 'blunder') continue;
          branched = true;
          dfs(ch, nextAcc);
        }
        if (!branched && nextAcc.some(n => n.ply > 0 && n.side === playerSide)) {
          lines.push(nextAcc);
        }
      };

      dfs(op.rootNode, []);
      return lines;
    },

    startDrillForOpening(openingId) {
      const op = DB.openingsById.get(openingId);
      if (!op) return;
      this.drillOpening = op;
      document.getElementById('drill-opening-select').value = op.id;
      const filterType = document.getElementById('drill-filter-select').value;

      let lines = this.collectLines(op, filterType);
      if (lines.length === 0) lines = this.collectLines(op, 'all');
      if (lines.length === 0) return;

      const chosen = lines[Math.floor(Math.random() * lines.length)];
      this.drillLine = chosen;
      this.drillStepIdx = 1; // skip root
      this.drillWrongAttempted = false;
      this.drillGame = new ChessGame(op.startFen || START_FEN);

      const playerIsWhite = op.color === 'w';
      this.drillBoard.setFlipped(!playerIsWhite);
      document.getElementById('drill-top-label').textContent = playerIsWhite ? 'Đen (Giáo án)' : 'Trắng (Giáo án)';
      document.getElementById('drill-bottom-label').textContent = playerIsWhite ? 'Bạn (Trắng)' : 'Bạn (Đen)';
      document.getElementById('drill-top-dot').className = `side-badge ${playerIsWhite ? 'black-dot' : 'white-dot'}`;
      document.getElementById('drill-bottom-dot').className = `side-badge ${playerIsWhite ? 'white-dot' : 'black-dot'}`;

      const leafTitle = [...chosen].reverse().find(n => n.title)?.title || op.name;
      document.getElementById('drill-line-tag').textContent = leafTitle;
      document.getElementById('drill-feedback-title').textContent = `Luyện biến: ${leafTitle}`;
      document.getElementById('drill-feedback-body').textContent = 'Hãy đi nước chính xác theo giáo án trên bàn cờ!';
      document.getElementById('drill-moves-log').textContent = '';

      this.advanceOpponentDrillMoves();
    },

    advanceOpponentDrillMoves() {
      const playerSide = this.drillOpening.color;
      if (this.drillStepIdx >= this.drillLine.length) {
        this.finishDrillLine();
        return;
      }

      const nextNode = this.drillLine[this.drillStepIdx];
      if (nextNode.side !== playerSide) {
        this.drillBoard.setInteractive(false);
        setTimeout(() => {
          const res = this.drillGame.makeMove(nextNode.san);
          if (res) playMoveSound(res, this.drillGame);
          this.drillStepIdx++;
          this.updateDrillBoard(nextNode);
          this.advanceOpponentDrillMoves();
        }, 320);
      } else {
        this.drillBoard.setInteractive(true);
        this.updateDrillBoard(this.drillLine[this.drillStepIdx - 1]);
        document.getElementById('drill-status-pill').textContent = `Lượt bạn (${playerSide === 'w' ? 'Trắng' : 'Đen'})`;
      }
    },

    updateDrillBoard(lastNode) {
      const lm = lastNode && lastNode.fromAlg ? { fromAlg: lastNode.fromAlg, toAlg: lastNode.toAlg } : null;
      this.drillBoard.setGame(this.drillGame, lm, []);
      const played = this.drillLine.slice(1, this.drillStepIdx);
      document.getElementById('drill-moves-log').textContent = played
        .map(n => `${n.side === 'w' ? n.moveNumber + '.' : ''}${n.san}`)
        .join(' ');
    },

    handleDrillMove(moveInput) {
      if (this.drillStepIdx >= this.drillLine.length) return;
      const expected = this.drillLine[this.drillStepIdx];
      const testGame = this.drillGame.clone();
      const res = testGame.makeMove(moveInput);
      if (!res) return;

      Progress.data.drillAttempts++;

      // Accept either exact expected node OR any valid non-blunder sibling in the opening tree!
      const parent = this.drillLine[this.drillStepIdx - 1];
      const siblingMatch = parent && parent.children
        ? parent.children.find(c => c.uci === res.uci && c.tag !== 'blunder')
        : null;

      if (res.uci === expected.uci || siblingMatch) {
        if (siblingMatch && siblingMatch.id !== expected.id) {
          // Dynamically switch drill line tail to the valid sibling the user chose
          const tail = [];
          let cur = siblingMatch;
          while (cur) {
            tail.push(cur);
            cur = cur.children && cur.children.length > 0 ? cur.children[0] : null;
          }
          this.drillLine = [...this.drillLine.slice(0, this.drillStepIdx), ...tail];
        }

        const matchedNode = this.drillLine[this.drillStepIdx];
        this.drillGame.makeMove(res.san);
        playMoveSound(res, this.drillGame);
        Progress.data.drillCorrect++;
        if (!this.drillWrongAttempted) Progress.data.drillStreak++;
        this.drillWrongAttempted = false;
        Progress.save();

        document.getElementById('drill-feedback-title').textContent = `✅ Chính xác: ${matchedNode.san}`;
        document.getElementById('drill-feedback-body').textContent = matchedNode.intent || 'Nước đi chuẩn xác theo lý thuyết!';

        this.drillStepIdx++;
        this.advanceOpponentDrillMoves();
      } else {
        SoundFX.play('error');
        this.drillWrongAttempted = true;
        Progress.data.drillStreak = 0;
        Progress.save();
        document.getElementById('drill-feedback-title').textContent = `❌ Nước ${res.san} chưa đúng giáo án!`;
        document.getElementById('drill-feedback-body').textContent = `Thử lại nhé! Mục tiêu: ${expected.intent || 'Bấm "💡 Gợi ý" nếu bạn quên nước.'}`;
      }
    },

    finishDrillLine() {
      SoundFX.play('success');
      const leaf = this.drillLine[this.drillLine.length - 1];
      Progress.markLineMastered(leaf.id);
      document.getElementById('drill-status-pill').textContent = '🎉 Hoàn thành biến!';
      document.getElementById('drill-feedback-title').textContent = '🏆 Xuất sắc! Bạn đã thuộc trọn vẹn biến này!';
      document.getElementById('drill-feedback-body').textContent =
        (leaf.plan || 'Tiếp tục bấm "Đổi nhánh khác" để luyện các bẫy và phản công tiếp theo!');
      this.updateDrillBoard(leaf);
    },

    // ---- PUZZLES ----
    renderPuzzleList() {
      const diff = document.getElementById('puzzle-diff-filter').value;
      this.filteredPuzzles = DB.puzzles.filter(p => diff === 'all' || String(p.difficulty) === diff);
      document.getElementById('puzzle-count-badge').textContent = this.filteredPuzzles.length;

      const listEl = document.getElementById('puzzle-list');
      listEl.innerHTML = '';
      this.filteredPuzzles.forEach((p, idx) => {
        const solved = Progress.data.solvedPuzzles.includes(p.id);
        const btn = document.createElement('button');
        btn.className = `puzzle-item ${solved ? 'solved' : ''} ${this.currentPuzzle && this.currentPuzzle.id === p.id ? 'active' : ''}`;
        btn.innerHTML = `
          <div>
            <strong>${idx + 1}. ${p.title}</strong>
            <div class="muted-small">${p.openingName}</div>
          </div>
          <span>${solved ? '✅' : '⭐'.repeat(p.difficulty)}</span>
        `;
        btn.onclick = () => this.loadPuzzle(p);
        listEl.appendChild(btn);
      });
    },

    loadPuzzle(pz) {
      this.currentPuzzle = pz;
      this.pzGame = new ChessGame(pz.fen);
      this.pzStep = 0;
      this.pzSolved = false;

      const isWhite = pz.playerSide === 'w';
      this.pzBoard.setFlipped(!isWhite);
      this.pzBoard.setInteractive(true);
      this.pzBoard.setGame(this.pzGame, null, []);

      document.getElementById('pz-top-label').textContent = isWhite ? 'Đen' : 'Trắng';
      document.getElementById('pz-bottom-label').textContent = isWhite ? 'Bạn (Trắng)' : 'Bạn (Đen)';
      document.getElementById('pz-top-dot').className = `side-badge ${isWhite ? 'black-dot' : 'white-dot'}`;
      document.getElementById('pz-bottom-dot').className = `side-badge ${isWhite ? 'white-dot' : 'black-dot'}`;
      document.getElementById('pz-turn-pill').textContent = `Lượt bạn (${isWhite ? 'Trắng' : 'Đen'})`;
      document.getElementById('pz-theme-badge').textContent = pz.theme;
      document.getElementById('pz-opening-name').textContent = pz.openingName;
      document.getElementById('pz-diff-stars').textContent = '⭐'.repeat(pz.difficulty);
      document.getElementById('pz-title').textContent = pz.title;
      document.getElementById('pz-prompt').textContent = pz.prompt;

      document.getElementById('pz-feedback').classList.add('hidden');
      document.getElementById('pz-hint-box').classList.add('hidden');
      this.renderPuzzleList();
    },

    handlePuzzleMove(moveInput) {
      if (this.pzSolved || !this.currentPuzzle) return;
      const expectedSan = this.currentPuzzle.solution[this.pzStep];
      const test = this.pzGame.clone();
      const res = test.makeMove(moveInput);
      if (!res) return;

      const strip = s => s.replace(/[+#]/g, '');
      const isCheckmateNow = test.getGameStatus().isCheckmate;
      const isMatch = strip(res.san) === strip(expectedSan) || isCheckmateNow;

      const fb = document.getElementById('pz-feedback');
      fb.classList.remove('hidden', 'ok', 'bad');

      if (!isMatch) {
        SoundFX.play('error');
        fb.classList.add('bad');
        fb.textContent = `❌ ${res.san} chưa phải đòn trừng phạt mạnh nhất! Thử tìm nước khác nhé.`;
        return;
      }

      const applied = this.pzGame.makeMove(res.san);
      playMoveSound(applied, this.pzGame);
      this.pzBoard.setGame(this.pzGame, { fromAlg: applied.fromAlg, toAlg: applied.toAlg }, []);
      this.pzStep++;

      if (this.pzStep >= this.currentPuzzle.solution.length || isCheckmateNow) {
        this.pzSolved = true;
        this.pzBoard.setInteractive(false);
        SoundFX.play('success');
        Progress.markPuzzleSolved(this.currentPuzzle.id);
        document.getElementById('pz-turn-pill').textContent = '🏆 Hoàn thành!';
        fb.classList.add('ok');
        fb.textContent = `🏆 Tuyệt vời! Lời giải chuẩn xác: ${this.currentPuzzle.solution.join(' ')}`;
        this.renderPuzzleList();
        return;
      }

      fb.classList.add('ok');
      fb.textContent = `✅ Hay lắm (${res.san})! Tìm tiếp nước kết liễu...`;

      // Auto-play opponent's forced reply
      this.pzBoard.setInteractive(false);
      setTimeout(() => {
        const oppSan = this.currentPuzzle.solution[this.pzStep];
        const oppRes = this.pzGame.makeMove(oppSan);
        if (oppRes) {
          playMoveSound(oppRes, this.pzGame);
          this.pzBoard.setGame(this.pzGame, { fromAlg: oppRes.fromAlg, toAlg: oppRes.toAlg }, []);
        }
        this.pzStep++;
        this.pzBoard.setInteractive(true);
      }, 340);
    },

    showPuzzleHint() {
      if (!this.currentPuzzle || this.pzSolved) return;
      const box = document.getElementById('pz-hint-box');
      box.textContent = `💡 Gợi ý: ${this.currentPuzzle.hint}`;
      box.classList.remove('hidden');

      const expectedSan = this.currentPuzzle.solution[this.pzStep];
      const temp = this.pzGame.clone();
      const mv = temp.makeMove(expectedSan);
      if (mv) {
        this.pzBoard.setHintSq(mv.fromAlg);
      }
    },

    showPuzzleSolution() {
      if (!this.currentPuzzle) return;
      const g = new ChessGame(this.currentPuzzle.fen);
      const arrows = [];
      let last = null;
      for (const s of this.currentPuzzle.solution) {
        const res = g.makeMove(s);
        if (res) {
          last = { fromAlg: res.fromAlg, toAlg: res.toAlg };
          arrows.push({ from: res.fromAlg, to: res.toAlg, color: arrows.length % 2 === 0 ? 'green' : 'red' });
        }
      }
      this.pzBoard.setGame(g, last, arrows);
      this.pzSolved = true;
      document.getElementById('pz-turn-pill').textContent = '📖 Đã xem đáp án';
      const fb = document.getElementById('pz-feedback');
      fb.classList.remove('hidden', 'bad');
      fb.classList.add('ok');
      fb.textContent = `📖 Đáp án đầy đủ: ${this.currentPuzzle.solution.join(' ')}`;
    },

    nextPuzzle() {
      if (this.filteredPuzzles.length === 0) return;
      const idx = this.filteredPuzzles.findIndex(p => p.id === (this.currentPuzzle && this.currentPuzzle.id));
      const next = this.filteredPuzzles[(idx + 1) % this.filteredPuzzles.length];
      this.loadPuzzle(next);
    }
  };

  // =========================================================================
  // APP BOOTSTRAP
  // =========================================================================
  function bootstrap() {
    Progress.load();

    if (DB.validationErrors.length > 0) {
      console.error('Opening database validation errors:', DB.validationErrors);
    }
    const totalTheoryNodes = DB.openings.reduce((sum, op) => sum + op.nodeCount, 0);
    const dbSummaryEl = document.getElementById('curriculum-db-summary');
    if (dbSummaryEl) {
      const errBadge = DB.validationErrors.length === 0
        ? '✅ Dữ liệu hợp lệ 100% (0 lỗi)'
        : `⚠️ Phát hiện ${DB.validationErrors.length} lỗi: ${DB.validationErrors[0]}`;
      dbSummaryEl.textContent = `Kho dữ liệu: ${DB.openings.length} bộ khai cuộc • ${totalTheoryNodes} nước lý thuyết • ${DB.puzzles.length} câu đố thực chiến • ${errBadge}`;
    }

    // Apply saved theme & mute
    document.body.className = `theme-${Progress.data.theme || 'emerald'}`;
    document.getElementById('board-theme-select').value = Progress.data.theme || 'emerald';
    document.getElementById('sound-toggle-btn').textContent = Progress.data.muted ? '🔇' : '🔊';

    document.getElementById('board-theme-select').addEventListener('change', e => {
      document.body.className = `theme-${e.target.value}`;
      Progress.data.theme = e.target.value;
      Progress.save();
    });

    document.getElementById('sound-toggle-btn').addEventListener('click', e => {
      Progress.data.muted = !Progress.data.muted;
      SoundFX.muted = Progress.data.muted;
      e.currentTarget.textContent = Progress.data.muted ? '🔇' : '🔊';
      Progress.save();
    });

    // Main tab listeners
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Curriculum filters
    document.querySelectorAll('#color-filter-group .filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#color-filter-group .filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        curriculumFilter.color = chip.dataset.color;
        renderCurriculum();
      });
    });

    document.querySelectorAll('#category-filter-group .filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#category-filter-group .filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        curriculumFilter.category = chip.dataset.cat;
        renderCurriculum();
      });
    });

    document.getElementById('opening-search').addEventListener('input', e => {
      curriculumFilter.search = e.target.value;
      renderCurriculum();
    });

    const italianBtn = document.getElementById('hero-start-italian-pro');
    if (italianBtn) {
      italianBtn.onclick = () => {
        document.querySelectorAll('#category-filter-group .filter-chip').forEach(c => {
          c.classList.toggle('active', c.dataset.cat === 'italian_pro');
        });
        document.querySelectorAll('#color-filter-group .filter-chip').forEach(c => {
          c.classList.toggle('active', c.dataset.color === 'all');
        });
        curriculumFilter.color = 'all';
        curriculumFilter.category = 'italian_pro';
        renderCurriculum();
        document.getElementById('openings-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    }

    document.getElementById('hero-start-white').onclick = () => {
      Study.loadOpening('w-italian');
      switchView('study');
    };
    document.getElementById('hero-start-black').onclick = () => {
      Study.loadOpening('b-sicilian');
      switchView('study');
    };
    document.getElementById('hero-open-deviate').onclick = () => switchView('deviate');

    renderCurriculum();
    Study.init();
    Deviate.init();
    Practice.init();
    updateGlobalProgressUI();
  }

  document.addEventListener('DOMContentLoaded', bootstrap);

  // Expose debug/test handles cleanly
  global.KyDaoApp = { Progress, Study, Deviate, Practice, DB };
})(window);
