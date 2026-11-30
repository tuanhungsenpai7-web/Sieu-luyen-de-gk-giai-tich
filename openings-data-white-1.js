/**
 * openings-data-white-1.js — White 1.e4 Open Games Arsenal:
 * Italian Game, Ruy Lopez, Vienna Game & Gambit, Scotch & Scotch Gambit, Ponziani & Danish Gambit.
 */
(function (global) {
  'use strict';

  const DB = global.OpeningDB;

  // =========================================================================
  // 1. ITALIAN GAME MODULE 1: SLOW ITALIAN / GIUOCO PIANISSIMO S-RANK (C50/C53/C54)
  // =========================================================================
  DB.registerOpening({
    id: 'w-italian',
    name: 'Ý Hiện Đại — Slow Italian Toàn Tập (Phần 1/5)',
    englishName: 'Giuoco Pianissimo 5.d3 • Giri/Carlsen Plans • Chigorin Trap',
    eco: 'C50 • C53 • C54',
    color: 'w',
    category: 'open',
    isItalianPro: true,
    style: 'solid',
    eloRange: '800 – 2000+',
    difficulty: 2,
    summary: 'Giáo án chủ lực từ Winning with the Slow Italian & Modernized Italian: dùng c3 + d3 tích lũy áp lực kiểu Ruy Lopez, né bẫy Chigorin, xoay Mã b1-d2-f1-g3(-f5) và tung đòn d4 hoặc tấn công cánh Vua.',
    coreGoals: [
      'Quy tắc thứ tự #1: Chỉ chơi h2-h3 SAU KHI Đen đã nhập thành ngắn (O-O), nếu không Đen có thể tung ...g5-g4!',
      'Quy tắc thứ tự #2: Trước khi đi Rf1-e1, kiểm tra xem ...Ng4 có nguy hiểm không; thường đi Nbd2 + Bb3 + h3 trước rồi mới Re1.',
      'Quy tắc thứ tự #3: Giữ Tượng ở c4 cho tới khi Đen dọa ...Na5, lúc đó mới rút Bb3 (và khi Đen đánh ...Be6 hoặc ...d5 mới lùi Bc2).',
      'Quy tắc đặc biệt #8: Nếu Đen nhảy 9...Nh5 → phản công ngay 10.Nc4! thay vì thụ động.',
      'Nếu Đen đánh 5...d5? quá sớm → trừng phạt ngay bằng 6.exd5 Nxd5 7.Qb3!'
    ],
    pieceBlueprint: {
      'Tượng c4 → b3 → c2': 'Kiểm soát đường chéo vàng a2-g8; nếu Đen ăn ...Bxb3, ưu tiên ăn lại Qxb3 (hoặc axb3 nếu Đen đã đi ...h6 để mở cột a).',
      'Mã b1 → d2 → f1 → g3': 'Hành trình Mã kiểu Tây Ban Nha: tiến tới f5 hoặc bảo vệ e4 trước khi mở trung tâm bằng d3-d4.',
      'Tốt a2 → a4': 'Phương án hiện đại (7.a4!) chiếm không gian cánh Hậu, ngăn ...b5 và mở đường cho Mã Na3-c2.',
      'Xe f1 → e1': 'Hỗ trợ giữ vững tốt e4 trước đòn ...d5 và dọn đường cho Mã f1.'
    },
    setupMoves: [
      {
        move: 'e4', tag: 'best',
        intent: 'Chiếm trung tâm, mở đường cho Hậu và Tượng ô sáng.',
        arrows: [{ from: 'e2', to: 'e4', color: 'green' }]
      },
      {
        move: 'e5', tag: 'best',
        intent: 'Đen đáp trả đối xứng.'
      },
      {
        move: 'Nf3', tag: 'best',
        intent: 'Tấn công tốt e5 và kiểm soát d4.',
        arrows: [{ from: 'g1', to: 'f3', color: 'green' }, { from: 'f3', to: 'e5', color: 'red' }]
      },
      {
        move: 'Nc6', tag: 'best',
        intent: 'Đen bảo vệ tốt e5.'
      },
      {
        move: 'Bc4', tag: 'best', title: 'Khởi Điểm Ván Cờ Ý (1.e4 e5 2.Nf3 Nc6 3.Bc4)',
        intent: 'Đặt Tượng vào đường chéo a2-g8 nhắm điểm yếu f7.',
        plan: 'Học tiếp các phần 2–5 để làm chủ Evans Gambit, Greco, Hai Mã 4.d3/4.Ng5 và các ván mẫu GM!',
        eval: '+0.3',
        arrows: [{ from: 'c4', to: 'f7', color: 'red' }]
      },
      {
        move: 'Bc5', tag: 'best', title: 'Giuoco Piano (3...Bc5)',
        intent: 'Đen lên Tượng c5 để giữ ô g5 bằng Hậu d8, ngăn 4.Ng5.',
        arrows: [{ from: 'c5', to: 'f2', color: 'red' }]
      }
    ],
    branches: [
      // Mainline 4.c3
      {
        move: 'c3', tag: 'best', title: 'Hệ Thống 4.c3 (Slow Italian & Giuoco Piano)',
        intent: 'Kiểm soát d4 và chuẩn bị cấu trúc c3-d3 linh hoạt (hoặc 5.d4 nếu muốn đánh gấp).',
        arrows: [{ from: 'c2', to: 'c3', color: 'green' }, { from: 'd2', to: 'd4', color: 'gold' }],
        children: [
          {
            move: 'Nf6', tag: 'best', title: 'Biến Chính 4...Nf6',
            intent: 'Đen phản công ngay vào tốt e4 chưa có quân giữ.',
            children: [
              {
                move: 'd3', tag: 'best', title: 'Slow Italian Chuẩn Hiện Đại (5.d3!)',
                intent: 'Nước định hình Slow Italian: bảo vệ chắc e4 và giữ nguyên sự căng thẳng trung tâm như Anish Giri & Carlsen.',
                plan: 'Trắng không vội 5.d4 sớm; thay vào đó xây dựng pháo đài O-O, Nbd2-f1-g3, Re1, h3 và b4/a4 hoặc d4 đúng thời điểm.',
                eval: '+0.3',
                children: [
                  // Premature 5...d5?
                  {
                    move: 'd5', tag: 'blunder', title: 'Sai lầm phổ biến: 5...d5? quá sớm',
                    intent: 'Đen tưởng phản công trung tâm được ngay như khi Trắng đi 4.Nc3.',
                    eval: '+1.6',
                    puzzleSolution: ['exd5', 'Nxd5', 'Qb3'],
                    puzzleTitle: 'Slow Italian: Trừng phạt 5...d5? sớm',
                    puzzlePrompt: 'Đen vừa đẩy 5...d5? khi Trắng có sẵn c3-d3. Tìm chuỗi 2 nước của Trắng tấn công đồng thời d5 và f7/b7!',
                    line: [
                      { move: 'exd5', tag: 'best' },
                      { move: 'Nxd5', tag: 'best' },
                      { move: 'Qb3', tag: 'trap', intent: 'Đe dọa cả Mã d5 lẫn f7 (hoặc b7 nếu Đen đi ...Be6)! Trắng thắng ưu thế lớn.' }
                    ]
                  },
                  // 5...d6 6.O-O
                  {
                    move: 'd6', tag: 'best', title: 'Đen chơi 5...d6 (Biến Chính)',
                    children: [
                      {
                        move: 'O-O', tag: 'best',
                        children: [
                          {
                            move: 'O-O', tag: 'best',
                            children: [
                              {
                                move: 'Nbd2', tag: 'best', title: 'Thứ tự chuẩn Giri/Nisipeanu (7.Nbd2)',
                                intent: 'Phát triển Mã về d2 để xoay sang f1-g3 hoặc giữ e4 nếu Đen đẩy ...d5.',
                                children: [
                              {
                                move: 'a6', tag: 'best', title: 'Biến Chính 7...a6 (Đầy đủ nước đi & ngoại lệ)',
                                intent: 'Đen mở ô rút a7 cho Tượng trước mối đe dọa b4 hoặc Na4.',
                                line: [
                                  { move: 'Bb3', tag: 'best', intent: 'Rút Tượng về b3 giữ nguyên đường chéo vàng a2-g8.' },
                                  { move: 'Ba7', tag: 'best', intent: 'Đen chủ động lùi Tượng để không bị b4 hoặc d4 đuổi có nhịp.' }
                                ],
                                children: [
                                  {
                                    move: 'h3', tag: 'best', title: 'Nước Vàng 9.h3! (Ngăn ...Ng4 & ...Bg4)',
                                    intent: 'Kiểm soát ô g4 trước khi đi Re1! (Nếu vội 9.Re1?! sẽ bị 9...Ng4 10.Re2 Kh8 11.h3 Nh6 12.Nf1 f5!).',
                                    children: [
                                      {
                                        move: 'h6', tag: 'best', title: 'Tuyến Chính GM: 9...h6 10.Re1 Re8 11.Nf1 Be6 12.Ng3',
                                        line: [
                                          { move: 'Re1', tag: 'best', intent: 'Kiểm soát cột e sau khi đã chặn g4.' },
                                          { move: 'Re8', tag: 'best' },
                                          { move: 'Nf1', tag: 'best' },
                                          { move: 'Be6', tag: 'best', intent: 'Đen thách thức Tượng b3.' },
                                          { move: 'Ng3', tag: 'best', intent: 'Hoàn tất hành trình Mã b1-d2-f1-g3!' }
                                        ],
                                        children: [
                                          {
                                            move: 'Qd7', tag: 'best', title: 'Biến 12...Qd7 13.Bc2 d5 (Chính thống)',
                                            line: [
                                              { move: 'Bc2', tag: 'best', intent: 'Bảo toàn Tượng ô sáng trên đường chéo b1-h7 (theo tinh thần Anish Giri).' },
                                              { move: 'd5', tag: 'best', intent: 'Đen bẻ trung tâm — chuyển sang thế cờ chiến lược cực kỳ cân não!' }
                                            ]
                                          },
                                          {
                                            move: 'Bxb3', tag: 'sideline', title: 'Đen đổi 12...Bxb3 → Xử lí 13.axb3!? (Socko-Brunello)',
                                            intent: 'Vì Đen đã đi ...h6 yếu ô g6/f5, Trắng có thể ăn 13.axb3!? mở cột a và tung đòn Nh4-f5 + g4!',
                                            line: [
                                              { move: 'axb3', tag: 'trap', intent: 'Mở cột a cho Xe a1 và giữ Hậu kiểm soát cánh Vua.' },
                                              { move: 'd5', tag: 'best' },
                                              { move: 'Nh4', tag: 'trap', intent: 'Hướng cả hai Mã tới ô f5! (Ván Socko-Brunello 2015 Trắng thắng rực rỡ với g4-g5!).' }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        move: 'Nh5', tag: 'sideline', title: 'Ngoại lệ #8: Đen đi 9...Nh5 → Đập ngay 10.Nc4!',
                                        intent: 'Đen nhảy Mã h5 định nhảy tiếp f4 hoặc đẩy ...f5. Theo quy tắc #8 sách Slow Italian, KHÔNG đi Re1 mà đi ngay 10.Nc4!',
                                        eval: '+0.5',
                                        arrows: [{ from: 'd2', to: 'c4', color: 'gold' }],
                                        line: [
                                          { move: 'Nc4', tag: 'trap', intent: 'Tấn công Tượng a7/e5 và dọn ô e3 cho Mã kiểm soát f5!' },
                                          { move: 'Qf6', tag: 'best' },
                                          { move: 'Be3', tag: 'best', intent: 'Đổi bỏ Tượng mạnh a7 của Đen!' }
                                        ]
                                      },
                                      {
                                        move: 'Ne7', tag: 'solid', title: 'Đen chuyển Mã 9...Ne7 → Ng6',
                                        line: ['Re1', 'Ng6', 'Nf1', 'c6', 'Ng3', 'Re8', 'Bc2']
                                      }
                                    ]
                                  },
                                  {
                                    move: 'Re1', tag: 'blunder', title: 'Cẩn thận thứ tự: 9.Re1?! dính 9...Ng4!',
                                    intent: 'Lên Xe e1 khi chưa đi h3 làm ô f2 bị tấn công kép bởi Tượng a7 + Mã g4!',
                                    eval: '-0.3',
                                    line: [
                                      { move: 'Ng4', tag: 'trap', intent: 'Đe dọa Bxf2+ và Nxf2!' },
                                      { move: 'Re2', tag: 'best' },
                                      { move: 'Kh8', tag: 'best' },
                                      { move: 'h3', tag: 'best' },
                                      { move: 'Nh6', tag: 'best' },
                                      { move: 'Nf1', tag: 'best' },
                                      { move: 'f5', tag: 'trap', intent: 'Đen có phản công cánh f rất dễ chịu!' }
                                    ]
                                  }
                                ]
                              },
                              {
                                move: 'Na5', tag: 'sideline', title: 'Đen đuổi sớm 7...Na5 → Trả đũa 8.Bb5!?',
                                intent: 'Nếu Đen đi 7...Na5 khi chưa có ...a6, Trắng nhảy thẳng 8.Bb5!? (hoặc 8.Bxf7+ Kxf7 9.b4!).',
                                line: [
                                  { move: 'Bb5', tag: 'trap', intent: 'Ghim Mã? Không, dụ ...a6 rồi mới lùi về c2 giữ nguyên Tượng!' },
                                  { move: 'a6', tag: 'best' },
                                  { move: 'Ba4', tag: 'best' },
                                  { move: 'b5', tag: 'best' },
                                  { move: 'Bc2', tag: 'best', intent: 'Trắng lấy không gian miễn phí bên cánh Hậu và đẩy tốt c5 sau này.' }
                                ]
                              },
                              {
                                move: 'Be6', tag: 'sideline', title: 'Đen đấu Tượng sớm 7...Be6 → 8.b4',
                                line: ['b4', 'Bb6', 'a4', 'a6', 'Re1']
                              },
                              {
                                move: 'Ne7', tag: 'solid', title: 'Đen chuyển Mã 7...Ne7-g6 (Chương 6)',
                                line: ['d4', 'exd4', 'cxd4', 'Bb6', 'Bb3', 'Bg4', 'h3', 'Bh5', 'Bc2']
                              }
                                ]
                              },
                              {
                                move: 'a4', tag: 'solid', title: 'Ý Hiện Đại 7.a4 (Hệ thống Na3-c2)',
                                intent: 'Trắng đẩy a4 chiếm không gian cánh Hậu sớm và chuyển Mã b1 → a3 → c2.',
                                line: ['a6', 'Re1', 'Ba7', 'Na3', 'h6', 'Nc2']
                              }
                            ]
                          },
                          {
                            move: 'Bg4', tag: 'sideline', title: 'Quy tắc #7: ...Bg4 sớm (6...Bg4 7.Nbd2)',
                            intent: 'Đen ghim Mã f3 khi chưa nhập thành — thường vô hại và giúp Trắng đẩy tốt h3-g4 hoặc b4 có nhịp!',
                            line: ['Nbd2', 'O-O', 'h3', 'Bh5', 'Bb3', 'a6', 'Re1']
                          }
                        ]
                      }
                    ]
                  },
                  // 5...O-O 6.O-O d5?
                  {
                    move: 'O-O', tag: 'best', title: 'Đen nhập thành trước (5...O-O)',
                    line: [{ move: 'O-O', tag: 'best' }],
                    children: [
                      {
                        move: 'd5', tag: 'sideline', title: 'Đen phá sớm 6...d5 (Chương 4)',
                        line: ['exd5', 'Nxd5', 'Re1', 'Bg4', 'Nbd2']
                      },
                      {
                        move: 'a6', tag: 'best',
                        line: ['Nbd2', 'Ba7', 'Bb3', 'd6', 'h3']
                      }
                    ]
                  }
                ]
              },
              {
                move: 'd4', tag: 'trap', title: 'Chuyển sang Giuoco Piano Nổ (5.d4 — xem Phần 2)',
                intent: 'Đánh trực diện trung tâm ngay nước 5 thay vì chơi chậm.',
                line: ['exd4', 'cxd4', 'Bb4+', 'Bd2', 'Bxd2+', 'Nbxd2', 'd5']
              }
            ]
          },
          // 4...d6 (ChessKlub)
          {
            move: 'd6', tag: 'sideline', title: 'Đen phòng thủ kín 4...d6 (Biến ChessKlub)',
            intent: 'Đen chưa lên Nf6 mà củng cố e5 bằng tốt d6.',
            line: [
              { move: 'd4', tag: 'best', intent: 'Phá trung tâm ngay vì e4 không bị tấn công!' },
              { move: 'exd4', tag: 'best' },
              { move: 'cxd4', tag: 'best' },
              { move: 'Bb6', tag: 'best' },
              { move: 'Bb5', tag: 'best', intent: 'Ghim Mã c6 và chuẩn bị Nc3.' },
              { move: 'Bd7', tag: 'best' },
              { move: 'Nc3', tag: 'best' },
              { move: 'Nge7', tag: 'best' },
              { move: 'O-O', tag: 'best' },
              { move: 'O-O', tag: 'best' },
              { move: 'h3', tag: 'best', intent: 'Ngăn ...Bg4, tiếp theo Ba4 và Be3 kiểm soát toàn bộ trung tâm.' }
            ]
          },
          // 4...Qe7 (ChessKlub)
          {
            move: 'Qe7', tag: 'sideline', title: 'Đen giữ đóng trung tâm 4...Qe7',
            intent: 'Đen bảo vệ e5 bằng Hậu để giữ nguyên cấu trúc tốt, tránh đổi quân.',
            line: ['O-O', 'Nf6', 'd4', 'Bb6', 'Re1', 'd6', 'a4', 'a6', 'h3']
          },
          // 4...f5?!
          {
            move: 'f5', tag: 'blunder', title: 'Đen liều lĩnh 4...f5?! (Rousseau muộn)',
            line: ['d4', 'fxe4', 'Nxe5', 'Nxe5', 'dxe5', 'Qe7', 'Qd5']
          }
        ]
      },
      // 4.d3 (Chigorin Trap Warning & Spanish Clothing)
      {
        move: 'd3', tag: 'solid', title: 'Lối chơi 4.d3 (Italian Kiểu Tây Ban Nha & Bẫy Chigorin)',
        intent: 'Đi d3 trước c3 để linh hoạt giữa Nc3, c3 hoặc O-O.',
        children: [
          {
            move: 'Nf6', tag: 'best',
            children: [
              {
                move: 'O-O', tag: 'best', title: 'Cẩn thận Bẫy Chigorin (sau 5.O-O d6 6.Bg5)',
                line: [
                  { move: 'd6', tag: 'best' },
                  { move: 'Bg5', tag: 'sideline', intent: 'Ghim Mã f6 trước khi đi h3.' },
                  { move: 'h6', tag: 'best' },
                  { move: 'Bh4', tag: 'best' },
                  { move: 'g5', tag: 'trap', intent: 'Đen lao tốt tấn công Tượng h4 — gài Bẫy Chigorin!' },
                  { move: 'Bg3', tag: 'best' },
                  { move: 'h5', tag: 'trap', intent: 'Đen giăng bẫy 9.Nxg5?? h4! 10.Nxf7 hxg3!!' }
                ],
                children: [
                  {
                    move: 'h3', tag: 'best', title: 'Phá Bẫy Chigorin chuẩn: 9.h3! (hoặc 9.h4!)',
                    intent: 'Mở ô thoát h2 cho Tượng g3 và phản công vào cấu trúc cánh Vua hở hang của Đen.',
                    eval: '+0.6',
                    line: ['g4', 'hxg4', 'Nxg4', 'Nbd2', 'Qf6', 'c3', 'Be6', 'Bb3']
                  },
                  {
                    move: 'Nxg5', tag: 'blunder', title: 'SẬP BẪY CHIGORIN: 9.Nxg5?? (Tránh xa!)',
                    intent: 'Nếu Trắng tham ăn tốt g5 sẽ bị bão tốt h4-hxg3 và đòn chiếu hết chết người!',
                    eval: '-M4',
                    line: [
                      { move: 'h4', tag: 'trap', intent: 'Vây bắt Tượng g3!' },
                      { move: 'Nxf7', tag: 'blunder' },
                      { move: 'hxg3', tag: 'trap', intent: 'Thí Hậu d8 mở cột h!' },
                      { move: 'Nxd8', tag: 'best' },
                      { move: 'Bg4', tag: 'trap', intent: 'Khóa chết Hậu Trắng!' },
                      { move: 'Qd2', tag: 'best' },
                      { move: 'Nd4', tag: 'trap', intent: 'Đe dọa ...Ne2+ rồi ...Rxh2# hoặc ...Bf3#!' },
                      { move: 'h3', tag: 'best' },
                      { move: 'Ne2+', tag: 'trap' },
                      { move: 'Kh1', tag: 'best' },
                      { move: 'Rxh3+', tag: 'trap' },
                      { move: 'gxh3', tag: 'best' },
                      { move: 'Bf3#', tag: 'trap', intent: 'Chiếu hết kinh điển của Chigorin!' }
                    ]
                  }
                ]
              },
              {
                move: 'Nc3', tag: 'solid', title: 'Biến Đối Xứng 5.Nc3 (Modernized Italian)',
                line: ['d6', 'Be3', 'Bb6', 'Qd2', 'Be6', 'Bb3', 'Qd7']
              }
            ]
          },
          {
            move: 'd6', tag: 'solid', title: 'Lịch sử Mason–Winawer (1882): 4...d6 5.Be3 Bb6 6.Nbd2',
            line: ['Be3', 'Bb6', 'Nbd2', 'h6', 'Nf1', 'Nf6', 'h3', 'Ne7', 'Ng3']
          }
        ]
      }
    ]
  });

  // =========================================================================
  // 2. RUY LOPEZ / TÂY BAN NHA (C60-C99)
  // =========================================================================
  DB.registerOpening({
    id: 'w-ruy-lopez',
    name: 'Khai Cuộc Tây Ban Nha (Ruy Lopez)',
    englishName: 'Morphy Defense • Exchange • Anti-Berlin',
    eco: 'C60–C99',
    color: 'w',
    category: 'open',
    style: 'solid',
    eloRange: '1100 – 1700+',
    difficulty: 2,
    summary: 'Vua của các khai cuộc thoáng: gây áp lực gián tiếp lên trung tâm e5, bóp nghẹt không gian của Đen từ từ đến khi nghẹt thở.',
    coreGoals: [
      'Gây áp lực lên Mã c6 — quân bảo vệ chính cho tốt e5.',
      'Xây dựng khối tốt trung tâm c3 + d4 (xe ủi tuyết trung tâm).',
      'Nhớ bẫy Con Tàu Noah (Noah\'s Ark Trap): đừng để Tượng b3 bị nhốt bởi ...a6-b5-c5-c4!',
      'Trong thế kín, chuyển Mã b1-d2-f1-g3/e3 để dồn hỏa lực sang cánh Vua.'
    ],
    pieceBlueprint: {
      'Tượng b5/b3': 'Gây áp lực gián tiếp lên e5, sau khi lùi a4-b3 thì kiểm soát chặt d5 và f7.',
      'Xe e1': 'Đóng cọc ở cột e để bảo vệ e4 và sẵn sàng xuyên phá khi cột e mở.',
      'Mã b1': 'Đi đường vòng chiến lược b1 → d2 → f1 → g3 (hoặc e3) hướng tới f5.'
    },
    setupMoves: [
      'e4', 'e5', 'Nf3', 'Nc6',
      {
        move: 'Bb5', tag: 'best', title: 'Khai cuộc Tây Ban Nha (3.Bb5)',
        intent: 'Uy hiếp quân bảo vệ tốt e5 (Mã c6), chuẩn bị nhập thành cực nhanh.',
        plan: 'Đen thường đáp 3...a6 (Morphy) hoặc 3...Nf6 (Berlin). Đừng quên câu châm ngôn: nếu Đen chưa đi ...d6, Trắng chưa chắc đã ăn được e5 ngay vì ...Qd4!',
        arrows: [{ from: 'b5', to: 'c6', color: 'gold' }, { from: 'f3', to: 'e5', color: 'blue' }]
      }
    ],
    branches: [
      {
        move: 'a6', tag: 'best', title: 'Phòng thủ Morphy (3...a6)',
        intent: 'Đen hỏi thăm Tượng b5 ngay lập tức.',
        children: [
          {
            move: 'Ba4', tag: 'best', title: 'Biến Chính 4.Ba4',
            intent: 'Giữ áp lực ghim chéo, sẵn sàng rút về b3 nếu Đen đẩy ...b5.',
            children: [
              {
                move: 'Nf6', tag: 'best',
                intent: 'Phát triển Mã tấn công e4.',
                line: [
                  { move: 'O-O', tag: 'best', intent: 'Coi trọng an toàn Vua — tốt e4 đang có đòn phản công chiến thuật nếu Đen ăn!' }
                ],
                children: [
                  {
                    move: 'Be7', tag: 'best', title: 'Hệ thống Tây Ban Nha Kín (Closed Spanish)',
                    intent: 'Đen chọn lối đánh chắc chắn nhất.',
                    line: [
                      { move: 'Re1', tag: 'best', intent: 'Bảo vệ e4 thật sự và dọa Bxc6 + Nxe5!' },
                      { move: 'b5', tag: 'best', intent: 'Đen buộc phải đẩy b5 để cắt đứt áp lực Bxc6.' },
                      { move: 'Bb3', tag: 'best' },
                      { move: 'd6', tag: 'best', intent: 'Mở đường cho Tượng c8.' },
                      { move: 'c3', tag: 'best', intent: 'Tạo ô thoát c2 cho Tượng b3 (tránh Noah\'s Ark!) và chuẩn bị d4!' },
                      { move: 'O-O', tag: 'best' },
                      { move: 'h3', tag: 'best', intent: 'Ngăn ...Bg4 ghim Mã f3 trước khi đẩy d4.' },
                      { move: 'Na5', tag: 'solid', intent: 'Đen đánh biến Chigorin với ...c5.' },
                      { move: 'Bc2', tag: 'best', intent: 'Rút về c2 giữ nguyên đường chéo tấn công cánh Vua, kế tiếp d4 + Nbd2!' }
                    ]
                  },
                  {
                    move: 'Nxe4', tag: 'sideline', title: 'Tây Ban Nha Mở (5...Nxe4) & Bẫy Tarrasch',
                    intent: 'Đen ăn tốt e4 — dẫn tới thế trận mở rất nhiều cạm bẫy.',
                    line: [
                      { move: 'd4', tag: 'best', intent: 'Phản công trung tâm ngay lập tức!' },
                      { move: 'b5', tag: 'best' },
                      { move: 'Bb3', tag: 'best' },
                      { move: 'd5', tag: 'best' },
                      { move: 'dxe5', tag: 'best' },
                      { move: 'Be6', tag: 'best' },
                      { move: 'c3', tag: 'best', intent: 'Mở đường Bc2 cho Tượng!' },
                      { move: 'Be7', tag: 'best' },
                      { move: 'Re1', tag: 'best' },
                      { move: 'O-O', tag: 'best' },
                      { move: 'Nd4', tag: 'best', intent: 'Nhảy Mã công kích Tượng e6 và c6!' }
                    ],
                    children: [
                      {
                        move: 'Qd7', tag: 'blunder', title: 'Bẫy Tarrasch: 11...Qd7??',
                        intent: 'Đen bảo vệ c6 bằng Hậu nhưng rơi vào đòn xuyên Tượng e6!',
                        eval: '+2.8',
                        puzzleSolution: ['Nxe6', 'fxe6', 'Rxe4'],
                        puzzleTitle: 'Bẫy Tarrasch trong Ruy Lopez',
                        puzzlePrompt: 'Đen vừa đi 11...Qd7??. Tìm đòn chiến thuật lợi dụng cột d đang bị ghim để thắng quân!',
                        line: [
                          { move: 'Nxe6', tag: 'trap', intent: 'Ăn Tượng e6 mở toang thế trận.' },
                          { move: 'fxe6', tag: 'best', intent: 'Nếu 12...Qxe6 thì 13.Rxe4! thắng Mã e4 vì d5 bị ghim hoặc Rxe4 mất Hậu!' },
                          { move: 'Rxe4', tag: 'best', intent: 'Tốt d5 bị ghim bởi Tượng b3 nên không ăn lại được Xe — Trắng lời nguyên 1 Mã!' }
                        ]
                      },
                      {
                        move: 'Nxd4', tag: 'solid',
                        line: ['cxd4', 'f5', 'exf6', 'Bxf6', 'Nc3']
                      }
                    ]
                  }
                ]
              },
              {
                move: 'd6', tag: 'sideline', title: 'Cẩn thận bẫy Con Tàu Noah (Noah\'s Ark Trap)',
                intent: 'Nếu Trắng ham ăn tốt sớm ở d4, Đen sẽ nhốt chết Tượng b3!',
                line: [
                  { move: 'c3', tag: 'best', intent: 'Luôn đi c3 trước hoặc sau 5.d4 nếu cần — tạo ô thoát c2 cho Tượng b3!' },
                  { move: 'Nf6', tag: 'best' },
                  { move: 'd4', tag: 'best', intent: 'Lúc này Trắng có Bc2 sẵn nên hoàn toàn miễn nhiễm với bẫy ...c4!' }
                ]
              }
            ]
          },
          {
            move: 'Bxc6', tag: 'solid', title: 'Biến Đổi Quân (Exchange 4.Bxc6)',
            intent: 'Phá cấu trúc tốt cánh Hậu của Đen ngay lập tức để lấy ưu thế tàn cuộc!',
            plan: 'Tuyệt đối đừng ăn 5.Nxe5?? (vì 5...Qd4! bắt đôi Mã và e4). Hãy đi 5.O-O!',
            line: [
              { move: 'dxc6', tag: 'best', intent: 'Đen chấp nhận tốt chồng để mở đường cho Hậu và Tượng c8.' },
              { move: 'O-O', tag: 'best', intent: 'Chính xác! Lúc này Trắng mới thật sự dọa ăn e5.' },
              { move: 'f6', tag: 'best', intent: 'Đen gia cố e5.' },
              { move: 'd4', tag: 'best', intent: 'Mở trung tâm để tận dụng lợi thế 4 đấu 3 tốt cánh Vua!' }
            ]
          }
        ]
      },
      {
        move: 'Nf6', tag: 'solid', title: 'Phòng thủ Berlin (3...Nf6)',
        intent: 'Đen đánh thẳng vào e4, sẵn sàng vào tàn cuộc Berlin.',
        children: [
          {
            move: 'O-O', tag: 'best',
            line: [
              { move: 'Nxe4', tag: 'best' },
              { move: 'd4', tag: 'best' },
              { move: 'Nd6', tag: 'best' },
              { move: 'Bxc6', tag: 'best' },
              { move: 'dxc6', tag: 'best' },
              { move: 'dxe5', tag: 'best' },
              { move: 'Nf5', tag: 'best' },
              { move: 'Qxd8+', tag: 'best' },
              { move: 'Kxd8', tag: 'best', intent: 'Tàn cuộc Berlin kinh điển — Trắng tận dụng 4 tốt cánh Vua đẩy f4-g4.' }
            ]
          },
          {
            move: 'd3', tag: 'solid', title: 'Anti-Berlin (4.d3) — Khắc tinh <1700',
            intent: 'Giữ Hậu lại trên bàn để đánh trung cuộc phức tạp, tránh tàn cuộc Berlin khô khan.',
            line: [
              { move: 'Bc5', tag: 'best' },
              { move: 'c3', tag: 'best' },
              { move: 'O-O', tag: 'best' },
              { move: 'O-O', tag: 'best', intent: 'Chuyển về thế cờ kiểu Ý nhưng Trắng có Tượng kiểm soát rất chắc.' }
            ]
          }
        ]
      },
      {
        move: 'f5', tag: 'sideline', title: 'Phá Gambit Schliemann (3...f5?!)',
        intent: 'Đen chơi liều lĩnh phản công cánh Vua.',
        line: [
          { move: 'Nc3', tag: 'best', intent: 'Củng cố e4 và giữ nguyên sự ổn định.' },
          { move: 'fxe4', tag: 'best' },
          { move: 'Nxe4', tag: 'best' },
          { move: 'd5', tag: 'best' },
          { move: 'Nxe5', tag: 'trap', intent: 'Đòn phản công sắc lẹm lợi dụng Mã c6 bị ghim!' },
          { move: 'dxe4', tag: 'best' },
          { move: 'Nxc6', tag: 'best', intent: 'Trắng chiếm ưu thế rõ rệt.' }
        ]
      }
    ]
  });

  // =========================================================================
  // 3. VIENNA GAME & GAMBIT (C25-C29)
  // =========================================================================
  DB.registerOpening({
    id: 'w-vienna',
    name: 'Khai Cuộc Viên & Vienna Gambit',
    englishName: 'Vienna Gambit • Copycat Trap • Qg4 Attack',
    eco: 'C25–C29',
    color: 'w',
    category: 'gambit',
    style: 'trap',
    eloRange: '700 – 1650',
    difficulty: 1,
    summary: 'Vũ khí "cày Elo" đỉnh cao dưới 1700: ít lý thuyết hơn Ruy Lopez nhưng cực kỳ nhiều bẫy chết người nếu Đen đi tự nhiên.',
    coreGoals: [
      'Lên 2.Nc3 giữ e4, dọa tung cú đẩy f4 (Vienna Gambit) mở cột f cho Xe sau khi O-O.',
      'Gặp 2...Nf6 3.f4: nếu Đen ăn 3...exf4?? → đẩy ngay 4.e5! đuổi Mã về g8.',
      'Gặp 2...Nc6 3.Bc4 Bc5: đánh ngay 4.Qg4! tấn công g7 gây hỗn loạn hàng thủ Đen.'
    ],
    pieceBlueprint: {
      'Mã c3': 'Kiểm soát d5 và e4; chờ cơ hội nhảy d5 tấn công Hậu/c7.',
      'Tốt f4': 'Phá tung tốt e5 của Đen, mở cột f cho Xe f1 sau khi Trắng nhập thành.',
      'Hậu d1': 'Rất linh hoạt: sẵn sàng lên f3 hoặc g4 tạo áp lực thẳng vào cánh Vua Đen.'
    },
    setupMoves: [
      'e4', 'e5',
      {
        move: 'Nc3', tag: 'best', title: 'Khai cuộc Viên (2.Nc3)',
        intent: 'Bảo vệ e4 mà không chặn đường tốt f2 — chuẩn bị cho đòn f4!',
        arrows: [{ from: 'f2', to: 'f4', color: 'gold' }, { from: 'c3', to: 'd5', color: 'blue' }]
      }
    ],
    branches: [
      {
        move: 'Nf6', tag: 'best', title: 'Đen lên 2...Nf6',
        intent: 'Nước phổ biến nhất: phát triển Mã và không chặn e5.',
        children: [
          {
            move: 'f4', tag: 'trap', title: 'Vienna Gambit (3.f4!)',
            intent: 'Đe dọa ăn e5 hoặc đẩy e5 đuổi Mã f6!',
            eval: '+0.4',
            arrows: [{ from: 'f4', to: 'e5', color: 'red' }, { from: 'e4', to: 'e5', color: 'gold' }],
            children: [
              {
                move: 'd5', tag: 'best', title: 'Đáp trả chuẩn nhất của Đen (3...d5!)',
                intent: 'Đen phản công trung tâm — nước lý thuyết tốt nhất.',
                line: [
                  { move: 'fxe5', tag: 'best' },
                  { move: 'Nxe4', tag: 'best' },
                  { move: 'Qf3', tag: 'best', intent: 'Tạo áp lực đồng thời lên Mã e4 và điểm f7 (khi kết hợp Bc4/d3).' },
                  { move: 'Nc6', tag: 'best' },
                  { move: 'Bb5', tag: 'best', intent: 'Ghim Mã c6 và chuẩn bị d3.' }
                ]
              },
              {
                move: 'exf4', tag: 'blunder', title: 'Sai lầm cực phổ biến: 3...exf4?!',
                intent: 'Đen ăn tốt thí f4 mà quên mất Mã f6 không có ô tiến!',
                eval: '+1.8',
                puzzleSolution: ['e5', 'Ng8', 'Nf3'],
                puzzleTitle: 'Vienna Gambit: Đuổi Mã về chuồng',
                puzzlePrompt: 'Đen vừa ăn 3...exf4?!. Trắng đi nước nào để đuổi Mã Đen về ô xuất phát và chiếm toàn bộ không gian?',
                line: [
                  { move: 'e5', tag: 'trap', intent: 'Đuổi thẳng Mã Đen về g8 vì tất cả các ô phía trước đều bị kiểm soát!' },
                  { move: 'Ng8', tag: 'best', intent: 'Nếu 4...Qe7?? thì 5.Qe2! vẫn trói chết Mã!' },
                  { move: 'Nf3', tag: 'best', intent: 'Ngăn ...Qh4+, tiếp theo d4 + Bxf4 giành lại tốt với thế trận áp đảo.' }
                ]
              },
              {
                move: 'Nc6', tag: 'blunder', title: 'Bẫy Copycat (3...Nc6?!) — Rất hay gặp <1400',
                intent: 'Đen chơi đối xứng bảo vệ e5 nhưng lại sập bẫy mất Mã.',
                eval: '+2.1',
                line: [
                  { move: 'fxe5', tag: 'best' },
                  { move: 'Nxe5', tag: 'best' },
                  { move: 'd4', tag: 'best', intent: 'Đuổi Mã e5 và chiếm trung tâm!' },
                  { move: 'Ng6', tag: 'best' },
                  { move: 'e5', tag: 'trap', intent: 'Đẩy tiếp đuổi Mã f6!' },
                  { move: 'Ng8', tag: 'best', intent: 'Cả hai Mã Đen đều bị lùa bật ra ngoài.' }
                ]
              }
            ]
          }
        ]
      },
      {
        move: 'Nc6', tag: 'best', title: 'Đen lên 2...Nc6',
        line: [
          { move: 'Bc4', tag: 'best', intent: 'Đặt Tượng nhắm vào f7.' }
        ],
        children: [
          {
            move: 'Bc5', tag: 'sideline', title: 'Đen đáp 3...Bc5 → Bẫy 4.Qg4!',
            intent: 'Nhắm thẳng vào ô g7 vừa mất Tượng bảo vệ.',
            line: [
              { move: 'Qg4', tag: 'trap', intent: 'Đe dọa ăn thẳng g7, ép Đen phải phòng thủ cực khó chịu!' }
            ],
            children: [
              {
                move: 'Qf6', tag: 'blunder', title: 'Sai lầm: 4...Qf6?? (Bẫy 5.Nd5!)',
                intent: 'Đen cố bảo vệ g7 và dọa ...Qxf2+.',
                eval: '+3.2',
                puzzleSolution: ['Nd5', 'Qxf2+', 'Kd1'],
                puzzleTitle: 'Vienna: Cú nhảy Mã d5 trừng phạt Hậu f6',
                puzzlePrompt: 'Đen vừa đi 4...Qf6 để giữ g7 và dọa f2. Tìm nước tấn công kép khiến Đen sụp đổ!',
                line: [
                  { move: 'Nd5', tag: 'trap', intent: 'Tấn công Hậu f6 và đe dọa Nxc7+ bắt Xe a8!' },
                  { move: 'Qxf2+', tag: 'best' },
                  { move: 'Kd1', tag: 'best', intent: 'Vua Trắng hoàn toàn an toàn, Đen mất c7 hoặc mất g7!' }
                ]
              },
              {
                move: 'g6', tag: 'best',
                intent: 'Đen buộc phải đẩy g6 làm suy yếu các ô đen cánh Vua.',
                line: ['Qf3', 'Nf6', 'Nge2', 'd6', 'd3']
              }
            ]
          },
          {
            move: 'Nf6', tag: 'best',
            line: ['d3', 'Bb4', 'Nge2', 'd5', 'exd5', 'Nxd5', 'O-O']
          }
        ]
      }
    ]
  });

  // =========================================================================
  // 4. SCOTCH GAME & SCOTCH GAMBIT (C44-C45)
  // =========================================================================
  DB.registerOpening({
    id: 'w-scotch',
    name: 'Khai Cuộc Scotland & Scotch Gambit',
    englishName: 'Classical • Mieses • Scotch Gambit • Sea-Cadet',
    eco: 'C44–C45',
    color: 'w',
    category: 'open',
    style: 'attack',
    eloRange: '800 – 1700+',
    difficulty: 1,
    summary: 'Phá trung tâm ngay ở nước thứ 3 bằng 3.d4! Mở đường cho toàn bộ quân nhẹ xông lên cực nhanh, bỏ qua lý thuyết dài dòng của Ruy Lopez.',
    coreGoals: [
      'Đánh 3.d4 mở toang trung tâm ngay lập tức.',
      'Chọn 4.Nxd4 (Scotch chuẩn) để giữ ưu thế không gian e4, hoặc 4.Bc4 (Scotch Gambit) để săn Vua Đen!',
      'Trong Scotch Gambit: luôn để mắt tới đòn thí Bxf7+ hoặc Re1 khi Vua Đen còn ở e8.'
    ],
    pieceBlueprint: {
      'Tượng c1': 'Rất dễ phát triển lên e3 (bảo vệ Mã d4) hoặc g5 (ghim Mã f6).',
      'Mã d4': 'Đứng sừng sững giữa trung tâm, tạo thành bệ phóng tấn công.',
      'Tốt e4': 'Giữ lợi thế không gian và có thể đẩy e5 đuổi Mã f6.'
    },
    setupMoves: [
      'e4', 'e5', 'Nf3', 'Nc6',
      {
        move: 'd4', tag: 'best', title: 'Khai cuộc Scotland (3.d4!)',
        intent: 'Phá vỡ thế cân bằng trung tâm ngay nước thứ 3, ép Đen phải ăn tốt.',
        arrows: [{ from: 'd2', to: 'd4', color: 'green' }, { from: 'c1', to: 'g5', color: 'gold' }]
      },
      {
        move: 'exd4', tag: 'best',
        intent: 'Gần như bắt buộc (nếu 3...d6? thì 4.dxe5 dxe5 5.Qxd8+ Kxd8 tước quyền nhập thành!).'
      }
    ],
    branches: [
      {
        move: 'Nxd4', tag: 'best', title: 'Scotch Chính (4.Nxd4)',
        intent: 'Lấy lại tốt trung tâm ngay với con Mã cực mạnh ở d4.',
        children: [
          {
            move: 'Bc5', tag: 'best', title: 'Biến Cổ Điển (4...Bc5)',
            intent: 'Đen gây áp lực lên Mã d4.',
            line: [
              { move: 'Be3', tag: 'best', intent: 'Bảo vệ d4 và đe dọa Nxc6 bắt đôi Tượng c5!' },
              { move: 'Qf6', tag: 'best', intent: 'Đen giữ Tượng c5 và tăng áp lực lên d4.' },
              { move: 'c3', tag: 'best', intent: 'Gia cố vững chắc trung tâm d4.' },
              { move: 'Nge7', tag: 'best' },
              { move: 'Bc4', tag: 'best', intent: 'Phát triển hết quân nhẹ, tiếp theo O-O và f4!' }
            ]
          },
          {
            move: 'Nf6', tag: 'best', title: 'Biến Schmidt / Mieses (4...Nf6)',
            intent: 'Đen phản công e4 thay vì d4.',
            line: [
              { move: 'Nxc6', tag: 'best', intent: 'Làm hỏng cấu trúc tốt cánh Hậu của Đen.' },
              { move: 'bxc6', tag: 'best' },
              { move: 'e5', tag: 'best', intent: 'Đuổi Mã với nhịp!' },
              { move: 'Qe7', tag: 'best', intent: 'Ghim tốt e5 (nếu 6...Nd5 thì 7.c4 Nb6 8.Nc3 ưu thế lớn).' },
              { move: 'Qe2', tag: 'best', intent: 'Tháo ghim e5 ngay lập tức!' },
              { move: 'Nd5', tag: 'best' },
              { move: 'c4', tag: 'best', intent: 'Đuổi Mã khỏi trung tâm và chiếm không gian.' }
            ]
          },
          {
            move: 'Qh4', tag: 'blunder', title: 'Đen ra Hậu sớm 4...Qh4?! (Rất hay gặp <1300)',
            intent: 'Đen ham ăn tốt e4 bằng Hậu nhưng sẽ mất cực nhiều nhịp.',
            line: [
              { move: 'Nc3', tag: 'best', intent: 'Thí tốt e4 để phát triển cực nhanh!' },
              { move: 'Bb4', tag: 'sideline' },
              { move: 'Be2', tag: 'best' },
              { move: 'Qxe4', tag: 'sideline' },
              { move: 'Nb5', tag: 'trap', intent: 'Đe dọa Nxc7+ bắt Xe! Trắng phản công hủy diệt.' }
            ]
          }
        ]
      },
      {
        move: 'Bc4', tag: 'trap', title: 'Scotch Gambit (4.Bc4!) — Tấn Công Cực Mạnh',
        intent: 'Không ăn lại tốt d4 ngay mà lên Tượng nhắm f7! Mở đường O-O và Re1.',
        arrows: [{ from: 'c4', to: 'f7', color: 'red' }, { from: 'e1', to: 'g1', color: 'blue' }],
        children: [
          {
            move: 'Nf6', tag: 'best',
            line: [
              { move: 'O-O', tag: 'best', intent: 'Mời Đen ăn tốt e4 để tung đòn Xe cột e!' },
              { move: 'Nxe4', tag: 'sideline' },
              { move: 'Re1', tag: 'best', intent: 'Ghim Mã e4 vào Vua e8!' },
              { move: 'd5', tag: 'best' },
              { move: 'Bxd5', tag: 'trap', intent: 'Ăn thẳng vào d5 bất chấp Hậu đang giữ!' },
              { move: 'Qxd5', tag: 'best' },
              { move: 'Nc3', tag: 'best', intent: 'Lợi dụng ghim cột e và đe dọa Nxe4 — thế cờ cực kỳ bùng nổ cho Trắng!' }
            ]
          },
          {
            move: 'Bc5', tag: 'best',
            line: [
              { move: 'c3', tag: 'best', intent: 'Chuyển về biến Greco của Ván Cờ Ý!' },
              { move: 'Nf6', tag: 'best', intent: 'Hoặc nếu 5...dxc3?? thì 6.Bxf7+! Kxf7 7.Qd5+!' }
            ]
          },
          {
            move: 'd6', tag: 'sideline', title: 'Bẫy Chiếu Hết Thủy Thủ (Sea-Cadet Mate)',
            intent: 'Nếu Đen tham ăn tốt c3 và ghim g4, đòn Légal tái hiện!',
            line: [
              { move: 'c3', tag: 'best' },
              { move: 'dxc3', tag: 'sideline' },
              { move: 'Nxc3', tag: 'best' },
              { move: 'Bg4', tag: 'blunder', intent: 'Đen ghim Mã f3 nhưng quên ô f7!' },
              { move: 'O-O', tag: 'best' },
              { move: 'Ne5', tag: 'blunder', intent: 'Đen tưởng đang thắng quân bị ghim...' },
              { move: 'Nxe5', tag: 'trap', intent: 'Thí Hậu lần nữa!' },
              { move: 'Bxd1', tag: 'blunder' },
              { move: 'Bxf7+', tag: 'best' },
              { move: 'Ke7', tag: 'best' },
              { move: 'Nd5#', tag: 'trap', intent: 'Chiếu hết ngoạn mục!' }
            ]
          }
        ]
      }
    ]
  });

  // =========================================================================
  // 5. PONZIANI & DANISH GAMBIT (VŨ KHÍ BẤT NGỜ <1700)
  // =========================================================================
  DB.registerOpening({
    id: 'w-ponziani-danish',
    name: 'Ponziani & Danish Gambit (Vũ Khí Săn Bẫy)',
    englishName: 'Ponziani 3.c3 • Danish 3.c3 Double Sacrifice',
    eco: 'C44 / C21',
    color: 'w',
    category: 'gambit',
    style: 'trap',
    eloRange: '600 – 1600',
    difficulty: 1,
    summary: 'Hai khai cuộc ít ai thuộc bài ở dưới 1600 Elo: Ponziani (3.c3) tạo bẫy cực gắt ở trung tâm, Danish Gambit thí 2 tốt mở 2 đường chéo sát thủ.',
    coreGoals: [
      'Ponziani: Dùng 3.c3 chuẩn bị 4.d4. Rất nhiều người đi 3...Bc5? để dính 4.d4 exd4 5.cxd4 mất nhịp.',
      'Trong Ponziani, nếu Đen đi 4...Nxe4, đẩy 5.d5 rồi rình đòn Bb5+ hoặc Qa4+!',
      'Danish Gambit: Nếu Đen không biết đòn 5...d5! (Schlechter) mà chơi thụ động, cặp Tượng b2 + c4 bắn nát cánh Vua!'
    ],
    setupMoves: ['e4', 'e5'],
    branches: [
      {
        move: 'Nf3', tag: 'best', title: 'Nhánh Ponziani (3.c3)',
        line: [
          { move: 'Nc6', tag: 'best' },
          { move: 'c3', tag: 'trap', title: 'Khai cuộc Ponziani (3.c3!)', intent: 'Chuẩn bị đẩy d4 tạo bức tường trung tâm. Hầu hết người chơi <1500 lúng túng trước nước này!' }
        ],
        children: [
          {
            move: 'Nf6', tag: 'best', title: 'Đen phản công 3...Nf6',
            line: [
              { move: 'd4', tag: 'best', intent: 'Đẩy thẳng trung tâm bất chấp e4!' },
              { move: 'Nxe4', tag: 'best' },
              { move: 'd5', tag: 'best', intent: 'Đuổi Mã c6 và giành không gian.' },
              { move: 'Ne7', tag: 'best' },
              { move: 'Nxe5', tag: 'best', intent: 'Lấy lại tốt ngay.' }
            ],
            children: [
              {
                move: 'd6', tag: 'blunder', title: 'Bẫy Ponziani: 6...d6??',
                intent: 'Đen muốn đuổi Mã e5 nhưng dính đòn chiếu thắng quân!',
                eval: '+3.0',
                puzzleSolution: ['Bb5+', 'c6', 'dxc6'],
                puzzleTitle: 'Bẫy Ponziani: Chiếu Bb5+ phá nát trung tâm',
                puzzlePrompt: 'Đen vừa đi 6...d6?? đuổi Mã e5. Tìm nước phản công chí mạng khiến Đen mất ít nhất 1 Tượng/Xe hoặc tốt thăng cấp!',
                line: [
                  { move: 'Bb5+', tag: 'trap', intent: 'Chiếu ghim! Nếu 7...Bd7 thì 8.Bxd7+ Nxd7 mất nhịp, nếu 7...c6 thì 8.dxc6!' },
                  { move: 'c6', tag: 'best' },
                  { move: 'dxc6', tag: 'best', intent: 'Đe dọa cxb7+ chiếu mở ăn Xe a8!' }
                ]
              },
              {
                move: 'Ng6', tag: 'best',
                line: ['Bd3', 'Nc5', 'Bxg6', 'hxg6', 'O-O']
              }
            ]
          },
          {
            move: 'Bc5', tag: 'blunder', title: 'Sai lầm hay gặp: 3...Bc5?',
            intent: 'Đen chơi máy móc như gặp Ván Cờ Ý, mất trắng 1 nhịp vào tay d4!',
            eval: '+1.2',
            line: [
              { move: 'd4', tag: 'best', intent: 'Chiếm trung tâm với nhịp tấn công Tượng c5!' },
              { move: 'exd4', tag: 'best' },
              { move: 'cxd4', tag: 'best', intent: 'Hai tốt trung tâm khổng lồ.' }
            ]
          }
        ]
      },
      {
        move: 'd4', tag: 'trap', title: 'Nhánh Danish Gambit (2.d4 exd4 3.c3)',
        intent: 'Thí liên tiếp 2 tốt để cặp Tượng c4 + b2 bắn thẳng vào f7 và g7!',
        line: [
          { move: 'exd4', tag: 'best' },
          { move: 'c3', tag: 'trap', intent: 'Mời Đen ăn thêm tốt!' },
          { move: 'dxc3', tag: 'sideline' },
          { move: 'Bc4', tag: 'trap', intent: 'Bỏ luôn tốt b2 để lấy tốc độ tấn công tối đa!' },
          { move: 'cxb2', tag: 'sideline' },
          { move: 'Bxb2', tag: 'best', intent: 'Cặp Tượng "laser" b2 & c4 cực kỳ đáng sợ nếu Đen không biết trả lại tốt bằng ...d5!' }
        ],
        children: [
          {
            move: 'Nf6', tag: 'blunder', title: 'Đen phát triển thiếu chính xác 5...Nf6?',
            line: ['e5', 'Qe7', 'Qe2', 'Ng8', 'Nc3', 'c6', 'O-O-O']
          },
          {
            move: 'd5', tag: 'best', title: 'Phòng thủ Schlechter (5...d5!)',
            intent: 'Cách duy nhất cho Đen trả lại tốt để dập tắt cặp Tượng của Trắng.',
            line: ['Bxd5', 'Nf6', 'Bxf7+', 'Kxf7', 'Qxd8', 'Bb4+', 'Qd2', 'Bxd2+', 'Nxd2']
          }
        ]
      }
    ]
  });
})(window);
