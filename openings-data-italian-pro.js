/**
 * openings-data-italian-pro.js — Masterclass Italian Game Modules (Parts 2–5):
 * Part 2: Classical Gambits (Greco, Möller, Evans, Evergreen, Max Lange)
 * Part 3: Two Knights without ...Bc5 (Chapter 3 of Winning with the Slow Italian: 4.d3)
 * Part 4: Sharp Two Knights 4.Ng5 / 4.d4 / 4.Nc3 (Fried Liver, Polerio, Fritz, Ulvestad, Traxler)
 * Part 5: 3rd-Move Sidelines, Traps & GM Model Games (Steinitz, Mason, MVL, Socko) + S-Rank Puzzles
 */
(function (global) {
  'use strict';

  const DB = global.OpeningDB;

  // =========================================================================
  // PART 2: GIUOCO PIANO GAMBITS (GRECO • MÖLLER • EVANS • MAX LANGE)
  // =========================================================================
  DB.registerOpening({
    id: 'w-italian-gambits',
    name: 'Ý Tấn Công Cổ Điển — Greco • Möller • Evans • Max Lange (Phần 2/5)',
    englishName: 'ECO C51–C54 • Evergreen Game • Sharp Central Strikes',
    eco: 'C51–C54',
    color: 'w',
    category: 'gambit',
    isItalianPro: true,
    style: 'trap',
    eloRange: '700 – 1800',
    difficulty: 2,
    summary: 'Toàn bộ các biến công sát sắc lẹm sau 3...Bc5: Greco Attack, Möller Attack, Evans Gambit (C51–C52) kèm ván Bất Tử Evergreen, và Max Lange Attack!',
    coreGoals: [
      'Evans Gambit (4.b4 Bxb4 5.c3): Dùng tốt b lùa Tượng Đen rồi đẩy d4 + O-O + Qb3 + Ba3 khóa chặt Vua Đen ở e8!',
      'Greco & Möller Attack (5.d4 exd4 6.cxd4 Bb4+ 7.Nc3): Thí tốt e4 để đưa Xe e1 và Tượng a3 xuyên phá cột e.',
      'Trong biến 5.d4: TUYỆT ĐỐI tránh 6.e5? vì Đen phản 6...d5! 7.exf6 dxc4 lấy lợi thế lớn.'
    ],
    setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5'],
    branches: [
      // 4.c3 -> 5.d4 (Greco / Möller / Mainline)
      {
        move: 'c3', tag: 'best', title: 'Biến Trung Tâm Nổ 4.c3 Nf6 5.d4',
        line: [
          { move: 'Nf6', tag: 'best' },
          { move: 'd4', tag: 'trap', title: 'Giuoco Piano Nổ (5.d4!)', intent: 'Phá trung tâm ngay — đối lập hoàn toàn với Slow Italian 5.d3.' },
          { move: 'exd4', tag: 'best' }
        ],
        children: [
          {
            move: 'cxd4', tag: 'best', title: 'Đánh chuẩn 6.cxd4 Bb4+',
            line: [{ move: 'Bb4+', tag: 'best', intent: 'Nước chiếu duy nhất giúp Đen không bị hai tốt trung tâm nghiền nát.' }],
            children: [
              {
                move: 'Bd2', tag: 'solid', title: 'An toàn cổ điển (7.Bd2)',
                intent: 'Đổi Tượng ô đen giữ tốt d4, phù hợp người mới.',
                line: ['Bxd2+', 'Nbxd2', 'd5', 'exd5', 'Nxd5', 'Qb3', 'Na5', 'Qa4+', 'Nc6']
              },
              {
                move: 'Nc3', tag: 'trap', title: 'Bẫy Greco & Tấn Công Möller (7.Nc3!)',
                intent: 'Thí tốt e4 để lấy tốc độ nhập thành và đòn Re1/Ba3/Qb3!',
                line: [
                  { move: 'Nxe4', tag: 'best' },
                  { move: 'O-O', tag: 'best', intent: 'Bỏ mặc Mã c3!' }
                ],
                children: [
                  {
                    move: 'Nxc3', tag: 'sideline', title: 'Đen ăn Mã c3 → Bẫy 10.Ba3!',
                    line: ['bxc3'],
                    children: [
                      {
                        move: 'Bxc3', tag: 'blunder', title: 'Greco Trap: 9...Bxc3?? thua ngay 10.Ba3!',
                        eval: '+4.5',
                        line: ['Ba3', 'Bxa1', 'Re1+', 'Ne7', 'Rxe7+', 'Qxe7', 'Bxe7', 'Kxe7', 'Qxa1']
                      },
                      {
                        move: 'd5', tag: 'best', title: 'Đen phản chuẩn 9...d5!',
                        line: ['cxb4', 'dxc4', 'Re1+', 'Ne7', 'Bg5', 'Be6', 'Qa4+']
                      }
                    ]
                  },
                  {
                    move: 'Bxc3', tag: 'best', title: 'Tấn Công Möller (8...Bxc3 9.d5!)',
                    intent: 'Bỏ luôn Tượng/Xe? Không, đẩy ngay 9.d5! đuổi Mã c6 và mở cột e!',
                    line: [
                      { move: 'd5', tag: 'trap', title: 'Đòn Möller (9.d5!)', intent: 'Tấn công Mã c6 — nếu 9...Na5 thì 10.bxc3 Nxc4 11.Qd4! bắt lại quân với đòn tấn công bão táp!' },
                      { move: 'Bf6', tag: 'best' },
                      { move: 'Re1', tag: 'best' },
                      { move: 'Ne7', tag: 'best' },
                      { move: 'Rxe4', tag: 'best' },
                      { move: 'd6', tag: 'best' },
                      { move: 'Bg5', tag: 'trap', intent: 'Trắng phát triển toàn quân, nhắm vào f6 và Vua Đen!' }
                    ]
                  }
                ]
              }
            ]
          },
          {
            move: 'e5', tag: 'blunder', title: 'CẠM BẪY TỰ HẠI: 6.e5? dính 6...d5!',
            intent: 'Đừng vội đẩy e5 khi chưa ổn định trung tâm — Đen có phản đòn ...d5!',
            eval: '-1.0',
            line: ['d5', 'exf6', 'dxc4', 'fxg7', 'Rg8', 'cxd4', 'Nxd4']
          }
        ]
      },

      // 4.b4 (Evans Gambit C51-C52)
      {
        move: 'b4', tag: 'trap', title: 'Evans Gambit (4.b4! — C51/C52)',
        intent: 'Thí tốt cánh b để lấy cặp tốt trung tâm + đường chéo a3-f8 sát thủ!',
        children: [
          {
            move: 'Bxb4', tag: 'best', title: 'Evans Chấp Nhận (4...Bxb4 5.c3)',
            line: [{ move: 'c3', tag: 'best' }],
            children: [
              {
                move: 'Ba5', tag: 'best', title: 'Biến Chính 5...Ba5 6.d4 exd4 7.O-O',
                line: ['d4', 'exd4', 'O-O'],
                children: [
                  {
                    move: 'dxc3', tag: 'blunder', title: 'Đen tham ăn 7...dxc3?! → 8.Qb3!',
                    line: ['Qb3', 'Qf6', 'e5', 'Qg6', 'Nxc3', 'Nge7', 'Ba3']
                  },
                  {
                    move: 'Nge7', tag: 'best', title: 'Biến Morozevich–Adams (7...Nge7 8.Ng5!)',
                    line: ['Ng5', 'd5', 'exd5', 'Ne5', 'Bb3', 'O-O', 'cxd4', 'Ng4']
                  },
                  {
                    move: 'd3', tag: 'sideline', title: 'Ván Bất Tử Evergreen (Anderssen–Dufresne 1852)',
                    line: [
                      'Qb3', 'Qf6', 'e5', 'Qg6', 'Re1', 'Nge7', 'Ba3', 'b5', 'Qxb5', 'Rb8',
                      'Qa4', 'Bb6', 'Nbd2', 'Bb7', 'Ne4', 'Qf5', 'Bxd3', 'Qh5',
                      { move: 'Nf6+', tag: 'trap', intent: 'Đòn thí Mã mở đường cho tuyệt phẩm!' },
                      'gxf6', 'exf6', 'Rg8',
                      { move: 'Rad1', tag: 'trap', intent: 'Nước chờ lạnh lùng nhất lịch sử cờ vua!' },
                      'Qxf3', 'Rxe7+', 'Nxe7',
                      { move: 'Qxd7+', tag: 'trap', intent: 'Thí Hậu chiếu hết!!' },
                      'Kxd7', 'Bf5+', 'Ke8', 'Bd7+', 'Kf8', 'Bxe7#'
                    ]
                  }
                ]
              },
              {
                move: 'Bc5', tag: 'sideline', title: 'Đen lùi 5...Bc5 (Bẫy Bxf7+!)',
                line: ['d4', 'exd4', 'O-O'],
                children: [
                  { move: 'dxc3', tag: 'blunder', line: ['Bxf7+', 'Kxf7', 'Qd5+'] },
                  { move: 'd6', tag: 'best', line: ['cxd4', 'Bb6', 'Nc3', 'Na5', 'Bd3'] }
                ]
              },
              {
                move: 'Be7', tag: 'solid', title: 'Phòng thủ rắn 5...Be7',
                line: ['d4', 'Na5', 'Be2', 'exd4', 'Qxd4', 'Nf6', 'e5']
              }
            ]
          },
          {
            move: 'Bb6', tag: 'solid', title: 'Evans Từ Chối (4...Bb6)',
            line: ['a4', 'a6', 'Nc3', 'Nf6', 'Nd5', 'Nxd5', 'exd5', 'e4', 'dxc6']
          }
        ]
      },

      // 4.O-O Nf6 5.d4 (Max Lange Attack)
      {
        move: 'O-O', tag: 'trap', title: 'Tấn Công Max Lange (4.O-O Nf6 5.d4!)',
        intent: 'Mời Đen vào trận hỗn chiến trung tâm kinh điển thời Lãng Mạn.',
        line: [
          'Nf6', 'd4', 'exd4',
          { move: 'e5', tag: 'trap', title: 'Đòn Max Lange (6.e5!)', intent: 'Đuổi Mã f6 ngay khi cột e sẵn sàng đón Xe!' },
          'd5', 'exf6', 'dxc4', 'Re1+', 'Be6', 'Ng5', 'Qd5', 'Nc3', 'Qf5', 'Nce4', 'O-O-O',
          'g4', 'Qe5', 'Nxe6', 'fxe6', 'fxg7', 'Rhg8', 'Bh6'
        ]
      }
    ]
  });

  // =========================================================================
  // PART 3: TWO KNIGHTS WITHOUT ...Bc5 (3...Nf6 4.d3 — CHAPTER 3 COMPLETE)
  // =========================================================================
  DB.registerOpening({
    id: 'w-italian-two-knights-slow',
    name: 'Chống Hai Mã Hiện Đại 4.d3 — Chương 3 Toàn Tập (Phần 3/5)',
    englishName: 'Winning with the Slow Italian • 4...Be7 7.a4 • 4...h6 • 4...d5 • 4...d6',
    eco: 'C55 • C56',
    color: 'w',
    category: 'open',
    isItalianPro: true,
    style: 'solid',
    eloRange: '1000 – 2100',
    difficulty: 3,
    summary: 'Toàn bộ Chương 3 sách Winning with the Slow Italian: xử lý chuẩn xác 3...Nf6 4.d3 trước 4...Be7 (cả 7 phương án sau 7.a4!), 4...h6, 4...d6?! và 4...d5?!.',
    coreGoals: [
      'Gặp 4...Be7 5.O-O O-O 6.Re1 d6 7.a4: Đẩy a4 sớm để giữ ô thoát a2 cho Tượng c4 và chiếm không gian cánh Hậu!',
      'Gặp 7...Na5: Rút 8.Ba2 c5 9.c3 Nc6 10.Na3 Be6 → ĐỔI NGAY 11.Bxe6! fxe6 12.Bd2 rồi đẩy b4-b5 đè bẹp cánh Hậu!',
      'Gặp 7...Kh8 (kế hoạch ...Ng8 + ...f5): Chặn cứng bằng 8.a5 a6 9.h3! (ngăn ...Bg4) rồi 10.Nc3 f5 11.Nd5!',
      'Gặp 4...h6 5.O-O d6 6.c3 g6: Đập thẳng trung tâm 7.d4! (vì 7.Re1 quá chậm!).',
      'Gặp 4...d6?!: Phản đòn 5.Ng5! d5 6.exd5 Nxd5 7.Nc3! vì có tốt d3 giữ e4!'
    ],
    setupMoves: [
      'e4', 'e5', 'Nf3', 'Nc6', 'Bc4',
      { move: 'Nf6', tag: 'best', title: 'Phòng Thủ Hai Mã (3...Nf6)' },
      { move: 'd3', tag: 'best', title: 'Ý Hiện Đại 4.d3 (Không mạo hiểm 4.Ng5)', intent: 'Tránh bẫy Traxler và giữ thế trận chặt chẽ với ưu thế trường kỳ.' }
    ],
    branches: [
      // Mainline 4...Be7 5.O-O O-O 6.Re1 d6 7.a4
      {
        move: 'Be7', tag: 'best', title: 'Biến Chính 4...Be7',
        line: [
          { move: 'O-O', tag: 'best' },
          { move: 'O-O', tag: 'best' },
          { move: 'Re1', tag: 'best', intent: 'Chặn đứng đòn ...d7-d5!' },
          { move: 'd6', tag: 'best' },
          { move: 'a4', tag: 'best', title: 'Nước Chuẩn 7.a4! (7 phương án của Đen)', intent: 'Tạo ô thoát a2 cho Tượng c4 và mở đường đẩy tốt cánh Hậu.' }
        ],
        children: [
          // 1) 7...Na5 (Mainline)
          {
            move: 'Na5', tag: 'best', title: 'Phương án chính 7...Na5 8.Ba2 c5',
            line: [
              'Ba2', 'c5', 'c3', 'Nc6',
              { move: 'Na3', tag: 'best', intent: 'Chuyển Mã ra c4 hoặc c2 (linh hoạt hơn Nbd2 vì chừa d2 cho Tượng c1)!' }
            ],
            children: [
              {
                move: 'Be6', tag: 'best', title: '10...Be6 → Đổi ngay 11.Bxe6! fxe6 12.Bd2',
                line: [
                  { move: 'Bxe6', tag: 'best', intent: 'Phá cấu trúc tốt Đen và khóa trung tâm!' },
                  'fxe6',
                  { move: 'Bd2', tag: 'best', intent: 'Chuẩn bị đẩy b4-b5 chiếm không gian cánh Hậu!' }
                ],
                children: [
                  { move: 'Qd7', tag: 'best', line: ['b4', 'cxb4', 'cxb4', 'd5', 'b5', 'Nd8', 'Nxe5'] },
                  { move: 'd5', tag: 'sideline', line: ['exd5', 'exd5', 'Nxe5', 'Nxe5', 'Rxe5', 'Bd6', 'Re1', 'Qd7', 'h3', 'a6', 'Nc2'] }
                ]
              },
              {
                move: 'h6', tag: 'sideline', title: 'Đen chờ 10...h6 → 11.Bd2 Rb8 12.Nc4',
                line: ['Bd2', 'Rb8', 'Nc4', 'b5', 'axb5', 'Rxb5', 'Ne3', 'Re8', 'h3']
              }
            ]
          },
          // 2) 7...Kh8 (Dangerous ...Ng8 + ...f5 plan)
          {
            move: 'Kh8', tag: 'trap', title: 'Phương án nguy hiểm 7...Kh8 (kế hoạch ...f5)',
            intent: 'Đen muốn rút ...Ng8 và đẩy ...f5 phản công cánh Vua.',
            line: [
              { move: 'a5', tag: 'best', intent: 'Đe dọa 9.a6 và khóa cánh Hậu!' },
              'a6',
              { move: 'h3', tag: 'best', intent: 'Ngăn ...Bg4 trước khi đưa Mã ra c3!' },
              'Ng8', 'Nc3', 'f5',
              { move: 'Nd5', tag: 'best', title: 'Trạm tiền đồn 11.Nd5!', intent: 'Cắm Mã vào trung tâm để phản công khi Đen mở cánh f.' }
            ],
            children: [
              {
                move: 'fxe4', tag: 'best',
                line: ['dxe4', 'Nf6', 'c3', 'Be6', 'Ba2', 'Bg8']
              },
              {
                move: 'Nf6', tag: 'trap', title: 'Bẫy 11...Nf6!? → Đáp trả 12.Ng5!',
                intent: 'Đen gài bẫy lặp nước hoặc hy sinh — Trắng nhảy 12.Ng5! công thẳng h7/f7!',
                line: ['Ng5', 'Ng8', 'Qh5', 'Nh6', 'c3', 'f4', 'Nxe7', 'Qxe7', 'g3']
              },
              {
                move: 'Bf6', tag: 'solid',
                line: ['b4', 'fxe4', 'dxe4', 'Nce7', 'Ra3']
              }
            ]
          },
          // 3) 7...Be6
          {
            move: 'Be6', tag: 'solid', title: 'Chắc chắn 7...Be6 8.Nbd2',
            line: ['Nbd2'],
            children: [
              { move: 'Bxc4', tag: 'sideline', line: ['Nxc4', 'Re8', 'Ne3', 'Bf8', 'c3', 'g6'] },
              {
                move: 'Qd7', tag: 'best',
                line: ['c3'],
                children: [
                  { move: 'Rae8', tag: 'sideline', line: ['b4', 'h6', 'Bxe6', 'Qxe6', 'Nf1'] },
                  { move: 'h6', tag: 'best', line: ['a5', 'a6', 'Qb3', 'Rab8'] }
                ]
              }
            ]
          },
          // 4) 7...Bg4
          {
            move: 'Bg4', tag: 'sideline', title: '7...Bg4 (Đuổi lấy nhịp 8.h3 Bh5 9.c3)',
            line: ['h3', 'Bh5', 'c3', 'd5', 'exd5', 'Nxd5', 'a5']
          },
          // 5) 7...h6
          {
            move: 'h6', tag: 'sideline', title: '7...h6 (Đổi qua g5) → 8.a5 a6 9.c3 Nh7',
            line: ['a5', 'a6', 'c3', 'Nh7', 'Nbd2', 'Ng5', 'Nf1', 'Bg4', 'Bxg5', 'Bxg5', 'h3']
          },
          // 6) 7...Nd4
          {
            move: 'Nd4', tag: 'sideline', title: '7...Nd4 → 8.Nxd4 exd4 9.c3',
            line: ['Nxd4', 'exd4', 'c3', 'dxc3', 'Nxc3', 'c6', 'Qb3']
          },
          // 7) 7...a5
          {
            move: 'a5', tag: 'sideline', title: '7...a5 → 8.h3!? Ngăn g4',
            line: ['h3', 'Be6', 'Na3', 'Bxc4', 'Nxc4', 'Nd7', 'c3']
          }
        ]
      },

      // A) 4...h6 (Fianchetto g6 + Bg7)
      {
        move: 'h6', tag: 'sideline', title: 'Biến A: 4...h6 (Chuẩn bị ...g6-Bg7)',
        intent: 'Đen muốn phát triển Tượng lên g7 đánh vào trung tâm.',
        line: [
          'O-O', 'd6', 'c3', 'g6',
          { move: 'd4', tag: 'best', title: 'Đánh thẳng 7.d4! (Không chơi 7.Re1 chậm)', intent: 'Phá trung tâm ngay khi Đen chưa nhập thành.' }
        ],
        children: [
          {
            move: 'Bg7', tag: 'blunder', title: 'Sai lầm: 7...Bg7? mất tốt/quân',
            eval: '+2.5',
            puzzleSolution: ['dxe5', 'dxe5', 'Qxd8+', 'Nxd8', 'Nxe5'],
            puzzleTitle: 'Chương 3: Phạt 7...Bg7? sau 4...h6',
            puzzlePrompt: 'Đen vừa đi 7...Bg7? bỏ mặc tốt e5. Hãy khai thác trung tâm ngay!',
            line: ['dxe5', 'dxe5', 'Qxd8+', 'Nxd8', 'Nxe5', 'Nxe4', 'Re1', 'Nd6', 'Nxf7+']
          },
          {
            move: 'Bg4', tag: 'blunder', title: 'Sai lầm lớn: 7...Bg4? dính 8.Qb3!',
            eval: '+2.8',
            puzzleSolution: ['Qb3', 'Qd7', 'Bxf7+', 'Qxf7', 'Qxb7'],
            puzzleTitle: 'Fedorchuk–Bednarek: Đòn Qb3! công f7 & b7',
            puzzlePrompt: 'Đen ghim 7...Bg4? và bỏ ngỏ ô b7 lẫn f7. Tìm đòn tấn công kép chết người cho Trắng!',
            line: ['Qb3', 'Qd7', 'Bxf7+', 'Qxf7', 'Qxb7', 'Kd7', 'd5']
          },
          {
            move: 'Qe7', tag: 'best', title: 'Chuẩn nhất cho Đen: 7...Qe7 8.Nbd2 Bg7 9.Re1 O-O 10.h3',
            line: ['Nbd2', 'Bg7', 'Re1', 'O-O', 'h3'],
            children: [
              { move: 'Bd7', tag: 'best', line: ['Nf1', 'Rae8', 'Ng3', 'Qd8', 'Bd3'] },
              { move: 'Kh8', tag: 'sideline', line: ['Nf1', 'exd4', 'cxd4', 'Nxe4', 'd5', 'Nb4', 'a3'] },
              { move: 'Qd8', tag: 'best', line: ['Bb5', 'Nd7', 'Nc4', 'exd4', 'cxd4'] }
            ]
          },
          {
            move: 'exd4', tag: 'solid',
            line: ['cxd4', 'Bg7', 'Nc3', 'O-O', 'd5', 'Ne7', 'Re1', 'a6', 'Nd4']
          }
        ]
      },

      // B) 4...d6?! (Typical amateur mistake!)
      {
        move: 'd6', tag: 'blunder', title: 'Biến B: Sai lầm hay gặp 4...d6?! → 5.Ng5!',
        intent: 'Đen thụ động đi ...d6 sau khi có 4.d3 — Trắng nhảy thẳng 5.Ng5! mạnh hơn bản thường rất nhiều!',
        eval: '+1.2',
        puzzleSolution: ['Ng5', 'd5', 'exd5', 'Nxd5', 'Nc3'],
        puzzleTitle: 'Phạt 4...d6?! trong Slow Italian',
        puzzlePrompt: 'Đen vừa đi 4...d6?!. Hãy tấn công ngay vào điểm yếu f7 rồi khai thác tốt d3 để áp đảo!',
        line: [
          { move: 'Ng5', tag: 'trap', intent: 'Tấn công f7 ngay lập tức!' },
          'd5', 'exd5', 'Nxd5',
          { move: 'Nc3', tag: 'best', intent: 'Nhờ tốt đã ở d3, Trắng đánh Nc3 tấn công d5 với nhịp cực mạnh!' },
          'Be6', 'Nxe6', 'fxe6', 'Ne4'
        ]
      },

      // C) 4...d5?!
      {
        move: 'd5', tag: 'blunder', title: 'Biến C: Phản công non 4...d5?!',
        intent: 'Đen hy vọng mở trung tâm nhưng lại mất nhiều nhịp phát triển.',
        line: ['exd5', 'Nxd5', 'O-O'],
        children: [
          {
            move: 'Bc5', tag: 'sideline', title: 'Đen cố gài bẫy 8...Qh4 → Phá bằng 9.Nf3!',
            line: ['Re1', 'O-O', 'Nxe5', 'Qh4', { move: 'Nf3', tag: 'best', intent: 'Cắt đứt đòn Qxf2+, ép Đen chịu trận!' }, 'Qxf2+', 'Kh1', 'Nf6', 'Re2', 'Ng4', 'c3']
          },
          {
            move: 'Be7', tag: 'best',
            line: ['Re1', 'f6', 'h3', 'Nb6', 'Bb3', 'Bf5', 'a4']
          },
          {
            move: 'Bg4', tag: 'sideline',
            line: ['h3', 'Bh5', 'Re1', 'Be7', 'g4', 'Bg6', 'Nxe5', 'Nxe5', 'Rxe5', 'Nb6', 'Bb3']
          }
        ]
      }
    ]
  });

  // =========================================================================
  // PART 4: SHARP TWO KNIGHTS 4.Ng5 / 4.d4 / 4.Nc3 (C55–C59)
  // =========================================================================
  DB.registerOpening({
    id: 'w-italian-two-knights-sharp',
    name: 'Tấn Công Hai Mã Sắc Bén — Fried Liver • Polerio • Traxler (Phần 4/5)',
    englishName: 'ECO C55–C59 • 4.Ng5 • Ulvestad • Fritz • Center Fork Warning',
    eco: 'C55–C59',
    color: 'w',
    category: 'gambit',
    isItalianPro: true,
    style: 'attack',
    eloRange: '600 – 1800',
    difficulty: 2,
    summary: 'Toàn bộ lý thuyết sắc bén sau 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6: Fried Liver (5...Nxd5?), Polerio/Steinitz (5...Na5), Ulvestad (5...b5), Fritz (5...Nd4), phá Traxler (4...Bc5) và bẫy 4.Nc3.',
    coreGoals: [
      'Gặp 4.Ng5 d5 5.exd5 Na5 (Polerio C58–C59): Chiếu 6.Bb5+ c6 7.dxc6 bxc6 rồi rút 8.Be2 (tránh 8.Qf3 Rb8 9.Bxc6+? mất nhiều thế!).',
      'Gặp 5...b5 (Ulvestad) hoặc 5...Nd4 (Fritz): Đều rút 6.Bf1! để giữ an toàn và giữ tốt hơn.',
      'Gặp 4...Bc5 (Traxler): ĐỪNG ăn 5.Nxf7?? — ăn 5.Bxf7+! Ke7 6.Bb3 thắng sạch 1 tốt và tước nhập thành!',
      'Cảnh giác: Sau 3...Nf6 ĐỪNG đi 4.Nc3?! vì Đen có đòn Chĩa Trung Tâm 4...Nxe4 5.Nxe4 d5!'
    ],
    setupMoves: [
      'e4', 'e5', 'Nf3', 'Nc6', 'Bc4',
      { move: 'Nf6', tag: 'best', title: 'Phòng Thủ Hai Mã (3...Nf6)' }
    ],
    branches: [
      // 4.Ng5
      {
        move: 'Ng5', tag: 'trap', title: 'Tấn Công 4.Ng5! (C57–C59)',
        intent: 'Đánh thẳng điểm yếu f7 — chia làm Fried Liver, Polerio, Ulvestad, Fritz và Traxler.',
        arrows: [{ from: 'g5', to: 'f7', color: 'red' }, { from: 'c4', to: 'f7', color: 'red' }],
        children: [
          {
            move: 'd5', tag: 'best', title: 'Chặn chéo 4...d5 5.exd5',
            line: [{ move: 'exd5', tag: 'best' }],
            children: [
              // Mainline 5...Na5 (C58-C59)
              {
                move: 'Na5', tag: 'best', title: 'Biến Chính Polerio / Steinitz (5...Na5 — C58/C59)',
                intent: 'Đen thí tốt để đuổi Tượng c4 và phản công mạnh mẽ.',
                line: ['Bb5+', 'c6', 'dxc6', 'bxc6'],
                children: [
                  {
                    move: 'Be2', tag: 'best', title: 'Biến Chính 8.Be2 h6 9.Nf3 e4 10.Ne5',
                    intent: 'Rút Tượng an toàn và chuẩn bị d4 đánh bật trung tâm Đen.',
                    line: ['h6', 'Nf3', 'e4', 'Ne5', 'Bd6', 'd4', 'exd3', 'Nxd3', 'Qc7']
                  },
                  {
                    move: 'Bd3', tag: 'solid', title: 'Biến 8.Bd3 (Kiểm soát e4)',
                    line: ['Nd5', 'Nf3', 'Bd6', 'O-O', 'O-O', 'Re1']
                  },
                  {
                    move: 'Qf3', tag: 'sideline', title: 'Biến 8.Qf3 (Cảnh giác 9.Bxc6+?)',
                    line: ['Rb8'],
                    children: [
                      { move: 'Bd3', tag: 'best', line: ['Be7', 'Nc3', 'O-O'] },
                      { move: 'Bxc6', tag: 'blunder', title: 'Đừng ham ăn 9.Bxc6+? Nxc6 10.Qxc6+ Nd7!', line: ['Nxc6', 'Qxc6+', 'Nd7', 'Ne4', 'Bb7'] }
                    ]
                  }
                ]
              },
              // Fried Liver 5...Nxd5?!
              {
                move: 'Nxd5', tag: 'blunder', title: 'Fried Liver Attack (5...Nxd5?? 6.Nxf7!)',
                eval: '+2.5',
                line: ['Nxf7', 'Kxf7', 'Qf3+', 'Ke6', 'Nc3', 'Nb4', 'O-O', 'c6', 'd4']
              },
              // Ulvestad 5...b5
              {
                move: 'b5', tag: 'sideline', title: 'Biến Ulvestad (5...b5) → Đáp 6.Bf1!',
                line: [{ move: 'Bf1', tag: 'best', intent: 'Lùi về f1 giữ chắc mọi ô và tấn công lại tốt b5!' }, 'Nxd5', 'Bxb5', 'Bb7', 'd4']
              },
              // Fritz 5...Nd4
              {
                move: 'Nd4', tag: 'sideline', title: 'Biến Fritz (5...Nd4) → Đáp 6.c3 b5 7.Bf1!',
                line: ['c3', 'b5', 'Bf1', 'Nxd5', 'Ne4', 'Qh4', 'Ng3']
              }
            ]
          },
          // Traxler 4...Bc5
          {
            move: 'Bc5', tag: 'sideline', title: 'Phản Công Traxler (4...Bc5?!)',
            children: [
              {
                move: 'Bxf7+', tag: 'best', title: 'Phá Traxler chuẩn: 5.Bxf7+! Ke7 6.Bb3',
                eval: '+1.6',
                line: ['Ke7', 'Bb3', 'Rf8', 'O-O', 'd6', 'd3', 'Qe8', 'Nc3']
              },
              {
                move: 'Nxf7', tag: 'blunder', title: 'CẠM BẪY TRAXLER: 5.Nxf7?? Bxf2+!',
                eval: '-2.5',
                line: ['Bxf2+', 'Kf1', 'Qe7', 'Nxh8', 'd5', 'exd5', 'Nd4', 'd6', 'cxd6']
              }
            ]
          }
        ]
      },

      // 4.d4 (Scotch / Max Lange style)
      {
        move: 'd4', tag: 'trap', title: 'Đòn Trung Tâm 4.d4 exd4 5.O-O',
        line: ['exd4', 'O-O'],
        children: [
          { move: 'Nxe4', tag: 'best', line: ['Re1', 'd5', 'Bxd5', 'Qxd5', 'Nc3', 'Qa5', 'Nxe4', 'Be6'] },
          { move: 'Bc5', tag: 'best', line: ['e5', 'd5', 'exf6', 'dxc4', 'Re1+', 'Be6'] }
        ]
      },

      // 4.Nc3 warning (Center Fork Trick)
      {
        move: 'Nc3', tag: 'blunder', title: 'CẢNH BÁO: 4.Nc3?! dính Chĩa Trung Tâm 4...Nxe4!',
        intent: 'Nước tự nhiên nhưng lại giúp Đen gỡ sạch áp lực và chiếm trung tâm.',
        eval: '0.0',
        line: ['Nxe4', 'Nxe4', 'd5', 'Bd3', 'dxe4', 'Bxe4', 'Bd6']
      }
    ]
  });

  // =========================================================================
  // PART 5: 3RD MOVE SIDELINES & GM MODEL GAMES (C50)
  // =========================================================================
  DB.registerOpening({
    id: 'w-italian-sidelines',
    name: 'Biến Phụ Nước 3, Bẫy Kinh Điển & Ván Mẫu GM (Phần 5/5)',
    englishName: 'ECO C50 • Hungarian • Blackburne • Légal • Steinitz & Socko Games',
    eco: 'C50',
    color: 'w',
    category: 'open',
    isItalianPro: true,
    style: 'trap',
    eloRange: '600 – 1900',
    difficulty: 2,
    summary: 'Bao phủ toàn bộ các phương án dị của Đen ở nước thứ 3 (Hungarian 3...Be7, Blackburne 3...Nd4, Légal 3...d6, Rousseau 3...f5, 3...g6, 3...h6) CỘNG THÊM 2 ván đấu mẫu kinh điển từ sách để thấu hiểu chiến lược trung-tàn cuộc!',
    coreGoals: [
      'Gặp 3...Be7 (Hungarian), 3...g6, 3...h6?, 3...f5?! → Đánh ngay trung tâm bằng d4! (hoặc c3+d4) để trừng phạt việc Đen không kiểm soát d4.',
      'Gặp 3...Nd4?! (Blackburne Shilling): Đừng ăn 4.Nxe5?? Qg5! — đổi ngay 4.Nxd4! exd4 5.c3.',
      'Học cách xử lý trung cuộc từ 2 ván mẫu: Steinitz-Zukertort (1886 — đánh g4 + chuyển cánh c4!) và Socko-Brunello (2015 — tấn công cánh Vua Ngf5 + g4-g5!).'
    ],
    setupMoves: ['e4', 'e5', 'Nf3', 'Nc6'],
    branches: [
      {
        move: 'Bc4', tag: 'best', title: 'Các Biến Phụ Nước 3 & Ván Mẫu Slow Italian',
        children: [
          // 3...Be7 Hungarian Defense
          {
            move: 'Be7', tag: 'sideline', title: 'Phòng Thủ Hungary (3...Be7)',
            intent: 'Đen chơi cực kỳ thụ động để tránh các bẫy của Ý.',
            line: ['d4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'O-O', 'O-O', 'Nxe4', 'Nxe4', 'd5', 'Nxc6', 'bxc6', 'Bd3']
          },
          // 3...Nd4?! Blackburne Shilling
          {
            move: 'Nd4', tag: 'blunder', title: 'Bẫy Blackburne Shilling (3...Nd4?!) & Cách Phá',
            children: [
              { move: 'Nxd4', tag: 'best', line: ['exd4', 'c3', 'Bc5', 'Bxf7+', 'Kxf7', 'Qh5+', 'g6', 'Qxc5'] },
              { move: 'Nxe5', tag: 'blunder', line: ['Qg5', 'Nxf7', 'Qxg2', 'Rf1', 'Qxe4+', 'Be2', 'Nf3#'] }
            ]
          },
          // 3...d6 Legal's Mate
          {
            move: 'd6', tag: 'sideline', title: '3...d6 (Nửa Ý / Bẫy Chiếu Hết Légal)',
            line: ['Nc3', 'Bg4', 'h3'],
            children: [
              { move: 'Bh5', tag: 'blunder', line: ['Nxe5', 'Bxd1', 'Bxf7+', 'Ke7', 'Nd5#'] },
              { move: 'Bxf3', tag: 'solid', line: ['Qxf3', 'Nf6', 'd3', 'Be7', 'a3'] }
            ]
          },
          // 3...f5?! Rousseau Gambit
          {
            move: 'f5', tag: 'blunder', title: 'Gambit Rousseau (3...f5?!) → 4.d4!',
            line: ['d4', 'fxe4', 'Nxe5', 'd5', 'Qh5+', 'g6', 'Nxg6', 'Nf6', 'Qh4']
          },
          // 3...g6
          {
            move: 'g6', tag: 'sideline', title: '3...g6 (Chương 1 sách Slow Italian) → 4.d4!',
            line: ['d4', 'exd4', 'c3', 'Bg7', 'cxd4', 'd6', 'h3', 'Nf6', 'Nc3', 'O-O', 'O-O']
          },
          // 3...h6?
          {
            move: 'h6', tag: 'blunder', title: '3...h6? chậm nhịp → 4.d4!',
            line: ['d4', 'exd4', 'Nxd4', 'Bc5', 'Be3', 'Bb6', 'Nc3']
          },
          // Model GM Game: Socko vs Brunello (2015)
          {
            move: 'Bc5', tag: 'best', title: 'Ván Mẫu GM: Socko–Brunello (2015) — Công Cánh Vua',
            intent: 'Chiến lược tấn công cánh Vua mẫu mực nhất của Slow Italian sau 12...Bxb3 13.axb3!',
            line: [
              'c3', 'Nf6', 'd3', 'd6', 'Nbd2', 'a6', 'Bb3', 'O-O', 'O-O', 'Ba7',
              'h3', 'h6', 'Re1', 'Re8', 'Nf1', 'Be6', 'Ng3', 'Qd7',
              { move: 'Nh4', tag: 'trap', title: 'Nước mẫu 13.Nh4! (Chuẩn bị Nf5 & Qf3)', intent: 'Bỏ qua Bb3 để xông Mã lên f5!' },
              'Bxb3', 'axb3', 'd5', 'Qf3', 'Re6',
              { move: 'Ngf5', tag: 'trap', intent: 'Chiếm pháo đài f5 cực mạnh!' },
              'Kh7',
              { move: 'g4', tag: 'trap', intent: 'Bắt đầu cơn bão tốt g4-g5 phá hủy thành Vua Đen!' },
              'dxe4', 'dxe4', 'Ng8', 'g5'
            ]
          }
        ]
      },
      {
        move: 'Bb5', tag: 'solid', title: 'Ý Trong Áo Tây Ban Nha (Chương 1 Modernized Italian)',
        intent: 'Cách chuyển hóa Ruy Lopez sang cấu trúc Ý Slow Italian như Vachier-Lagrave & Steinitz.',
        line: ['Nf6', 'd3'],
        children: [
          {
            move: 'Bc5', tag: 'best', title: 'Ván MVL–Nakamura: 7.Bc4! Chuyển Về Ý',
            line: ['c3', 'O-O', 'O-O', 'Re8', { move: 'Bc4', tag: 'trap', intent: 'Chuyển thẳng về đường chéo a2-g8 của Ván Cờ Ý!' }, 'd6', 'Nbd2']
          },
          {
            move: 'd6', tag: 'solid', title: 'Ván Kinh Điển Steinitz–Zukertort (1886)',
            line: [
              'c3', 'g6', 'd4', 'Bd7', 'Nbd2', 'Bg7',
              { move: 'dxe5', tag: 'best', intent: 'Đóng đường chéo h8-a1 của Tượng g7 (chiến lược Steinitz!).' },
              'Nxe5', 'Nxe5', 'dxe5', 'Qe2', 'O-O', 'Bd3', 'Qe7', 'f3', 'Bc6',
              'Nb3', 'a5', 'Be3', 'Nd7', 'h4', 'a4', 'Nd2', 'h6', 'h5', 'g5',
              { move: 'Nf1', tag: 'trap', intent: 'Đưa Mã hướng tới ô g3-f5 — nguyên mẫu của Slow Italian hiện đại!' },
              'Nc5', 'Bc2', 'Rfd8', 'Ng3'
            ]
          }
        ]
      }
    ]
  });

  // =========================================================================
  // EXTRA ITALIAN MASTERCLASS PUZZLES (FROM BOOKS & TUTORIALS)
  // =========================================================================
  const ITALIAN_PRO_PUZZLES = [
    {
      id: 'pz_slow_italian_5d5',
      openingId: 'w-italian',
      openingName: 'Ý Hiện Đại (Slow Italian)',
      title: 'Phạt nước ...d5? sớm sau 5.d3',
      prompt: 'Đen tưởng có thể đánh 5...d5? ngay khi Trắng đi 5.d3. Tìm đòn đánh đôi d5 và f7/b7!',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd5'],
      solution: ['exd5', 'Nxd5', 'Qb3'],
      hint: 'Ăn tốt d5 trước, rồi đưa Hậu ra đường chéo tấn công kép!',
      theme: 'Tấn công kép Slow Italian',
      difficulty: 1
    },
    {
      id: 'pz_moller_9d5',
      openingId: 'w-italian-gambits',
      openingName: 'Tấn Công Möller (Giuoco Piano)',
      title: 'Đòn Möller 9.d5! sau 8...Bxc3',
      prompt: 'Đen vừa ăn Mã c3 (8...Bxc3) trong biến Greco/Möller. Đừng ăn lại tốt ngay — đẩy nước nào đuổi Mã c6 để mở cột e?',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb4+', 'Nc3', 'Nxe4', 'O-O', 'Bxc3'],
      solution: ['d5'],
      hint: 'Đẩy tốt d4 lên d5 tấn công Mã c6 và chuẩn bị Re1!',
      theme: 'Thí quân đánh chiếm cột mở',
      difficulty: 2
    },
    {
      id: 'pz_evergreen_finish',
      openingId: 'w-italian-gambits',
      openingName: 'Evans Gambit (Evergreen 1852)',
      title: 'Thí Hậu Chiếu Hết Bất Tử (Evergreen Game)',
      prompt: 'Ván đấu bất tử Anderssen–Dufresne (1852)! Đen vừa ăn Xe e7 (20...Nxe7). Tìm nước thí Hậu chiếu hết kinh điển trong 4 nước!',
      setupMoves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4', 'c3', 'Ba5', 'd4', 'exd4',
        'O-O', 'd3', 'Qb3', 'Qf6', 'e5', 'Qg6', 'Re1', 'Nge7', 'Ba3', 'b5', 'Qxb5', 'Rb8',
        'Qa4', 'Bb6', 'Nbd2', 'Bb7', 'Ne4', 'Qf5', 'Bxd3', 'Qh5', 'Nf6+', 'gxf6', 'exf6', 'Rg8',
        'Rad1', 'Qxf3', 'Rxe7+', 'Nxe7'
      ],
      solution: ['Qxd7+', 'Kxd7', 'Bf5+', 'Ke8', 'Bd7+', 'Kf8', 'Bxe7#'],
      hint: 'Mã e7 bị ghim/vừa ăn Xe? Thí Hậu Qxd7+! rồi dùng cặp Tượng d3 & a3 chiếu hết!',
      theme: 'Thí Hậu & Đòn Cặp Tượng Chiếu Hết',
      difficulty: 3
    },
    {
      id: 'pz_chigorin_trap_mate',
      openingId: 'w-italian',
      openingName: 'Bẫy Chigorin (Italian 4.d3)',
      title: 'Trừng phạt Trắng ăn 9.Nxg5?? trong Bẫy Chigorin',
      prompt: 'Trắng vừa tham ăn tốt g5 (9.Nxg5??) mặc kệ đòn ...h5. Cầm Đen tung bão h4-hxg3 để giăng lưới chiếu hết!',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'Nf6', 'O-O', 'd6', 'Bg5', 'h6', 'Bh4', 'g5', 'Bg3', 'h5', 'Nxg5'],
      solution: ['h4', 'Nxf7', 'hxg3', 'Nxd8', 'Bg4'],
      hint: 'Đẩy 9...h4! tấn công Tượng g3 — nếu 10.Nxf7 thì ăn 10...hxg3! bất chấp Hậu d8!',
      theme: 'Phá thành Vua & Thí Hậu Chigorin',
      difficulty: 3
    },
    {
      id: 'pz_slow_4h6_qb3',
      openingId: 'w-italian-two-knights-slow',
      openingName: 'Slow Italian 4.d3 (Chương 3)',
      title: 'Phạt 7...Bg4? sau 4...h6 6.c3 g6 7.d4',
      prompt: 'Đen vừa ghim 7...Bg4? mà bỏ ngỏ đường chéo a2-g8 và tốt b7. Tìm đòn tấn công kép thắng thế ngay!',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'd3', 'h6', 'O-O', 'd6', 'c3', 'g6', 'd4', 'Bg4'],
      solution: ['Qb3', 'Qd7', 'Bxf7+', 'Qxf7', 'Qxb7'],
      hint: 'Đưa Hậu ra b3 nhắm thẳng cả f7 lẫn b7!',
      theme: 'Tấn công kép f7 + b7',
      difficulty: 2
    },
    {
      id: 'pz_slow_4h6_bg7',
      openingId: 'w-italian-two-knights-slow',
      openingName: 'Slow Italian 4.d3 (Chương 3)',
      title: 'Phạt 7...Bg7? và 11...Nd6?',
      prompt: 'Đen vừa đi 11...Nd6? sau khi đã mất liên lạc ô f7. Trắng tung đòn kết liễu nào trên đường chéo a2-g8?',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'd3', 'h6', 'O-O', 'd6', 'c3', 'g6', 'd4', 'Bg7', 'dxe5', 'dxe5', 'Qxd8+', 'Nxd8', 'Nxe5', 'Nxe4', 'Re1', 'Nd6'],
      solution: ['Nxf7+'],
      hint: 'Chiếu mở cột e đồng thời ăn tốt f7 bắt đôi Vua và Xe h8!',
      theme: 'Chiếu mở bắt Xe',
      difficulty: 2
    },
    {
      id: 'pz_slow_4d6_ng5',
      openingId: 'w-italian-two-knights-slow',
      openingName: 'Slow Italian 4.d3 (Chương 3)',
      title: 'Phạt lỗi nghiệp dư 4...d6?!',
      prompt: 'Đen vừa đi 4...d6?! rất thụ động sau 4.d3. Hãy tung nước đánh thẳng vào ô yếu f7 và khai thác trung tâm d5!',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'd3', 'd6'],
      solution: ['Ng5', 'd5', 'exd5', 'Nxd5', 'Nc3'],
      hint: 'Nhảy Mã g5 công f7 trước — nhờ tốt đã đứng ở d3 nên sau ...Nxd5 Trắng có Nc3 cực mạnh!',
      theme: 'Khai thác thứ tự nước đi',
      difficulty: 2
    },
    {
      id: 'pz_traxler_refute',
      openingId: 'w-italian-two-knights-sharp',
      openingName: 'Phá Bẫy Traxler (Two Knights)',
      title: 'Phá tan Traxler bằng Tượng (KHÔNG ăn Mã!)',
      prompt: 'Đen vừa tung Traxler 4...Bc5?! gài bẫy 5.Nxf7??. Hãy chọn nước ăn f7 CHUẨN XÁC để thắng 1 tốt sạch và giữ Vua an toàn!',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'Bc5'],
      solution: ['Bxf7+', 'Ke7', 'Bb3'],
      hint: 'Chiếu bằng Tượng c4 để tước quyền nhập thành rồi rút về b3!',
      theme: 'Phá bẫy Gambit',
      difficulty: 1
    },
    {
      id: 'pz_traxler_punish_nxf7',
      openingId: 'w-italian-two-knights-sharp',
      openingName: 'Bẫy Traxler (Đen phản công)',
      title: 'Trừng phạt Trắng tham ăn 5.Nxf7??',
      prompt: 'Trắng vừa mắc bẫy ăn Mã vào f7 (5.Nxf7??). Cầm Đen tung đòn thí Tượng kinh điển vào f2!',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'Bc5', 'Nxf7'],
      solution: ['Bxf2+'],
      hint: 'Thí Tượng ăn f2 chiếu Vua trước khi mở đường cho Mã e4 và Hậu h4!',
      theme: 'Đòn thí Tượng f2 kinh điển',
      difficulty: 1
    },
    {
      id: 'pz_mason_finish_1882',
      openingId: 'w-italian-sidelines',
      openingName: 'Mason–Winawer (Vienna 1882)',
      title: 'Tuyệt phẩm Xe & Tượng kết liễu (Mason–Winawer 1882)',
      prompt: 'Ván đấu lịch sử Mason–Winawer (1882) trong sách Modernized Italian! Sau 42...Qg8, tìm đòn đánh lạc hướng Rb7+!! và Bc8+!! tuyệt đẹp!',
      setupMoves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'd6', 'Be3', 'Bb6', 'Nbd2', 'h6',
        'Nf1', 'Nf6', 'h3', 'Ne7', 'Ng3', 'c6', 'Bb3', 'Bxe3', 'fxe3', 'Qb6', 'Qd2', 'a5',
        'c3', 'a4', 'Bd1', 'Be6', 'O-O', 'Qc7', 'Nh4', 'b5', 'Bc2', 'c5', 'Ngf5', 'Bxf5',
        'Nxf5', 'Nxf5', 'Rxf5', 'Nd7', 'Raf1', 'f6', 'Bd1', 'a3', 'Bh5+', 'Ke7', 'b3', 'Rhf8',
        'R5f3', 'Nb6', 'Rg3', 'Kd8', 'Bg4', 'Qe7', 'Be2', 'Kc7', 'd4', 'c4', 'Rb1', 'g5',
        'bxc4', 'bxc4', 'Rb4', 'Qe6', 'd5', 'Qc8', 'Bxc4', 'Na4', 'Bb5', 'Nc5', 'Qe2', 'f5',
        'exf5', 'e4', 'Bc6', 'Rb8', 'Qh5', 'Rf6', 'Rxg5', 'hxg5', 'Qh7+', 'Nd7', 'Bxd7', 'Qg8'
      ],
      solution: ['Rb7+', 'Kxb7', 'Bc8+'],
      hint: 'Chiếu thí Xe ở b7 để kéo Vua ra khỏi c7 rồi chèn Tượng vào c8!! (Nếu 44...Kxc8 thì 45.Qxg8+ thắng Hậu!).',
      theme: 'Đánh lạc hướng & Thu hút',
      difficulty: 3
    }
  ];

  for (let i = 0; i < ITALIAN_PRO_PUZZLES.length; i++) {
    const p = ITALIAN_PRO_PUZZLES[i];
    const op = DB.openingsById.get(p.openingId) || { id: p.openingId, name: p.openingName };
    const compiled = DB._compilePuzzle(op, p, 100 + i);
    if (compiled) DB.puzzles.push(compiled);
  }
})(window);
