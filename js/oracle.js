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

    const summaryLines = items.map((it, idx) => {
      const lead = idx === 0 ? 'Tín hiệu đầu tiên hiện lên là' : idx === items.length - 1 ? 'Khép lại tách trà là hình ảnh' : 'Nối tiếp ngay sau đó là';
      return `${lead} **${it.vi}** tại *${it.observedPos}*: ${lc(it.meaning)} Nhịp thời gian tự nhiên của dấu hiệu này rơi vào khoảng **${it.time}**.`;
    });
    const names = items.map(i => `**${i.vi}**`).join(' hòa quyện cùng ');
    const conclusion = `Trong câu chuyện **${topic}**, tách trà đang mở ra một bức tranh khá rõ nét qua ${names}. Thay vì cố gắng kiểm soát mọi thứ ngay lập tức, hãy giữ tâm thế dịu lại một nhịp — lắng nghe điều trực giác đang nhắc bạn và chọn một bước đi nhỏ, chắc chắn ngay trong hôm nay.`;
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
    const NUM = global.MYSTIC_NUMEROLOGY;
    const q = nd(message);
    const steps = [];
    const userName = userProfile && userProfile.name ? userProfile.name : 'bạn';
    const zodiacNote = userProfile && userProfile.zodiac ? ` (${userProfile.zodiac.sym} ${userProfile.zodiac.name})` : '';

    let reqType = 'general';
    if (/(tra|tach tra|ba tra|tea)/.test(q)) reqType = 'tealeaf';
    else if (/(cung|hoang dao|tuong hop|bach duong|kim nguu|song tu|cu giai|su tu|xu nu|thien binh|bo cap|nhan ma|ma ket|bao binh|song ngu|zodiac)/.test(q)) reqType = 'zodiac';
    else if (/(than so|so chu dao|dinh menh|linh hon|nhan cach)/.test(q)) reqType = 'numerology';
    else if (contextReading || /(la bai|tarot|trai bai|xuoi|nguoc|hoa giai|ket qua)/.test(q)) reqType = 'tarot';
    steps.push(`1. Nhận diện yêu cầu: ${reqType}`);

    const matchedCard = KB.FULL_TAROT_DECK.find(c => q.includes(nd(c.vi)) || q.includes(nd(c.name)) || q.includes(nd(c.name).replace(/^the /, '')));
    const matchedZodiac = KB.ZODIAC_SIGNS.find(z => q.includes(nd(z.name)) || q.includes(nd(z.en)));
    const matchedTea = KB.TEA_LEAF_DECK.find(t => q.includes(nd(t.vi)) || q.includes(nd(t.name)));
    steps.push('2. Truy xuất Knowledge Base');

    const lines = [];
    if (matchedCard) {
      lines.push(`🐾 **${matchedCard.vi} (${matchedCard.name})** mang năng lượng của *${matchedCard.suitVi}* và hành *${matchedCard.elementFull}*.`);
      lines.push(`Khi xuất hiện ở **chiều xuôi**, lá bài này như một lời nhắc dịu dàng về: ${lc(matchedCard.up)}`);
      lines.push(`Còn nếu ở **chiều ngược**, đừng vội lo lắng — lá bài chỉ đang mời ${userName} chậm lại để nhìn kỹ hơn: ${lc(matchedCard.rev)}`);
      if (contextReading && contextReading.cards) {
        const inSpread = contextReading.cards.find(c => c.item && c.item.card.id === matchedCard.id);
        if (inSpread) {
          lines.push(`✨ Trong trải bài gần nhất của ${userName}, lá này nằm ngay ở vị trí *${inSpread.position}* (${inSpread.item.isReversed ? 'Ngược' : 'Xuôi'}). ${inSpread.lines[0] || ''}`);
        }
      }
    } else if (matchedZodiac) {
      lines.push(`🐾 Nhắc đến **${matchedZodiac.name} ${matchedZodiac.sym}** (*${matchedZodiac.dates}*, nguyên tố *${matchedZodiac.element}*):`);
      lines.push(`${matchedZodiac.traits}`);
      lines.push(`- **Trong tình cảm:** ${matchedZodiac.love}`);
      lines.push(`- **Trong công việc:** ${matchedZodiac.career}`);
      lines.push(`- **Lời nhắn nhỏ từ Mèo:** *“${matchedZodiac.catTip}”*`);
    } else if (matchedTea) {
      lines.push(`🐾 Hình ảnh **${matchedTea.vi}** trong tách trà thường hiện lên ở *${matchedTea.cupPos.toLowerCase()}* (nhịp thời gian khoảng *${matchedTea.time}*).`);
      lines.push(`Theo trà đạo cổ, đây là tín hiệu của: ${lc(matchedTea.meaning)} Hãy đón nhận thông điệp này bằng sự thư thái nhé.`);
    } else if (reqType === 'numerology' && NUM && userProfile && userProfile.birth) {
      const bc = NUM.analyzeBirthChart(userProfile.birth);
      if (bc) {
        lines.push(`🐾 Dựa trên ngày sinh của ${userName}${zodiacNote}, **Số Chủ Đạo ${bc.lifePath} (${bc.info.title})** là sợi chỉ đỏ dẫn đường cho bạn.`);
        lines.push(`${bc.info.desc} Năm nay bạn đang đi qua nhịp **Năm cá nhân ${bc.personalYear}** — giai đoạn rất hợp để ${bc.lifePath === 1 ? 'chủ động mở lối riêng nhưng vẫn giữ sự lắng nghe' : 'tập trung vào giá trị cốt lõi và bước đi bền bỉ'}.`);
      }
    } else if (contextReading && contextReading.cards && contextReading.cards.length) {
      const cards = contextReading.cards;
      const first = cards[0], last = cards[cards.length - 1];
      lines.push(`🐾 Nhìn lại trải bài gần nhất của ${userName} (*“${contextReading.question}”*), mình thấy một mạch cảm xúc khá rõ:`);
      if (/(hoa giai|vuot qua|tro ngai|kho khan|lam gi)/.test(q)) {
        const neg = cards.find(c => c.cls === 'neg') || last;
        lines.push(`Nút thắt lớn nhất lúc này nằm ở **${neg.title}** (*${neg.position}*). Thay vì tự trách hay gồng mình quá sức, ${userName} hãy thử tháo gỡ từ gốc bằng cách: ${lc(contextReading.actions && contextReading.actions.doList ? contextReading.actions.doList[0] : 'lắng nghe cảm xúc thật của mình trước khi quyết định')}.`);
      } else {
        lines.push(`Câu chuyện đi từ **${first.title}** rồi mở dần sang **${last.title}** (*${contextReading.verdict.label}*). ${contextReading.direct ? contextReading.direct.headline : ''}`);
      }
    } else if (/(tinh yeu|yeu|nguoi ay|co don|chia tay|tinh cam)/.test(q)) {
      lines.push(`🐾 Chào ${userName}${zodiacNote}, chuyện tình cảm đôi khi không cần vội tìm câu trả lời đúng – sai ngay lập tức, mà cần hiểu lòng mình đang thật sự cần sự bình yên nào.`);
      lines.push(`Nếu bạn đang băn khoăn về một người cụ thể, hãy thử rút một trải bài Tarot 3 lá ở mục **Xem Tarot** hoặc kiểm tra **Độ Tương Thích** — Mèo sẽ cùng bạn đọc kỹ tâm ý và nhịp kết nối giữa hai người.`);
    } else if (/(cong viec|su nghiep|tien|tai chinh|hoc|thi|chuyen viec)/.test(q)) {
      lines.push(`🐾 Chào ${userName}${zodiacNote}, khi đứng trước những ngã rẽ công việc hay tài chính, sự tỉnh táo luôn quan trọng hơn tốc độ.`);
      lines.push(`Bạn có thể hỏi mình về một lá bài bạn vừa rút, hoặc ghé **Giải Mã Bản Đồ Thần Số Học** để xem định hướng nghề nghiệp hợp với năng lượng bẩm sinh của mình nhất nhé.`);
    } else {
      lines.push(`🐾 Chào ${userName}${zodiacNote}, Mèo Tiên Tri vẫn đang ở đây lắng nghe bạn.`);
      lines.push(`Bạn có thể kể cho mình nghe điều bạn đang trăn trở, hỏi ý nghĩa **một lá Tarot** (như *The Star*, *The Lovers*), hỏi về **Cung Hoàng Đạo**, **Bài Trà**, hoặc rút một trải bài mới để mình luận giải sâu hơn nhé.`);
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

    let numScore = null, numDesc = '', soulScore = null;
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
      const sl = NUM.getNumerologyCompatibility(n1.soul, n2.soul);
      soulScore = sl.score;
      numScore = Math.round((numScore * 0.5 + nm.score * 0.25 + sl.score * 0.25));
      numDesc += ` Tên gọi (Định mệnh ${n1.destiny} & ${n2.destiny}, Linh hồn ${n1.soul} & ${n2.soul}) bổ sung chiều sâu giao tiếp và đồng cảm.`;
    }

    const finalScore = numScore !== null ? Math.round(zRes.score * 0.52 + numScore * 0.48) : zRes.score;
    const finalLabel = finalScore >= 75 ? 'Nhiều điểm đồng điệu' : finalScore >= 65 ? 'Có điểm hòa hợp' : finalScore >= 55 ? 'Khác biệt cần điều chỉnh' : 'Cần kiên nhẫn thấu hiểu';

    const p1Tag = `${zRes.z1.name}${b1 ? ` · Số chủ đạo ${b1.lifePath}` : ''}${n1 ? ` · Tên ${n1.destiny}` : ''}`;
    const p2Tag = `${zRes.z2.name}${b2 ? ` · Số chủ đạo ${b2.lifePath}` : ''}${n2 ? ` · Tên ${n2.destiny}` : ''}`;
    const sameEl = zRes.z1.element === zRes.z2.element;
    const sameQual = zRes.z1.quality === zRes.z2.quality;

    const synthesis = (b1 && b2)
      ? `Giữa ${zRes.z1.name} (${zRes.z1.element}) mang Số chủ đạo ${b1.lifePath} và ${zRes.z2.name} (${zRes.z2.element}) mang Số chủ đạo ${b2.lifePath}, thang biểu tượng ghi nhận mức ${finalScore}%. ${sameEl ? 'Cùng nguyên tố có thể gợi ý một vài cách tiếp cận gần nhau, nhưng không đồng nghĩa hai người luôn thấu hiểu nhau.' : `Khác biệt giữa ${zRes.z1.element} và ${zRes.z2.element} có thể đem lại góc nhìn bổ sung nếu hai bên trao đổi cởi mở.`} Cặp số ${b1.lifePath} – ${b2.lifePath} cũng chỉ là một lăng kính tham khảo, không quyết định chất lượng mối quan hệ.`
      : `Ở góc độ Hoàng Đạo, ${zRes.z1.name} (${zRes.z1.element}) và ${zRes.z2.name} (${zRes.z2.element}) chạm mức ${zRes.score}%. Nếu bạn nhập thêm ngày sinh và họ tên của cả hai, Mèo sẽ ghép thêm Số Chủ Đạo và chỉ số Linh Hồn để bức tranh giữa hai người hiện lên sâu và sát thực tế hơn.`;

    const love = (b1 && b2)
      ? `Trong tình cảm, sự kết hợp giữa ${zRes.z1.name} – ${zRes.z2.name} và cặp Số chủ đạo ${b1.lifePath} – ${b2.lifePath}${soulScore ? ` (chỉ số Linh hồn tham khảo ${soulScore}%)` : ''} gợi ra một vài điểm để cùng suy ngẫm: ${numScore >= 74 ? 'hai bạn có thể có những ưu tiên tương đồng; hãy tiếp tục hỏi han và xác nhận nhu cầu của nhau.' : 'cách thể hiện hoặc ưu tiên có thể lệch nhịp — nói rõ điều mình cần và lắng nghe phản hồi sẽ hữu ích hơn suy đoán.'}`
      : `${sameEl ? 'Cùng nguyên tố giúp hai bạn dễ đồng điệu cảm xúc và chia sẻ những điều thầm kín một cách tự nhiên.' : `Khác biệt giữa ${zRes.z1.element} và ${zRes.z2.element} mang lại nét mới mẻ, hấp dẫn, miễn là cả hai kiên nhẫn lắng nghe nhịp cảm xúc của đối phương.`}`;

    const work = `Khi đồng hành trong công việc hay mục tiêu chung: ${sameQual ? `Cả hai đều có cá tính ${zRes.z1.quality.toLowerCase()} và chủ kiến rõ ràng, nên nếu chia rõ phần việc từ đầu thì tiến độ sẽ rất bứt phá.` : `Một người giữ nhịp ${zRes.z1.quality.toLowerCase()} (${zRes.z1.name}), người kia bổ sung nét ${zRes.z2.quality.toLowerCase()} (${zRes.z2.name}) — cặp bài này rất dễ hỗ trợ nhau lấp chỗ trống.`}${n1 && n2 ? ` Tần số tên ${n1.destiny} & ${n2.destiny} cũng gợi ý hai bạn hợp tác hiệu quả nhất khi trao đổi thẳng thắn nhưng nhẹ nhàng.` : ''}`;

    const advice = finalScore >= 74
      ? 'Các hệ quy chiếu biểu tượng gợi ý một vài điểm đồng điệu; hãy nuôi dưỡng chúng bằng những cuộc trò chuyện chân thành và tôn trọng ranh giới của nhau.'
      : 'Điểm số thấp không dự đoán kết cục của mối quan hệ. Hãy xem khác biệt là lời nhắc để hỏi rõ kỳ vọng, lắng nghe và cùng thống nhất cách giải quyết khi bất đồng.';

    return {
      z1: zRes.z1, z2: zRes.z2,
      zScore: zRes.score, zDesc: zRes.desc,
      numScore, numDesc,
      b1, b2, n1, n2,
      p1Tag, p2Tag,
      aiAnalysis: { synthesis, love, work, advice },
      score: finalScore, label: finalLabel
    };
  }

  const ENCOURAGEMENT_OPENERS = {
    horoscope: [
      (ctx) => `Hôm nay (${ctx.weekday || 'ngày mới'}), nếu ${ctx.signName || 'bạn'} cảm thấy nhịp mọi thứ hơi chậm hoặc tâm trạng chưa thật sự nhẹ nhõm, đừng vội tự trách mình nhé.`,
      (ctx) => `Vào ${ctx.timeOfDay || 'lúc này'}, khi các vì sao của ${ctx.signName || 'bạn'} đang đi qua vùng thử thách nhẹ, đó chỉ là dấu hiệu mời bạn hạ bớt kỳ vọng quá khắt khe lên bản thân.`,
      (ctx) => `Không phải ngày nào của ${ctx.signName || 'bạn'} cũng cần rực rỡ hết công suất — những ngày chỉ số năng lượng dịu xuống lại là khoảng nghỉ cần thiết để tái tạo sức bền.`,
      (ctx) => `Nếu ${ctx.periodText || 'hôm nay'} có vài chuyện chưa trôi chảy như ý ${ctx.signName || 'bạn'} mong muốn, hãy xem đây là một nhịp lùi để nhìn rõ điều gì thật sự đáng giữ lại.`
    ],
    daily: [
      (ctx) => `Lá **${ctx.cardName || 'hôm nay'}**${ctx.isReversed ? ' (chiều ngược)' : ''} không xuất hiện để làm bạn lo lắng, mà như một người bạn nhắc bạn đi chậm lại một nhịp trong hôm nay.`,
      (ctx) => `Khi rút trúng **${ctx.cardName || 'lá bài thử thách'}** vào đầu ngày, điều đó chỉ có nghĩa là bạn đang được báo trước những điểm nhạy cảm để chủ động bảo vệ sự bình yên của mình.`,
      (ctx) => `Đừng để tên gọi hay chiều ngược của **${ctx.cardName || 'lá bài này'}** khiến bạn nặng lòng — năng lượng của một lá bài luôn mềm mại hơn khi bạn đón nhận nó bằng sự tỉnh táo.`,
      (ctx) => `Hôm nay có thể không phải ngày để tăng tốc, mà là ngày để ${ctx.cardName ? `lắng nghe thông điệp từ **${ctx.cardName}** và` : ''} đối xử dịu dàng hơn với cảm xúc của chính mình.`
    ],
    tarot: [
      (ctx) => `Trải bài (${ctx.pct ?? 50}/100) đang phản ánh đúng những trăn trở bạn mang trong lòng lúc này, chứ không phải một kết quả đóng khung tương lai.`,
      (ctx) => `Khi trải bài xuất hiện nhiều điểm thử thách${ctx.cardName ? ` quanh lá **${ctx.cardName}**` : ''}, vũ trụ chỉ đang giúp bạn nhìn thẳng vào nút thắt để tháo gỡ sớm hơn.`,
      (ctx) => `Đừng nản lòng nếu năng lượng trải bài chưa cao như kỳ vọng — đôi khi biết trước đoạn đường gồ ghề lại là lợi thế lớn nhất để bạn chuẩn bị tâm thế vững vàng.`,
      (ctx) => `Tarot luôn soi chiếu hiện tại để trao lại quyền chủ động cho bạn; chỉ cần bạn thay đổi một thói quen hoặc góc nhìn nhỏ, cục diện hoàn toàn có thể chuyển sắc.`
    ]
  };

  const ENCOURAGEMENT_INSIGHTS = [
    'Mỗi giai đoạn chững lại đều có lý do dịu dàng của riêng nó: đó là lúc bạn được giữ lại một nhịp để tránh những bước đi vội vàng chưa thật sự phù hợp.',
    'Những ngày nhiều mây không làm bầu trời biến mất — sự sáng rõ và bình an vẫn luôn chờ ngay phía sau khi bạn đủ kiên nhẫn đi qua đoạn giao mùa này.',
    'Sự nhạy cảm và trăn trở của bạn cho thấy bạn thật sự trân trọng cuộc sống của mình; hãy biến nỗi lo ấy thành sự chuẩn bị bình tĩnh thay vì tự tạo áp lực.',
    'Có những hạt mầm cần thêm thời gian âm thầm dưới lòng đất trước khi vươn lên đón nắng, nên việc hôm nay chưa thấy kết quả ngay không có nghĩa là bạn đang đi lùi.',
    'Thành công bền vững không phải lúc nào cũng là chạy thật nhanh; đôi khi bản lĩnh lớn nhất là biết dừng lại đúng lúc để giữ trọn năng lượng cho chặng đường dài.',
    'Bạn đã từng vượt qua rất nhiều ngày khó hơn thế này trong quá khứ — sức bền âm thầm bên trong bạn luôn lớn hơn cảm giác mệt mỏi thoáng qua lúc này.',
    'Mọi sự trì hoãn hay đổi hướng bất ngờ hôm nay rất có thể đang âm thầm bảo vệ bạn khỏi một lựa chọn tiêu tốn nhiều tâm sức về sau.',
    'Khi tâm trí quá tải, câu trả lời đúng đắn ít khi đến từ việc cố suy nghĩ thêm, mà đến từ việc cho phép bản thân được nghỉ ngơi và thả lỏng đôi vai.'
  ];

  const ENCOURAGEMENT_ACTIONS = [
    'Hôm nay bạn chỉ cần chọn đúng một việc nhỏ nằm trong tầm kiểm soát để hoàn thành trọn vẹn, những việc còn lại hãy cho phép mình dời sang khi tinh thần nhẹ hơn.',
    'Hãy thử uống một ly nước ấm, rời màn hình 10 phút và hít thở sâu chậm rãi — cơ thể dịu lại thì mọi nút thắt trong suy nghĩ cũng tự động nới lỏng theo.',
    'Hãy đối xử với chính mình như cách bạn vẫn dịu dàng an ủi một người bạn thân đang mệt, và đừng ngại nói "tạm dừng" với những cuộc trò chuyện làm bạn cạn năng lượng.',
    'Viết ra 2–3 điều khiến bạn bận tâm nhất lúc này rồi gạch chân đúng 1 điều bạn có thể làm ngay trong hôm nay — phần còn lại cứ để ngày mai tính tiếp nhé.',
    'Tối nay hãy ưu tiên ngủ sớm hơn thường lệ một chút và giữ cho không gian quanh mình gọn gàng, yên tĩnh để nạp lại trường năng lượng tích cực.',
    'Nếu có điều gì khiến bạn phân vân, đừng ép mình phải chốt quyết định ngay trong lúc tâm trạng đang dao động — cho bản thân thêm một đêm bình tĩnh luôn là lựa chọn khôn ngoan.'
  ];

  function hashSeed(seedStr) {
    let h = 2166136261;
    const s = String(seedStr || Date.now());
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getVietnamCalendarParts(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(date);
    return Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type, Number(part.value)]));
  }

  function generateSmartEncouragement(opts = {}) {
    const type = opts.type || 'horoscope';
    const now = new Date();
    const { year, month, day } = getVietnamCalendarParts(now);
    const dayKey = `${year}-${month}-${day}`;
    const seed = hashSeed(`${type}|${dayKey}|${opts.seedKey || ''}|${opts.signName || ''}|${opts.cardName || ''}`);
    const openers = ENCOURAGEMENT_OPENERS[type] || ENCOURAGEMENT_OPENERS.horoscope;
    const openFn = openers[seed % openers.length];
    const insight = ENCOURAGEMENT_INSIGHTS[(seed >>> 5) % ENCOURAGEMENT_INSIGHTS.length];
    const action = ENCOURAGEMENT_ACTIONS[(seed >>> 11) % ENCOURAGEMENT_ACTIONS.length];
    return `${openFn(opts)} ${insight} ${action}`;
  }

  function pickEncouragement(seedStr, opts = {}) {
    return generateSmartEncouragement({ ...opts, seedKey: seedStr });
  }

  function generateZodiacHoroscope({ signId, period = 'today' }) {
    const KB = global.MYSTIC_KB;
    const signs = KB.ZODIAC_SIGNS;
    const sign = signs.find(z => z.id === signId) || signs[0];
    const now = new Date();
    const { year: y, month: m, day: d, hour: hr, minute: min } = getVietnamCalendarParts(now);
    const weekdays = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
    const calendarDate = new Date(y, m - 1, d, hr, min);
    const weekday = weekdays[calendarDate.getDay()];

    const chiHours = [
      { name: 'Giờ Tý (23h–1h)', el: 'Thủy' },
      { name: 'Giờ Sửu (1h–3h)', el: 'Thổ' },
      { name: 'Giờ Dần (3h–5h)', el: 'Mộc' },
      { name: 'Giờ Mão (5h–7h)', el: 'Mộc' },
      { name: 'Giờ Thìn (7h–9h)', el: 'Thổ' },
      { name: 'Giờ Tỵ (9h–11h)', el: 'Hỏa' },
      { name: 'Giờ Ngọ (11h–13h)', el: 'Hỏa' },
      { name: 'Giờ Mùi (13h–15h)', el: 'Thổ' },
      { name: 'Giờ Thân (15h–17h)', el: 'Kim' },
      { name: 'Giờ Dậu (17h–19h)', el: 'Kim' },
      { name: 'Giờ Tuất (19h–21h)', el: 'Thổ' },
      { name: 'Giờ Hợi (21h–23h)', el: 'Thủy' }
    ];
    const chiIdx = Math.floor(((hr + 1) % 24) / 2);
    const curChiHour = chiHours[chiIdx];
    const timeOfDay = hr < 5 ? 'đêm khuya' : hr < 11 ? 'buổi sáng' : hr < 13 ? 'buổi trưa' : hr < 18 ? 'buổi chiều' : hr < 22 ? 'buổi tối' : 'đêm muộn';
    const timeStr = `${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')}`;

    const startOfYear = new Date(y, 0, 1);
    const weekNum = Math.ceil((((calendarDate - startOfYear) / 86400000) + startOfYear.getDay() + 1) / 7);
    const timeKey = period === 'month' ? `${y}-${m}` : period === 'week' ? `${y}-W${weekNum}` : `${y}-${m}-${d}`;
    const periodLabel = period === 'month'
      ? `Tháng ${String(m).padStart(2, '0')}/${y}`
      : period === 'week'
        ? `Tuần ${weekNum} (${weekday}, ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')})`
        : `${weekday}, ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y} • ${timeStr} (${curChiHour.name})`;

    const seedStr = `${sign.id}|${timeKey}`;
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h = h >>> 0;
    const pick = (arr, salt) => arr[(h + salt * 7919) % arr.length];

    const EL_MAP = { fire: 'Hỏa', earth: 'Thổ', air: 'Mộc', water: 'Thủy' };
    const signEl = EL_MAP[sign.elementKey] || 'Hỏa';
    const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
    const DAY_RULERS = [
      { planet: 'Mặt Trời', theme: 'sự tỏa sáng, tự tin và khẳng định bản thân' },
      { planet: 'Mặt Trăng', theme: 'trực giác, cảm xúc tinh tế và sự lắng nghe' },
      { planet: 'Sao Hỏa', theme: 'hành động quyết đoán và tinh thần tiên phong' },
      { planet: 'Sao Thủy', theme: 'giao tiếp, học hỏi và kết nối thông tin' },
      { planet: 'Sao Mộc', theme: 'mở rộng tầm nhìn, cơ hội và sự lạc quan' },
      { planet: 'Sao Kim', theme: 'sự hài hòa, tình cảm và gu thẩm mỹ' },
      { planet: 'Sao Thổ', theme: 'kỷ luật, trách nhiệm và nền tảng bền vững' }
    ];
    const dayRuler = DAY_RULERS[now.getDay()];

    const hourSynergy = signEl === curChiHour.el
      ? `Hành ${curChiHour.el} của ${curChiHour.name} đồng điệu trực tiếp với bản chất ${sign.element} của bạn, giúp trực giác và sự tự tin tăng rõ rệt.`
      : (SINH[curChiHour.el] === signEl || SINH[signEl] === curChiHour.el)
        ? `Hành ${curChiHour.el} của ${curChiHour.name} tương sinh hài hòa với ${sign.element}, tạo thuận lợi cho việc trao đổi, ra quyết định và gỡ rối việc tồn đọng.`
        : `Hành ${curChiHour.el} của ${curChiHour.name} nhắc ${sign.name} giữ nhịp độ điềm tĩnh, tránh nóng vội khi xử lý những chi tiết nhạy cảm.`;

    const pText = period === 'month' ? 'tháng này' : period === 'week' ? 'tuần này' : `${timeOfDay} hôm nay`;
    const todayOverviews = [
      `Vào ${timeOfDay} ${weekday} (${timeStr}, ${curChiHour.name}), năng lượng của ${dayRuler.planet} mang chủ đề ${dayRuler.theme} đến với ${sign.name}. ${hourSynergy} Đây là lúc thuận lợi để bạn rà soát lại ưu tiên và giải quyết gọn một việc quan trọng.`,
      `Tại thời điểm ${timeStr} hôm nay (${weekday} ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}), sự kết hợp giữa ${sign.ruler} và ${curChiHour.name} giúp ${sign.name} nhìn rõ bản chất vấn đề hơn. ${hourSynergy} Đừng ngại tin vào cảm nhận đầu tiên của mình.`,
      `Nhịp ${timeOfDay} ${weekday} (${curChiHour.name} hành ${curChiHour.el}) đặt trọng tâm vào ${dayRuler.theme}. Với bản tính ${sign.quality.toLowerCase()}, ${sign.name} sẽ đạt kết quả tốt nhất khi đi từng bước chắc chắn thay vì ôm đồm nhiều việc cùng lúc.`,
      `Hôm nay ngày ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')} lúc ${timeStr}, ${dayRuler.planet} chiếu sáng góc nhìn thực tế của ${sign.name}. ${hourSynergy} Một cuộc trò chuyện ngắn hoặc thông tin bất ngờ trong ${timeOfDay} có thể mở ra hướng đi mới.`,
      `Trong khung ${curChiHour.name} ngày ${weekday}, ${sign.name} dễ cảm nhận rõ sự chuyển dịch năng lượng quanh mình. ${hourSynergy} Hãy giữ tâm thế cởi mở nhưng vẫn bảo vệ ranh giới thời gian của riêng bạn.`
    ];

    const overview = period === 'month'
      ? `Tháng ${String(m).padStart(2, '0')}/${y} là chu kỳ để ${sign.name} (${sign.element} • ${sign.quality}) phát huy thế mạnh cốt lõi dưới sự dẫn dắt của ${sign.ruler}. ${sign.traits} Nửa đầu tháng phù hợp để sắp xếp lại kế hoạch và củng cố nền tảng; từ giữa tháng trở đi, những nỗ lực đều đặn sẽ bắt đầu mang lại tín hiệu rõ ràng hơn.`
      : period === 'week'
        ? `Tuần ${weekNum} (${weekday}, ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}) kích hoạt tính chất ${sign.quality.toLowerCase()} của ${sign.name} dưới ảnh hưởng của ${dayRuler.planet}. Thay vì dàn trải nhiều đầu việc cùng lúc, bạn sẽ đạt hiệu quả cao nhất khi chốt 1–2 mục tiêu ưu tiên. ${hourSynergy}`
        : todayOverviews[h % todayOverviews.length];

    const loveVariants = [
      `${sign.love} Trong ${pText} (${curChiHour.name}), sự chân thành và lắng nghe trọn vẹn sẽ giúp khoảng cách giữa hai người dịu lại nhanh chóng.`,
      `Dưới ảnh hưởng của ${dayRuler.planet}, chuyện tình cảm ${pText} thiên về sự thấu hiểu nhẹ nhàng. Nếu còn độc thân, một cuộc gặp gỡ tự nhiên ở nơi quen thuộc có thể để lại ấn tượng rất tốt.`,
      `Trong ${pText}, đừng giữ suy nghĩ trong lòng rồi chờ đối phương tự đoán. Một câu hỏi thăm ấm áp hoặc chia sẻ thẳng thắn đúng lúc sẽ giúp kết nối bền chặt hơn nhiều.`,
      `Năng lượng ${curChiHour.el} của ${curChiHour.name} nhắc ${sign.name} giữ sự mềm mỏng khi trao đổi chuyện riêng tư. Khi bạn hạ bớt cái tôi, sự đồng cảm sẽ tự nhiên quay lại.`,
      `${sign.love} Khoảng thời gian ${pText} rất hợp để cả hai cùng làm một việc nhỏ nhẹ nhàng hoặc lên kế hoạch chung cho những ngày sắp tới.`
    ];

    const careerVariants = [
      `${sign.career} Trong ${pText}, việc chia nhỏ đầu việc và kiểm tra kỹ số liệu trước khi chốt sẽ giúp bạn tránh sai sót không đáng có.`,
      `Nhịp ${dayRuler.planet} ngày ${weekday} hỗ trợ tốt cho ${sign.name} ở khâu trao đổi và thuyết phục. Nếu có ý tưởng mới, hãy trình bày ngắn gọn, rõ trọng tâm ngay trong khung giờ thuận lợi.`,
      `Đừng tự tạo áp lực phải hoàn hảo mọi thứ ngay trong ${pText}. Tập trung hoàn thành dứt điểm từng hạng mục đang dang dở sẽ mang lại cảm giác nhẹ nhõm và tiến độ rõ rệt.`,
      `Với phong cách ${sign.quality.toLowerCase()}, ${sign.name} có cơ hội ghi điểm nhờ sự chủ động và giữ chữ tín. Cuối ${period === 'month' ? 'tháng' : period === 'week' ? 'tuần' : 'ngày'} có tín hiệu tích cực về công việc hoặc tài chính.`,
      `${sign.career} Nếu gặp quan điểm trái chiều trong ${pText}, hãy lắng nghe thêm góc nhìn của đồng nghiệp — bạn có thể tìm thấy giải pháp tối ưu hơn dự kiến.`
    ];

    const adviceVariants = [
      `Ưu tiên hoàn thành 1 việc quan trọng nhất trong ${curChiHour.name} thay vì mở thêm nhiều việc phụ.`,
      `Dành 5–10 phút nghỉ mắt, uống nước ấm và sắp xếp lại góc làm việc để tinh thần thông suốt hơn.`,
      `${sign.catTip || 'Tin vào sự chuẩn bị của mình và giữ nhịp bước đều đặn.'}`,
      `Trước khi trả lời một vấn đề nhạy cảm vào ${timeOfDay} hôm nay, hãy hít thở sâu và kiểm tra lại thông tin thực tế.`,
      `Trân trọng một niềm vui nhỏ hôm nay — năng lượng tích cực sẽ tự động thu hút thêm những cơ hội tốt đẹp.`
    ];

    const healthVariants = [
      `Thể trạng ${pText} của ${sign.name} nhìn chung ổn định, nhưng cần chú ý giấc ngủ và tránh thức khuya xem màn hình quá lâu. Một ly nước ấm và 10 phút giãn cơ nhẹ vào ${timeOfDay} sẽ giúp đầu óc tỉnh táo hơn hẳn.`,
      `Với nguyên tố ${sign.element}, năng lượng cơ thể bạn nhạy với nhịp cảm xúc ${pText}. Đừng bỏ bữa hoặc uống quá nhiều caffeine khi bận rộn; hít thở sâu và đi bộ ngắn ngoài trời sẽ nạp lại sinh lực rất nhanh.`,
      `Trong ${curChiHour.name} (${curChiHour.el}), bạn nên để ý vùng cổ vai gáy và mắt nếu làm việc liên tục. Cân bằng giữa giờ tập trung và giờ nghỉ ngắn giúp duy trì sức bền cả ${period === 'month' ? 'tháng' : period === 'week' ? 'tuần' : 'ngày'}.`,
      `Sức khỏe tinh thần và thể chất ${pText} gắn chặt với nhau: khi bạn bớt ôm việc và cho phép mình thư giãn đúng giờ, chất lượng giấc ngủ và đề kháng của ${sign.name} sẽ cải thiện rõ rệt.`,
      `Nhịp ${dayRuler.planet} khuyên ${sign.name} giữ lịch sinh hoạt đều đặn ${pText}, bổ sung thêm rau xanh, trái cây tươi và vận động nhẹ để khí huyết lưu thông tốt hơn.`
    ];

    const love = loveVariants[(h >>> 4) % loveVariants.length];
    const career = careerVariants[(h >>> 9) % careerVariants.length];
    const health = healthVariants[(h >>> 15) % healthVariants.length];
    const advice = adviceVariants[(h >>> 13) % adviceVariants.length];

    const overallStars = 3 + (h % 3);          // 3..5
    const loveStars = 2 + ((h >>> 3) % 4);     // 2..5
    const careerStars = 3 + ((h >>> 6) % 3);   // 3..5
    const healthStars = 3 + ((h >>> 11) % 3);  // 3..5

    const sameOrSupport = signs.filter(z => z.id !== sign.id && (z.elementKey === sign.elementKey || KB.getZodiacCompatibility(sign.id, z.id).score >= 75));
    const match1 = sameOrSupport[(h >>> 2) % sameOrSupport.length] || signs[0];
    const match2 = sameOrSupport[((h >>> 5) + 1) % sameOrSupport.length] || signs[1];
    const colorPalette = [
      { name: 'Vàng ánh kim', hex: '#E7C477' },
      { name: 'Tím thạch anh', hex: '#A78BFA' },
      { name: 'Xanh ngọc lam', hex: '#2DD4BF' },
      { name: 'Trắng ngà', hex: '#F3EFE0' },
      { name: 'Hồng phấn', hex: '#F4A7C3' },
      { name: 'Xanh sapphire', hex: '#60A5FA' }
    ];
    const pickedColor = pick(colorPalette, 4);
    const hours = ['08:00 – 10:00', '10:30 – 12:00', '14:00 – 16:00', '19:00 – 21:00'];

    const isLowDay = loveStars <= 2 || overallStars + careerStars + healthStars <= 10;

    return {
      sign,
      period,
      periodLabel,
      updatedAt: timeStr,
      overview,
      love,
      career,
      health,
      advice,
      encouragement: isLowDay ? generateSmartEncouragement({ type: 'horoscope', signName: sign.name, weekday, timeOfDay, periodText: pText, seedKey: seedStr }) : '',
      ratings: {
        overall: overallStars,
        love: loveStars,
        career: careerStars,
        health: healthStars
      },
      matches: [match1, match2].filter((v, idx, arr) => v && arr.findIndex(x => x.id === v.id) === idx),
      luckyNumber: 1 + (h % 9),
      luckyColor: pickedColor.name,
      luckyColorHex: pickedColor.hex,
      luckyHour: pick(hours, 5)
    };
  }

  global.MYSTIC_ORACLE = {
    shuffleDeckControlled,
    analyzeTeaPhoto,
    buildTeaReading,
    askOracleChat,
    getCombinedCompatibility,
    generateZodiacHoroscope,
    generateSmartEncouragement,
    pickEncouragement,
    safetyCheck
  };
})(window);
