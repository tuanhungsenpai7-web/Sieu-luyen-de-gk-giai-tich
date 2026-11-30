/**
 * openings-data-white-2.js — Anti-Sicilian (Alapin, Smith-Morra, Grand Prix, Yugoslav),
 * French Advance & Milner-Barry, Caro-Kann Tal 4.h4, Scandi & Pirc 150,
 * Queen's Gambit, London & Jobava London, plus Anti-Trap Refutations (Englund, Stafford).
 */
(function (global) {
  'use strict';

  const DB = global.OpeningDB;

  // =========================================================================
  // 6. ANTI-SICILIAN CHO TRẮNG (ALAPIN + SMITH-MORRA + GRAND PRIX + DRAGON KILLER)
  // =========================================================================
  DB.registerOpening({
    id: 'w-anti-sicilian',
    name: 'Phá Phòng Thủ Sicilia (Alapin • Smith-Morra • Grand Prix)',
    englishName: 'Anti-Sicilian Repertoire vs 1...c5',
    eco: 'B20–B99',
    color: 'w',
    category: 'semi_open',
    style: 'attack',
    eloRange: '800 – 1700+',
    difficulty: 2,
    summary: 'Đừng chơi Open Sicilian một cách mù quáng với người học thuộc Najdorf! Chọn Alapin (2.c3) hoặc Smith-Morra (2.d4+3.c3) để kéo đối thủ ra khỏi sách và giành thế chủ động.',
    coreGoals: [
      'Biến Alapin (2.c3): Chuẩn bị đẩy d4 chiếm trung tâm — nếu Đen chơi 2...Nc6?! thiếu chuẩn bị sẽ bị tốt d4-d5 đè bẹp.',
      'Biến Smith-Morra (2.d4 cxd4 3.c3): Thí 1 tốt lấy 2 nhịp phát triển và 2 cột mở c, d; nhớ tránh bẫy Siberia (chỉ cần đi Rd1 hoặc Bb3!).',
      'Biến Grand Prix (2.Nc3 + 3.f4): Mở cơn bão tốt f4-f5 đánh thẳng cánh Vua không cần nhớ biến.'
    ],
    pieceBlueprint: {
      'Tốt d4/e4': 'Trong Alapin, cặp tốt trung tâm giúp Trắng chiếm không gian cực rộng.',
      'Xe a1/f1': 'Trong Smith-Morra, đặt Xe vào cột c và cột d mở toang để bóp nghẹt Đen.',
      'Tượng c4': 'Nhắm thẳng f7 và e6 trong cả Morra lẫn Grand Prix (Bb5).'
    },
    setupMoves: [
      'e4',
      {
        move: 'c5', tag: 'best', title: 'Phòng Thủ Sicilia (1...c5)',
        intent: 'Đen muốn đánh bất đối xứng, kiểm soát ô d4 và phản công cánh Hậu.',
        plan: 'Trắng có 3 vũ khí cực mạnh tùy phong cách: Alapin (2.c3), Smith-Morra (2.d4), hoặc Grand Prix (2.Nc3).'
      }
    ],
    branches: [
      // A: Alapin 2.c3
      {
        move: 'c3', tag: 'best', title: 'Alapin Sicilian (2.c3!) — Vũ khí thực chiến số 1',
        intent: 'Đơn giản, hiệu quả cực cao dưới 1700 Elo: chuẩn bị đẩy d4 tạo trung tâm mạnh nhất.',
        arrows: [{ from: 'c2', to: 'c3', color: 'green' }, { from: 'd2', to: 'd4', color: 'gold' }],
        children: [
          {
            move: 'd5', tag: 'best', title: 'Đen đáp 2...d5 (Chuẩn nhất)',
            line: [
              { move: 'exd5', tag: 'best' },
              { move: 'Qxd5', tag: 'best', intent: 'Đen bắt buộc ăn bằng Hậu (hoặc 2...Nf6).' },
              { move: 'd4', tag: 'best', intent: 'Chiếm trung tâm và dọa bắt Hậu.' },
              { move: 'Nf6', tag: 'best' },
              { move: 'Nf3', tag: 'best', intent: 'Phát triển tự nhiên, chuẩn bị Be2, O-O, Na3-c2/Be3.' }
            ]
          },
          {
            move: 'Nf6', tag: 'best', title: 'Đen đáp 2...Nf6',
            line: [
              { move: 'e5', tag: 'best', intent: 'Đuổi Mã ngay để chiếm không gian!' },
              { move: 'Nd5', tag: 'best' },
              { move: 'd4', tag: 'best', intent: 'Xây dựng trung tâm cực vững.' },
              { move: 'cxd4', tag: 'best' },
              { move: 'Nf3', tag: 'best', intent: 'Nếu Đen đi 5...Nc6 thì 6.cxd4 d6 7.Bc4!' }
            ]
          },
          {
            move: 'Nc6', tag: 'blunder', title: 'Lỗi phổ biến <1500: 2...Nc6?!',
            intent: 'Đen đi theo thói quen Sicilia mở nhưng bỏ quên trung tâm!',
            eval: '+1.2',
            line: [
              { move: 'd4', tag: 'best', intent: 'Chiếm trung tâm ngay.' },
              { move: 'cxd4', tag: 'best' },
              { move: 'cxd4', tag: 'best' },
              { move: 'e6', tag: 'sideline' },
              { move: 'd5', tag: 'trap', intent: 'Đẩy tốt cắt đôi bàn cờ!' },
              { move: 'exd5', tag: 'best' },
              { move: 'exd5', tag: 'best' },
              { move: 'Nce7', tag: 'blunder', intent: 'Nếu Mã rút về e7...' },
              { move: 'd6', tag: 'trap', intent: 'Tốt d6 đóng đinh toàn bộ đội hình Đen không phát triển nổi!' }
            ]
          }
        ]
      },

      // B: Smith-Morra Gambit
      {
        move: 'd4', tag: 'trap', title: 'Smith-Morra Gambit (2.d4 cxd4 3.c3)',
        intent: 'Thí 1 tốt lấy tốc độ tấn công sấm sét trên 2 cột mở c và d!',
        line: [
          { move: 'cxd4', tag: 'best' },
          { move: 'c3', tag: 'trap', intent: 'Thí tốt c3 lấy nhịp phát triển!' },
          { move: 'dxc3', tag: 'best' },
          { move: 'Nxc3', tag: 'best', intent: 'Đen rất khó phát triển quân nhẹ nếu không thuộc bài.' }
        ],
        children: [
          {
            move: 'Nc6', tag: 'best',
            line: [
              { move: 'Nf3', tag: 'best' },
              { move: 'e6', tag: 'best' },
              { move: 'Bc4', tag: 'best' },
              { move: 'Qc7', tag: 'best', intent: 'Đen chuẩn bị bẫy Siberia (Ng4 + Nd4).' },
              { move: 'O-O', tag: 'best' },
              { move: 'Nf6', tag: 'best' },
              { move: 'Qe2', tag: 'best' },
              { move: 'Ng4', tag: 'sideline', intent: 'Đen gài bẫy Siberia! TUYỆT ĐỐI KHÔNG đi 9.h3?? (vì 9...Nd4!).' }
            ],
            children: [
              {
                move: 'Rd1', tag: 'best', title: 'Phá Bẫy Siberia chuẩn: 9.Rd1!',
                intent: 'Đưa Xe ra cột d, dọa Nb5 tấn công Hậu c7 và vô hiệu hóa ...Nd4!',
                eval: '+0.4',
                line: ['Bc5', 'Nb5', 'Qb8', 'Be3']
              },
              {
                move: 'h3', tag: 'blunder', title: 'CẠM BẪY SIBERIA: 9.h3?? (Tránh xa!)',
                intent: 'Đuổi Mã g4 là rơi thẳng vào bẫy chiếu hết hoặc mất Hậu!',
                eval: '-4.0',
                line: [
                  { move: 'Nd4', tag: 'trap', intent: 'Đe dọa ...Nxf3+ và ...Qh2# cùng lúc!' },
                  { move: 'Nxd4', tag: 'blunder' },
                  { move: 'Qh2#', tag: 'trap', intent: 'Chiếu hết bất ngờ!' }
                ]
              }
            ]
          },
          {
            move: 'd6', tag: 'sideline', title: 'Bẫy Smith-Morra: 4...d6 5.Bc4 Nf6 6.e5!',
            line: [
              { move: 'Bc4', tag: 'best' },
              { move: 'Nf6', tag: 'best' },
              { move: 'e5', tag: 'trap', intent: 'Tấn công trung tâm ngay trước khi Đen nhập thành!' },
              { move: 'dxe5', tag: 'blunder', intent: 'Nếu Đen ăn e5...' },
              { move: 'Bxf7+', tag: 'trap', intent: 'Thí Tượng kéo Vua Đen ra ăn và ăn Hậu d8!' }
            ]
          }
        ]
      },

      // C: Grand Prix Attack
      {
        move: 'Nc3', tag: 'solid', title: 'Grand Prix Attack (2.Nc3 + 3.f4)',
        intent: 'Chiến lược dễ nhớ: đánh cánh Vua bằng f4-f5, Qe1-h4, Bh6 và g4.',
        line: [
          { move: 'Nc6', tag: 'best' },
          { move: 'f4', tag: 'best', intent: 'Thiết lập cơn bão cánh Vua!' },
          { move: 'g6', tag: 'best' },
          { move: 'Nf3', tag: 'best' },
          { move: 'Bg7', tag: 'best' },
          { move: 'Bb5', tag: 'best', intent: 'Sẵn sàng đổi Mã c6 tạo tốt chồng rồi đưa Hậu e1-h4 tấn công!' },
          { move: 'Nd4', tag: 'best' },
          { move: 'O-O', tag: 'best' }
        ]
      }
    ]
  });

  // =========================================================================
  // 7. PHÁ PHÒNG THỦ PHÁP & CARO-KANN (ADVANCE TAL + MILNER-BARRY)
  // =========================================================================
  DB.registerOpening({
    id: 'w-french-caro',
    name: 'Phá Phòng Thủ Pháp & Caro-Kann',
    englishName: 'Milner-Barry Gambit vs French • Tal 4.h4 vs Caro-Kann',
    eco: 'C02 / B12',
    color: 'w',
    category: 'semi_open',
    style: 'attack',
    eloRange: '800 – 1700+',
    difficulty: 2,
    summary: 'Những người chơi Pháp và Caro-Kann dưới 1700 thường muốn kéo ván cờ về thế chậm chắc. Hãy dùng Milner-Barry Gambit và biến Tal 4.h4 để dồn ép họ ngay từ khai cuộc!',
    coreGoals: [
      'Chống Pháp (1.e4 e6 2.d4 d5): Đẩy 3.e5 chiếm không gian, thí 2 tốt trong Milner-Barry để xông toàn quân lên.',
      'Nhớ bẫy Hậu Pháp: Khi Đen lấy Hậu ăn d4 quá sớm (7...Nxd4?? 8.Nxd4 Qxd4), chiếu ngay 9.Bb5+! bắt Hậu!',
      'Chống Caro-Kann (1.e4 c6 2.d4 d5 3.e5 Bf5): Đánh 4.h4! rình bẫy nhốt Tượng f5 bằng g4-h5 nếu Đen lơ là đi 4...e6??.'
    ],
    setupMoves: ['e4'],
    branches: [
      // French Defense
      {
        move: 'e6', tag: 'best', title: 'Chống Phòng Thủ Pháp (1...e6)',
        line: [
          { move: 'd4', tag: 'best' },
          { move: 'd5', tag: 'best' },
          { move: 'e5', tag: 'best', title: 'Biến Advance (3.e5)', intent: 'Khóa chặt Tượng c8 của Đen trong chuỗi tốt và giành không gian.' },
          { move: 'c5', tag: 'best', intent: 'Đen lập tức công kích chân chuỗi tốt d4.' },
          { move: 'c3', tag: 'best', intent: 'Giữ vững cấu trúc c3-d4-e5.' },
          { move: 'Nc6', tag: 'best' },
          { move: 'Nf3', tag: 'best' },
          { move: 'Qb6', tag: 'best', intent: 'Đen tăng tối đa áp lực lên d4 và b2.' },
          { move: 'Bd3', tag: 'trap', title: 'Milner-Barry Gambit (6.Bd3!)', intent: 'Cố tình bỏ mặc tốt d4 để phát triển cực nhanh!' },
          { move: 'cxd4', tag: 'best' },
          { move: 'cxd4', tag: 'best' }
        ],
        children: [
          {
            move: 'Nxd4', tag: 'blunder', title: 'Sai lầm kinh điển: 7...Nxd4?? mất Hậu!',
            intent: 'Đen tưởng tốt d4 bị miễn phí mà quên mất nước chiếu mở Bb5+!',
            eval: '+6.0',
            puzzleSolution: ['Nxd4', 'Qxd4', 'Bb5+'],
            puzzleTitle: 'Phạt Pháp: Bắt Hậu qua đòn chiếu Bb5+',
            puzzlePrompt: 'Đen vừa ăn 7...Nxd4?? tưởng thắng tốt. Tìm chuỗi nước ăn lại để bắt sống Hậu Đen!',
            line: [
              { move: 'Nxd4', tag: 'best' },
              { move: 'Qxd4', tag: 'best' },
              { move: 'Bb5+', tag: 'trap', intent: 'Chiếu mở bắt chết Hậu d4!' }
            ]
          },
          {
            move: 'Bd7', tag: 'best', title: 'Đen phòng thủ đúng 7...Bd7',
            line: [
              { move: 'O-O', tag: 'best', intent: 'Bỏ hẳn tốt d4 để lấy nhịp!' },
              { move: 'Nxd4', tag: 'sideline' },
              { move: 'Nxd4', tag: 'best' },
              { move: 'Qxd4', tag: 'best' },
              { move: 'Nc3', tag: 'best', intent: 'Sau đó Nb5 hoặc Qe2 + f4-f5 tấn công dồn dập cánh Vua!' }
            ]
          }
        ]
      },

      // Caro-Kann Defense
      {
        move: 'c6', tag: 'best', title: 'Chống Caro-Kann: Biến Tal (4.h4!)',
        intent: 'Chiến thuật của Vua Cờ Mikhail Tal: đẩy 4.h4 bóp nghẹt Tượng f5!',
        line: [
          { move: 'd4', tag: 'best' },
          { move: 'd5', tag: 'best' },
          { move: 'e5', tag: 'best' },
          { move: 'Bf5', tag: 'best', intent: 'Đen đưa Tượng ra ngoài chuỗi tốt trước khi đi ...e6.' },
          { move: 'h4', tag: 'trap', title: 'Biến Tal (4.h4!)', intent: 'Đe dọa 5.g4! + 6.h5! nhốt Tượng nếu Đen không phản ứng ngay bằng 4...h5 hoặc 4...h6!' }
        ],
        children: [
          {
            move: 'e6', tag: 'blunder', title: 'Bẫy nhốt Tượng: 4...e6??',
            intent: 'Hơn 50% người chơi Caro-Kann dưới 1400 tự động đi 4...e6 và mất ngay Tượng!',
            eval: '+3.5',
            puzzleSolution: ['g4', 'Bg6', 'h5', 'Be4', 'f3'],
            puzzleTitle: 'Caro-Kann Tal: Nhốt sống Tượng f5',
            puzzlePrompt: 'Đen vừa đi 4...e6??. Tìm chuỗi nước đẩy tốt để vây bắt chết Tượng ô sáng của Đen!',
            line: [
              { move: 'g4', tag: 'trap', intent: 'Đuổi Tượng!' },
              { move: 'Bg6', tag: 'best', intent: 'Nếu 5...Be4 thì 6.f3 mất ngay Tượng!' },
              { move: 'h5', tag: 'best', intent: 'Ép Tượng vào e4 rồi nhốt!' },
              { move: 'Be4', tag: 'best' },
              { move: 'f3', tag: 'best', intent: 'Tượng bị kẹt cứng trên ô e4!' }
            ]
          },
          {
            move: 'h6', tag: 'best', title: 'Đen mở đường thoát 4...h6',
            line: [
              { move: 'g4', tag: 'best', intent: 'Vẫn tiếp tục lấn đất cánh Vua!' },
              { move: 'Bh7', tag: 'best' },
              { move: 'e6', tag: 'trap', intent: 'Đòn thí tốt phá vỡ toàn bộ cấu trúc Đen!' },
              { move: 'fxe6', tag: 'best' },
              { move: 'Bd3', tag: 'best', intent: 'Đổi mất Tượng tốt duy nhất của Đen, sau đó tấn công cánh Vua siêu mạnh!' },
              { move: 'Bxd3', tag: 'best' },
              { move: 'Qxd3', tag: 'best' }
            ]
          },
          {
            move: 'h5', tag: 'solid', title: 'Đen chặn cứng 4...h5',
            line: ['c4', 'e6', 'Nc3', 'Nd7', 'Bg5']
          }
        ]
      }
    ]
  });

  // =========================================================================
  // 8. PHÁ BẮC ÂU & PIRC 150 ATTACK (SCANDI + PIRC)
  // =========================================================================
  DB.registerOpening({
    id: 'w-scandi-pirc',
    name: 'Phá Phòng Thủ Bắc Âu & Pirc (150 Attack)',
    englishName: 'Anti-Scandinavian • Pirc 150 Attack O-O-O',
    eco: 'B01 / B07',
    color: 'w',
    category: 'semi_open',
    style: 'attack',
    eloRange: '700 – 1700',
    difficulty: 1,
    summary: 'Đối phó gọn gàng với 1...d5 (Bắc Âu) bằng cách đuổi Hậu kiếm nhịp, và hủy diệt 1...d6 (Pirc/Modern) bằng đòn 150 Attack nhập thành xa + bão tốt h4-h5.',
    coreGoals: [
      'Gặp Bắc Âu (1...d5): 2.exd5 Qxd5 3.Nc3! đuổi Hậu kiếm 1 nhịp phát triển miễn phí, tiếp theo d4, Nf3, Bc4/Bd2.',
      'Gặp Pirc/Modern (1...d6 2.d4 Nf6 3.Nc3 g6): Lên Be3 + Qd2 + O-O-O rồi đẩy thẳng h4-h5 và Bh6 đổi Tượng g7!'
    ],
    setupMoves: ['e4'],
    branches: [
      {
        move: 'd5', tag: 'best', title: 'Chống Phòng Thủ Bắc Âu (1...d5)',
        line: [
          { move: 'exd5', tag: 'best' }
        ],
        children: [
          {
            move: 'Qxd5', tag: 'best',
            line: [
              { move: 'Nc3', tag: 'best', intent: 'Phát triển Mã với nhịp đuổi Hậu!' },
              { move: 'Qa5', tag: 'best' },
              { move: 'd4', tag: 'best', intent: 'Chiếm trung tâm ngay.' },
              { move: 'Nf6', tag: 'best' },
              { move: 'Nf3', tag: 'best' },
              { move: 'c6', tag: 'best' },
              { move: 'Bc4', tag: 'best', intent: 'Đặt Tượng vào f7; sẵn sàng nhảy Ne5 hoặc Bd2.' }
            ]
          },
          {
            move: 'Nf6', tag: 'solid', title: 'Biến Hiện Đại (2...Nf6)',
            line: [
              { move: 'd4', tag: 'best', intent: 'Đừng cố giữ tốt d5 bằng c4? (sẽ bị 3...c6!). Cứ trả tốt để chiếm toàn bộ trung tâm.' },
              { move: 'Nxd5', tag: 'best' },
              { move: 'c4', tag: 'best', intent: 'Đuổi Mã ngay để kiếm nhịp!' },
              { move: 'Nb6', tag: 'best' },
              { move: 'Nf3', tag: 'best', intent: 'Trung tâm d4-c4 quá đẹp (+0.6).' }
            ]
          }
        ]
      },
      {
        move: 'd6', tag: 'best', title: 'Pirc 150 Attack (Chống 1...d6 / Modern)',
        line: [
          { move: 'd4', tag: 'best' },
          { move: 'Nf6', tag: 'best' },
          { move: 'Nc3', tag: 'best' },
          { move: 'g6', tag: 'best' },
          { move: 'Be3', tag: 'best', intent: 'Chuẩn bị đưa Hậu lên d2 để lập khẩu pháo đổi Tượng fianchetto g7!' },
          { move: 'Bg7', tag: 'best' },
          { move: 'Qd2', tag: 'best', title: 'Đội hình 150 Attack hoàn chỉnh', intent: 'Sẵn sàng O-O-O rồi tung h4-h5 + Bh6!' },
          { move: 'O-O', tag: 'best' },
          { move: 'O-O-O', tag: 'trap', intent: 'Nhập thành khác cánh — cuộc đua tấn công bắt đầu, Trắng luôn nhanh hơn!' },
          { move: 'c6', tag: 'best' },
          { move: 'Bh6', tag: 'best', intent: 'Đổi bỏ Tượng phòng thủ chủ lực của Vua Đen rồi đẩy h4-h5!' }
        ]
      }
    ]
  });

  // =========================================================================
  // 9. QUEEN'S GAMBIT CHO TRẮNG (GAMBIT HẬU - D06-D69)
  // =========================================================================
  DB.registerOpening({
    id: 'w-queens-gambit',
    name: 'Gambit Hậu cho Trắng (Queen\'s Gambit)',
    englishName: 'QGD • QGA Traps • Slav • Anti-Albin',
    eco: 'D06–D69',
    color: 'w',
    category: 'closed',
    style: 'solid',
    eloRange: '900 – 1700+',
    difficulty: 2,
    summary: 'Khai cuộc bền vững nhất mọi thời đại: gây áp lực nghẹt thở lên trung tâm d5, đầy đủ cả đòn chiến thuật lẫn kế hoạch tấn công thiểu số (b4-b5).',
    coreGoals: [
      'QGA (2...dxc4): Nếu Đen cố giữ tốt bằng 3...b5?? → đập 4.a4 c6 5.axb5 cxb5?? 6.Qf3! bắt sống Xe a8!',
      'QGD (2...e6): Ra Nc3, Bg5, e3, Nf3, Rc1. Trong biến Đổi (4.cxd5 exd5), đánh "tấn công thiểu số" b4-b5.',
      'Chống Albin (2...e5): Cẩn thận Bẫy Lasker (6.Bxb4??) — chỉ cần đi 6.fxe3 hoặc chơi 4.Nf3 Nc6 5.g3 là Đen mất tốt sạch!'
    ],
    pieceBlueprint: {
      'Tốt c4': 'Cắt gọt trung tâm d5 của Đen; mở cột c cho Xe c1 tấn công cánh Hậu.',
      'Tượng g5': 'Ghim chặt Mã f6, uy hiếp đổi quân rồi bẻ gãy phòng thủ trung tâm.',
      'Xe a1/c1': 'Chiếm cột nửa mở c, phối hợp với tốt b4-b5 đánh sập cấu trúc Đen.'
    },
    setupMoves: [
      'd4', 'd5',
      {
        move: 'c4', tag: 'best', title: 'Gambit Hậu (2.c4!)',
        intent: 'Dụ tốt d5 rời trung tâm để Trắng đẩy e4 chiếm toàn bộ tâm bàn cờ!',
        arrows: [{ from: 'c4', to: 'd5', color: 'gold' }, { from: 'e2', to: 'e4', color: 'blue' }]
      }
    ],
    branches: [
      // QGD
      {
        move: 'e6', tag: 'best', title: 'QGD Không Chấp Nhận (2...e6)',
        line: [
          { move: 'Nc3', tag: 'best' },
          { move: 'Nf6', tag: 'best' },
          { move: 'Bg5', tag: 'best', intent: 'Ghim Mã f6 gây áp lực tối đa lên d5.' },
          { move: 'Be7', tag: 'best' },
          { move: 'e3', tag: 'best' },
          { move: 'O-O', tag: 'best' },
          { move: 'Nf3', tag: 'best' },
          { move: 'Nbd7', tag: 'best' },
          { move: 'Rc1', tag: 'best', intent: 'Đặt Xe vào cột c — sẵn sàng cho thế trận Carlsbad hoặc b4-b5!' }
        ]
      },
      // QGA + b5 trap
      {
        move: 'dxc4', tag: 'sideline', title: 'QGA Chấp Nhận (2...dxc4) & Bẫy Bắt Xe',
        intent: 'Đen ăn tốt c4 — nếu Đen tham giữ tốt sẽ mất Xe a8!',
        children: [
          {
            move: 'e3', tag: 'best', title: 'Gài bẫy QGA (3.e3)',
            intent: 'Mở đường ăn lại tốt c4 bằng Tượng.',
            children: [
              {
                move: 'b5', tag: 'blunder', title: 'Sai lầm cực phổ biến: 3...b5?! giữ tốt',
                intent: 'Đen tưởng giữ được tốt c4 vĩnh viễn.',
                eval: '+3.8',
                line: [
                  { move: 'a4', tag: 'best', intent: 'Phá ngay chân tốt b5!' },
                  { move: 'c6', tag: 'best' },
                  { move: 'axb5', tag: 'best' },
                  { move: 'cxb5', tag: 'blunder', intent: 'Đen tự mở toang đường chéo a8-h1!' },
                  { move: 'Qf3', tag: 'trap', intent: 'Bắt sống Xe a8 (hoặc thắng hẳn 1 quân nhẹ)!' }
                ]
              },
              {
                move: 'Nf6', tag: 'best',
                line: ['Bxc4', 'e6', 'Nf3', 'c5', 'O-O']
              }
            ]
          }
        ]
      },
      // Slav
      {
        move: 'c6', tag: 'best', title: 'Phòng Thủ Slav (2...c6)',
        line: ['Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5', 'e3', 'e6', 'Bxc4']
      },
      // Marshall Blunder 2...Nf6?
      {
        move: 'Nf6', tag: 'blunder', title: 'Sai lầm hay gặp <1400: 2...Nf6?! (Marshall)',
        intent: 'Đen không giữ d5 bằng tốt mà dùng Mã — Trắng cướp ngay trung tâm!',
        eval: '+1.1',
        line: [
          { move: 'cxd5', tag: 'best', intent: 'Đổi tốt c4 lấy tốt d5 trung tâm!' },
          { move: 'Nxd5', tag: 'best' },
          { move: 'Nf3', tag: 'best', intent: 'Ngăn ...e5 rồi đẩy e4 giành 1 nhịp đuổi Mã d5!' },
          { move: 'e6', tag: 'best' },
          { move: 'e4', tag: 'best', intent: 'Đôi tốt trung tâm d4-e4 quá áp đảo!' }
        ]
      },
      // Albin Countergambit + Lasker Trap warning
      {
        move: 'e5', tag: 'sideline', title: 'Phản Gambit Albin (2...e5) & Né Bẫy Lasker',
        intent: 'Đen thí tốt e5 để gài bẫy phong Mã Lasker.',
        line: [
          { move: 'dxe5', tag: 'best' },
          { move: 'd4', tag: 'best' },
          { move: 'Nf3', tag: 'best', intent: 'Phát triển Mã chuẩn xác thay vì 4.e3?! dễ dính Bẫy Lasker (6.Bxb4?? exf2+!).' },
          { move: 'Nc6', tag: 'best' },
          { move: 'g3', tag: 'best', intent: 'Fianchetto Tượng g2 bắn vào tốt d4 và bảo vệ Vua chắc chắn — Trắng hơn 1 tốt sạch!' }
        ]
      }
    ]
  });

  // =========================================================================
  // 10. HỆ THỐNG LONDON & JOBAVA LONDON (D00-D02)
  // =========================================================================
  DB.registerOpening({
    id: 'w-london',
    name: 'Hệ Thống London & Jobava London',
    englishName: 'Classical London • Jobava Nc3+Bf4 • Kingside Storm',
    eco: 'D00–D02',
    color: 'w',
    category: 'closed',
    style: 'universal',
    eloRange: '600 – 1700+',
    difficulty: 1,
    summary: 'Hệ thống đa năng dễ học nhất lịch sử: đánh được mọi biến của Đen, vững như bàn thạch nhưng ẩn chứa đòn đánh cánh Vua (Ne5 + Qh5 + Bxh7+) cực độc!',
    coreGoals: [
      'London Cổ Điển: Xây kim tự tháp c3-d4-e3, Tượng d3, Mã f3-e5 (cắm chốt e5!), Xe e1 và Hậu f3/h5.',
      'Khi Đen đánh ...Bxg3 → ăn lại bằng hxg3! để mở toang cột h cho Xe h1 đánh chiếu hết.',
      'Jobava London (Nc3 + Bf4): Nếu Đen lơ là không lên ...e6 hoặc ...a6, nhảy thẳng Nb5 uy hiếp đòn chĩa Nxc7+!'
    ],
    pieceBlueprint: {
      'Tượng f4/g3': 'Kiểm soát đường chéo h2-b8; nếu bị đổi ở g3, mở cột h cực nguy hiểm cho Trắng.',
      'Mã f3 → e5': 'Trạm tiền đồn bất khả xâm phạm ở e5; nếu bị đổi, ăn lại bằng dxe5 đuổi Mã f6!',
      'Tượng d3': 'Chĩa thẳng vào h7 để kích hoạt đòn thí kinh điển Bxh7+ (Greek Gift).'
    },
    setupMoves: ['d4'],
    branches: [
      {
        move: 'd5', tag: 'best', title: 'London gặp 1...d5',
        children: [
          {
            move: 'Bf4', tag: 'best', title: 'London Cổ Điển (2.Bf4)',
            intent: 'Đưa Tượng c1 ra ngoài trước khi đóng cửa bằng e3!',
            line: [
              { move: 'Nf6', tag: 'best' },
              { move: 'e3', tag: 'best', intent: 'Mở đường Tượng f1.' },
              { move: 'e6', tag: 'best' },
              { move: 'Nf3', tag: 'best' },
              { move: 'Be7', tag: 'best' },
              { move: 'Bd3', tag: 'best', intent: 'Nhắm thẳng vào h7!' },
              { move: 'O-O', tag: 'best' },
              { move: 'Nbd2', tag: 'best', intent: 'Bảo vệ ô e4 và chuẩn bị c3 + Ne5!' },
              { move: 'c5', tag: 'best' },
              { move: 'c3', tag: 'best', intent: 'Hoàn thiện kim tự tháp London! Kế tiếp: Ne5 + Qf3/Qh5 tấn công Vua Đen.' }
            ]
          },
          {
            move: 'Nc3', tag: 'trap', title: 'Jobava London (2.Nc3 + 3.Bf4) — Sát thủ c7',
            intent: 'Lối chơi hung hãn hơn London truyền thống: rình nhảy Nb5 dọa Nxc7+!',
            line: [
              { move: 'Nf6', tag: 'best' },
              { move: 'Bf4', tag: 'best' }
            ],
            children: [
              {
                move: 'c5', tag: 'sideline',
                line: [
                  { move: 'e3', tag: 'best' },
                  { move: 'Nc6', tag: 'sideline', intent: 'Đen quên bảo vệ c7...' },
                  { move: 'Nb5', tag: 'trap', intent: 'Đe dọa Nxc7+ bắt Xe a8!' }
                ]
              },
              {
                move: 'Bf5', tag: 'best',
                line: ['f3', 'e6', 'g4', 'Bg6', 'h4', 'h6', 'e3']
              }
            ]
          }
        ]
      },
      {
        move: 'Nf6', tag: 'best', title: 'London gặp 1...Nf6',
        line: [
          { move: 'Bf4', tag: 'best' },
          { move: 'g6', tag: 'best', intent: 'Đen định chơi King\'s Indian.' },
          { move: 'Nc3', tag: 'best', intent: 'Chuyển sang kế hoạch 150 Attack: Qd2 + Bh6 + O-O-O!' },
          { move: 'Bg7', tag: 'best' },
          { move: 'e3', tag: 'best' },
          { move: 'O-O', tag: 'best' },
          { move: 'h4', tag: 'trap', intent: 'Đẩy thẳng tốt h4-h5 công phá cấu trúc fianchetto g6!' }
        ]
      }
    ]
  });

  // =========================================================================
  // 11. PHÁ BẪY CẤP TỐC: ENGLUND GAMBIT & STAFFORD GAMBIT & SCHOLAR'S MATE
  // =========================================================================
  DB.registerOpening({
    id: 'w-trap-busters',
    name: 'Phá Bẫy "Rẻ Tiền" (Englund • Stafford • Scholar)',
    englishName: 'Refuting Englund Gambit, Stafford Gambit & Wayward Queen',
    eco: 'A40 / C42 / C20',
    color: 'w',
    category: 'trap_buster',
    style: 'trap',
    eloRange: '600 – 1600',
    difficulty: 1,
    summary: 'Dưới 1600 Elo, rất nhiều đối thủ dùng Englund Gambit, Stafford Gambit hoặc Chiếu Hậu Sớm để "bắt nạt". Học thuộc bộ đáp trả này để nghiền nát họ ngay từ nước thứ 5!',
    coreGoals: [
      'Phá Englund Gambit (1.d4 e5): Ăn tất cả và nhớ nước vàng 6.Nc3!! (TUYỆT ĐỐI KHÔNG 6.Bc3?? vì 6...Bb4!).',
      'Phá Stafford Gambit (1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6): Ăn 4.Nxc6 dxc6 và đánh 5.d3! + 6.Be2! (KHÔNG 6.Bg5?? dính Nxe4!).',
      'Phá Chiếu Hậu Sớm (1.e4 e5 2.Qh5): Cầm Đen chơi 2...Nc6! 3.Bc4 g6! 4.Qf3 Nf6 để giữ cả e5 lẫn f7.'
    ],
    branches: [
      // A: Englund Gambit Refutation
      {
        move: 'd4', tag: 'best', title: 'Phá Englund Gambit (1.d4 e5)',
        line: [
          { move: 'e5', tag: 'sideline', intent: 'Đen thí tốt e5 để gài bẫy mất Xe hoặc chiếu hết hàng ngang 1.' },
          { move: 'dxe5', tag: 'best', intent: 'Ăn thẳng!' },
          { move: 'Nc6', tag: 'best' },
          { move: 'Nf3', tag: 'best', intent: 'Giữ vững tốt e5.' },
          { move: 'Qe7', tag: 'best' },
          { move: 'Bf4', tag: 'best', intent: 'Bảo vệ e5 lần 2 và dụ Hậu chiếu b4+.' },
          { move: 'Qb4+', tag: 'best', intent: 'Đen chiếu đôi vào Vua, Tượng f4 và tốt b2.' },
          { move: 'Bd2', tag: 'best', intent: 'Che chiếu và tấn công lại Hậu b4!' },
          { move: 'Qxb2', tag: 'sideline', intent: 'Đen tham ăn b2 và dọa ăn Xe a1.' }
        ],
        children: [
          {
            move: 'Nc3', tag: 'best', title: 'Nước Thần Phá Englund (6.Nc3!!)',
            intent: 'Bảo vệ Xe a1 bằng Mã (chứ không dùng Tượng Bc3?? dính Bb4!). Hậu Đen sắp bị vây bắt!',
            eval: '+2.6',
            arrows: [{ from: 'b1', to: 'c3', color: 'green' }, { from: 'a1', to: 'b1', color: 'gold' }],
            line: [
              { move: 'Bb4', tag: 'best', intent: 'Đen ghim Mã c3.' },
              { move: 'Rb1', tag: 'trap', intent: 'Đuổi Hậu khỏi b2!' },
              { move: 'Qa3', tag: 'best' },
              { move: 'Nd5', tag: 'trap', intent: 'Tấn công Tượng b4 và đe dọa Nxc7+ bắt Xe a8!' },
              { move: 'Bxd2+', tag: 'best' },
              { move: 'Qxd2', tag: 'best', intent: 'Trắng dẫn phát triển áp đảo và vẫn giữ tốt thừa (+2.5)!' }
            ]
          },
          {
            move: 'Bc3', tag: 'blunder', title: 'SAI LẦM CHẾT NGƯỜI: 6.Bc3??',
            intent: 'Nếu che Xe bằng Tượng c3, Đen ghim ngay bằng Bb4!',
            eval: '-4.0',
            line: [
              { move: 'Bb4', tag: 'trap', intent: 'Tượng c3 bị ghim! Không thể ăn Bb4 vì mất Xe a1/chiếu hết c1!' },
              { move: 'Qd2', tag: 'best' },
              { move: 'Bxc3', tag: 'best' },
              { move: 'Qxc3', tag: 'blunder' },
              { move: 'Qc1#', tag: 'trap', intent: 'Chiếu hết hàng ngang 1!' }
            ]
          }
        ]
      },

      // B: Stafford Gambit Refutation + Scholar's Mate Defense
      {
        move: 'e4', tag: 'best', title: 'Phá Stafford Gambit & Chiếu Hậu Sớm',
        line: [{ move: 'e5', tag: 'best' }],
        children: [
          {
            move: 'Nf3', tag: 'best', title: 'Phá Stafford Gambit (3...Nc6)',
            line: [
              { move: 'Nf6', tag: 'best' },
              { move: 'Nxe5', tag: 'best' },
              { move: 'Nc6', tag: 'sideline', intent: 'Stafford Gambit! Đen chấp nhận mất 1 tốt để gài bẫy Tượng c5 + Mã g4.' },
              { move: 'Nxc6', tag: 'best', intent: 'Đừng ngại — cứ ăn!' },
              { move: 'dxc6', tag: 'best' },
              { move: 'd3', tag: 'best', intent: 'CHÍNH XÁC! Bảo vệ e4 chắc chắn. (TUYỆT ĐỐI KHÔNG đi 5.e5?! Ne4! 6.d3?? dính Bc5!)' },
              { move: 'Bc5', tag: 'best', intent: 'Đen nhắm f2 và gài bẫy 6.Bg5?? Nxe4!!' },
              { move: 'Be2', tag: 'best', title: 'Nước Vàng Phá Stafford (6.Be2!)', intent: 'Che chắn ô g4 cho Mã và Hậu, vô hiệu hóa hoàn toàn mọi đòn thí ở f2!' },
              { move: 'h5', tag: 'sideline', intent: 'Đen vẫn cố gồng nhảy ...Ng4.' },
              { move: 'c3', tag: 'best', intent: 'Hoặc 7.h3! — đẩy d4 ở nước sau là Trắng thắng trọn 1 tốt sạch không một vết xước!' }
            ]
          },
          {
            move: 'Qh5', tag: 'blunder', title: 'Chống Chiếu Hậu Sớm (Cầm Đen phá 2.Qh5)',
            intent: 'Nếu đối thủ chơi 2.Qh5: đừng đi 2...g6?? (mất Xe h8!). Hãy đi 2...Nc6! trước!',
            eval: '-0.6',
            puzzleSolution: ['Nc6', 'Bc4', 'g6', 'Qf3', 'Nf6'],
            puzzleTitle: 'Phòng thủ chuẩn xác chống Chiếu Hậu 4 nước',
            puzzlePrompt: 'Trắng vừa đi 2.Qh5 tấn công tốt e5 và dọa f7. Cầm Đen đi chuỗi nước chuẩn để đuổi Hậu và phát triển nhanh!',
            line: [
              { move: 'Nc6', tag: 'best', intent: 'Bảo vệ e5 trước!' },
              { move: 'Bc4', tag: 'sideline', intent: 'Trắng dọa Qxf7#.' },
              { move: 'g6', tag: 'best', intent: 'Lúc này mới đẩy g6 chặn Qxf7# và đuổi Hậu — Xe h8 đã an toàn!' },
              { move: 'Qf3', tag: 'best', intent: 'Trắng vẫn ngoan cố dọa Qxf7#.' },
              { move: 'Nf6', tag: 'best', intent: 'Chặn đứng Qxf7# bằng phát triển Mã, kế tiếp ...Nd4 đuổi Hậu!' }
            ]
          }
        ]
      }
    ]
  });
})(window);
