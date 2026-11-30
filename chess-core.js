/**
 * chess-core.js — Complete, FIDE-compliant chess engine & rules core
 * Supports FEN, SAN parsing/generation, fast make/unmake for search,
 * attack/pin/hanging analysis, threefold repetition, 50-move & insufficient material.
 */
(function (global) {
  'use strict';

  const WHITE = 1;
  const BLACK = -1;

  const EMPTY = 0;
  const PAWN = 1;
  const KNIGHT = 2;
  const BISHOP = 3;
  const ROOK = 4;
  const QUEEN = 5;
  const KING = 6;

  const PIECE_CHAR = {
    [PAWN]: 'p',
    [KNIGHT]: 'n',
    [BISHOP]: 'b',
    [ROOK]: 'r',
    [QUEEN]: 'q',
    [KING]: 'k'
  };

  const CHAR_TO_TYPE = {
    p: PAWN,
    n: KNIGHT,
    b: BISHOP,
    r: ROOK,
    q: QUEEN,
    k: KING
  };

  const SAN_LETTER = {
    [PAWN]: '',
    [KNIGHT]: 'N',
    [BISHOP]: 'B',
    [ROOK]: 'R',
    [QUEEN]: 'Q',
    [KING]: 'K'
  };

  const PIECE_VN = {
    [PAWN]: 'Tốt',
    [KNIGHT]: 'Mã',
    [BISHOP]: 'Tượng',
    [ROOK]: 'Xe',
    [QUEEN]: 'Hậu',
    [KING]: 'Vua'
  };

  const FILES = 'abcdefgh';
  const RANKS = '87654321';

  const CASTLE_WK = 1;
  const CASTLE_WQ = 2;
  const CASTLE_BK = 4;
  const CASTLE_BQ = 8;

  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  const KNIGHT_OFFSETS = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1]
  ];
  const BISHOP_DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  const ROOK_DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const QUEEN_DIRS = [...BISHOP_DIRS, ...ROOK_DIRS];
  const KING_OFFSETS = QUEEN_DIRS;

  function sqToAlg(sq) {
    if (sq < 0 || sq > 63) return '-';
    return FILES[sq & 7] + RANKS[sq >> 3];
  }

  function algToSq(alg) {
    if (!alg || alg.length < 2) return -1;
    const f = FILES.indexOf(alg[0].toLowerCase());
    const r = RANKS.indexOf(alg[1]);
    if (f === -1 || r === -1) return -1;
    return r * 8 + f;
  }

  function pieceColor(p) {
    return p > 0 ? WHITE : p < 0 ? BLACK : 0;
  }

  function pieceType(p) {
    return p < 0 ? -p : p;
  }

  function pieceCode(p) {
    if (p === 0) return null;
    const t = PIECE_CHAR[Math.abs(p)];
    return p > 0 ? 'w' + t.toUpperCase() : 'b' + t.toUpperCase();
  }

  // Zobrist hashing table (deterministic PRNG so keys are consistent across sessions)
  const ZOBRIST = (function () {
    let seed = 0x9e3779b9;
    function next32() {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      return seed >>> 0;
    }
    const pieces = new Uint32Array(13 * 64 * 2); // 2 x 32-bit halves per piece-square
    for (let i = 0; i < pieces.length; i++) pieces[i] = next32();
    const side = [next32(), next32()];
    const castling = new Uint32Array(16 * 2);
    for (let i = 0; i < castling.length; i++) castling[i] = next32();
    const ep = new Uint32Array(9 * 2);
    for (let i = 0; i < ep.length; i++) ep[i] = next32();
    return { pieces, side, castling, ep };
  })();

  function pieceIndex(p) {
    // Map -6..-1, 1..6 into 0..11
    return p > 0 ? p - 1 : 5 - p;
  }

  class ChessGame {
    constructor(fen) {
      this.board = new Int8Array(64);
      this.turn = WHITE;
      this.castling = 0;
      this.epSquare = -1;
      this.halfmove = 0;
      this.fullmove = 1;
      this.history = [];
      this.hashHi = 0;
      this.hashLo = 0;
      this.repCounts = new Map();
      this.loadFen(fen || START_FEN);
    }

    clone() {
      const g = new ChessGame(this.getFen());
      // Preserve lightweight repetition counts
      g.repCounts = new Map(this.repCounts);
      return g;
    }

    reset() {
      this.loadFen(START_FEN);
    }

    loadFen(fen) {
      const parts = String(fen).trim().split(/\s+/);
      if (parts.length < 2) throw new Error('Invalid FEN: ' + fen);

      this.board.fill(0);
      const rows = parts[0].split('/');
      if (rows.length !== 8) throw new Error('Invalid FEN rows: ' + fen);

      for (let r = 0; r < 8; r++) {
        let c = 0;
        for (const ch of rows[r]) {
          if (ch >= '1' && ch <= '8') {
            c += parseInt(ch, 10);
          } else {
            const lower = ch.toLowerCase();
            const type = CHAR_TO_TYPE[lower];
            if (!type) throw new Error('Invalid FEN piece: ' + ch);
            const color = ch === lower ? BLACK : WHITE;
            this.board[r * 8 + c] = color * type;
            c++;
          }
        }
        if (c !== 8) throw new Error('Invalid FEN row width: ' + rows[r]);
      }

      this.turn = parts[1] === 'b' ? BLACK : WHITE;
      this.castling = 0;
      const castleStr = parts[2] || '-';
      if (castleStr.includes('K')) this.castling |= CASTLE_WK;
      if (castleStr.includes('Q')) this.castling |= CASTLE_WQ;
      if (castleStr.includes('k')) this.castling |= CASTLE_BK;
      if (castleStr.includes('q')) this.castling |= CASTLE_BQ;

      this.epSquare = parts[3] && parts[3] !== '-' ? algToSq(parts[3]) : -1;
      this.halfmove = parts[4] ? parseInt(parts[4], 10) || 0 : 0;
      this.fullmove = parts[5] ? parseInt(parts[5], 10) || 1 : 1;
      this.history = [];
      this.recomputeHash();
      this.repCounts = new Map();
      this._recordPosition();
    }

    recomputeHash() {
      let hi = 0;
      let lo = 0;
      for (let sq = 0; sq < 64; sq++) {
        const p = this.board[sq];
        if (p !== 0) {
          const idx = (pieceIndex(p) * 64 + sq) * 2;
          hi ^= ZOBRIST.pieces[idx];
          lo ^= ZOBRIST.pieces[idx + 1];
        }
      }
      if (this.turn === BLACK) {
        hi ^= ZOBRIST.side[0];
        lo ^= ZOBRIST.side[1];
      }
      hi ^= ZOBRIST.castling[this.castling * 2];
      lo ^= ZOBRIST.castling[this.castling * 2 + 1];
      const epCol = this.epSquare >= 0 ? (this.epSquare & 7) + 1 : 0;
      hi ^= ZOBRIST.ep[epCol * 2];
      lo ^= ZOBRIST.ep[epCol * 2 + 1];
      this.hashHi = hi >>> 0;
      this.hashLo = lo >>> 0;
    }

    getHashKey() {
      return this.hashHi.toString(36) + ':' + this.hashLo.toString(36);
    }

    _recordPosition() {
      const key = this.getSimpleFen();
      this.repCounts.set(key, (this.repCounts.get(key) || 0) + 1);
    }

    getFen() {
      let boardStr = '';
      for (let r = 0; r < 8; r++) {
        let empty = 0;
        for (let c = 0; c < 8; c++) {
          const p = this.board[r * 8 + c];
          if (p === 0) {
            empty++;
          } else {
            if (empty > 0) {
              boardStr += empty;
              empty = 0;
            }
            const ch = PIECE_CHAR[Math.abs(p)];
            boardStr += p > 0 ? ch.toUpperCase() : ch;
          }
        }
        if (empty > 0) boardStr += empty;
        if (r < 7) boardStr += '/';
      }
      const turnStr = this.turn === WHITE ? 'w' : 'b';
      let castleStr = '';
      if (this.castling & CASTLE_WK) castleStr += 'K';
      if (this.castling & CASTLE_WQ) castleStr += 'Q';
      if (this.castling & CASTLE_BK) castleStr += 'k';
      if (this.castling & CASTLE_BQ) castleStr += 'q';
      if (!castleStr) castleStr = '-';
      const epStr = this.epSquare >= 0 ? sqToAlg(this.epSquare) : '-';
      return `${boardStr} ${turnStr} ${castleStr} ${epStr} ${this.halfmove} ${this.fullmove}`;
    }

    /**
     * Normalized 4-field FEN (ignores irrelevant en-passant if no legal ep capture exists).
     * Ideal for transposition lookup in opening trees and threefold repetition.
     */
    getSimpleFen() {
      const parts = this.getFen().split(' ');
      let ep = parts[3];
      if (ep !== '-') {
        const epSq = this.epSquare;
        const epRow = epSq >> 3;
        const epCol = epSq & 7;
        const pawnRow = this.turn === WHITE ? epRow + 1 : epRow - 1;
        const myPawn = this.turn * PAWN;
        let canCapture = false;
        if (pawnRow >= 0 && pawnRow < 8) {
          if (epCol > 0 && this.board[pawnRow * 8 + epCol - 1] === myPawn) canCapture = true;
          if (epCol < 7 && this.board[pawnRow * 8 + epCol + 1] === myPawn) canCapture = true;
        }
        if (!canCapture) ep = '-';
      }
      return `${parts[0]} ${parts[1]} ${parts[2]} ${ep}`;
    }

    findKing(color) {
      const target = color * KING;
      for (let sq = 0; sq < 64; sq++) {
        if (this.board[sq] === target) return sq;
      }
      return -1;
    }

    isSquareAttacked(sq, byColor) {
      const r = sq >> 3;
      const c = sq & 7;

      // Pawn attacks
      const pawnDir = byColor === WHITE ? 1 : -1; // Pawn sits at r + pawnDir
      const pr = r + pawnDir;
      if (pr >= 0 && pr < 8) {
        const attackerPawn = byColor * PAWN;
        if (c > 0 && this.board[pr * 8 + c - 1] === attackerPawn) return true;
        if (c < 7 && this.board[pr * 8 + c + 1] === attackerPawn) return true;
      }

      // Knight attacks
      const attackerKnight = byColor * KNIGHT;
      for (let i = 0; i < 8; i++) {
        const nr = r + KNIGHT_OFFSETS[i][0];
        const nc = c + KNIGHT_OFFSETS[i][1];
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          if (this.board[nr * 8 + nc] === attackerKnight) return true;
        }
      }

      // King attacks
      const attackerKing = byColor * KING;
      for (let i = 0; i < 8; i++) {
        const kr = r + KING_OFFSETS[i][0];
        const kc = c + KING_OFFSETS[i][1];
        if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8) {
          if (this.board[kr * 8 + kc] === attackerKing) return true;
        }
      }

      // Diagonal (Bishop / Queen)
      const attackerBishop = byColor * BISHOP;
      const attackerQueen = byColor * QUEEN;
      for (let d = 0; d < 4; d++) {
        const dr = BISHOP_DIRS[d][0];
        const dc = BISHOP_DIRS[d][1];
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const p = this.board[nr * 8 + nc];
          if (p !== 0) {
            if (p === attackerBishop || p === attackerQueen) return true;
            break;
          }
          nr += dr;
          nc += dc;
        }
      }

      // Orthogonal (Rook / Queen)
      const attackerRook = byColor * ROOK;
      for (let d = 0; d < 4; d++) {
        const dr = ROOK_DIRS[d][0];
        const dc = ROOK_DIRS[d][1];
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const p = this.board[nr * 8 + nc];
          if (p !== 0) {
            if (p === attackerRook || p === attackerQueen) return true;
            break;
          }
          nr += dr;
          nc += dc;
        }
      }

      return false;
    }

    getAttackers(sq, byColor) {
      const attackers = [];
      const r = sq >> 3;
      const c = sq & 7;

      const pawnDir = byColor === WHITE ? 1 : -1;
      const pr = r + pawnDir;
      if (pr >= 0 && pr < 8) {
        const attackerPawn = byColor * PAWN;
        if (c > 0 && this.board[pr * 8 + c - 1] === attackerPawn) {
          attackers.push({ sq: pr * 8 + c - 1, piece: attackerPawn });
        }
        if (c < 7 && this.board[pr * 8 + c + 1] === attackerPawn) {
          attackers.push({ sq: pr * 8 + c + 1, piece: attackerPawn });
        }
      }

      const attackerKnight = byColor * KNIGHT;
      for (let i = 0; i < 8; i++) {
        const nr = r + KNIGHT_OFFSETS[i][0];
        const nc = c + KNIGHT_OFFSETS[i][1];
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const nsq = nr * 8 + nc;
          if (this.board[nsq] === attackerKnight) attackers.push({ sq: nsq, piece: attackerKnight });
        }
      }

      const attackerKing = byColor * KING;
      for (let i = 0; i < 8; i++) {
        const kr = r + KING_OFFSETS[i][0];
        const kc = c + KING_OFFSETS[i][1];
        if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8) {
          const ksq = kr * 8 + kc;
          if (this.board[ksq] === attackerKing) attackers.push({ sq: ksq, piece: attackerKing });
        }
      }

      const attackerBishop = byColor * BISHOP;
      const attackerQueen = byColor * QUEEN;
      for (let d = 0; d < 4; d++) {
        const dr = BISHOP_DIRS[d][0];
        const dc = BISHOP_DIRS[d][1];
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const nsq = nr * 8 + nc;
          const p = this.board[nsq];
          if (p !== 0) {
            if (p === attackerBishop || p === attackerQueen) attackers.push({ sq: nsq, piece: p });
            break;
          }
          nr += dr;
          nc += dc;
        }
      }

      const attackerRook = byColor * ROOK;
      for (let d = 0; d < 4; d++) {
        const dr = ROOK_DIRS[d][0];
        const dc = ROOK_DIRS[d][1];
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const nsq = nr * 8 + nc;
          const p = this.board[nsq];
          if (p !== 0) {
            if (p === attackerRook || p === attackerQueen) attackers.push({ sq: nsq, piece: p });
            break;
          }
          nr += dr;
          nc += dc;
        }
      }

      return attackers;
    }

    inCheck(color = this.turn) {
      const kSq = this.findKing(color);
      if (kSq === -1) return false;
      return this.isSquareAttacked(kSq, -color);
    }

    generatePseudoMoves(onlyCaptures = false) {
      const moves = [];
      const us = this.turn;
      const them = -us;

      for (let sq = 0; sq < 64; sq++) {
        const p = this.board[sq];
        if (p === 0 || (p > 0 ? WHITE : BLACK) !== us) continue;
        const type = Math.abs(p);
        const r = sq >> 3;
        const c = sq & 7;

        if (type === PAWN) {
          const dir = us === WHITE ? -1 : 1;
          const startRow = us === WHITE ? 6 : 1;
          const promoRow = us === WHITE ? 0 : 7;

          // Forward moves
          if (!onlyCaptures) {
            const oneR = r + dir;
            if (oneR >= 0 && oneR < 8) {
              const oneSq = oneR * 8 + c;
              if (this.board[oneSq] === 0) {
                if (oneR === promoRow) {
                  for (const promo of [QUEEN, ROOK, BISHOP, KNIGHT]) {
                    moves.push({ from: sq, to: oneSq, piece: p, captured: 0, promo, isEP: false, isCastle: 0 });
                  }
                } else {
                  moves.push({ from: sq, to: oneSq, piece: p, captured: 0, promo: 0, isEP: false, isCastle: 0 });
                  if (r === startRow) {
                    const twoSq = (r + 2 * dir) * 8 + c;
                    if (this.board[twoSq] === 0) {
                      moves.push({ from: sq, to: twoSq, piece: p, captured: 0, promo: 0, isEP: false, isCastle: 0 });
                    }
                  }
                }
              }
            }
          }

          // Captures & Promotions
          for (const dc of [-1, 1]) {
            const nc = c + dc;
            const nr = r + dir;
            if (nc < 0 || nc > 7 || nr < 0 || nr > 7) continue;
            const toSq = nr * 8 + nc;
            const target = this.board[toSq];
            if (target !== 0 && pieceColor(target) === them) {
              if (nr === promoRow) {
                for (const promo of [QUEEN, ROOK, BISHOP, KNIGHT]) {
                  moves.push({ from: sq, to: toSq, piece: p, captured: target, promo, isEP: false, isCastle: 0 });
                }
              } else {
                moves.push({ from: sq, to: toSq, piece: p, captured: target, promo: 0, isEP: false, isCastle: 0 });
              }
            } else if (toSq === this.epSquare) {
              moves.push({ from: sq, to: toSq, piece: p, captured: them * PAWN, promo: 0, isEP: true, isCastle: 0 });
            }
          }
        } else if (type === KNIGHT) {
          for (let i = 0; i < 8; i++) {
            const nr = r + KNIGHT_OFFSETS[i][0];
            const nc = c + KNIGHT_OFFSETS[i][1];
            if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
            const toSq = nr * 8 + nc;
            const target = this.board[toSq];
            if (target === 0) {
              if (!onlyCaptures) moves.push({ from: sq, to: toSq, piece: p, captured: 0, promo: 0, isEP: false, isCastle: 0 });
            } else if (pieceColor(target) === them) {
              moves.push({ from: sq, to: toSq, piece: p, captured: target, promo: 0, isEP: false, isCastle: 0 });
            }
          }
        } else if (type === BISHOP || type === ROOK || type === QUEEN) {
          const dirs = type === BISHOP ? BISHOP_DIRS : type === ROOK ? ROOK_DIRS : QUEEN_DIRS;
          for (let d = 0; d < dirs.length; d++) {
            const dr = dirs[d][0];
            const dc = dirs[d][1];
            let nr = r + dr;
            let nc = c + dc;
            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
              const toSq = nr * 8 + nc;
              const target = this.board[toSq];
              if (target === 0) {
                if (!onlyCaptures) moves.push({ from: sq, to: toSq, piece: p, captured: 0, promo: 0, isEP: false, isCastle: 0 });
              } else {
                if (pieceColor(target) === them) {
                  moves.push({ from: sq, to: toSq, piece: p, captured: target, promo: 0, isEP: false, isCastle: 0 });
                }
                break;
              }
              nr += dr;
              nc += dc;
            }
          }
        } else if (type === KING) {
          for (let i = 0; i < 8; i++) {
            const nr = r + KING_OFFSETS[i][0];
            const nc = c + KING_OFFSETS[i][1];
            if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
            const toSq = nr * 8 + nc;
            const target = this.board[toSq];
            if (target === 0) {
              if (!onlyCaptures) moves.push({ from: sq, to: toSq, piece: p, captured: 0, promo: 0, isEP: false, isCastle: 0 });
            } else if (pieceColor(target) === them) {
              moves.push({ from: sq, to: toSq, piece: p, captured: target, promo: 0, isEP: false, isCastle: 0 });
            }
          }

          // Castling
          if (!onlyCaptures) {
            if (us === WHITE && sq === 60) {
              if ((this.castling & CASTLE_WK) && this.board[61] === 0 && this.board[62] === 0 && this.board[63] === ROOK) {
                if (!this.isSquareAttacked(60, BLACK) && !this.isSquareAttacked(61, BLACK) && !this.isSquareAttacked(62, BLACK)) {
                  moves.push({ from: 60, to: 62, piece: p, captured: 0, promo: 0, isEP: false, isCastle: CASTLE_WK });
                }
              }
              if ((this.castling & CASTLE_WQ) && this.board[59] === 0 && this.board[58] === 0 && this.board[57] === 0 && this.board[56] === ROOK) {
                if (!this.isSquareAttacked(60, BLACK) && !this.isSquareAttacked(59, BLACK) && !this.isSquareAttacked(58, BLACK)) {
                  moves.push({ from: 60, to: 58, piece: p, captured: 0, promo: 0, isEP: false, isCastle: CASTLE_WQ });
                }
              }
            } else if (us === BLACK && sq === 4) {
              if ((this.castling & CASTLE_BK) && this.board[5] === 0 && this.board[6] === 0 && this.board[7] === -ROOK) {
                if (!this.isSquareAttacked(4, WHITE) && !this.isSquareAttacked(5, WHITE) && !this.isSquareAttacked(6, WHITE)) {
                  moves.push({ from: 4, to: 6, piece: p, captured: 0, promo: 0, isEP: false, isCastle: CASTLE_BK });
                }
              }
              if ((this.castling & CASTLE_BQ) && this.board[3] === 0 && this.board[2] === 0 && this.board[1] === 0 && this.board[0] === -ROOK) {
                if (!this.isSquareAttacked(4, WHITE) && !this.isSquareAttacked(3, WHITE) && !this.isSquareAttacked(2, WHITE)) {
                  moves.push({ from: 4, to: 2, piece: p, captured: 0, promo: 0, isEP: false, isCastle: CASTLE_BQ });
                }
              }
            }
          }
        }
      }
      return moves;
    }

    makeMoveRaw(m) {
      const us = this.turn;
      const state = {
        move: m,
        castling: this.castling,
        epSquare: this.epSquare,
        halfmove: this.halfmove,
        fullmove: this.fullmove,
        hashHi: this.hashHi,
        hashLo: this.hashLo,
        capturedPiece: m.captured
      };

      // Update board
      this.board[m.from] = 0;
      const placed = m.promo ? us * m.promo : m.piece;
      this.board[m.to] = placed;

      if (m.isEP) {
        const capSq = (m.from >> 3) * 8 + (m.to & 7);
        this.board[capSq] = 0;
      }

      if (m.isCastle) {
        if (m.isCastle === CASTLE_WK) {
          this.board[63] = 0;
          this.board[61] = ROOK;
        } else if (m.isCastle === CASTLE_WQ) {
          this.board[56] = 0;
          this.board[59] = ROOK;
        } else if (m.isCastle === CASTLE_BK) {
          this.board[7] = 0;
          this.board[5] = -ROOK;
        } else if (m.isCastle === CASTLE_BQ) {
          this.board[0] = 0;
          this.board[3] = -ROOK;
        }
      }

      // Castling rights updates
      if (m.piece === KING) this.castling &= ~(CASTLE_WK | CASTLE_WQ);
      else if (m.piece === -KING) this.castling &= ~(CASTLE_BK | CASTLE_BQ);

      if (m.from === 63 || m.to === 63) this.castling &= ~CASTLE_WK;
      if (m.from === 56 || m.to === 56) this.castling &= ~CASTLE_WQ;
      if (m.from === 7 || m.to === 7) this.castling &= ~CASTLE_BK;
      if (m.from === 0 || m.to === 0) this.castling &= ~CASTLE_BQ;

      // En passant square
      if (Math.abs(m.piece) === PAWN && Math.abs((m.to >> 3) - (m.from >> 3)) === 2) {
        this.epSquare = ((m.from >> 3) + (m.to >> 3)) * 4 + (m.from & 7); // midpoint row * 8 + col
      } else {
        this.epSquare = -1;
      }

      // Clocks & Turn
      if (Math.abs(m.piece) === PAWN || m.captured !== 0) this.halfmove = 0;
      else this.halfmove++;
      if (us === BLACK) this.fullmove++;
      this.turn = -us;

      this.recomputeHash();
      this.history.push(state);
      return state;
    }

    unmakeMoveRaw() {
      const state = this.history.pop();
      if (!state) return null;
      const m = state.move;
      this.turn = -this.turn;
      const us = this.turn;

      this.board[m.from] = m.piece;
      if (m.isEP) {
        this.board[m.to] = 0;
        const capSq = (m.from >> 3) * 8 + (m.to & 7);
        this.board[capSq] = -us * PAWN;
      } else {
        this.board[m.to] = state.capturedPiece;
      }

      if (m.isCastle) {
        if (m.isCastle === CASTLE_WK) {
          this.board[61] = 0;
          this.board[63] = ROOK;
        } else if (m.isCastle === CASTLE_WQ) {
          this.board[59] = 0;
          this.board[56] = ROOK;
        } else if (m.isCastle === CASTLE_BK) {
          this.board[5] = 0;
          this.board[7] = -ROOK;
        } else if (m.isCastle === CASTLE_BQ) {
          this.board[3] = 0;
          this.board[0] = -ROOK;
        }
      }

      this.castling = state.castling;
      this.epSquare = state.epSquare;
      this.halfmove = state.halfmove;
      this.fullmove = state.fullmove;
      this.hashHi = state.hashHi;
      this.hashLo = state.hashLo;
      return state;
    }

    generateLegalMoves(onlyCaptures = false) {
      const pseudo = this.generatePseudoMoves(onlyCaptures);
      const legal = [];
      const us = this.turn;
      for (let i = 0; i < pseudo.length; i++) {
        const m = pseudo[i];
        this.makeMoveRaw(m);
        const ok = !this.inCheck(us);
        this.unmakeMoveRaw();
        if (ok) legal.push(m);
      }
      return legal;
    }

    moveToSan(m, allLegalMoves = null) {
      if (m.isCastle === CASTLE_WK || m.isCastle === CASTLE_BK) {
        this.makeMoveRaw(m);
        const suffix = this.inCheck(this.turn)
          ? this.generateLegalMoves().length === 0 ? '#' : '+'
          : '';
        this.unmakeMoveRaw();
        return 'O-O' + suffix;
      }
      if (m.isCastle === CASTLE_WQ || m.isCastle === CASTLE_BQ) {
        this.makeMoveRaw(m);
        const suffix = this.inCheck(this.turn)
          ? this.generateLegalMoves().length === 0 ? '#' : '+'
          : '';
        this.unmakeMoveRaw();
        return 'O-O-O' + suffix;
      }

      const type = Math.abs(m.piece);
      let san = SAN_LETTER[type];

      if (type !== PAWN) {
        const legal = allLegalMoves || this.generateLegalMoves();
        let sameFile = false;
        let sameRank = false;
        let ambig = false;
        const fromFile = m.from & 7;
        const fromRank = m.from >> 3;
        for (const other of legal) {
          if (other.from !== m.from && other.to === m.to && other.piece === m.piece) {
            ambig = true;
            if ((other.from & 7) === fromFile) sameFile = true;
            if ((other.from >> 3) === fromRank) sameRank = true;
          }
        }
        if (ambig) {
          if (!sameFile) san += FILES[fromFile];
          else if (!sameRank) san += RANKS[fromRank];
          else san += FILES[fromFile] + RANKS[fromRank];
        }
      } else if (m.captured !== 0) {
        san += FILES[m.from & 7];
      }

      if (m.captured !== 0) san += 'x';
      san += sqToAlg(m.to);
      if (m.promo) san += '=' + SAN_LETTER[m.promo];

      this.makeMoveRaw(m);
      const check = this.inCheck(this.turn);
      let suffix = '';
      if (check) {
        suffix = this.generateLegalMoves().length === 0 ? '#' : '+';
      }
      this.unmakeMoveRaw();
      return san + suffix;
    }

    parseSan(sanStr) {
      if (!sanStr) return null;
      const clean = sanStr.trim().replace(/[+#!?]+$/g, '').replace(/0/g, 'O');
      const legal = this.generateLegalMoves();

      if (clean === 'O-O') {
        return legal.find(m => m.isCastle === CASTLE_WK || m.isCastle === CASTLE_BK) || null;
      }
      if (clean === 'O-O-O') {
        return legal.find(m => m.isCastle === CASTLE_WQ || m.isCastle === CASTLE_BQ) || null;
      }

      // Check promo
      let promo = 0;
      let core = clean;
      const eqIdx = core.indexOf('=');
      if (eqIdx !== -1) {
        const promoChar = core.slice(eqIdx + 1).toLowerCase();
        promo = CHAR_TO_TYPE[promoChar] || 0;
        core = core.slice(0, eqIdx);
      } else if (core.length >= 3 && 'qrbnQRBN'.includes(core[core.length - 1]) && '18'.includes(core[core.length - 2])) {
        promo = CHAR_TO_TYPE[core[core.length - 1].toLowerCase()] || 0;
        core = core.slice(0, -1);
      }

      core = core.replace('x', '');
      if (core.length < 2) return null;
      const destAlg = core.slice(-2);
      const toSq = algToSq(destAlg);
      if (toSq === -1) return null;

      let prefix = core.slice(0, -2);
      let pieceTypeTarget = PAWN;
      if (prefix.length > 0 && 'NBRQK'.includes(prefix[0])) {
        pieceTypeTarget = CHAR_TO_TYPE[prefix[0].toLowerCase()];
        prefix = prefix.slice(1);
      }

      let fromFile = -1;
      let fromRank = -1;
      for (const ch of prefix) {
        if (ch >= 'a' && ch <= 'h') fromFile = FILES.indexOf(ch);
        else if (ch >= '1' && ch <= '8') fromRank = RANKS.indexOf(ch);
      }

      const matches = legal.filter(m => {
        if (m.to !== toSq) return false;
        if (Math.abs(m.piece) !== pieceTypeTarget) return false;
        if (promo && m.promo !== promo) return false;
        if (!promo && m.promo && m.promo !== QUEEN) return false; // shouldn't happen without promo
        if (fromFile !== -1 && (m.from & 7) !== fromFile) return false;
        if (fromRank !== -1 && (m.from >> 3) !== fromRank) return false;
        return true;
      });

      if (matches.length === 1) return matches[0];
      if (matches.length > 1 && !promo) {
        // Promotion without =Q? Still unlikely
        return matches[0];
      }
      return null;
    }

    makeMove(moveInput) {
      let m = null;
      const legal = this.generateLegalMoves();
      if (typeof moveInput === 'string') {
        m = this.parseSan(moveInput);
        if (!m && moveInput.length >= 4) {
          // Try UCI e.g. e2e4 or e7e8q
          const from = algToSq(moveInput.slice(0, 2));
          const to = algToSq(moveInput.slice(2, 4));
          const promo = moveInput.length >= 5 ? CHAR_TO_TYPE[moveInput[4].toLowerCase()] || 0 : 0;
          m = legal.find(x => x.from === from && x.to === to && (!promo || x.promo === promo)) || null;
        }
      } else if (moveInput && typeof moveInput === 'object') {
        const from = typeof moveInput.from === 'string' ? algToSq(moveInput.from) : moveInput.from;
        const to = typeof moveInput.to === 'string' ? algToSq(moveInput.to) : moveInput.to;
        const promo = typeof moveInput.promo === 'string'
          ? CHAR_TO_TYPE[moveInput.promo.toLowerCase()] || 0
          : moveInput.promo || 0;
        m = legal.find(x => x.from === from && x.to === to && (!x.promo || x.promo === (promo || QUEEN))) || null;
      }
      if (!m) return null;

      const san = this.moveToSan(m, legal);
      const uci = sqToAlg(m.from) + sqToAlg(m.to) + (m.promo ? PIECE_CHAR[m.promo] : '');
      const state = this.makeMoveRaw(m);
      state.san = san;
      state.uci = uci;
      state.fromAlg = sqToAlg(m.from);
      state.toAlg = sqToAlg(m.to);
      this._recordPosition();
      return state;
    }

    undoMove() {
      if (this.history.length === 0) return null;
      const key = this.getSimpleFen();
      const count = this.repCounts.get(key) || 0;
      if (count <= 1) this.repCounts.delete(key);
      else this.repCounts.set(key, count - 1);
      return this.unmakeMoveRaw();
    }

    isInsufficientMaterial() {
      const pieces = [];
      for (let sq = 0; sq < 64; sq++) {
        const p = this.board[sq];
        if (p !== 0 && Math.abs(p) !== KING) {
          pieces.push({ p, sq });
        }
      }
      if (pieces.length === 0) return true;
      if (pieces.length === 1) {
        const t = Math.abs(pieces[0].p);
        return t === KNIGHT || t === BISHOP;
      }
      if (pieces.length === 2) {
        const t1 = Math.abs(pieces[0].p);
        const t2 = Math.abs(pieces[1].p);
        if (t1 === BISHOP && t2 === BISHOP) {
          const c1 = ((pieces[0].sq >> 3) + (pieces[0].sq & 7)) & 1;
          const c2 = ((pieces[1].sq >> 3) + (pieces[1].sq & 7)) & 1;
          return c1 === c2;
        }
      }
      return false;
    }

    getGameStatus() {
      const legal = this.generateLegalMoves();
      const check = this.inCheck(this.turn);
      if (legal.length === 0) {
        if (check) {
          return {
            isCheck: true,
            isCheckmate: true,
            isStalemate: false,
            isDraw: false,
            isGameOver: true,
            winner: this.turn === WHITE ? 'b' : 'w',
            reason: 'Chiếu hết!'
          };
        }
        return {
          isCheck: false,
          isCheckmate: false,
          isStalemate: true,
          isDraw: true,
          isGameOver: true,
          winner: null,
          reason: 'Hòa cờ (Hết nước đi — Stalemate)'
        };
      }
      if (this.halfmove >= 100) {
        return {
          isCheck: check,
          isCheckmate: false,
          isStalemate: false,
          isDraw: true,
          isGameOver: true,
          winner: null,
          reason: 'Hòa cờ (Luật 50 nước)'
        };
      }
      const key = this.getSimpleFen();
      if ((this.repCounts.get(key) || 0) >= 3) {
        return {
          isCheck: check,
          isCheckmate: false,
          isStalemate: false,
          isDraw: true,
          isGameOver: true,
          winner: null,
          reason: 'Hòa cờ (Lặp lại thế cờ 3 lần)'
        };
      }
      if (this.isInsufficientMaterial()) {
        return {
          isCheck: check,
          isCheckmate: false,
          isStalemate: false,
          isDraw: true,
          isGameOver: true,
          winner: null,
          reason: 'Hòa cờ (Không đủ lực lượng chiếu hết)'
        };
      }
      return {
        isCheck: check,
        isCheckmate: false,
        isStalemate: false,
        isDraw: false,
        isGameOver: false,
        winner: null,
        reason: null
      };
    }

    /**
     * Returns squares controlled/attacked by piece at sq (including friendly defenders & enemy captures).
     */
    getPieceControlSquares(sq) {
      const p = this.board[sq];
      if (p === 0) return [];
      const color = pieceColor(p);
      const type = Math.abs(p);
      const r = sq >> 3;
      const c = sq & 7;
      const squares = [];

      if (type === PAWN) {
        const dir = color === WHITE ? -1 : 1;
        const nr = r + dir;
        if (nr >= 0 && nr < 8) {
          if (c > 0) squares.push(nr * 8 + c - 1);
          if (c < 7) squares.push(nr * 8 + c + 1);
        }
      } else if (type === KNIGHT) {
        for (const [dr, dc] of KNIGHT_OFFSETS) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) squares.push(nr * 8 + nc);
        }
      } else if (type === KING) {
        for (const [dr, dc] of KING_OFFSETS) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) squares.push(nr * 8 + nc);
        }
      } else {
        const dirs = type === BISHOP ? BISHOP_DIRS : type === ROOK ? ROOK_DIRS : QUEEN_DIRS;
        for (const [dr, dc] of dirs) {
          let nr = r + dr;
          let nc = c + dc;
          while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
            const nsq = nr * 8 + nc;
            squares.push(nsq);
            if (this.board[nsq] !== 0) break;
            nr += dr;
            nc += dc;
          }
        }
      }
      return squares;
    }

    /**
     * Checks if piece at `sq` is pinned to its own King. Returns pinning square or -1.
     */
    getPinnerSquare(sq) {
      const p = this.board[sq];
      if (p === 0 || Math.abs(p) === KING) return -1;
      const color = pieceColor(p);
      const kSq = this.findKing(color);
      if (kSq === -1) return -1;

      const kr = kSq >> 3;
      const kc = kSq & 7;
      const pr = sq >> 3;
      const pc = sq & 7;
      const dr = pr - kr;
      const dc = pc - kc;

      const isDiag = Math.abs(dr) === Math.abs(dc) && dr !== 0;
      const isOrtho = (dr === 0 || dc === 0) && (dr !== 0 || dc !== 0);
      if (!isDiag && !isOrtho) return -1;

      const stepR = Math.sign(dr);
      const stepC = Math.sign(dc);

      // Walk from King to piece to ensure no blockers in between
      let r = kr + stepR;
      let c = kc + stepC;
      while (r !== pr || c !== pc) {
        if (this.board[r * 8 + c] !== 0) return -1;
        r += stepR;
        c += stepC;
      }

      // Walk beyond piece to look for enemy slider
      r = pr + stepR;
      c = pc + stepC;
      const enemyQueen = -color * QUEEN;
      const enemySlider = isDiag ? -color * BISHOP : -color * ROOK;
      while (r >= 0 && r < 8 && c >= 0 && c < 8) {
        const nsq = r * 8 + c;
        const t = this.board[nsq];
        if (t !== 0) {
          if (t === enemyQueen || t === enemySlider) return nsq;
          return -1;
        }
        r += stepR;
        c += stepC;
      }
      return -1;
    }
  }

  global.ChessCore = {
    ChessGame,
    WHITE,
    BLACK,
    EMPTY,
    PAWN,
    KNIGHT,
    BISHOP,
    ROOK,
    QUEEN,
    KING,
    PIECE_VN,
    SAN_LETTER,
    START_FEN,
    sqToAlg,
    algToSq,
    pieceColor,
    pieceType,
    pieceCode
  };
})(window);
