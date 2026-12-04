// ============================================================================
// MYSTIC CAT NUMEROLOGY ENGINE (js/numerology.js)
// Accurate Pythagorean & Chaldean, Master 11/22/33, Personal Year, 3x3 Grid,
// Complementary Western Name Suggestions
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
  const BASE_VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

  function getVietnamCalendarParts(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(date);
    return Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type, Number(part.value)]));
  }

  function isVowelAt(word, idx) {
    const ch = word[idx];
    if (BASE_VOWELS.has(ch)) return true;
    if (ch !== 'y') return false;
    const prev = word[idx - 1], next = word[idx + 1];
    const prevV = prev && BASE_VOWELS.has(prev);
    const nextV = next && BASE_VOWELS.has(next);
    return !prevV && !nextV;
  }

  const NUM_MEANINGS = {
    1: {
      title: 'Người Tiên Phong (The Leader)',
      desc: 'Mang năng lượng khởi nguyên của Mặt Trời: độc lập, quyết đoán, sáng tạo và có bản lĩnh mở đường.',
      strength: 'Tự chủ cao, dám nghĩ dám làm, khả năng khởi xướng dự án và dẫn dắt người khác.',
      growth: 'Học cách lắng nghe đa chiều, tránh nóng vội hoặc áp đặt cái tôi quá mạnh.',
      career: 'Khởi nghiệp, quản lý điều hành, thiết kế sản phẩm, đạo diễn, chuyên gia độc lập.',
      love: 'Chân thành và thích bảo vệ người thương; cần cho đối phương không gian chia sẻ bình đẳng.'
    },
    2: {
      title: 'Người Kết Nối (The Peacemaker)',
      desc: 'Mang năng lượng dịu dàng của Mặt Trăng: nhạy bén cảm xúc, tinh tế, ngoại giao giỏi và giàu lòng trắc ẩn.',
      strength: 'Thấu cảm sâu sắc, giữ hòa khí tập thể, làm việc nhóm và lắng nghe tuyệt vời.',
      growth: 'Xây dựng ranh giới cá nhân vững vàng, tránh cả nể hoặc tự tổn thương vì người khác.',
      career: 'Tư vấn tâm lý, nhân sự, ngoại giao, giáo dục, nghệ thuật, chăm sóc khách hàng.',
      love: 'Ngọt ngào, tận tụy và chung thủy; cần đối phương biết trân trọng sự tinh tế của mình.'
    },
    3: {
      title: 'Người Truyền Cảm Hứng (The Creator)',
      desc: 'Mang năng lượng rực rỡ của Sao Mộc: hoạt ngôn, hài hước, giàu trí tưởng tượng và lan tỏa niềm vui.',
      strength: 'Giao tiếp cuốn hút, sáng tạo nghệ thuật, truyền động lực tích cực.',
      growth: 'Rèn tính kỷ luật để hoàn thành kế hoạch đến cùng thay vì bỏ dở khi hết hứng.',
      career: 'Truyền thông, viết lách, marketing, giảng dạy, giải trí, thiết kế sáng tạo.',
      love: 'Lãng mạn, vui tươi và nhiều bất ngờ; cần sự lắng nghe sâu sắc khi có vấn đề nghiêm túc.'
    },
    4: {
      title: 'Người Kiến Tạo (The Builder)',
      desc: 'Mang năng lượng vững chãi của Sao Thổ / Đất: kỷ luật, thực tế, đáng tin cậy và tư duy hệ thống.',
      strength: 'Tỉ mỉ, kiên trì, quản lý quy trình chặt chẽ và biến ý tưởng thành kết quả bền vững.',
      growth: 'Mềm dẻo hơn trước thay đổi bất ngờ, tránh tự gò bó hoặc quá khắt khe với bản thân.',
      career: 'Kỹ thuật, tài chính kế toán, kiến trúc, quản trị vận hành, công nghệ, pháp lý.',
      love: 'Chậm mà chắc, thể hiện tình cảm qua hành động thực tế; hãy nói lời yêu thương nhiều hơn.'
    },
    5: {
      title: 'Người Tự Do (The Explorer)',
      desc: 'Mang năng lượng linh hoạt của Sao Thủy: yêu trải nghiệm, thông minh, thích nghi nhanh và ghét khuôn mẫu.',
      strength: 'Tư duy mở, giao lưu rộng, xử lý tình huống bất ngờ cực nhanh.',
      growth: 'Giữ sự kiên định với các cam kết quan trọng, tránh phân tán năng lượng quá nhiều hướng.',
      career: 'Du lịch, kinh doanh quốc tế, báo chí, bán hàng, công nghệ, sáng tạo tự do.',
      love: 'Hấp dẫn, thú vị và cần sự tôn trọng không gian riêng; hợp với người cởi mở.'
    },
    6: {
      title: 'Người Chăm Sóc (The Nurturer)',
      desc: 'Mang năng lượng ấm áp của Sao Kim: trách nhiệm, yêu thẩm mỹ, chữa lành và gắn bó gia đình.',
      strength: 'Bao dung, đáng tin cậy, có gu thẩm mỹ tốt và luôn tạo cảm giác bình yên.',
      growth: 'Chăm sóc nhu cầu của chính mình trước, tránh ôm đồm trách nhiệm thay người khác.',
      career: 'Thiết kế nội thất, y tế, giáo dục, ẩm thực, cố vấn gia đình, nghệ thuật.',
      love: 'Ấm áp, hết lòng vì mái ấm; cần học cách giao tiếp thẳng thắn thay vì hy sinh thầm lặng.'
    },
    7: {
      title: 'Nhà Thông Thái (The Seeker)',
      desc: 'Mang năng lượng chiêm nghiệm của Sao Hải Vương: sâu sắc, trực giác mạnh, thích phân tích và tìm chân lý.',
      strength: 'Nghiên cứu chuyên sâu, nhìn thấu bản chất vấn đề, nội tâm phong phú và độc lập.',
      growth: 'Mở lòng kết nối với người tin cậy, tránh cô lập bản thân hoặc suy nghĩ quá mức.',
      career: 'Nghiên cứu khoa học, phân tích dữ liệu, tâm lý học, triết học, lập trình, viết chuyên sâu.',
      love: 'Yêu bằng chiều sâu tâm hồn, cần sự riêng tư và người bạn đời hiểu được thế giới nội tâm.'
    },
    8: {
      title: 'Người Điều Hành (The Achiever)',
      desc: 'Mang năng lượng quyền lực của Sao Thổ / Vật chất: tầm nhìn lớn, bản lĩnh tài chính và năng lực quản trị.',
      strength: 'Quyết đoán, tổ chức quy mô lớn, biến tham vọng thành thành tựu thực tế.',
      growth: 'Cân bằng giữa sự nghiệp vật chất và đời sống cảm xúc, giữ sự khiêm nhường và công tâm.',
      career: 'Quản trị doanh nghiệp, đầu tư tài chính, bất động sản, luật, lãnh đạo cấp cao.',
      love: 'Mạnh mẽ, bảo vệ người thương; cần dành thời gian chất lượng và lắng nghe dịu dàng.'
    },
    9: {
      title: 'Người Nhân Ái (The Humanitarian)',
      desc: 'Mang năng lượng bao dung của Sao Hỏa / Vũ trụ: lý tưởng cao đẹp, vị tha, sáng tạo và hướng cộng đồng.',
      strength: 'Tầm nhìn rộng, lòng trắc ẩn lớn, truyền cảm hứng và khả năng hoàn thiện bản thân.',
      growth: 'Học cách buông bỏ quá khứ, thực tế hơn trong ranh giới tài chính và cảm xúc.',
      career: 'Giáo dục, nghệ thuật, hoạt động xã hội, trị liệu, truyền thông nhân văn.',
      love: 'Chân thành, sâu sắc và bao dung; cần người đồng hành cùng lý tưởng sống.'
    },
    11: {
      title: 'Bậc Thầy Trực Giác (Master 11)',
      desc: 'Số Bậc Thầy mang trực giác nhạy bén gấp đôi số 2: tầm nhìn tâm linh, cảm hứng nghệ thuật và sức lan tỏa.',
      strength: 'Linh cảm sắc sảo, sáng tạo tinh tế, truyền cảm hứng mạnh mẽ cho tập thể.',
      growth: 'Giữ cân bằng thần kinh và nghỉ ngơi đủ để không bị quá tải cảm xúc.',
      career: 'Nghệ thuật, cố vấn, thiết kế, giảng dạy truyền cảm hứng, tâm lý học.',
      love: 'Khao khát sự đồng điệu linh hồn sâu sắc; cần sự bình yên và tin tưởng tuyệt đối.'
    },
    22: {
      title: 'Kiến Trúc Sư Đại Tài (Master 22)',
      desc: 'Số Bậc Thầy kết hợp tầm nhìn lớn của 11 và kỷ luật thực thi của 4: biến ước mơ vĩ đại thành hiện thực.',
      strength: 'Tư duy chiến lược, năng lực xây dựng công trình/hệ thống có giá trị lâu dài.',
      growth: 'Chia nhỏ mục tiêu lớn thành từng bước, tránh tự tạo áp lực hoàn hảo.',
      career: 'Kiến trúc, lãnh đạo tổ chức, công nghệ quy mô lớn, hoạch định chiến lược.',
      love: 'Chín chắn, thủy chung và định hướng tương lai rõ ràng; cần chia sẻ cảm xúc nhiều hơn.'
    },
    33: {
      title: 'Bậc Thầy Chữa Lành (Master 33)',
      desc: 'Số Bậc Thầy hiếm gặp của tình yêu thương vô điều kiện, sự phụng sự và năng lượng chữa lành.',
      strength: 'Trái tim ấm áp, truyền năng lượng bình an và nâng đỡ tinh thần người khác.',
      growth: 'Giữ năng lượng tự chăm sóc mình vững vàng trước khi gánh vác cho cộng đồng.',
      career: 'Giáo dục, y tế, trị liệu tinh thần, nghệ thuật nhân văn, thiện nguyện.',
      love: 'Dịu dàng, bao dung và sâu nặng; cần người biết trân quý sự tử tế của mình.'
    }
  };

  // Curated Western-style / International names carrying distinct Numerology energies
  const WESTERN_NAMES = [
    { name: 'Liam', note: 'Mạnh mẽ, tiên phong' },
    { name: 'Clara', note: 'Sáng suốt, dịu dàng' },
    { name: 'Julian', note: 'Trí tuệ, sâu sắc' },
    { name: 'Evelyn', note: 'Thanh lịch, hài hòa' },
    { name: 'Marcus', note: 'Vững vàng, bản lĩnh' },
    { name: 'Aria', note: 'Tự do, nghệ thuật' },
    { name: 'Oliver', note: 'Ấm áp, tin cậy' },
    { name: 'Luna', note: 'Trực giác, huyền bí' },
    { name: 'Ethan', note: 'Kiên định, thực tế' },
    { name: 'Sophia', note: 'Thông thái, nhân ái' },
    { name: 'Adrian', note: 'Lịch lãm, sáng tạo' },
    { name: 'Stella', note: 'Tỏa sáng, dẫn lối' },
    { name: 'Victor', note: 'Quyết đoán, thành đạt' },
    { name: 'Elena', note: 'Tươi sáng, kết nối' },
    { name: 'Nathan', note: 'Cân bằng, chân thành' },
    { name: 'Iris', note: 'Tinh tế, cảm hứng' }
  ];

  const PERSONALIZED_ENGLISH_NAMES = [
    { name: 'Adrian', tone: 'masculine', styles: ['modern', 'classic'], vibe: 'Thanh lịch, tự tin' },
    { name: 'Alex', tone: 'neutral', styles: ['modern', 'minimal'], vibe: 'Gọn gàng, linh hoạt' },
    { name: 'Avery', tone: 'neutral', styles: ['modern', 'minimal'], vibe: 'Hiện đại, mềm mại' },
    { name: 'Caleb', tone: 'masculine', styles: ['classic', 'nature'], vibe: 'Ấm áp, gần gũi' },
    { name: 'Casey', tone: 'neutral', styles: ['modern', 'classic'], vibe: 'Thân thiện, năng động' },
    { name: 'Clara', tone: 'feminine', styles: ['classic', 'minimal'], vibe: 'Thanh lịch, sáng rõ' },
    { name: 'Cleo', tone: 'feminine', styles: ['modern', 'classic'], vibe: 'Cá tính, nổi bật' },
    { name: 'Eleanor', tone: 'feminine', styles: ['classic'], vibe: 'Cổ điển, trang nhã' },
    { name: 'Elena', tone: 'feminine', styles: ['classic', 'modern'], vibe: 'Dịu dàng, quốc tế' },
    { name: 'Ellis', tone: 'neutral', styles: ['classic', 'minimal'], vibe: 'Điềm tĩnh, tinh gọn' },
    { name: 'Elliot', tone: 'masculine', styles: ['classic', 'minimal'], vibe: 'Trí thức, nhẹ nhàng' },
    { name: 'Eliza', tone: 'feminine', styles: ['classic', 'modern'], vibe: 'Tươi sáng, duyên dáng' },
    { name: 'Ella', tone: 'feminine', styles: ['classic', 'minimal'], vibe: 'Ngắn gọn, thân thiện' },
    { name: 'Felix', tone: 'masculine', styles: ['classic', 'modern'], vibe: 'Tươi vui, lanh lợi' },
    { name: 'Henry', tone: 'masculine', styles: ['classic'], vibe: 'Chững chạc, gần gũi' },
    { name: 'Iris', tone: 'feminine', styles: ['nature', 'minimal'], vibe: 'Tinh tế, giàu chất thơ' },
    { name: 'Jamie', tone: 'neutral', styles: ['modern', 'minimal'], vibe: 'Thân thiện, dễ gọi' },
    { name: 'Jack', tone: 'masculine', styles: ['classic', 'minimal'], vibe: 'Tự tin, thân thiện' },
    { name: 'James', tone: 'masculine', styles: ['classic'], vibe: 'Chững chạc, vượt thời gian' },
    { name: 'Jane', tone: 'feminine', styles: ['classic', 'minimal'], vibe: 'Cổ điển, gần gũi' },
    { name: 'Jasper', tone: 'masculine', styles: ['classic', 'nature'], vibe: 'Ấm áp, có cá tính' },
    { name: 'Johnny', tone: 'masculine', styles: ['classic', 'modern'], vibe: 'Thân thiện, quen thuộc' },
    { name: 'John', tone: 'masculine', styles: ['classic', 'minimal'], vibe: 'Đơn giản, thân thuộc' },
    { name: 'Jordan', tone: 'neutral', styles: ['modern'], vibe: 'Năng động, cân bằng' },
    { name: 'Jude', tone: 'neutral', styles: ['modern', 'minimal'], vibe: 'Ngắn gọn, điềm tĩnh' },
    { name: 'Julian', tone: 'masculine', styles: ['classic', 'modern'], vibe: 'Lịch thiệp, mềm mại' },
    { name: 'Leah', tone: 'feminine', styles: ['classic', 'minimal'], vibe: 'Dịu dàng, sáng rõ' },
    { name: 'Lee', tone: 'neutral', styles: ['modern', 'minimal'], vibe: 'Ngắn gọn, linh hoạt' },
    { name: 'Lena', tone: 'feminine', styles: ['classic', 'modern', 'minimal'], vibe: 'Thanh lịch, thân thiện' },
    { name: 'Leo', tone: 'masculine', styles: ['modern', 'minimal'], vibe: 'Ngắn gọn, mạnh mẽ' },
    { name: 'Liam', tone: 'masculine', styles: ['modern', 'minimal'], vibe: 'Hiện đại, thân thiện' },
    { name: 'Lily', tone: 'feminine', styles: ['classic', 'minimal', 'nature'], vibe: 'Tươi sáng, dịu dàng' },
    { name: 'Logan', tone: 'masculine', styles: ['classic', 'modern'], vibe: 'Mạnh mẽ, gần gũi' },
    { name: 'Luca', tone: 'masculine', styles: ['classic', 'modern'], vibe: 'Ấm áp, quốc tế' },
    { name: 'Luna', tone: 'feminine', styles: ['nature', 'modern'], vibe: 'Dịu dàng, mơ mộng' },
    { name: 'Lucas', tone: 'masculine', styles: ['classic', 'modern'], vibe: 'Sáng sủa, dễ gần' },
    { name: 'Maya', tone: 'feminine', styles: ['modern', 'nature'], vibe: 'Tự nhiên, giàu năng lượng' },
    { name: 'Mila', tone: 'feminine', styles: ['modern', 'minimal'], vibe: 'Ngắn gọn, mềm mại' },
    { name: 'Miles', tone: 'masculine', styles: ['modern', 'minimal'], vibe: 'Điềm tĩnh, hiện đại' },
    { name: 'Morgan', tone: 'neutral', styles: ['classic', 'modern'], vibe: 'Chững chạc, linh hoạt' },
    { name: 'Nora', tone: 'feminine', styles: ['classic', 'minimal'], vibe: 'Tinh tế, gần gũi' },
    { name: 'Noah', tone: 'masculine', styles: ['classic', 'nature'], vibe: 'Hiền hòa, giản dị' },
    { name: 'Oliver', tone: 'masculine', styles: ['classic', 'nature'], vibe: 'Thân thiện, chỉn chu' },
    { name: 'Owen', tone: 'masculine', styles: ['modern', 'nature'], vibe: 'Điềm đạm, tự nhiên' },
    { name: 'Quinn', tone: 'neutral', styles: ['modern', 'minimal'], vibe: 'Gọn gàng, cá tính' },
    { name: 'Remy', tone: 'neutral', styles: ['modern', 'minimal'], vibe: 'Tươi trẻ, phóng khoáng' },
    { name: 'Riley', tone: 'neutral', styles: ['modern', 'nature'], vibe: 'Năng động, cởi mở' },
    { name: 'Robin', tone: 'neutral', styles: ['classic', 'nature'], vibe: 'Ấm áp, thân thiện' },
    { name: 'Rose', tone: 'feminine', styles: ['classic', 'nature'], vibe: 'Dịu dàng, vượt thời gian' },
    { name: 'Rowan', tone: 'neutral', styles: ['classic', 'nature'], vibe: 'Trầm tĩnh, gần thiên nhiên' },
    { name: 'Ruby', tone: 'feminine', styles: ['modern', 'nature'], vibe: 'Rạng rỡ, có sức sống' },
    { name: 'Sage', tone: 'neutral', styles: ['minimal', 'nature'], vibe: 'Tối giản, an nhiên' },
    { name: 'Silas', tone: 'masculine', styles: ['classic', 'nature'], vibe: 'Điềm tĩnh, sâu sắc' },
    { name: 'Sky', tone: 'neutral', styles: ['minimal', 'nature'], vibe: 'Tự do, phóng khoáng' },
    { name: 'Sofia', tone: 'feminine', styles: ['classic', 'modern'], vibe: 'Trang nhã, quốc tế' },
    { name: 'Stella', tone: 'feminine', styles: ['classic', 'nature'], vibe: 'Nổi bật, thanh lịch' },
    { name: 'Taylor', tone: 'neutral', styles: ['classic', 'modern'], vibe: 'Cởi mở, chuyên nghiệp' },
    { name: 'Theo', tone: 'masculine', styles: ['classic', 'minimal'], vibe: 'Ngắn gọn, ấm áp' },
    { name: 'Vera', tone: 'feminine', styles: ['classic', 'minimal'], vibe: 'Điềm đạm, tinh tế' },
    { name: 'Violet', tone: 'feminine', styles: ['classic', 'nature'], vibe: 'Bay bổng, giàu chất thơ' },
    { name: 'Wren', tone: 'neutral', styles: ['minimal', 'nature'], vibe: 'Ngắn gọn, độc đáo' }
  ];

  function normalizeWords(str) {
    return String(str || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
      .replace(/[^a-z\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
  }

  function reduceNum(n, keepMaster = true) {
    while (n > 9) {
      if (keepMaster && (n === 11 || n === 22 || n === 33)) return n;
      n = String(n).split('').reduce((s, d) => s + Number(d), 0);
    }
    return n;
  }

  function analyzeName(rawName, system = 'pythagorean') {
    const words = normalizeWords(rawName);
    if (!words.length) return null;
    const map = system === 'chaldean' ? CHALD_MAP : PYTH_MAP;
    let total = 0, vowels = 0, consonants = 0;
    const letters = [];
    for (const w of words) {
      for (let i = 0; i < w.length; i++) {
        const ch = w[i];
        const val = map[ch] || 0;
        total += val;
        if (isVowelAt(w, i)) vowels += val;
        else consonants += val;
        letters.push({ ch: ch.toUpperCase(), val });
      }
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
    if (y < 1 || m < 1 || m > 12 || d < 1 || d > 31) return null;
    const checkedDate = new Date(0);
    checkedDate.setUTCHours(0, 0, 0, 0);
    checkedDate.setUTCFullYear(y, m - 1, d);
    if (checkedDate.getUTCFullYear() !== y || checkedDate.getUTCMonth() !== m - 1 || checkedDate.getUTCDate() !== d) return null;
    const digits = `${d}${m}${y}`.split('').map(Number).filter(n => n >= 1 && n <= 9);
    const grid = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    digits.forEach(n => grid[n]++);

    // Standard Life Path: reduce Month + Day + Year separately then sum
    const rm = reduceNum(m, true), rd = reduceNum(d, true);
    const ry = reduceNum(String(y).split('').reduce((s, c) => s + Number(c), 0), true);
    const lifePath = reduceNum(rm + rd + ry, true);
    const birthdayNum = reduceNum(d, true);
    const attitudeNum = reduceNum(d + m, false);
    const { year: curYear, month: curMonth, day: curDay } = getVietnamCalendarParts();
    const personalYear = reduceNum(reduceNum(d, false) + reduceNum(m, false) + reduceNum(String(curYear).split('').reduce((s, c) => s + Number(c), 0), false), false);
    const personalMonth = reduceNum(personalYear + curMonth, false);
    const personalDay = reduceNum(personalMonth + curDay, false);
    const monthNum = reduceNum(m, false), dayNum = reduceNum(d, false);
    const yearNum = reduceNum(String(y).split('').reduce((s, c) => s + Number(c), 0), false);
    const pinnacles = [
      reduceNum(monthNum + dayNum, true),
      reduceNum(dayNum + yearNum, true),
      reduceNum(reduceNum(monthNum + dayNum, true) + reduceNum(dayNum + yearNum, true), true),
      reduceNum(monthNum + yearNum, true)
    ];
    const challenges = [
      Math.abs(monthNum - dayNum),
      Math.abs(dayNum - yearNum),
      Math.abs(Math.abs(monthNum - dayNum) - Math.abs(dayNum - yearNum)),
      Math.abs(monthNum - yearNum)
    ];
    const firstPinnacleEnd = 36 - reduceNum(lifePath, false);
    const ageByYear = curYear - y;
    const currentPinnacle = ageByYear <= firstPinnacleEnd ? 0
      : ageByYear <= firstPinnacleEnd + 9 ? 1
        : ageByYear <= firstPinnacleEnd + 18 ? 2 : 3;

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
      grid, lifePath, birthdayNum, attitudeNum, personalYear, personalMonth, personalDay,
      pinnacles, challenges, currentPinnacle,
      info, arrows, missing
    };
  }

  function getComplementaryWesternNames(birthChart, system = 'pythagorean') {
    const analyzed = WESTERN_NAMES.map(w => {
      const a = analyzeName(w.name, system);
      return { ...w, destiny: a.destiny, soul: a.soul, personality: a.personality };
    });
    if (!birthChart) return analyzed.slice(0, 6);
    const missingSet = new Set(birthChart.missing || []);
    const scored = analyzed.map(item => {
      let priority = 0;
      if (missingSet.has(item.destiny)) priority += 3;
      if (missingSet.has(item.soul)) priority += 2;
      if (item.destiny === birthChart.lifePath) priority += 1;
      return { ...item, priority, reason: missingSet.has(item.destiny) ? `Bổ trợ số ${item.destiny} còn thiếu` : `Cộng hưởng số ${item.destiny}` };
    });
    return scored.sort((a, b) => b.priority - a.priority).slice(0, 6);
  }

  function getNumerologyCompatibility(num1, num2) {
    const a = reduceNum(num1, false), b = reduceNum(num2, false);
    const [first, second] = [a, b].sort((left, right) => left - right);
    const HARMONY = {
      1: [1, 3, 5, 9], 2: [2, 4, 6, 8], 3: [1, 3, 5, 6, 9],
      4: [2, 4, 6, 7, 8], 5: [1, 3, 5, 7, 9], 6: [2, 3, 4, 6, 9],
      7: [4, 5, 7, 9], 8: [2, 4, 8], 9: [1, 3, 5, 6, 7, 9]
    };
    if (a === b) return { score: 66, desc: `Cùng tần số số ${a} gợi ý một số ưu tiên tương tự; điều đó không thay thế việc tìm hiểu nhu cầu riêng của nhau.` };
    const aHarmonizesWithB = (HARMONY[a] || []).includes(b);
    const bHarmonizesWithA = (HARMONY[b] || []).includes(a);
    if (aHarmonizesWithB && bHarmonizesWithA) return { score: 78, desc: `Cặp số ${first} và ${second} được xem là có nét cộng hưởng hai chiều; sự đồng hành vẫn cần giao tiếp và tôn trọng khác biệt.` };
    if (aHarmonizesWithB || bHarmonizesWithA) return { score: 62, desc: `Cặp số ${first} và ${second} có một số nét bổ trợ theo một chiều; trao đổi rõ kỳ vọng giúp cân bằng mối quan hệ.` };
    return { score: 48, desc: `Cặp số ${first} và ${second} có cách tiếp cận khác nhau theo hệ quy chiếu này; lắng nghe và thỏa thuận cụ thể sẽ giúp bù trừ.` };
  }

  function generatePersonalizedEnglishNames(fullName, birthDate, system = 'pythagorean', preferences = {}) {
    preferences = preferences && typeof preferences === 'object' ? preferences : {};
    const birthChart = birthDate ? analyzeBirthChart(birthDate) : null;
    const nameInfo = fullName ? analyzeName(fullName, system) : null;
    const tone = ['feminine', 'masculine', 'neutral'].includes(preferences.tone) ? preferences.tone : 'any';
    const style = ['modern', 'classic', 'nature', 'minimal'].includes(preferences.style) ? preferences.style : 'any';
    const nameParts = normalizeWords(fullName);
    const givenNameInitial = nameParts.length ? nameParts[nameParts.length - 1][0] : '';
    const surnameSource = Object.prototype.hasOwnProperty.call(preferences, 'surname')
      ? String(preferences.surname || '')
      : (nameParts[0] || '');
    const surname = normalizeWords(surnameSource)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    const candidates = PERSONALIZED_ENGLISH_NAMES.filter(candidate =>
      (tone === 'any' || candidate.tone === tone) &&
      (style === 'any' || candidate.styles.includes(style))
    );

    const missingSet = new Set(birthChart ? birthChart.missing : []);
    const lp = birthChart ? birthChart.lifePath : (nameInfo ? nameInfo.destiny : 1);
    const lpInfo = NUM_MEANINGS[lp] || NUM_MEANINGS[reduceNum(lp, false)] || NUM_MEANINGS[1];
    const getMissingNumber = value => {
      const reduced = reduceNum(value, false);
      if (missingSet.has(value)) return value;
      return missingSet.has(reduced) ? reduced : null;
    };
    const originalMetrics = nameInfo
      ? [
          { label: 'Định mệnh', value: nameInfo.destiny },
          { label: 'Linh hồn', value: nameInfo.soul },
          { label: 'Nhân cách', value: nameInfo.personality }
        ].map(metric => ({ ...metric, missingNumber: getMissingNumber(metric.value) }))
      : [];
    const originalSupportCount = originalMetrics.filter(metric => metric.missingNumber !== null).length;

    const scored = candidates.map(c => {
      const fullEnglishName = surname ? `${c.name} ${surname}` : c.name;
      const a = analyzeName(fullEnglishName, system);
      const compat = getNumerologyCompatibility(lp, a.destiny);
      const compatibilityLevel = {
        78: 'Cộng hưởng hai chiều',
        66: 'Cùng một nhóm số',
        62: 'Có nét bổ trợ',
        48: 'Khác biệt, cần cân bằng'
      }[compat.score] || 'Tham khảo';
      const supportMetrics = [
        { label: 'Định mệnh', value: a.destiny },
        { label: 'Linh hồn', value: a.soul },
        { label: 'Nhân cách', value: a.personality }
      ].map(metric => ({ ...metric, missingNumber: getMissingNumber(metric.value) }));
      const supportCount = supportMetrics.filter(metric => metric.missingNumber !== null).length;
      const supportDelta = supportCount - originalSupportCount;
      const sharesInitial = Boolean(givenNameInitial && c.name.toLowerCase().startsWith(givenNameInitial));
      const score = compat.score
        + (supportMetrics[0].missingNumber !== null ? 18 : 0)
        + (supportMetrics[1].missingNumber !== null ? 8 : 0)
        + (supportMetrics[2].missingNumber !== null ? 6 : 0)
        + supportDelta * 6
        + (sharesInitial ? 10 : 0)
        + (c.name.length <= 5 ? 4 : 0);

      const formula = a.letters.map(l => `${l.ch}(${l.val})`).join('+') + ` = ${a.letters.reduce((s, l) => s + l.val, 0)} → ${a.destiny}`;
      const shortTitle = a.info.title.split('(')[0].trim();
      const soulShort = a.soulInfo.title.split('(')[0].trim();
      const persShort = a.persInfo.title.split('(')[0].trim();
      const toneLabel = { feminine: 'Nữ tính', masculine: 'Nam tính', neutral: 'Trung tính' }[c.tone];
      const styleLabels = { modern: 'Hiện đại', classic: 'Cổ điển', nature: 'Thiên nhiên', minimal: 'Tối giản' };
      const supportExplanation = birthChart && nameInfo
        ? supportDelta > 0
          ? `Tên ghép khớp ${supportCount}/3 chỉ số với các số còn thiếu trong biểu đồ, nhiều hơn tên hiện tại (${originalSupportCount}/3).`
          : supportDelta < 0
            ? `Tên ghép khớp ${supportCount}/3 chỉ số với các số còn thiếu; tên hiện tại khớp ${originalSupportCount}/3, nên gợi ý này được xếp theo các điểm cộng hưởng khác.`
            : `Tên ghép khớp ${supportCount}/3 chỉ số với các số còn thiếu, ngang với tên hiện tại.`
        : 'Các con số dưới đây là một góc nhìn tham khảo theo ngày sinh.';
      const priorityReasons = [
        surname ? `Giữ họ "${surname}" và đặt theo thứ tự tên tiếng Anh.` : '',
        sharesInitial ? `Tên gọi bắt đầu bằng chữ "${givenNameInitial.toUpperCase()}", giữ liên kết với tên hiện tại.` : '',
        ...supportMetrics.filter(metric => metric.missingNumber !== null).map(metric =>
          `${metric.label} ${metric.value}${metric.missingNumber !== metric.value ? ` (quy về ${metric.missingNumber})` : ''} chạm tới số ${metric.missingNumber} còn thiếu trong biểu đồ ngày sinh.`
        ),
        `Cặp Định mệnh ${a.destiny} và Số chủ đạo ${lp} được diễn giải ở mức "${compatibilityLevel.toLowerCase()}".`
      ].filter(Boolean);
      const reason = [
        `${c.vibe}; phong cách ${c.styles.map(item => styleLabels[item].toLowerCase()).join(' · ')}.`,
        surname ? `Giữ họ ${surname}.` : '',
        sharesInitial ? `Giữ chữ cái đầu ${givenNameInitial.toUpperCase()}.` : '',
        `${supportCount}/3 chỉ số tên trùng với các số còn thiếu.`
      ].filter(Boolean).join(' ');

      const combinedAnalysis = `Ba lớp chỉ số trong tên ghép "${fullEnglishName}": Định mệnh ${a.destiny} (${shortTitle}) — ${a.info.desc} Linh hồn ${a.soul} (${soulShort}) — ${a.soulInfo.desc} Nhân cách ${a.personality} (${persShort}) — ${a.persInfo.desc} Khi đặt cạnh Số chủ đạo ${lp} (${lpInfo.title.split('(')[0].trim()}), ${compat.desc}`;
      const life = `${combinedAnalysis} ${supportExplanation} Các số trong ngày sinh không thay đổi; tên chỉ thêm một lăng kính để suy ngẫm.`;
      const love = `Có thể dùng sự kết hợp giữa Định mệnh ${a.destiny} (${shortTitle}) và Linh hồn ${a.soul} (${soulShort}) làm câu hỏi tự chiêm nghiệm về cách bạn thể hiện và tiếp nhận sự quan tâm. ${a.info.love} ${a.soulInfo.love}`;
      const career = `Định mệnh ${a.destiny} gợi các chủ đề công việc như ${a.info.career.toLowerCase()} Nhân cách ${a.personality} (${persShort}) bổ sung góc nhìn về hình ảnh bên ngoài: ${a.persInfo.strength.toLowerCase()} Đây là gợi ý biểu tượng; hãy ưu tiên năng lực, sở thích và trải nghiệm thực tế.`;

      return {
        name: fullEnglishName,
        givenName: c.name,
        surname,
        tone: c.tone,
        toneLabel,
        styles: c.styles,
        styleLabels: c.styles.map(item => styleLabels[item]),
        vibe: c.vibe,
        destiny: a.destiny,
        soul: a.soul,
        personality: a.personality,
        sharesInitial,
        lifePath: lp,
        lifePathTitle: lpInfo.title,
        supportMetrics,
        supportCount,
        originalName: nameInfo ? nameInfo.rawName : '',
        originalMetrics,
        originalSupportCount,
        supportDelta,
        supportExplanation,
        priorityReasons,
        compatibilityScore: compat.score,
        compatibilityLevel,
        compatibilityDesc: compat.desc,
        combinedAnalysis,
        title: a.info.title,
        desc: a.info.desc,
        destinyInfo: a.info,
        soulInfo: a.soulInfo,
        personalityInfo: a.persInfo,
        formula,
        reason,
        compatDesc: compat.desc,
        life,
        love,
        career,
        score
      };
    }).filter(Boolean);

    scored.sort((a, b) =>
      Number(b.sharesInitial) - Number(a.sharesInitial) ||
      b.supportCount - a.supportCount ||
      b.score - a.score ||
      a.name.localeCompare(b.name)
    );
    const picked = [];
    const seenNum = new Set();
    for (const item of scored) {
      if (picked.length >= 6) break;
      if (!seenNum.has(item.destiny)) {
        picked.push(item);
        seenNum.add(item.destiny);
      }
    }
    for (const item of scored) {
      if (picked.length >= 6) break;
      if (!picked.includes(item)) picked.push(item);
    }
    return { birthChart, nameInfo, suggestions: picked };
  }

  function getCompatibleNumbersProfile(lifePath) {
    const n = reduceNum(lifePath, false);
    const TABLE = {
      1: { best: [3, 5, 6], support: [1, 9], challenge: [4, 8], note: 'Người số 1 hợp nhất với sự sáng tạo của số 3, linh hoạt của số 5 và sự ấm áp cân bằng của số 6. Khi hợp tác với số 4 hoặc 8 cần phân chia rõ quyền quyết định.' },
      2: { best: [4, 6, 8], support: [2, 9], challenge: [1, 5], note: 'Người số 2 tỏa sáng khi đồng hành cùng sự vững chãi của số 4, 8 và sự chu đáo của số 6. Với số 1 hoặc 5 nên giữ ranh giới cảm xúc rõ ràng.' },
      3: { best: [1, 5, 6, 9], support: [3], challenge: [4, 7], note: 'Người số 3 rất hợp với người truyền động lực (1, 5) và người biết lắng nghe, bao dung (6, 9). Với số 4, 7 cần kiên nhẫn với sự trầm tĩnh của họ.' },
      4: { best: [2, 6, 7, 8], support: [4], challenge: [3, 5], note: 'Người số 4 hợp với sự tinh tế của số 2, trách nhiệm của số 6, chiều sâu của số 7 và tầm nhìn của số 8. Với số 3, 5 nên cởi mở hơn trước sự ngẫu hứng.' },
      5: { best: [1, 3, 7, 9], support: [5], challenge: [2, 4], note: 'Người số 5 đồng điệu với người phóng khoáng, trí tuệ (1, 3, 7, 9). Với số 2, 4 cần tạo cảm giác an toàn và giữ lời hứa.' },
      6: { best: [2, 3, 6, 9], support: [1, 4], challenge: [5, 7], note: 'Người số 6 hợp tự nhiên với tần số yêu thương, sáng tạo và trách nhiệm (2, 3, 6, 9). Với số 5, 7 nên tôn trọng không gian tự do riêng của họ.' },
      7: { best: [4, 5, 7, 9], support: [2], challenge: [3, 8], note: 'Người số 7 dễ kết nối sâu sắc với người thực tế (4), thông tuệ (7, 9) hoặc cởi mở (5). Với số 3, 8 cần chia sẻ suy nghĩ ra ngoài nhiều hơn.' },
      8: { best: [2, 4, 6, 8], support: [1], challenge: [5, 7], note: 'Người số 8 rất hợp làm ăn và gắn bó với người đáng tin, hậu thuẫn tốt (2, 4, 6). Với số 5, 7 cần tránh kiểm soát quá chặt.' },
      9: { best: [1, 3, 5, 6, 7], support: [9], challenge: [4, 8], note: 'Người số 9 rộng mở nên dễ hòa hợp với nhiều con số, đặc biệt là 1, 3, 6, 7. Khi làm việc với số 4, 8 nên thống nhất rõ mục tiêu thực tế.' }
    };
    return TABLE[n] || TABLE[1];
  }

  function analyzeFullNumerologyMap(fullName, dateStr, system = 'pythagorean') {
    const birth = analyzeBirthChart(dateStr);
    if (!birth) return null;
    const nameRes = fullName ? analyzeName(fullName, system) : null;
    const lpBase = reduceNum(birth.lifePath, false);
    const maturity = nameRes ? reduceNum(birth.lifePath + nameRes.destiny, true) : null;

    const { month: curMonth } = getVietnamCalendarParts();
    const personalMonth = reduceNum(birth.personalYear + curMonth, false);

    const rm = reduceNum(birth.m, false), rd = reduceNum(birth.d, false);
    const ry = reduceNum(String(birth.y).split('').reduce((s, c) => s + Number(c), 0), false);
    const p1End = 36 - lpBase;
    const pinnacles = [
      { stage: `Đỉnh cao 1 (Đến ${p1End} tuổi)`, num: reduceNum(rm + rd, true) },
      { stage: `Đỉnh cao 2 (${p1End + 1}–${p1End + 9} tuổi)`, num: reduceNum(rd + ry, true) },
      { stage: `Đỉnh cao 3 (${p1End + 10}–${p1End + 18} tuổi)`, num: reduceNum(reduceNum(rm + rd, false) + reduceNum(rd + ry, false), true) },
      { stage: `Đỉnh cao 4 (Từ ${p1End + 19} tuổi trở đi)`, num: reduceNum(rm + ry, true) }
    ];

    const compatProfile = getCompatibleNumbersProfile(birth.lifePath);
    return { birth, nameRes, maturity, personalMonth, pinnacles, compatProfile };
  }

  global.MYSTIC_NUMEROLOGY = {
    NUM_MEANINGS,
    WESTERN_NAMES,
    reduceNum,
    analyzeName,
    analyzeBirthChart,
    getComplementaryWesternNames,
    getNumerologyCompatibility,
    generatePersonalizedEnglishNames,
    getCompatibleNumbersProfile,
    analyzeFullNumerologyMap
  };
})(window);
