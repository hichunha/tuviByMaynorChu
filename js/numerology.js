// ============================================================================
// MYSTIC CAT NUMEROLOGY ENGINE (js/numerology.js)
// Pythagorean & Chaldean Name Analysis + 3x3 Birth Chart (Biểu đồ ngày sinh)
// ============================================================================
(function (global) {
  const PYTH_MAP = {
    a: 1, j: 1, s: 1, b: 2, k: 2, t: 2, c: 3, l: 3, u: 3,
    d: 4, m: 4, v: 4, e: 5, n: 5, w: 5, f: 6, o: 6, x: 6,
    g: 7, p: 7, y: 7, h: 8, q: 8, z: 8, i: 9, r: 9
  };
  const CHALD_MAP = {
    a: 1, i: 1, j: 1, q: 1, y: 1, b: 2, k: 2, r: 2, c: 3, g: 3, l: 3, s: 3,
    d: 4, m: 4, t: 4, e: 5, h: 5, n: 5, x: 5, u: 6, v: 6, w: 6,
    o: 7, z: 7, f: 8, p: 8
  };
  const VOWELS = new Set(['a', 'e', 'i', 'o', 'u', 'y']);

  const NUM_MEANINGS = {
    1: { title: 'Người Tiên Phong', desc: 'Độc lập, quyết đoán, giàu sáng kiến và có bản lĩnh dẫn dắt.', strength: 'Tự chủ, dám nghĩ dám làm, khởi xướng tốt.', growth: 'Học cách lắng nghe và hợp tác mềm dẻo hơn.' },
    2: { title: 'Người Kết Nối', desc: 'Nhạy cảm, khéo léo, giàu lòng trắc ẩn và có tài hòa giải.', strength: 'Thấu cảm, tinh tế, giữ hòa khí tập thể.', growth: 'Xây dựng ranh giới cá nhân, tránh cả nể.' },
    3: { title: 'Người Truyền Cảm Hứng', desc: 'Hoạt ngôn, sáng tạo, lạc quan và mang lại niềm vui cho mọi người.', strength: 'Giao tiếp cuốn hút, trí tưởng tượng phong phú.', growth: 'Giữ sự tập trung, tránh làm nhiều việc dở dang.' },
    4: { title: 'Người Kiến Tạo', desc: 'Kỷ luật, thực tế, đáng tin cậy và giỏi xây dựng nền móng vững chắc.', strength: 'Tỉ mỉ, kiên trì, tổ chức hệ thống tốt.', growth: 'Linh hoạt hơn trước những thay đổi bất ngờ.' },
    5: { title: 'Người Tự Do', desc: 'Năng động, yêu trải nghiệm, thích nghi nhanh và ghét sự gò bó.', strength: 'Linh hoạt, dũng cảm đổi mới, giao lưu rộng.', growth: 'Rèn tính kiên định để theo đuổi mục tiêu đến cùng.' },
    6: { title: 'Người Chăm Sóc', desc: 'Ấm áp, có trách nhiệm, yêu cái đẹp và luôn hướng về gia đình.', strength: 'Bao dung, đáng tin, biết tạo sự bình yên.', growth: 'Chăm sóc bản thân trước khi lo cho tất cả mọi người.' },
    7: { title: 'Người Tìm Kiếm Tri Thức', desc: 'Sâu sắc, thích chiêm nghiệm, trực giác mạnh và luôn tìm ý nghĩa cuộc sống.', strength: 'Tư duy phân tích sắc sảo, nội tâm phong phú.', growth: 'Mở lòng chia sẻ với người tin cậy thay vì thu mình.' },
    8: { title: 'Người Điều Hành', desc: 'Tham vọng, thực tế, có tư duy tài chính và năng lực quản trị mạnh mẽ.', strength: 'Quyết đoán, nhìn xa, biến ý tưởng thành thành tựu.', growth: 'Cân bằng giữa vật chất và đời sống tinh thần.' },
    9: { title: 'Người Nhân Ái', desc: 'Rộng lượng, lý tưởng cao đẹp, giàu lòng vị tha và hướng tới cộng đồng.', strength: 'Bao dung, có tầm nhìn rộng và sức lan tỏa.', growth: 'Học cách buông bỏ kỳ vọng hoàn hảo và thực tế hơn.' },
    11: { title: 'Bậc Thầy Trực Giác (Master 11)', desc: 'Trực giác cực nhạy, giàu cảm hứng tâm linh và khả năng soi sáng cho người khác.', strength: 'Nhạy bén, sáng tạo nghệ thuật và truyền cảm hứng.', growth: 'Giữ tâm trí vững vàng để không bị quá tải cảm xúc.' },
    22: { title: 'Kiến Trúc Sư Đại Tài (Master 22)', desc: 'Kết hợp giữa tầm nhìn lớn và năng lực thực thi kỷ luật phi thường.', strength: 'Xây dựng được những công trình/dự án có giá trị lâu dài.', growth: 'Tránh tự tạo áp lực quá lớn lên bản thân.' }
  };

  const SUGGESTED_NAMES = [
    { name: 'Minh Anh', num: 1, note: 'Sáng suốt, tự chủ' },
    { name: 'Thiên Ân', num: 7, note: 'Sâu sắc, tri thức' },
    { name: 'Tuệ Linh', num: 9, note: 'Trí tuệ, nhân ái' },
    { name: 'Gia Bảo', num: 6, note: 'Ấm áp, bình an' },
    { name: 'Khánh Vy', num: 3, note: 'Tươi vui, sáng tạo' },
    { name: 'Hoàng Minh', num: 8, note: 'Vững vàng, thành đạt' }
  ];

  function normalizeLetters(str) {
    return String(str || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
      .replace(/[^a-z]/g, '');
  }

  function reduceNum(n, keepMaster = true) {
    while (n > 9) {
      if (keepMaster && (n === 11 || n === 22)) return n;
      n = String(n).split('').reduce((s, d) => s + Number(d), 0);
    }
    return n;
  }

  function analyzeName(rawName, system = 'pythagorean') {
    const clean = normalizeLetters(rawName);
    if (!clean) return null;
    const map = system === 'chaldean' ? CHALD_MAP : PYTH_MAP;
    let total = 0, vowels = 0, consonants = 0;
    const letters = [];
    for (const ch of clean) {
      const val = map[ch] || 0;
      total += val;
      if (VOWELS.has(ch)) vowels += val;
      else consonants += val;
      letters.push({ ch: ch.toUpperCase(), val });
    }
    const destiny = reduceNum(total, true);
    const soul = reduceNum(vowels || total, true);
    const personality = reduceNum(consonants || total, true);
    const info = NUM_MEANINGS[destiny] || NUM_MEANINGS[reduceNum(destiny, false)] || NUM_MEANINGS[1];
    return {
      rawName: rawName.trim(),
      system,
      destiny,
      soul,
      personality,
      info,
      soulInfo: NUM_MEANINGS[soul] || NUM_MEANINGS[reduceNum(soul, false)] || NUM_MEANINGS[1],
      persInfo: NUM_MEANINGS[personality] || NUM_MEANINGS[reduceNum(personality, false)] || NUM_MEANINGS[1],
      letters
    };
  }

  function analyzeBirthChart(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
    const [y, m, d] = dateStr.split('-').map(Number);
    const digits = `${d}${m}${y}`.split('').map(Number).filter(n => n >= 1 && n <= 9);
    const grid = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    digits.forEach(n => grid[n]++);

    const lifeRaw = `${d}${m}${y}`.split('').reduce((s, c) => s + Number(c), 0);
    const lifePath = reduceNum(lifeRaw, true);
    const birthdayNum = reduceNum(d, true);
    const attitudeNum = reduceNum(d + m, false);

    // Check classic Pythagorean 3x3 arrows
    const has = n => grid[n] > 0;
    const arrows = [];
    if (has(1) && has(2) && has(3)) arrows.push('Mũi tên Kế Hoạch (1-2-3): Tư duy trật tự, thích sắp xếp rõ ràng.');
    if (has(4) && has(5) && has(6)) arrows.push('Mũi tên Ý Chí (4-5-6): Kiên cường, bền bỉ vượt qua thử thách.');
    if (has(7) && has(8) && has(9)) arrows.push('Mũi tên Hoạt Động (7-8-9): Ham học hỏi qua trải nghiệm thực tế.');
    if (has(1) && has(5) && has(9)) arrows.push('Mũi tên Quyết Tâm (1-5-9): Mạnh mẽ theo đuổi mục tiêu đến cùng.');
    if (has(3) && has(5) && has(7)) arrows.push('Mũi tên Tâm Linh / Nhạy Bén (3-5-7): Trực giác tốt, dễ cảm nhận chiều sâu.');
    if (has(3) && has(6) && has(9)) arrows.push('Mũi tên Trí Tuệ (3-6-9): Trí nhớ tốt, sáng tạo và phân tích nhanh.');
    if (has(2) && has(5) && has(8)) arrows.push('Mũi tên Cân Bằng Cảm Xúc (2-5-8): Giàu lòng trắc ẩn và ổn định nội tâm.');
    if (has(1) && has(4) && has(7)) arrows.push('Mũi tên Thực Tế (1-4-7): Khéo léo, thực dụng và giỏi kỹ năng thực hành.');

    const missing = Object.entries(grid).filter(([, c]) => c === 0).map(([n]) => Number(n));
    const info = NUM_MEANINGS[lifePath] || NUM_MEANINGS[reduceNum(lifePath, false)] || NUM_MEANINGS[1];

    return {
      dateStr, y, m, d,
      grid, lifePath, birthdayNum, attitudeNum,
      info, arrows, missing
    };
  }

  global.MYSTIC_NUMEROLOGY = {
    NUM_MEANINGS,
    SUGGESTED_NAMES,
    analyzeName,
    analyzeBirthChart
  };
})(window);
