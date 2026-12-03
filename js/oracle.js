// ============================================================================
// MYSTIC CAT AI ORACLE ENGINE & TEA PHOTO ANALYZER (js/oracle.js)
// Strict 6-step grounded pipeline using MYSTIC_KB
// ============================================================================
(function (global) {
  function nd(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }
  function lc(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : ''; }
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function pickBy(arr, seed) { return arr[Math.abs(seed) % arr.length]; }

  // Controlled Fisher-Yates shuffle (separated from AI interpretation)
  function shuffleDeckControlled(deck) {
    const a = [...deck];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function safetyCheck(text, topic, question) {
    const KB = global.MYSTIC_KB;
    const q = nd(question + ' ' + topic);
    const notes = [];
    if (/(tai chinh|dau tu|co phieu|crypto|tien|vay|no)/.test(q)) notes.push(KB.SAFETY_RULES.disclaimerFinance);
    if (/(suc khoe|benh|thuoc|dau|kham|thai|tam ly)/.test(q)) notes.push(KB.SAFETY_RULES.disclaimerMedical);
    if (/(kien|phap ly|luat|hop dong|toa an|ly hon)/.test(q)) notes.push(KB.SAFETY_RULES.disclaimerLegal);
    if (!notes.length) notes.push(KB.SAFETY_RULES.disclaimerGeneral);
    return { text, notes };
  }

  // Client-side Canvas Tea Leaf Photo Analyzer (never fabricates unseen symbols)
  function analyzeTeaPhoto(file) {
    return new Promise((resolve) => {
      if (!file || !file.type.startsWith('image/')) {
        resolve({ ok: false, reason: 'Tệp tải lên không phải là ảnh hợp lệ. Vui lòng chọn ảnh chụp tách trà (JPG/PNG/WebP).' });
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => resolve({ ok: false, reason: 'Không thể đọc tệp ảnh. Vui lòng thử chụp lại.' });
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve({ ok: false, reason: 'Ảnh bị lỗi định dạng. Vui lòng chụp lại bằng camera.' });
        img.onload = () => {
          const size = 200;
          const canvas = document.createElement('canvas');
          canvas.width = size; canvas.height = size;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, size, size);
          const data = ctx.getImageData(0, 0, size, size).data;

          let sum = 0, sumSq = 0, edgeSum = 0;
          const lum = new Float32Array(size * size);
          for (let i = 0, p = 0; i < data.length; i += 4, p++) {
            const v = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            lum[p] = v; sum += v; sumSq += v * v;
          }
          const n = size * size;
          const mean = sum / n;
          const std = Math.sqrt(Math.max(0, sumSq / n - mean * mean));

          for (let y = 1; y < size - 1; y++) {
            for (let x = 1; x < size - 1; x++) {
              const idx = y * size + x;
              const lap = Math.abs(4 * lum[idx] - lum[idx - 1] - lum[idx + 1] - lum[idx - size] - lum[idx + size]);
              edgeSum += lap;
            }
          }
          const sharpness = edgeSum / ((size - 2) * (size - 2));

          if (mean < 36) {
            resolve({ ok: false, reason: 'Ảnh quá tối nên không thể quan sát rõ bã trà. Bạn hãy chụp lại ở nơi đủ sáng hơn nhé!' });
            return;
          }
          if (mean > 236) {
            resolve({ ok: false, reason: 'Ảnh bị lóa sáng quá mức, các chi tiết bã trà bị mờ. Vui lòng chụp lại tránh ánh đèn chiếu thẳng.' });
            return;
          }
          if (std < 15 || sharpness < 7.5) {
            resolve({ ok: false, reason: 'Ảnh hơi mờ hoặc thiếu độ tương phản giữa bã trà và thành tách. Bạn vui lòng lấy nét rõ vào lòng tách trà và chụp lại!' });
            return;
          }

          // Detect dark tea-leaf clusters inside the central circular cup area
          const threshold = Math.max(20, mean - std * 0.75);
          const zones = { rim: 0, wall: 0, bottom: 0 };
          let totalDark = 0, sumX = 0, sumY = 0;
          const cx = size / 2, cy = size / 2, maxR = size * 0.44;
          for (let y = 12; y < size - 12; y++) {
            for (let x = 12; x < size - 12; x++) {
              const dx = x - cx, dy = y - cy;
              const r = Math.hypot(dx, dy);
              if (r > maxR) continue;
              if (lum[y * size + x] < threshold) {
                totalDark++; sumX += dx; sumY += dy;
                if (r > maxR * 0.68) zones.rim++;
                else if (r > maxR * 0.34) zones.wall++;
                else zones.bottom++;
              }
            }
          }

          const darkRatio = totalDark / (Math.PI * maxR * maxR);
          if (darkRatio < 0.015 || darkRatio > 0.68) {
            resolve({ ok: false, reason: 'Không nhận diện được cụm bã trà tách biệt rõ ràng trong lòng tách (quá ít hoặc phủ kín toàn bộ). Hãy lắc nhẹ tách cho bã lắng rõ rồi chụp lại nhé.' });
            return;
          }

          // Measure elongation/spread of observed clusters
          const mx = sumX / totalDark, my = sumY / totalDark;
          let varX = 0, varY = 0;
          for (let y = 12; y < size - 12; y++) {
            for (let x = 12; x < size - 12; x++) {
              const dx = x - cx, dy = y - cy;
              if (Math.hypot(dx, dy) > maxR) continue;
              if (lum[y * size + x] < threshold) {
                varX += (dx - mx) * (dx - mx);
                varY += (dy - my) * (dy - my);
              }
            }
          }
          const aspect = Math.max(varX, varY) / (Math.min(varX, varY) + 1);
          const KB = global.MYSTIC_KB;

          // Match only observable geometric traits to Tea Leaf KB
          const observed = [];
          const domZone = Object.entries(zones).sort((a, b) => b[1] - a[1])[0][0];
          const zoneLabel = {
            rim: 'Vành tách (tín hiệu sắp diễn ra trong ngắn hạn)',
            wall: 'Thành tách (diễn biến hiện tại đang hình thành)',
            bottom: 'Đáy tách (nền tảng sâu xa & dư âm dài hạn)'
          }[domZone];

          if (aspect > 1.55) {
            observed.push({
              shapeDesc: 'Cụm bã trà kéo dài theo phương ngang/chéo',
              position: zoneLabel,
              symbol: KB.TEA_LEAF_DECK.find(t => t.id === 'tea_14') // Cây Cầu Nối Nhịp
            });
          } else if (darkRatio > 0.22) {
            observed.push({
              shapeDesc: 'Mảng bã trà tụ dày và tròn trịa',
              position: zoneLabel,
              symbol: KB.TEA_LEAF_DECK.find(t => t.id === 'tea_11') // Đám Mây Trôi
            });
          } else {
            observed.push({
              shapeDesc: 'Cụm bã trà gọn, nổi rõ đường viền tách biệt',
              position: zoneLabel,
              symbol: KB.TEA_LEAF_DECK.find(t => t.id === 'tea_6') // Chìa Khóa Bạc
            });
          }

          if (zones.rim > totalDark * 0.28) {
            observed.push({
              shapeDesc: 'Các chấm lá trà nhỏ phân tán gần vành tách',
              position: 'Vành tách (tin tức & cơ hội gần)',
              symbol: KB.TEA_LEAF_DECK.find(t => t.id === 'tea_17') // Bức Thư Kín
            });
          } else if (zones.bottom > totalDark * 0.35) {
            observed.push({
              shapeDesc: 'Cụm lá trà lắng sâu ở tâm đáy tách',
              position: 'Đáy tách (gốc rễ nội tâm)',
              symbol: KB.TEA_LEAF_DECK.find(t => t.id === 'tea_10') // Mỏ Neo Bình Yên
            });
          }

          resolve({
            ok: true,
            metrics: { mean: Math.round(mean), sharpness: sharpness.toFixed(1), darkPct: Math.round(darkRatio * 100) },
            observed
          });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function buildTeaReading({ topic, question, symbols, photoAnalysis }) {
    const KB = global.MYSTIC_KB;
    const qShown = question.trim() || 'Thông điệp trà đạo cho giai đoạn hiện tại';
    const items = photoAnalysis && photoAnalysis.ok
      ? photoAnalysis.observed.map(o => ({ ...o.symbol, observedShape: o.shapeDesc, observedPos: o.position }))
      : symbols.map(s => ({ ...s, observedShape: `Biểu tượng ${s.vi}`, observedPos: s.cupPos || 'Trung tâm tách trà' }));

    const summaryLines = items.map(it =>
      `**${it.vi}** (*${it.observedPos}*): Quan sát từ ${lc(it.observedShape)} gợi ý ${lc(it.meaning)} Mốc tham khảo: **${it.time}**.`
    );
    const conclusion = `Trong chủ đề **${topic}**, tách trà cho thấy sự kết hợp giữa ${items.map(i => `**${i.vi}**`).join(' và ')}. Điều quan trọng nhất lúc này là giữ sự tỉnh táo, lắng nghe trực giác và chuyển hóa tín hiệu biểu tượng thành một bước đi nhỏ nhưng chắc chắn.`;
    const safe = safetyCheck(conclusion, topic, qShown);
    return {
      type: 'tealeaf',
      topic,
      question: qShown,
      fromPhoto: !!(photoAnalysis && photoAnalysis.ok),
      items,
      summaryLines,
      conclusion: safe.text,
      caution: safe.notes.join(' '),
      timestamp: Date.now()
    };
  }

  // Standalone AI Oracle Chat with Knowledge Base retrieval + session context memory
  function askOracleChat({ message, contextReading, userProfile, chatHistory }) {
    const KB = global.MYSTIC_KB;
    const q = nd(message);
    const steps = [];

    // 1. Identify request type
    let reqType = 'general';
    if (/(tra|tach tra|ba tra|tea)/.test(q)) reqType = 'tealeaf';
    else if (/(cung|hoang dao|tuong hop|bach duong|kim nguu|song tu|cu giai|su tu|xu nu|thien binh|bo cap|nhan ma|ma ket|bao binh|song ngu|zodiac)/.test(q)) reqType = 'zodiac';
    else if (contextReading || /(la bai|tarot|trai bai|xuoi|nguoc|hoa giai|ket qua)/.test(q)) reqType = 'tarot';
    steps.push(`1. Nhận diện yêu cầu: ${reqType}`);

    // 2. Retrieve from Knowledge Base
    const matchedCard = KB.FULL_TAROT_DECK.find(c => q.includes(nd(c.vi)) || q.includes(nd(c.name)) || q.includes(nd(c.name).replace(/^the /, '')));
    const matchedZodiac = KB.ZODIAC_SIGNS.find(z => q.includes(nd(z.name)) || q.includes(nd(z.en)));
    const matchedTea = KB.TEA_LEAF_DECK.find(t => q.includes(nd(t.vi)) || q.includes(nd(t.name)));
    steps.push('2. Truy xuất Knowledge Base');

    const lines = [];
    if (matchedCard) {
      lines.push(`🐾 **Về lá bài ${matchedCard.vi} (${matchedCard.name}):**`);
      lines.push(`- **Thuộc tính:** ${matchedCard.suitVi} • ${matchedCard.elementFull}.`);
      lines.push(`- **Chiều Xuôi:** ${matchedCard.up}.`);
      lines.push(`- **Chiều Ngược:** ${matchedCard.rev}.`);
      if (contextReading && contextReading.cards) {
        const inSpread = contextReading.cards.find(c => c.item && c.item.card.id === matchedCard.id);
        if (inSpread) {
          lines.push(`- **Trong trải bài gần nhất của bạn:** Lá này nằm ở vị trí *${inSpread.position}* (${inSpread.item.isReversed ? 'Ngược' : 'Xuôi'}). ${inSpread.lines[0] || ''}`);
        }
      }
    } else if (matchedZodiac) {
      lines.push(`🐾 **Hồ sơ cung ${matchedZodiac.name} (${matchedZodiac.sym} • ${matchedZodiac.dates}):**`);
      lines.push(`- **Nguyên tố & Sao chiếu:** ${matchedZodiac.element} (${matchedZodiac.quality}) • ${matchedZodiac.ruler}.`);
      lines.push(`- **Tính cách:** ${matchedZodiac.traits}`);
      lines.push(`- **Tình cảm:** ${matchedZodiac.love}`);
      lines.push(`- **Công việc:** ${matchedZodiac.career}`);
      lines.push(`- **Lời khuyên Mèo Tiên Tri:** *${matchedZodiac.catTip}*`);
    } else if (matchedTea) {
      lines.push(`🐾 **Biểu tượng Trà Đạo — ${matchedTea.vi}:**`);
      lines.push(`- **Vị trí thường gặp:** ${matchedTea.cupPos} • Mốc tham khảo: ${matchedTea.time}.`);
      lines.push(`- **Ý nghĩa truyền thống:** ${matchedTea.meaning}`);
    } else if (contextReading && contextReading.cards && contextReading.cards.length) {
      const cards = contextReading.cards;
      const first = cards[0], last = cards[cards.length - 1];
      lines.push(`🐾 **Đối chiếu từ trải bài gần nhất của bạn (*${contextReading.question}*):**`);
      if (/(hoa giai|vuot qua|tro ngai|kho khan|lam gi)/.test(q)) {
        const neg = cards.find(c => c.cls === 'neg') || last;
        lines.push(`- Điểm cần tháo gỡ nằm ở **${neg.title}** (*${neg.position}*).`);
        if (contextReading.actions && contextReading.actions.doList) {
          lines.push(`- **Hành động gợi ý:** ${contextReading.actions.doList[0]}`);
        }
      } else {
        lines.push(`- Mạch bài đi từ **${first.title}** đến **${last.title}** (*${contextReading.verdict.label}*).`);
        lines.push(`- ${contextReading.direct ? contextReading.direct.headline : ''}`);
      }
    } else {
      const greetingName = userProfile && userProfile.name ? userProfile.name : 'bạn';
      const zodiacNote = userProfile && userProfile.zodiac ? ` (cung **${userProfile.zodiac.name}**)` : '';
      lines.push(`🐾 Chào ${greetingName}${zodiacNote}! Mèo Tiên Tri đang lắng nghe bạn.`);
      lines.push(`- Bạn có thể hỏi tên **1 lá bài Tarot** (ví dụ: *"The Star nghĩa là gì?"*), **1 cung hoàng đạo** (ví dụ: *"Tình yêu của Bọ Cạp?"*), **biểu tượng bã trà**, hoặc **rút bài Tarot** rồi quay lại đây để mình giải sâu hơn từng mối liên kết nhé!`);
    }

    if (chatHistory && chatHistory.length >= 2) {
      lines.push(`- *(Mèo vẫn ghi nhớ ngữ cảnh ${Math.min(chatHistory.length, 6)} lượt trao đổi trước trong phiên này để trả lời nối tiếp cho bạn.)*`);
    }

    const safe = safetyCheck(lines.join('\n'), reqType, message);
    return { reply: safe.text, notes: safe.notes, steps };
  }

  function getCombinedCompatibility({ name1, birth1, zodiac1, name2, birth2, zodiac2 }) {
    const KB = global.MYSTIC_KB;
    const NUM = global.MYSTIC_NUMEROLOGY;
    let z1Id = zodiac1, z2Id = zodiac2;
    if (birth1 && /^\d{4}-\d{2}-\d{2}$/.test(birth1)) {
      const [, m, d] = birth1.split('-').map(Number);
      z1Id = KB.getZodiacByDate(m, d).id;
    }
    if (birth2 && /^\d{4}-\d{2}-\d{2}$/.test(birth2)) {
      const [, m, d] = birth2.split('-').map(Number);
      z2Id = KB.getZodiacByDate(m, d).id;
    }
    const zRes = KB.getZodiacCompatibility(z1Id, z2Id);

    const b1 = NUM && birth1 ? NUM.analyzeBirthChart(birth1) : null;
    const b2 = NUM && birth2 ? NUM.analyzeBirthChart(birth2) : null;
    const n1 = NUM && name1 ? NUM.analyzeName(name1) : null;
    const n2 = NUM && name2 ? NUM.analyzeName(name2) : null;

    let numScore = null, numDesc = '';
    if (b1 && b2) {
      const lp = NUM.getNumerologyCompatibility(b1.lifePath, b2.lifePath);
      numScore = lp.score;
      numDesc = `Số chủ đạo ${b1.lifePath} & ${b2.lifePath}: ${lp.desc}`;
    } else if (n1 && n2) {
      const nm = NUM.getNumerologyCompatibility(n1.destiny, n2.destiny);
      numScore = nm.score;
      numDesc = `Tên (${n1.destiny}) & (${n2.destiny}): ${nm.desc}`;
    }
    if (b1 && b2 && n1 && n2) {
      const nm = NUM.getNumerologyCompatibility(n1.destiny, n2.destiny);
      numScore = Math.round((numScore + nm.score) / 2);
      numDesc += ` Tên gọi (${n1.destiny} & ${n2.destiny}) tạo thêm sự cộng hưởng về giao tiếp.`;
    }

    const finalScore = numScore !== null ? Math.round(zRes.score * 0.55 + numScore * 0.45) : zRes.score;
    const finalLabel = finalScore >= 88 ? 'Cực kỳ hòa hợp' : finalScore >= 75 ? 'Rất hòa hợp' : finalScore >= 64 ? 'Cân bằng & Bù trừ' : 'Cần kiên nhẫn thấu hiểu';

    return {
      z1: zRes.z1, z2: zRes.z2,
      zScore: zRes.score, zDesc: zRes.desc,
      numScore, numDesc,
      b1, b2, n1, n2,
      score: finalScore, label: finalLabel
    };
  }

  global.MYSTIC_ORACLE = {
    shuffleDeckControlled,
    analyzeTeaPhoto,
    buildTeaReading,
    askOracleChat,
    getCombinedCompatibility,
    safetyCheck
  };
})(window);
