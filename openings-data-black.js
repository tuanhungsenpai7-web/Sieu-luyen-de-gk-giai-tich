/**
 * openings-data-black.js — Complete Black Repertoire vs 1.e4, 1.d4, 1.c4, 1.Nf3, 1.f4
 * Includes Sicilian Dragon/Najdorf, Caro-Kann, Stafford & Fishing Pole Traps,
 * King's Indian & Anti-London, QGD Elephant Trap, Budapest Traps, Flank Busters & Puzzles.
 */
(function (global) {
  'use strict';

  const DB = global.OpeningDB;

  // =========================================================================
  // 12. PHÒNG THỦ SICILIA CHO ĐEN (DRAGON + NAJDORF + ANTI-ALAPIN/MORRA)
  // =========================================================================
  DB.registerOpening({
    id: 'b-sicilian',
    name: 'Phòng Thủ Sicilia cho Đen (Rồng & Najdorf)',
    englishName: 'Accelerated Dragon • Najdorf • Anti-Alapin & Anti-Morra',
    eco: 'B20–B99',
    color: 'b',
    category: 'semi_open',
    style: 'attack',
    eloRange: '900 – 1700+',
    difficulty: 2,
    summary: 'Vũ khí phản công mạnh nhất chống 1.e4 để giành chiến thắng bằng quân Đen: tạo thế trận bất đối xứng, phản công cột nửa mở c và bẻ gãy trung tâm Trắng bằng ...d5!',
    coreGoals: [
      'Dragon Gia Tốc (Accelerated Dragon 4...g6): Đặt Tượng siêu mạnh trên g7 bắn xuyên đường chéo h8-a1, tìm cơ hội đẩy ...d5 một nhịp!',
      'Chống Smith-Morra: Không cần ăn tốt c3 rồi chịu trận — chơi ngay 3...Nf6! (chuyển về Alapin có lợi cho Đen).',
      'Chống Alapin (2.c3): Phản công ngay bằng 2...Nf6 3.e5 Nd5 rồi đập ...d6 + ...Nc6.',
      'Chống Bowdler (2.Bc4 — rất hay gặp <1400): Chơi 2...e6! + ...a6 + ...d5 đẩy bay Tượng c4 và chiếm trung tâm!'
    ],
    pieceBlueprint: {
      'Tượng g7': 'Con quái vật trên đường chéo lớn h8-a1 — làm chủ cả trung tâm lẫn cánh Hậu của Trắng!',
      'Xe a8 → c8': 'Kiểm soát cột nửa mở c, phối hợp với Hậu a5/c7 công kích tốt c2/c3.',
      'Tốt d5': 'Cú bẻ trung tâm lý tưởng của Đen; khi thực hiện được ...d5 an toàn, Đen thường đứng tốt hơn!'
    },
    setupMoves: [
      'e4',
      {
        move: 'c5', tag: 'best', title: 'Phòng Thủ Sicilia (1...c5!)',
        intent: 'Chiếm kiểm soát ô d4 một cách bất đối xứng — Đen từ chối chơi đối xứng để tìm cơ hội thắng thay vì cầu hòa.',
        arrows: [{ from: 'c5', to: 'd4', color: 'gold' }]
      }
    ],
    branches: [
      // Open Sicilian -> Accelerated Dragon & Najdorf
      {
        move: 'Nf3', tag: 'best', title: 'Trắng vào Sicilia Mở (2.Nf3)',
        children: [
          {
            move: 'Nc6', tag: 'best', title: 'Rồng Gia Tốc (Accelerated Dragon)',
            line: [
              { move: 'd4', tag: 'best' },
              { move: 'cxd4', tag: 'best' },
              { move: 'Nxd4', tag: 'best' },
              { move: 'g6', tag: 'best', title: 'Biến Rồng Gia Tốc (4...g6)', intent: 'Đưa Tượng lên g7 trước khi đi ...d6 — giữ khả năng đẩy thẳng ...d5 một nhịp!' }
            ],
            children: [
              {
                move: 'Nc3', tag: 'best',
                line: [
                  { move: 'Bg7', tag: 'best', intent: 'Nhắm vào Mã d4!' },
                  { move: 'Be3', tag: 'best' },
                  { move: 'Nf6', tag: 'best' },
                  { move: 'Bc4', tag: 'best' },
                  { move: 'O-O', tag: 'best' },
                  { move: 'Bb3', tag: 'best' },
                  { move: 'd6', tag: 'best', intent: 'Hoặc 8...a5! rồi ...d5! — kế hoạch ...Ng4 bắt Tượng e3 cũng cực kỳ khó chịu cho Trắng!' }
                ]
              },
              {
                move: 'c4', tag: 'sideline', title: 'Chống vòng vây Maróczy Bind (5.c4)',
                line: ['Bg7', 'Be3', 'Nf6', 'Nc3', 'Ng4', 'Qxg4', 'Nxd4', 'Qd1', 'Ne6']
              }
            ]
          },
          {
            move: 'd6', tag: 'solid', title: 'Sicilia Najdorf (2...d6)',
            line: [
              { move: 'd4', tag: 'best' },
              { move: 'cxd4', tag: 'best' },
              { move: 'Nxd4', tag: 'best' },
              { move: 'Nf6', tag: 'best' },
              { move: 'Nc3', tag: 'best' },
              { move: 'a6', tag: 'best', title: 'Biến Najdorf (5...a6!)', intent: 'Chặn đứng Bb5/Nb5, chuẩn bị ...e5 hoặc ...e6 và bão tốt ...b5-b4!' },
              { move: 'Be3', tag: 'best' },
              { move: 'e5', tag: 'best', intent: 'Đuổi Mã d4 và chiếm không gian trung tâm ngay!' }
            ]
          }
        ]
      },
      // Anti-Bowdler 2.Bc4 (Very common <1400)
      {
        move: 'Bc4', tag: 'sideline', title: 'Trắng đi 2.Bc4 (Bowdler — Hay gặp <1400)',
        intent: 'Người mới cầm Trắng hay lên Bc4 theo thói quen, nhưng ở Sicilia nước này bị ...e6 + ...d5 trừng phạt!',
        eval: '-0.3',
        line: [
          { move: 'e6', tag: 'best', intent: 'Đóng chặt đường chéo c4-f7 và chuẩn bị ...d5!' },
          { move: 'Nc3', tag: 'best' },
          { move: 'a6', tag: 'best', intent: 'Ngăn Nb5 và chuẩn bị ...b5!' },
          { move: 'Nf3', tag: 'best' },
          { move: 'd5', tag: 'best', intent: 'Đẩy trung tâm với nhịp đuổi Tượng c4 — Đen hoàn toàn phản tiên!' }
        ]
      },
      // Anti-Alapin 2.c3
      {
        move: 'c3', tag: 'sideline', title: 'Gặp Alapin (2.c3)',
        line: ['Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'Nf3', 'Nc6', 'Bc4', 'Nb6', 'Bb3', 'd6']
      },
      // Anti-Smith-Morra 2.d4
      {
        move: 'd4', tag: 'sideline', title: 'Từ chối Smith-Morra thông minh (3...Nf6!)',
        line: [
          { move: 'cxd4', tag: 'best' },
          { move: 'c3', tag: 'best' },
          { move: 'Nf6', tag: 'best', intent: 'Không ăn c3 — tấn công thẳng e4 ép chuyển về thế trận cân bằng dễ đánh cho Đen!' },
          { move: 'e5', tag: 'best' },
          { move: 'Nd5', tag: 'best', intent: 'Mã đứng cực đẹp, kế tiếp ...d6 và ...Nc6!' }
        ]
      }
    ]
  });

  // =========================================================================
  // 13. PHÒNG THỦ CARO-KANN CHO ĐEN (B10-B19)
  // =========================================================================
  DB.registerOpening({
    id: 'b-caro-kann',
    name: 'Phòng Thủ Caro-Kann cho Đen',
    englishName: 'Classical • Advance vs 4.h4 • Exchange • Anti-Fantasy',
    eco: 'B10–B19',
    color: 'b',
    category: 'semi_open',
    style: 'solid',
    eloRange: '700 – 1700+',
    difficulty: 1,
    summary: 'Lá chắn thép cực kỳ dễ học dưới 1700 Elo: cấu trúc tốt siêu bền, Tượng ô sáng thoát ra được ngoài chuỗi tốt, và thắng dễ ở trung-tàn cuộc.',
    coreGoals: [
      'Luôn chuẩn bị ...d5 ở nước 2 để phá trung tâm e4 mà không nhốt Tượng c8 như Pháp.',
      'Gặp Advance (3.e5): Lên 3...Bf5 (hoặc 3...c5!). Nếu Trắng đẩy 4.h4 Tal → nhớ PHẢI đi 4...h6! hoặc 4...h5! (KHÔNG 4...e6??).',
      'Gặp Fantasy (3.f3): Đập ngay 3...dxe4 4.fxe4 e5! khai thác đường chéo h4-e1 yếu của Trắng!',
      'Cẩn thận Bẫy Thắt Cổ (Smothered Mate): Trong biến Cổ Điển 4...Nd7 5.Qe2, KHÔNG đi 5...Ngf6?? vì dính 6.Nd6#!'
    ],
    setupMoves: [
      'e4',
      {
        move: 'c6', tag: 'best', title: 'Phòng Thủ Caro-Kann (1...c6)',
        intent: 'Chuẩn bị đẩy ...d5 ở nước 2 để đánh trung tâm mà vẫn giữ đường ra cho Tượng c8.'
      },
      'd4', 'd5'
    ],
    branches: [
      // Classical
      {
        move: 'Nc3', tag: 'best', title: 'Biến Cổ Điển (3.Nc3)',
        line: [
          { move: 'dxe4', tag: 'best' },
          { move: 'Nxe4', tag: 'best' }
        ],
        children: [
          {
            move: 'Bf5', tag: 'best', title: 'Chuẩn nhất: 4...Bf5',
            line: ['Ng3', 'Bg6', 'h4', 'h6', 'Nf3', 'Nd7', 'h5', 'Bh7', 'Bd3', 'Bxd3', 'Qxd3', 'e6']
          },
          {
            move: 'Nd7', tag: 'solid', title: 'Biến Karpov (4...Nd7) & Né Chiếu Hết Thắt Cổ',
            children: [
              {
                move: 'Qe2', tag: 'trap', title: 'Bẫy Thắt Cổ (5.Qe2)',
                intent: 'Trắng gài bẫy 5...Ngf6?? 6.Nd6#!',
                children: [
                  {
                    move: 'e6', tag: 'best', title: 'Đỡ chuẩn: 5...e6!',
                    intent: 'Chặn đường Hậu d6 và mở đường cho Tượng f8.',
                    line: ['Nf3', 'Ngf6', 'Bg5', 'Be7']
                  },
                  {
                    move: 'Ngf6', tag: 'blunder', title: 'CẠM BẪY: 5...Ngf6?? mất ngay Vua!',
                    eval: '+M1',
                    line: [{ move: 'Nd6#', tag: 'trap', intent: 'Chiếu hết thắt cổ vì tốt e7 bị Hậu e2 ghim!' }]
                  }
                ]
              }
            ]
          }
        ]
      },
      // Advance
      {
        move: 'e5', tag: 'best', title: 'Gặp Biến Đẩy Tốt (3.e5)',
        line: [{ move: 'Bf5', tag: 'best', intent: 'Đưa Tượng ra khỏi chuỗi tốt trước khi đi ...e6.' }],
        children: [
          {
            move: 'h4', tag: 'trap', title: 'Nếu Trắng đánh biến Tal 4.h4',
            line: [
              { move: 'h6', tag: 'best', intent: 'Mở sẵn cửa thoát h7 cho Tượng f5!' },
              { move: 'g4', tag: 'best' },
              { move: 'Be4', tag: 'trap', intent: 'Phản công thẳng Xe h1! (hoặc 5...Bh7 6.e6 fxe6 vẫn rất chắc cho Đen).' },
              { move: 'f3', tag: 'best' },
              { move: 'Bh7', tag: 'best' }
            ]
          },
          {
            move: 'Nf3', tag: 'solid',
            line: ['e6', 'Be2', 'c5', 'Be3', 'Qb6', 'Nc3', 'Nc6']
          }
        ]
      },
      // Fantasy 3.f3
      {
        move: 'f3', tag: 'sideline', title: 'Phá Biến Fantasy (3.f3)',
        intent: 'Trắng làm yếu đường chéo h4-e1 — Đen mở toang trung tâm ngay!',
        eval: '-0.3',
        line: [
          { move: 'dxe4', tag: 'best' },
          { move: 'fxe4', tag: 'best' },
          { move: 'e5', tag: 'trap', intent: 'Phản công trung tâm! Nếu 5.dxe5?? thì 5...Qh4+! thắng lớn!' },
          { move: 'Nf3', tag: 'best' },
          { move: 'exd4', tag: 'best' },
          { move: 'Bc4', tag: 'best' },
          { move: 'Bb4+', tag: 'best', intent: 'Chiếu giữ nhịp phát triển cực đẹp!' }
        ]
      },
      // Exchange
      {
        move: 'exd5', tag: 'solid', title: 'Gặp Biến Đổi (3.exd5 cxd5)',
        line: ['cxd5', 'Bd3', 'Nc6', 'c3', 'Nf6', 'Bf4', 'Bg4', 'Qb3', 'Qc8']
      }
    ]
  });

  // =========================================================================
  // 14. ĐEN CHƠI 1...e5: PETROFF, BẪY STAFFORD & FISHING POLE TRAP
  // =========================================================================
  DB.registerOpening({
    id: 'b-open-traps',
    name: 'Đấu 1.e4 e5 cho Đen (Petroff • Stafford • Fishing Pole)',
    englishName: 'Petroff Defense • Stafford Traps • Fishing Pole Trap',
    eco: 'C42 / C65',
    color: 'b',
    category: 'open',
    style: 'trap',
    eloRange: '700 – 1650',
    difficulty: 2,
    summary: 'Nếu thích đánh 1.e4 e5 sòng phẳng mà vẫn có bẫy chí mạng hành người chơi dưới 1600 Elo: học Petroff (2...Nf6) kèm kho bẫy Stafford Gambit và Cần Câu Cá (Fishing Pole)!',
    coreGoals: [
      'Stafford Gambit (3.Nxe5 Nc6): Chỉ dùng làm vũ khí bất ngờ cờ nhanh/dưới 1500. Nếu Trắng đi 6.Bg5?? → tung ngay 6...Nxe4!! chiếu hết 3 nước!',
      'Cần Câu Cá (Fishing Pole) chống Ruy Lopez/Italian: Nhảy ...Ng4 rồi đẩy ...h5! — nếu Trắng ăn 6.hxg4?? thì mở toang cột h cho Hậu vào h4 chiếu hết!',
      'Petroff chuẩn (3...d6): Khi gặp cao thủ >1600, lùi 3...d6 đuổi Mã rồi ăn lại e4 tạo thế trận cân bằng hoàn toàn.'
    ],
    setupMoves: ['e4', 'e5', 'Nf3'],
    branches: [
      // Petroff & Stafford
      {
        move: 'Nf6', tag: 'best', title: 'Phòng Thủ Nga / Petroff (2...Nf6)',
        children: [
          {
            move: 'Nxe5', tag: 'best',
            children: [
              {
                move: 'd6', tag: 'best', title: 'Petroff Chuẩn Chỉnh (3...d6!)',
                intent: 'Đuổi Mã Trắng trước khi ăn lại tốt e4 — hoàn toàn vững chắc trước mọi cấp độ.',
                line: ['Nf3', 'Nxe4', 'd4', 'd5', 'Bd3', 'Bd6', 'O-O', 'O-O', 'c4', 'c6']
              },
              {
                move: 'Nc6', tag: 'trap', title: 'Stafford Gambit (3...Nc6?!) — Bẫy Sát Thủ',
                intent: 'Thí tốt để mở đường Tượng c8 và Hậu d8. Cực kỳ nguy hiểm nếu Trắng sơ sẩy!',
                line: [
                  { move: 'Nxc6', tag: 'best' },
                  { move: 'dxc6', tag: 'best' },
                  { move: 'd3', tag: 'best' },
                  { move: 'Bc5', tag: 'trap', intent: 'Nhắm thẳng f2 và gài bẫy 6.Bg5??' }
                ],
                children: [
                  {
                    move: 'Bg5', tag: 'blunder', title: 'Trắng sập bẫy: 6.Bg5?? (Bẫy Oh No My Queen!)',
                    intent: 'Trắng tưởng ghim chết Mã f6 nhưng dính đòn thí Hậu kinh điển!',
                    eval: '-M3',
                    puzzleSolution: ['Nxe4', 'Bxd8', 'Bxf2+', 'Ke2', 'Bg4#'],
                    puzzleTitle: 'Stafford Gambit: Thí Hậu Chiếu Hết Kinh Điển',
                    puzzlePrompt: 'Trắng vừa đi 6.Bg5?? ghim Mã f6. Cầm Đen tung đòn "Oh no my Queen!" để chiếu hết trong 3 nước!',
                    line: [
                      { move: 'Nxe4', tag: 'trap', intent: 'Bỏ mặc Hậu d8 để đánh thẳng f2!' },
                      { move: 'Bxd8', tag: 'blunder', intent: 'Nếu Trắng ham ăn Hậu...' },
                      { move: 'Bxf2+', tag: 'best' },
                      { move: 'Ke2', tag: 'best' },
                      { move: 'Bg4#', tag: 'trap', intent: 'Chiếu hết tuyệt đối bằng Tượng và Mã!' }
                    ]
                  },
                  {
                    move: 'Be2', tag: 'best', title: 'Nếu Trắng biết đỡ 6.Be2!',
                    line: ['h5', 'O-O', 'Ng4', 'h3', 'Qd6', 'Bxg4', 'hxg4']
                  }
                ]
              }
            ]
          }
        ]
      },
      // Fishing Pole Trap in Ruy Lopez
      {
        move: 'Nc6', tag: 'solid', title: 'Bẫy Cần Câu Cá (Fishing Pole Trap vs Ruy Lopez)',
        line: [
          { move: 'Bb5', tag: 'best' },
          { move: 'Nf6', tag: 'best' },
          { move: 'O-O', tag: 'best' },
          { move: 'Ng4', tag: 'trap', intent: 'Mồi câu cá được thả xuống!' },
          { move: 'h3', tag: 'sideline', intent: 'Trắng hỏi thăm Mã g4...' },
          { move: 'h5', tag: 'trap', title: 'Nước Thí Cần Câu (5...h5!)', intent: 'Nếu Trắng ăn 6.hxg4?? thì thua ngay lập tức trên cột h!' }
        ],
        children: [
          {
            move: 'hxg4', tag: 'blunder', title: 'Trắng cắn câu: 6.hxg4??',
            eval: '-M5',
            puzzleSolution: ['hxg4', 'Ne1', 'Qh4', 'f3', 'g3'],
            puzzleTitle: 'Bẫy Cần Câu Cá (Fishing Pole): Mở cột h sát thủ',
            puzzlePrompt: 'Trắng vừa ăn Mã g4 bằng tốt h3 (6.hxg4??). Hãy ăn lại bằng tốt h5 để mở toang đường cho Hậu vào h4!',
            line: [
              { move: 'hxg4', tag: 'trap', intent: 'Mở cột h thẳng tới Vua Trắng!' },
              { move: 'Ne1', tag: 'best' },
              { move: 'Qh4', tag: 'trap', intent: 'Đe dọa Qh2# và Qh1#!' },
              { move: 'f3', tag: 'best' },
              { move: 'g3', tag: 'trap', intent: 'Khóa chết lối thoát của Vua — kế tiếp Qh2#/Qh1# không thể đỡ!' }
            ]
          },
          {
            move: 'd3', tag: 'best', title: 'Trắng tỉnh táo từ chối 6.d3',
            line: ['Bc5', 'Nc3', 'Nd4']
          }
        ]
      }
    ]
  });

  // =========================================================================
  // 15. PHÒNG THỦ ẤN ĐỘ VUA & CHỐNG LONDON SYSTEM (CHỐNG 1.d4)
  // =========================================================================
  DB.registerOpening({
    id: 'b-kings-indian',
    name: 'Phòng Thủ Ấn Độ Vua & Phá London System',
    englishName: 'King\'s Indian Defense (Mar del Plata) • Anti-London Blueprint',
    eco: 'E60–E99 / A48',
    color: 'b',
    category: 'closed',
    style: 'attack',
    eloRange: '900 – 1700+',
    difficulty: 2,
    summary: 'Hệ thống đa năng siêu hung hãn chống 1.d4 và cả Hệ Thống London: chấp nhận nhường trung tâm tạm thời, nhập thành sớm rồi mở bão tốt ...f5-f4-g5 đánh thẳng Vua Trắng!',
    coreGoals: [
      'Gặp 1.d4 d5/Nf6: Bộ khung Nf6 + g6 + Bg7 + O-O + d6 đánh được hầu hết mọi thứ (QGD, English, London, Réti)!',
      'Khi trung tâm bị khóa bởi d4-d5 (biến Cổ Điển Mar del Plata): rút Mã về e8/h5 và đẩy ...f5-f4 + ...g5 tấn công Vua Trắng!',
      'Gặp London System (2.Bf4): Đừng chơi thụ động! Đẩy ngay ...c5! + ...Qb6 nhắm b2 và d4 để phá tan đội hình London!'
    ],
    pieceBlueprint: {
      'Tượng g7': 'Bắn dọc đường chéo dài, đặc biệt mạnh khi đổi được Tượng trắng hoặc đẩy ...f5-f4 mở đường.',
      'Tốt f5 → f4': 'Mũi khoan hủy diệt trong cấu trúc khóa trung tâm!',
      'Tượng c8': 'Thường hy sinh trên h3 (Bxh3!) một khi tốt g5-g4 mở khóa cánh Vua Trắng.'
    },
    setupMoves: ['d4', 'Nf6'],
    branches: [
      // Classical KID
      {
        move: 'c4', tag: 'best', title: 'Ấn Độ Vua (King\'s Indian Defense)',
        line: [
          { move: 'g6', tag: 'best' },
          { move: 'Nc3', tag: 'best' },
          { move: 'Bg7', tag: 'best' },
          { move: 'e4', tag: 'best' },
          { move: 'd6', tag: 'best', intent: 'Chặn hẳn e5 trước khi nhập thành.' }
        ],
        children: [
          {
            move: 'Nf3', tag: 'best', title: 'Biến Mar del Plata (Bão tốt cánh Vua)',
            line: [
              { move: 'O-O', tag: 'best' },
              { move: 'Be2', tag: 'best' },
              { move: 'e5', tag: 'best', title: 'Phá trung tâm 6...e5!', intent: 'Đánh thẳng vào d4 — nếu Trắng đẩy d5 thì Đen khởi động bão ...f5!' },
              { move: 'O-O', tag: 'best' },
              { move: 'Nc6', tag: 'best' },
              { move: 'd5', tag: 'best' },
              { move: 'Ne7', tag: 'best', intent: 'Rút Mã về e7 (hoặc đi ...Nh5 → ...f5 → ...f4 → ...g5) sẵn sàng xé toang cánh Vua!' },
              { move: 'Ne1', tag: 'best' },
              { move: 'Nd7', tag: 'best', intent: 'Nhường đường cho tốt f7-f5 tiến lên!' },
              { move: 'Be3', tag: 'best' },
              { move: 'f5', tag: 'trap', intent: 'Cơn bão cánh Vua chính thức bắt đầu!' }
            ]
          },
          {
            move: 'f4', tag: 'sideline', title: 'Chống Bốn Tốt (Four Pawns 5.f4)',
            line: ['O-O', 'Nf3', 'c5', 'd5', 'e6', 'Be2', 'exd5', 'cxd5', 'Re8']
          }
        ]
      },
      // Anti-London Blueprint
      {
        move: 'Bf4', tag: 'sideline', title: 'Công Phá London System (Chống 2.Bf4)',
        intent: 'Cách hiệu quả nhất khiến người chơi London dưới 1700 mất phương hướng!',
        line: [
          { move: 'c5', tag: 'best', intent: 'Tấn công trung tâm d4 ngay từ nước 2!' },
          { move: 'e3', tag: 'best' },
          { move: 'Qb6', tag: 'trap', intent: 'Gây áp lực kép lên b2 và d4 cùng lúc!' },
          { move: 'Nc3', tag: 'sideline', intent: 'Nếu Trắng bỏ b2 (4.Nc3)...' },
          { move: 'Qxb2', tag: 'best', intent: 'Kiểm tra kỹ: với c5 đang kiểm soát d4, Trắng đi Nb5 có ...Nd5 chặn lại an toàn!' }
        ]
      }
    ]
  });

  // =========================================================================
  // 16. QGD BẪY VOI (ELEPHANT TRAP) & BUDAPEST GAMBIT (KIENINGER & FAJAROWICZ)
  // =========================================================================
  DB.registerOpening({
    id: 'b-qgd-budapest',
    name: 'Gambit Hậu Đen (Bẫy Voi) & Budapest Gambit',
    englishName: 'QGD Elephant Trap • Budapest Kieninger & Fajarowicz Traps',
    eco: 'D51 / A51–A52',
    color: 'b',
    category: 'gambit',
    style: 'trap',
    eloRange: '800 – 1650',
    difficulty: 2,
    summary: 'Những cạm bẫy nổi tiếng nhất chống 1.d4: Bẫy Con Voi (Elephant Trap) thắng 1 quân nhẹ trong QGD, và hai cái bẫy chết người trong Budapest Gambit!',
    coreGoals: [
      'Bẫy Con Voi (QGD): Khi Trắng đi 5.cxd5 exd5 rồi tham lam 6.Nxd5?? → ăn ngay 6...Nxd5! 7.Bxd8 Bb4+! lấy lại Hậu và lời nguyên 1 Mã!',
      'Budapest Kieninger Trap: Sau 1.d4 Nf6 2.c4 e5 3.dxe5 Ng4 4.Bf4 Nc6 5.Nf3 Bb4+ 6.Nbd2 Qe7 7.a3 Ngxe5 8.axb4?? → 8...Nd3#! chiếu hết thắt cổ!'
    ],
    setupMoves: ['d4'],
    branches: [
      // Elephant Trap in QGD
      {
        move: 'd5', tag: 'best', title: 'Bẫy Con Voi trong QGD (Elephant Trap)',
        line: [
          { move: 'c4', tag: 'best' },
          { move: 'e6', tag: 'best' },
          { move: 'Nc3', tag: 'best' },
          { move: 'Nf6', tag: 'best' },
          { move: 'Bg5', tag: 'best' },
          { move: 'Nbd7', tag: 'best', title: 'Đặt bẫy Con Voi (4...Nbd7)', intent: 'Cố tình che mặt Hậu d8 để dụ Trắng tưởng tốt d5 hết người giữ!' },
          { move: 'cxd5', tag: 'sideline' },
          { move: 'exd5', tag: 'best' }
        ],
        children: [
          {
            move: 'Nxd5', tag: 'blunder', title: 'Trắng sập bẫy: 6.Nxd5??',
            intent: 'Trắng tưởng ăn tốt d5 miễn phí vì Mã f6 bị ghim!',
            eval: '-3.4',
            puzzleSolution: ['Nxd5', 'Bxd8', 'Bb4+', 'Qd2', 'Bxd2+'],
            puzzleTitle: 'Bẫy Con Voi (Elephant Trap) trong Gambit Hậu',
            puzzlePrompt: 'Trắng vừa ăn 6.Nxd5?? tưởng Mã f6 bị ghim. Đen đi nước nào để phản công bắt lại Hậu và thắng 1 quân?',
            line: [
              { move: 'Nxd5', tag: 'trap', intent: 'Bỏ mặc Hậu d8 — ăn phăng Mã d5!' },
              { move: 'Bxd8', tag: 'best' },
              { move: 'Bb4+', tag: 'trap', intent: 'Nước chiếu vàng! Trắng buộc phải thí lại Hậu bằng Qd2!' },
              { move: 'Qd2', tag: 'best' },
              { move: 'Bxd2+', tag: 'best' },
              { move: 'Kxd2', tag: 'best' },
              { move: 'Kxd8', tag: 'best', intent: 'Đen lời trọn vẹn 1 Mã sạch sẽ!' }
            ]
          },
          {
            move: 'e3', tag: 'best', title: 'Nếu Trắng tỉnh táo đi 6.e3',
            line: ['c6', 'Bd3', 'Be7', 'Qc2', 'O-O']
          }
        ]
      },

      // Budapest Gambit
      {
        move: 'Nf6', tag: 'trap', title: 'Budapest Gambit (1.d4 Nf6 2.c4 e5!)',
        line: [
          { move: 'c4', tag: 'best' },
          { move: 'e5', tag: 'trap', intent: 'Thí tốt e5 để tấn công bất ngờ ở trung tâm!' },
          { move: 'dxe5', tag: 'best' }
        ],
        children: [
          {
            move: 'Ng4', tag: 'trap', title: 'Biến Chính & Bẫy Kieninger (3...Ng4)',
            line: [
              { move: 'Bf4', tag: 'best' },
              { move: 'Nc6', tag: 'best' },
              { move: 'Nf3', tag: 'best' },
              { move: 'Bb4+', tag: 'best' },
              { move: 'Nbd2', tag: 'best' },
              { move: 'Qe7', tag: 'trap', intent: 'Ghim e5 và gài bẫy 8.axb4?? Nd3#!' },
              { move: 'a3', tag: 'sideline' },
              { move: 'Ngxe5', tag: 'trap', intent: 'Nếu Trắng ăn Tượng b4 (8.axb4??) thì chiếu hết ngay lập tức!' }
            ],
            children: [
              {
                move: 'axb4', tag: 'blunder', title: 'Trắng sập bẫy Kieninger: 8.axb4??',
                eval: '-M1',
                puzzleSolution: ['Nd3#'],
                puzzleTitle: 'Bẫy Kieninger: Chiếu hết trong 1 nước',
                puzzlePrompt: 'Trắng vừa ăn Tượng b4 (8.axb4??). Tìm đòn chiếu hết thắt cổ tuyệt đẹp lợi dụng tốt e2 bị ghim!',
                line: [{ move: 'Nd3#', tag: 'trap', intent: 'Chiếu hết thắt cổ! Tốt e2 bị Hậu e7 ghim không thể ăn Mã!' }]
              },
              {
                move: 'Nxe5', tag: 'best', title: 'Trắng đỡ đúng: 8.Nxe5',
                line: ['Nxe5', 'e3', 'Bxd2+', 'Qxd2', 'd6']
              }
            ]
          },
          {
            move: 'Ne4', tag: 'sideline', title: 'Bẫy Fajarowicz Bắt Hậu (3...Ne4)',
            line: [
              { move: 'Nf3', tag: 'best' },
              { move: 'b6', tag: 'trap', intent: 'Gài bẫy nếu Trắng đi 5.Qd5?!' },
              { move: 'Qd5', tag: 'blunder', intent: 'Trắng tưởng bắt đôi Xe a8 và Mã e4...' },
              { move: 'Bb7', tag: 'trap', intent: 'Chặn đứng — nếu 6.Qxb7 thì 6...Nc6! nhốt chết Hậu Trắng!' }
            ]
          }
        ]
      }
    ]
  });

  // =========================================================================
  // 17. CHỐNG KHAI CUỘC CÁNH: ENGLISH (1.c4), RÉTI (1.Nf3) & BIRD (1.f4)
  // =========================================================================
  DB.registerOpening({
    id: 'b-flank-busters',
    name: 'Chống Khai Cuộc Cánh (Anh 1.c4 • Réti 1.Nf3 • Bird 1.f4)',
    englishName: 'Anti-English • Anti-Réti • From\'s Gambit vs Bird',
    eco: 'A02 / A06 / A20',
    color: 'b',
    category: 'trap_buster',
    style: 'trap',
    eloRange: '800 – 1700',
    difficulty: 1,
    summary: 'Gặp đối thủ đi 1.c4, 1.Nf3 hay 1.f4 để né sách? Nắm bộ phản công gọn gàng: đánh Sicilia Đảo Ngược chống 1.c4 và tung From\'s Gambit hủy diệt 1.f4!',
    coreGoals: [
      'Gặp 1.c4 (Khai cuộc Anh): Đi ngay 1...e5! biến thành Sicilia Đảo Ngược nhưng Đen có trung tâm cực thoáng.',
      'Gặp 1.Nf3 (Réti): Đi 1...d5 2.c4 d4! chiếm không gian trung tâm ngay hoặc 2...c6 vững chắc.',
      'Gặp 1.f4 (Bird): Đừng ngại chơi From\'s Gambit (1...e5! 2.fxe5 d6 3.exd6 Bxd6)! Nếu Trắng sơ suất đi h3?? → 5...Bg3#!'
    ],
    branches: [
      {
        move: 'c4', tag: 'best', title: 'Chống Khai Cuộc Anh (1.c4 e5!)',
        line: ['e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'g3', 'Bc5', 'Bg2', 'O-O', 'O-O', 'd6']
      },
      {
        move: 'Nf3', tag: 'best', title: 'Chống Khai Cuộc Réti (1.Nf3 d5)',
        line: ['d5', 'c4', 'd4', 'e3', 'Nc6', 'exd4', 'Nxd4', 'Nxd4', 'Qxd4']
      },
      {
        move: 'f4', tag: 'sideline', title: 'From\'s Gambit hủy diệt 1.f4 (Bird)',
        line: [
          { move: 'e5', tag: 'trap', intent: 'From\'s Gambit! Khai thác ngay đường chéo h4-e1 yếu của Trắng.' },
          { move: 'fxe5', tag: 'best' },
          { move: 'd6', tag: 'best' },
          { move: 'exd6', tag: 'best' },
          { move: 'Bxd6', tag: 'best', intent: 'Đe dọa 5...Qh4+!' },
          { move: 'Nf3', tag: 'best', intent: 'Trắng chặn đường Qh4+...' },
          { move: 'g5', tag: 'trap', intent: 'Đe dọa 5...g4 đuổi Mã f3 rồi Qh4+! Nếu Trắng đi 5.h3?? là thua ngay!' }
        ],
        children: [
          {
            move: 'h3', tag: 'blunder', title: 'Sai lầm chết người: 5.h3??',
            eval: '-M2',
            puzzleSolution: ['Bg3#'],
            puzzleTitle: 'From\'s Gambit: Đòn Tượng g3 chiếu hết tức thì',
            puzzlePrompt: 'Trắng vừa đi 5.h3?? để chặn ...g4. Tìm nước chiếu hết trong 1 nước ngay lập tức!',
            line: [{ move: 'Bg3#', tag: 'trap', intent: 'Chiếu hết ngoạn mục ngay nước thứ 5!' }]
          },
          {
            move: 'd4', tag: 'best',
            line: ['g4', 'Ng5', 'Qe7', 'Qd3', 'f5']
          }
        ]
      }
    ]
  });

  // =========================================================================
  // EXTRA CURATED OPENING PUZZLES BANK
  // =========================================================================
  const EXTRA_PUZZLES = [
    {
      id: 'pz_legal_classic',
      openingId: 'w-italian',
      openingName: 'Ván Cờ Ý / Philidor',
      title: 'Chiếu hết Légal biến Philidor',
      prompt: 'Đen vừa đi 4...g6? quên mất đường chéo a2-g8. Hãy tung đòn thí Hậu chiếu hết kinh điển!',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      setupMoves: ['e4', 'e5', 'Nf3', 'd6', 'Bc4', 'Bg4', 'Nc3', 'g6'],
      solution: ['Nxe5', 'Bxd1', 'Bxf7+', 'Ke7', 'Nd5#'],
      hint: 'Mã f3 có dám ăn tốt e5 không? Đường chéo c4-f7 và ô d5 tạo thành lưới chiếu hết!',
      theme: 'Thí Hậu & Chiếu hết Légal',
      difficulty: 2
    },
    {
      id: 'pz_blackburne_trap',
      openingId: 'b-open-traps',
      openingName: 'Bẫy Blackburne Shilling (Đen)',
      title: 'Phạt Trắng tham ăn e5 trong Blackburne Trap',
      prompt: 'Trắng vừa mắc bẫy 4.Nxe5??. Cầm Đen tung đòn tấn công kép với Hậu g5 để giành thắng lợi!',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nd4', 'Nxe5'],
      solution: ['Qg5', 'Nxf7', 'Qxg2', 'Rf1', 'Qxe4+', 'Be2', 'Nf3#'],
      hint: 'Đưa Hậu ra g5 đánh đôi cả Mã e5 lẫn tốt g2!',
      theme: 'Tấn công kép & Chiếu hết thắt cổ',
      difficulty: 2
    },
    {
      id: 'pz_fajarowicz_queen',
      openingId: 'b-qgd-budapest',
      openingName: 'Budapest Fajarowicz',
      title: 'Nhốt chết Hậu Trắng ở b7',
      prompt: 'Trắng vừa tham ăn tốt b7 (6.Qxb7). Tìm 1 nước phát triển nhẹ nhàng nhưng nhốt chết Hậu Trắng giữa bàn cờ!',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      setupMoves: ['d4', 'Nf6', 'c4', 'e5', 'dxe5', 'Ne4', 'Nf3', 'b6', 'Qd5', 'Bb7', 'Qxb7'],
      solution: ['Nc6'],
      hint: 'Đưa Mã b8 lên c6 để cắt đường rút và chuẩn bị ...Na5 hoặc ...Rb8 bắt Hậu!',
      theme: 'Bắt Hậu trong khai cuộc',
      difficulty: 1
    },
    {
      id: 'pz_rubinstein_qgd',
      openingId: 'w-queens-gambit',
      openingName: 'Gambit Hậu QGD',
      title: 'Bẫy Rubinstein: Phạt nước ...f5?',
      prompt: 'Đen vừa đẩy 12...f5? hòng đuổi Tượng f4. Tìm đòn phá hủy d5 khiến Đen mất tốt sạch và rơi Hậu vào thế bị bắt!',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      setupMoves: ['d4', 'd5', 'Nf3', 'Nf6', 'c4', 'e6', 'Bg5', 'Nbd7', 'e3', 'Be7', 'Nc3', 'O-O', 'Rc1', 'Re8', 'Qc2', 'a6', 'cxd5', 'exd5', 'Bd3', 'c6', 'O-O', 'Ne4', 'Bf4', 'f5'],
      solution: ['Nxd5', 'cxd5', 'Bc7'],
      hint: 'Tốt c6 bảo vệ d5? Sau khi ăn d5, Tượng f4 có thể nhảy thẳng vào c7 nhốt Hậu d8!',
      theme: 'Đánh lạc hướng & Bắt Hậu',
      difficulty: 3
    },
    {
      id: 'pz_qga_rook_trap',
      openingId: 'w-queens-gambit',
      openingName: 'Gambit Hậu QGA',
      title: 'Bẫy QGA: Trừng phạt 3...b5?',
      prompt: 'Đen cố sống cố chết giữ tốt c4 bằng ...b5 và ...cxb5??. Tìm 1 nước Hậu bắt chết Xe a8!',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      setupMoves: ['d4', 'd5', 'c4', 'dxc4', 'e3', 'b5', 'a4', 'c6', 'axb5', 'cxb5'],
      solution: ['Qf3'],
      hint: 'Đường chéo h1-a8 đã mở toang!',
      theme: 'Xuyên đường chéo dài bắt Xe',
      difficulty: 1
    },
    {
      id: 'pz_albin_lasker',
      openingId: 'w-queens-gambit',
      openingName: 'Phản Gambit Albin',
      title: 'Bẫy Lasker: Phong Mã chiếu hết/thắng Hậu!',
      prompt: 'Trắng vừa ăn Tượng b4 (6.Bxb4??). Cầm Đen tung chuỗi nước ăn tốt f2+ rồi PHONG MÃ (g1=N+) để thắng thế!',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      setupMoves: ['d4', 'd5', 'c4', 'e5', 'dxe5', 'd4', 'e3', 'Bb4+', 'Bd2', 'dxe3', 'Bxb4'],
      solution: ['exf2+', 'Ke2', 'fxg1=N+'],
      hint: 'Nhớ phong thành Mã (N) để chiếu tiếp Vua e2 — nếu phong Hậu sẽ bị đổi mất Hậu!',
      theme: 'Phong cấp thiểu năng (Underpromotion)',
      difficulty: 3
    },
    {
      id: 'pz_englund_refute',
      openingId: 'w-trap-busters',
      openingName: 'Phá Englund Gambit',
      title: 'Đòn phản công Nd5 phá Englund Gambit',
      prompt: 'Đen đang cố ghim Mã c3 bằng ...Bb4 sau khi tham ăn tốt b2. Trắng đã đuổi Hậu lên a3 — tìm nước Trừng Phạt dứt điểm!',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      setupMoves: ['d4', 'e5', 'dxe5', 'Nc6', 'Nf3', 'Qe7', 'Bf4', 'Qb4+', 'Bd2', 'Qxb2', 'Nc3', 'Bb4', 'Rb1', 'Qa3'],
      solution: ['Nd5', 'Bxd2+', 'Qxd2'],
      hint: 'Nhảy Mã c3 lên d5 tấn công Tượng b4 và đe dọa Nxc7+ bắt Xe!',
      theme: 'Phản công trừng phạt Gambit',
      difficulty: 2
    },
    {
      id: 'pz_scotch_gambit_sac',
      openingId: 'w-scotch',
      openingName: 'Scotch Gambit',
      title: 'Phá vỡ trung tâm bằng 7.Bxd5!',
      prompt: 'Đen vừa đẩy 6...d5 để giữ Mã e4 đang bị Xe e1 ghim. Trắng xử lý tiếp thế nào để giữ áp lực khủng khiếp?',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      setupMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'd5'],
      solution: ['Bxd5', 'Qxd5', 'Nc3'],
      hint: 'Ăn tốt d5 bất chấp Hậu giữ, sau đó nhảy Nc3 lợi dụng ghim cột e!',
      theme: 'Ghim cột mở & Lợi dụng quân bảo vệ quá tải',
      difficulty: 2
    }
  ];

  // Register extra puzzles into OpeningDB after validation
  for (let i = 0; i < EXTRA_PUZZLES.length; i++) {
    const p = EXTRA_PUZZLES[i];
    const op = DB.openingsById.get(p.openingId) || { id: p.openingId, name: p.openingName };
    const compiled = DB._compilePuzzle(op, p, i);
    if (compiled) DB.puzzles.push(compiled);
  }
})(window);
