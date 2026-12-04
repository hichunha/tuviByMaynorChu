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
    const finalLabel = finalScore >= 88 ? 'Cực kỳ hòa hợp' : finalScore >= 75 ? 'Rất hòa hợp' : finalScore >= 64 ? 'Cân bằng & Bù trừ' : 'Cần kiên nhẫn thấu hiểu';

    const p1Tag = `${zRes.z1.name}${b1 ? ` · Số chủ đạo ${b1.lifePath}` : ''}${n1 ? ` · Tên ${n1.destiny}` : ''}`;
    const p2Tag = `${zRes.z2.name}${b2 ? ` · Số chủ đạo ${b2.lifePath}` : ''}${n2 ? ` · Tên ${n2.destiny}` : ''}`;
    const sameEl = zRes.z1.element === zRes.z2.element;
    const sameQual = zRes.z1.quality === zRes.z2.quality;

    const synthesis = (b1 && b2)
      ? `Giữa ${zRes.z1.name} (${zRes.z1.element}) mang Số chủ đạo ${b1.lifePath} và ${zRes.z2.name} (${zRes.z2.element}) mang Số chủ đạo ${b2.lifePath} có một sợi dây kết nối khá thú vị với mức hòa hợp ${finalScore}%. ${sameEl ? 'Vì cùng chung nguyên tố nên hai bạn thường hiểu nhau rất nhanh, đôi khi chỉ qua một ánh nhìn hay một câu nói ngắn.' : `Sự gặp gỡ giữa ${zRes.z1.element} và ${zRes.z2.element} tạo ra sức hút tự nhiên: người này có điều mà người kia đang tìm kiếm.`} Khi đặt cạnh cặp số ${b1.lifePath} – ${b2.lifePath}, mối quan hệ sẽ sâu sắc nhất khi cả hai cho nhau không gian để là chính mình.`
      : `Ở góc độ Hoàng Đạo, ${zRes.z1.name} (${zRes.z1.element}) và ${zRes.z2.name} (${zRes.z2.element}) chạm mức ${zRes.score}%. Nếu bạn nhập thêm ngày sinh và họ tên của cả hai, Mèo sẽ ghép thêm Số Chủ Đạo và chỉ số Linh Hồn để bức tranh giữa hai người hiện lên sâu và sát thực tế hơn.`;

    const love = (b1 && b2)
      ? `Trong tình cảm, sự kết hợp giữa ${zRes.z1.name} – ${zRes.z2.name} và cặp Số chủ đạo ${b1.lifePath} – ${b2.lifePath}${soulScore ? ` (đồng điệu Linh hồn ${soulScore}%)` : ''} cho thấy: ${numScore >= 85 ? 'hai bạn dễ mang lại cho nhau cảm giác an toàn, tin tưởng và muốn đồng hành đường dài.' : 'cảm xúc dành cho nhau là thật, nhưng cách thể hiện đôi lúc lệch nhịp — chỉ cần nói thẳng điều mình cần thay vì giữ trong lòng, mọi nút thắt sẽ dịu xuống rất nhanh.'}`
      : `${sameEl ? 'Cùng nguyên tố giúp hai bạn dễ đồng điệu cảm xúc và chia sẻ những điều thầm kín một cách tự nhiên.' : `Khác biệt giữa ${zRes.z1.element} và ${zRes.z2.element} mang lại nét mới mẻ, hấp dẫn, miễn là cả hai kiên nhẫn lắng nghe nhịp cảm xúc của đối phương.`}`;

    const work = `Khi đồng hành trong công việc hay mục tiêu chung: ${sameQual ? `Cả hai đều có cá tính ${zRes.z1.quality.toLowerCase()} và chủ kiến rõ ràng, nên nếu chia rõ phần việc từ đầu thì tiến độ sẽ rất bứt phá.` : `Một người giữ nhịp ${zRes.z1.quality.toLowerCase()} (${zRes.z1.name}), người kia bổ sung nét ${zRes.z2.quality.toLowerCase()} (${zRes.z2.name}) — cặp bài này rất dễ hỗ trợ nhau lấp chỗ trống.`}${n1 && n2 ? ` Tần số tên ${n1.destiny} & ${n2.destiny} cũng gợi ý hai bạn hợp tác hiệu quả nhất khi trao đổi thẳng thắn nhưng nhẹ nhàng.` : ''}`;

    const advice = finalScore >= 82
      ? 'Nền tảng Hoàng Đạo và Thần Số Học đang nâng đỡ hai bạn rất tốt. Đừng quên dành cho nhau những cuộc trò chuyện không vội vã và giữ thói quen trân trọng những điều nhỏ bé hằng ngày.'
      : 'Khác biệt không phải là rào cản, mà là nơi hai bạn học cách thấu hiểu nhau sâu hơn. Lúc căng thẳng, hãy chậm lại một nhịp, đặt mình vào góc nhìn của đối phương trước khi phản hồi.';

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

  const ENCOURAGEMENT_POOL = [
    'Mỗi giai đoạn chững lại đều có lý do dịu dàng của riêng nó: đó là lúc vũ trụ giữ bạn lại một nhịp để tránh những bước đi vội vàng chưa thật sự dành cho bạn.',
    'Hôm nay không cần phải hoàn hảo hay giải quyết hết mọi chuyện cùng lúc. Chỉ cần bạn giữ cho mình một khoảng thở bình yên và làm trọn vẹn một việc nhỏ thôi là đã rất đáng quý rồi.',
    'Những lá bài hay con số thử thách không mang ý nghĩa bi quan — chúng chỉ giống như tấm bản đồ báo trước đoạn đường nhiều sỏi đá để bạn đi chậm lại, vững vàng hơn.',
    'Đừng quá khắt khe với bản thân nếu mọi thứ chưa diễn ra nhanh như kỳ vọng. Có những hạt mầm cần thêm thời gian âm thầm dưới lòng đất trước khi vươn lên đón nắng.',
    'Bạn đã đi qua nhiều ngày khó khăn trước đây rồi, và lần này cũng vậy. Hãy tin vào sức bền âm thầm bên trong mình — mọi nút thắt rồi sẽ có cách tháo gỡ.',
    'Khi tâm trí mệt mỏi, câu trả lời tốt nhất đôi khi không nằm ở việc cố nghĩ thêm, mà là cho phép bản thân nghỉ ngơi một chút, uống một ly nước ấm và ngủ đủ giấc.',
    'Sự nhạy cảm và trăn trở của bạn cho thấy bạn thật sự quan tâm đến cuộc sống của mình. Hãy biến sự lo âu ấy thành một bước chuẩn bị nhẹ nhàng thay vì áp lực nhé.',
    'Không có cơn mưa nào kéo dài mãi mãi. Sau những ngày trời nhiều mây, sự sáng rõ và bình an sẽ quay trở lại đúng lúc bạn cần nhất.',
    'Hãy đối xử với chính mình như cách bạn vẫn dịu dàng an ủi một người bạn thân đang mệt. Bạn xứng đáng được lắng nghe và bao dung ngay cả trong những ngày chưa suôn sẻ.',
    'Mọi sự chậm lại hôm nay có thể đang bảo vệ bạn khỏi một lựa chọn chưa phù hợp. Cứ bình tĩnh quan sát thêm một nhịp, cánh cửa đúng sẽ tự mở khi bạn sẵn sàng.',
    'Thành công không phải lúc nào cũng là tiến thật nhanh về phía trước; đôi khi đó là biết dừng lại đúng lúc để giữ trọn năng lượng và niềm tin cho chặng đường dài.',
    'Dù hôm nay có vài điều chưa như ý, vẫn luôn có ít nhất một điều nhỏ bé đang âm thầm nâng đỡ bạn. Hãy trân trọng từng bước tiến nhỏ của chính mình nhé.'
  ];

  function pickEncouragement(seedStr) {
    let h = 2166136261;
    const s = String(seedStr || Date.now());
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ENCOURAGEMENT_POOL[(h >>> 0) % ENCOURAGEMENT_POOL.length];
  }

  function generateZodiacHoroscope({ signId, period = 'today', refreshNonce = 0 }) {
    const KB = global.MYSTIC_KB;
    const signs = KB.ZODIAC_SIGNS;
    const sign = signs.find(z => z.id === signId) || signs[0];
    const now = new Date();
    const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    const hr = now.getHours(), min = now.getMinutes();
    const weekdays = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
    const weekday = weekdays[now.getDay()];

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
    const weekNum = Math.ceil((((now - startOfYear) / 86400000) + startOfYear.getDay() + 1) / 7);
    const timeKey = period === 'month' ? `${y}-${m}` : period === 'week' ? `${y}-W${weekNum}` : `${y}-${m}-${d}-${chiIdx}`;
    const periodLabel = period === 'month'
      ? `Tháng ${String(m).padStart(2, '0')}/${y}`
      : period === 'week'
        ? `Tuần ${weekNum} (${weekday}, ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')})`
        : `${weekday}, ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y} • ${timeStr} (${curChiHour.name})`;

    const seedStr = `${sign.id}|${timeKey}|${refreshNonce}`;
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h = h >>> 0;
    const pick = (arr, salt) => arr[(h + salt * 7919) % arr.length];

    const openings = {
      today: [
        `Vào ${timeOfDay} ${weekday} (${timeStr}, ${curChiHour.name} hành ${curChiHour.el}), ${sign.name} có xu hướng quan sát kỹ và cân nhắc thận trọng hơn. Nếu bạn còn chần chừ trước kế hoạch đã ấp ủ vài ngày trước, đừng quá lo — chỉ cần tin vào trực giác và bước từng bước chắc chắn.`,
        `Tại thời điểm ${timeStr} hôm nay (${weekday} ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}), năng lượng từ ${sign.ruler} kết hợp cùng ${curChiHour.name} mang lại cho ${sign.name} sự sáng rõ về cảm nhận. Những chi tiết nhỏ trong ${timeOfDay} này có thể chứa manh mối giúp bạn tháo gỡ băn khoăn kéo dài.`,
        `Hôm nay (${weekday}, ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}) lúc ${timeStr} (${curChiHour.name}), nhịp năng lượng khuyên ${sign.name} giữ sự điềm tĩnh giữa nhiều luồng thông tin. Khi không chạy theo sự vội vã bên ngoài, cuối ngày bạn rất dễ đón tin vui về tài chính hoặc công việc.`
      ],
      week: [
        `Tuần này mở ra một nhịp chuyển nhẹ nhàng nhưng rõ nét cho ${sign.name}. Nửa đầu tuần thích hợp để sắp xếp lại ưu tiên và hoàn tất việc còn dang dở; từ giữa tuần trở đi, các cuộc trò chuyện quan trọng sẽ trở nên suôn sẻ hơn.`,
        `Trong tuần này, điểm mạnh ${sign.quality.toLowerCase()} của ${sign.name} được kích hoạt mạnh mẽ. Hãy dành năng lượng cho một mục tiêu trọng tâm thay vì dàn trải quá nhiều hướng cùng lúc.`,
        `Tuần mới mang đến cơ hội để ${sign.name} nhìn lại các mối quan hệ xung quanh và điều chỉnh nhịp làm việc. Sự kiên nhẫn và cởi mở sẽ giúp bạn nhận được sự hỗ trợ bất ngờ.`
      ],
      month: [
        `Tháng ${String(m).padStart(2, '0')} là giai đoạn ${sign.name} dần định hình lại hướng đi dài hạn dưới sự dẫn dắt của ${sign.ruler}. Những nỗ lực âm thầm trước đó bắt đầu cho thấy tín hiệu phản hồi tích cực.`,
        `Bước sang tháng mới, dòng năng lượng nguyên tố ${sign.element} giúp ${sign.name} lấy lại sự tự tin và cảm hứng sáng tạo. Đây là lúc phù hợp để mở rộng kết nối và thử một hướng tiếp cận mới mẻ hơn.`,
        `Trong tháng này, bài học lớn nhất của ${sign.name} là cân bằng giữa kỳ vọng cá nhân và thực tế. Khi bạn giữ được sự linh hoạt và biết nói "không" đúng lúc, mọi kế hoạch sẽ vận hành nhẹ nhàng hơn hẳn.`
      ]
    };

    const pText = period === 'month' ? 'tháng này' : period === 'week' ? 'tuần này' : 'hôm nay';
    const lovePool = [
      `${sign.love} Trong ${pText}, bạn có thể gặp được người đồng điệu hoặc có cuộc trò chuyện chạm sâu vào cảm xúc tại một không gian quen mà ít ngờ tới.`,
      `Chuyện tình cảm cần sự lắng nghe dịu dàng hơn là cố chứng minh ai đúng ai sai. Nếu đang độc thân, việc tham gia một nhóm sở thích chung hoặc mở lòng chia sẻ chân thành sẽ giúp kết nối tự nhiên nảy nở.`,
      `Với người đang trong mối quan hệ, một cử chỉ quan tâm nhỏ nhưng đúng lúc sẽ giá trị hơn ngàn lời giải thích. Hãy nói rõ điều bạn mong muốn thay vì để đối phương tự đoán nhé.`
    ];

    const careerPool = [
      `${sign.career} Không phải ai cũng nhìn nhận mọi việc theo cách của bạn, nên thay vì thúc ép người khác theo kịp tốc độ của mình, hãy cởi mở lắng nghe góc nhìn mới — bạn sẽ tìm thấy giải pháp thông minh hơn.`,
      `Trong công việc và học tập, sự tập trung vào chi tiết sẽ giúp ${sign.name} ghi điểm rõ rệt. Nếu có đề xuất hoặc kế hoạch tài chính, hãy kiểm tra lại số liệu một lượt trước khi chốt.`,
      `Cơ hội hợp tác đang mở ra, đặc biệt khi bạn biết tận dụng thế mạnh giao tiếp và giữ chữ tín. Cuối ${period === 'month' ? 'tháng' : period === 'week' ? 'tuần' : 'ngày'} có tín hiệu tích cực về tiến độ hoặc thu nhập.`
    ];

    const charmStars = 3 + (h % 3); // 3..5
    const moodStars = 2 + ((h >>> 3) % 4); // 2..5
    const successStars = 3 + ((h >>> 6) % 3); // 3..5

    const sameOrSupport = signs.filter(z => z.id !== sign.id && (z.elementKey === sign.elementKey || KB.getZodiacCompatibility(sign.id, z.id).score >= 85));
    const match1 = sameOrSupport[(h >>> 2) % sameOrSupport.length] || signs[0];
    const match2 = sameOrSupport[((h >>> 5) + 1) % sameOrSupport.length] || signs[1];
    const colors = ['Vàng ánh kim', 'Tím thạch anh', 'Xanh ngọc lam', 'Trắng ngà', 'Hồng phấn', 'Xanh sapphire'];
    const hours = ['08:00 - 10:00', '10:30 - 12:00', '14:00 - 16:00', '19:00 - 21:00'];

    const isLowDay = moodStars <= 2 || (charmStars + successStars <= 6);

    return {
      sign,
      period,
      periodLabel,
      updatedAt: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      overview: pick(openings[period] || openings.today, 1),
      love: pick(lovePool, 2),
      career: pick(careerPool, 3),
      encouragement: isLowDay ? pickEncouragement(`${seedStr}|horo`) : '',
      ratings: {
        charm: charmStars,
        mood: moodStars,
        success: successStars
      },
      matches: [match1, match2].filter((v, idx, arr) => v && arr.findIndex(x => x.id === v.id) === idx),
      luckyNumber: 1 + (h % 9),
      luckyColor: pick(colors, 4),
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
    pickEncouragement,
    safetyCheck
  };
})(window);
