// On-device hand landmarks + palm-line image analysis.
// This is an experimental computer-vision reading, not a trained palm-line model.
(function (global) {
  const TASKS_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/vision_bundle.mjs';
  const WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm';
  const MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
  const LINE_INFO = {
    heart: { name: 'Đường tâm đạo', color: '#ff80bd', meaning: 'Trong nhân tướng học, đường này thường được dùng để chiêm nghiệm cách một người bộc lộ cảm xúc và xây dựng sự gắn kết.' },
    head: { name: 'Đường trí đạo', color: '#77d9ff', meaning: 'Đường này thường được diễn giải như một biểu tượng về cách suy nghĩ, học hỏi và cân nhắc lựa chọn.' },
    life: { name: 'Đường sinh đạo', color: '#a5f28f', meaning: 'Đường này thường được đọc như biểu tượng cho nhịp sống, sức bền và cách một người thích nghi với thay đổi; không dùng để suy đoán tuổi thọ hay sức khỏe.' },
    fate: { name: 'Đường định mệnh', color: '#ffd66e', meaning: 'Khi nhìn thấy rõ, đường này thường được dùng để suy ngẫm về định hướng công việc và những lựa chọn tạo nên hành trình cá nhân.' }
  };
  let sourceImage = null;
  let imageUrl = '';
  let landmarkerPromise = null;
  let initialized = false;
  let imageQualityIssues = [];

  const $ = id => document.getElementById(id);
  const showStatus = (message, kind = 'info') => {
    const el = $('palm-status');
    if (!el) return;
    const colors = {
      info: { icon: 'fa-circle-info', title: 'Đang xử lý ảnh' },
      warn: { icon: 'fa-triangle-exclamation', title: 'Chất lượng ảnh chưa tốt' },
      error: { icon: 'fa-circle-xmark', title: 'Chưa thể phân tích ảnh' },
      good: { icon: 'fa-circle-check', title: 'Đã nhận ảnh' }
    };
    const style = colors[kind] || colors.info;
    el.className = `palm-status-card palm-status-${colors[kind] ? kind : 'info'}`;
    el.replaceChildren();
    const icon = document.createElement('span');
    icon.className = 'palm-status-icon';
    icon.innerHTML = `<i class="fa-solid ${style.icon}" aria-hidden="true"></i>`;
    const body = document.createElement('div');
    body.className = 'palm-status-body';
    const title = document.createElement('div');
    title.className = 'palm-status-title';
    title.textContent = style.title;
    const detail = document.createElement('p');
    detail.className = 'palm-status-detail';
    detail.textContent = message;
    body.append(title, detail);
    el.append(icon, body);
  };

  function assessImageQuality(image, width, height) {
    const issues = [];
    if (Math.min(width, height) < 240 || Math.max(width, height) < 360) {
      issues.push('Ảnh có độ phân giải thấp; bàn tay có thể thiếu chi tiết để nhận diện.');
    }
    const probe = document.createElement('canvas');
    const scale = Math.min(1, 180 / Math.max(width, height));
    probe.width = Math.max(3, Math.round(width * scale));
    probe.height = Math.max(3, Math.round(height * scale));
    const ctx = probe.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(image, 0, 0, probe.width, probe.height);
    const { data } = ctx.getImageData(0, 0, probe.width, probe.height);
    const gray = new Uint8Array(probe.width * probe.height);
    let sum = 0, sumSq = 0, clipped = 0;
    for (let i = 0, p = 0; i < data.length; i += 4, p++) {
      const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
      gray[p] = lum; sum += lum; sumSq += lum * lum;
      if (lum > 250) clipped++;
    }
    const count = gray.length;
    const mean = sum / count;
    const contrast = Math.sqrt(Math.max(0, sumSq / count - mean * mean));
    let edgeEnergy = 0, edgeCount = 0;
    for (let y = 1; y < probe.height - 1; y += 2) {
      for (let x = 1; x < probe.width - 1; x += 2) {
        const i = y * probe.width + x;
        edgeEnergy += Math.abs(gray[i] - gray[i + 1]) + Math.abs(gray[i] - gray[i + probe.width]);
        edgeCount += 2;
      }
    }
    const sharpness = edgeCount ? edgeEnergy / edgeCount : 0;
    if (mean < 48 || (mean > 248 && clipped / count > 0.7)) issues.push('Ánh sáng quá tối hoặc bị cháy sáng, làm mờ các nếp tay.');
    if (contrast < 16) issues.push('Độ tương phản thấp, đường nét lòng bàn tay khó tách khỏi vùng da xung quanh.');
    if (sharpness < 3.2) issues.push('Ảnh có dấu hiệu mờ hoặc thiếu nét.');
    return issues;
  }

  function qualityWarning() {
    return `Chất lượng hình ảnh chưa tốt: ${imageQualityIssues.join(' ')} Hãy chụp gần hơn, giữ máy ổn định, đủ sáng và để trọn lòng bàn tay trong khung. Chức năng xem chỉ tay vẫn đang trong giai đoạn phát triển nên kết quả có thể thiếu hoặc chưa chính xác.`;
  }

  async function getLandmarker() {
    if (!landmarkerPromise) {
      landmarkerPromise = (async () => {
        const { FilesetResolver, HandLandmarker } = await import(TASKS_URL);
        const vision = await FilesetResolver.forVisionTasks(WASM_URL);
        return HandLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate: 'CPU' },
          runningMode: 'IMAGE', numHands: 2,
          minHandDetectionConfidence: 0.58,
          minHandPresenceConfidence: 0.55,
          minTrackingConfidence: 0.5
        });
      })().catch(error => { landmarkerPromise = null; throw error; });
    }
    return landmarkerPromise;
  }

  function loadImage(file) {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      showStatus('Hãy chọn ảnh JPG, PNG hoặc WebP của một lòng bàn tay.', 'warn');
      return;
    }
    if (file.size > 18 * 1024 * 1024) {
      showStatus('Ảnh hơi lớn. Hãy chọn ảnh dưới 18 MB để xử lý ổn định trên điện thoại.', 'warn');
      return;
    }
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    sourceImage = null;
    imageQualityIssues = [];
    $('palm-analyze-btn').disabled = true;
    showStatus('Đang mở ảnh trên thiết bị…', 'info');
    imageUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      sourceImage = img;
      const maxSide = 1100, sourceSide = Math.max(img.naturalWidth, img.naturalHeight);
      const scale = Math.min(3, maxSide / sourceSide);
      const canvas = $('palm-preview'), ctx = canvas.getContext('2d');
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      $('palm-preview-wrap').classList.remove('hidden');
      $('palm-analyze-btn').disabled = false;
      $('palm-clear-btn').classList.remove('hidden');
      $('palm-result').classList.add('hidden');
      imageQualityIssues = assessImageQuality(img, img.naturalWidth, img.naturalHeight);
      if (imageQualityIssues.length) showStatus(`${qualityWarning()} Bạn vẫn có thể thử nhận diện ảnh này.`, 'warn');
      else showStatus(`Ảnh ${canvas.width} × ${canvas.height} đã sẵn sàng. Nhấn “Nhận diện & luận giải” để bắt đầu; ảnh vẫn nằm trên thiết bị của bạn.`, 'good');
    };
    img.onerror = () => showStatus('Không mở được ảnh này. Hãy thử chọn ảnh khác.', 'error');
    img.src = imageUrl;
  }

  const mix = (a, b, t) => a + (b - a) * t;
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function palmPoint(landmarks, u, v) {
    const wrist = landmarks[0], index = landmarks[5], middle = landmarks[9], pinky = landmarks[17];
    const across = { x: index.x - pinky.x, y: index.y - pinky.y };
    const along = { x: middle.x - wrist.x, y: middle.y - wrist.y };
    return { x: wrist.x + across.x * (u - 0.5) + along.x * v, y: wrist.y + across.y * (u - 0.5) + along.y * v };
  }
  function getGray(canvas) {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const gray = new Float32Array(width * height);
    for (let i = 0, p = 0; i < data.length; i += 4, p++) gray[p] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    return { gray, width, height };
  }
  function sampleGray(src, x, y) {
    const px = Math.round(x * src.width), py = Math.round(y * src.height);
    if (px < 2 || py < 2 || px >= src.width - 2 || py >= src.height - 2) return 255;
    return src.gray[py * src.width + px];
  }
  function pointContrast(src, p, normal, widthPx) {
    const dx = normal.x * widthPx, dy = normal.y * widthPx;
    const center = sampleGray(src, p.x, p.y);
    const sides = (sampleGray(src, p.x + dx, p.y + dy) + sampleGray(src, p.x - dx, p.y - dy)) / 2;
    return Math.max(-15, Math.min(50, sides - center));
  }
  function traceCandidate(src, landmarks, pathFn, palmWidth, sampleCount = 56) {
    const points = [], values = [];
    const widthPx = palmWidth / Math.max(src.width, src.height);
    for (let i = 0; i <= sampleCount; i++) {
      const t = i / sampleCount, uv = pathFn(t);
      const du = 0.002, a = pathFn(Math.max(0, t - du)), b = pathFn(Math.min(1, t + du));
      const p = palmPoint(landmarks, uv.u, uv.v);
      const tangent = palmPoint(landmarks, b.u, b.v), prior = palmPoint(landmarks, a.u, a.v);
      const len = Math.hypot(tangent.x - prior.x, tangent.y - prior.y) || 1;
      const normal = { x: -(tangent.y - prior.y) / len, y: (tangent.x - prior.x) / len };
      let best = { score: -100, p };
      for (let shift = -2; shift <= 2; shift++) {
        const q = { x: p.x + normal.x * widthPx * shift * 0.65, y: p.y + normal.y * widthPx * shift * 0.65 };
        const score = pointContrast(src, q, normal, Math.max(2 / Math.max(src.width, src.height), widthPx * 0.065));
        if (score > best.score) best = { score, p: q };
      }
      points.push(best.p); values.push(best.score);
    }
    const sorted = [...values].sort((a, b) => a - b);
    const trimmed = sorted.slice(Math.floor(sorted.length * 0.15), Math.ceil(sorted.length * 0.85));
    const contrast = trimmed.reduce((sum, value) => sum + value, 0) / Math.max(1, trimmed.length);
    const coverage = values.filter(value => value > 4).length / values.length;
    return { points, contrast, coverage, confidence: Math.max(0, Math.min(0.96, (contrast - 2) / 18 * 0.55 + coverage * 0.55)) };
  }
  function findPalmLines(src, landmarks, canvas) {
    const palmWidth = dist(landmarks[5], landmarks[17]);
    const palmHeight = dist(landmarks[0], landmarks[9]);
    if (palmWidth < 24 || palmHeight < 32) return [];
    const curves = {
      heart: t => ({ u: mix(0.06, 0.94, t), v: 0.77 - 0.11 * Math.sin(Math.PI * t) - 0.02 * t }),
      head: t => ({ u: mix(0.08, 0.91, t), v: 0.58 - 0.025 * Math.sin(Math.PI * t) + 0.015 * t }),
      life: t => ({ u: 0.77 - 0.20 * Math.sin(Math.PI * t * 0.78), v: 0.88 - 0.70 * t }),
      fate: t => ({ u: 0.49 + 0.025 * Math.sin(Math.PI * t), v: 0.1 + 0.74 * t })
    };
    const ctx = canvas.getContext('2d');
    const output = [];
    Object.entries(curves).forEach(([key, curve]) => {
      const traced = traceCandidate(src, landmarks, curve, palmWidth);
      if (traced.confidence < 0.24 || traced.coverage < 0.36) return;
      const points = traced.points.filter(p => p.x >= 0.015 && p.x <= 0.985 && p.y >= 0.015 && p.y <= 0.985);
      if (points.length < 25) return;
      const info = LINE_INFO[key];
      ctx.save();
      ctx.strokeStyle = info.color;
      ctx.lineWidth = Math.max(2, canvas.width / 280);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha = 0.9;
      ctx.shadowColor = info.color; ctx.shadowBlur = 9;
      ctx.beginPath(); ctx.moveTo(points[0].x * canvas.width, points[0].y * canvas.height);
      points.slice(1).forEach(p => ctx.lineTo(p.x * canvas.width, p.y * canvas.height));
      ctx.stroke(); ctx.restore();
      let pathLength = 0;
      for (let i = 1; i < points.length; i++) pathLength += Math.hypot((points[i].x - points[i - 1].x) * canvas.width, (points[i].y - points[i - 1].y) * canvas.height);
      const chord = Math.hypot((points[points.length - 1].x - points[0].x) * canvas.width, (points[points.length - 1].y - points[0].y) * canvas.height);
      output.push({ key, ...info, confidence: traced.confidence, coverage: traced.coverage,
        straightness: chord / Math.max(1, pathLength), lengthRatio: pathLength / Math.max(1, palmWidth * canvas.width) });
    });
    return output;
  }
  function drawLandmarks(canvas, landmarks) {
    const ctx = canvas.getContext('2d');
    ctx.save(); ctx.fillStyle = '#fff3cf'; ctx.strokeStyle = 'rgba(25,12,38,.72)'; ctx.lineWidth = 2;
    landmarks.forEach((p, i) => {
      if (![0, 1, 2, 5, 9, 13, 17].includes(i)) return;
      ctx.beginPath(); ctx.arc(p.x * canvas.width, p.y * canvas.height, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  }
  function renderReading(lines, allFound) {
    const box = $('palm-result');
    const legend = lines.length ? lines.map(line => {
      let shapeNote = '';
      if (line.key === 'heart') shapeNote = line.straightness < 0.9
        ? 'Nét dò được có độ cong tương đối rõ; trong cách đọc biểu tượng, điều này thường gợi chủ đề bộc lộ cảm xúc và sự mềm mại trong kết nối.'
        : 'Nét dò được khá thẳng; cách đọc biểu tượng thường nhấn vào sự bình tĩnh, ranh giới rõ hoặc xu hướng thực tế trong kết nối.';
      else if (line.key === 'head') shapeNote = line.lengthRatio > 0.95
        ? 'Nét kéo dài qua phần lớn vùng lòng bàn tay; có thể dùng như gợi ý chiêm nghiệm về việc cân nhắc nhiều khía cạnh trước khi quyết định.'
        : 'Nét hiện rõ trên một đoạn ngắn hơn; hãy đối chiếu ảnh gốc và xem đây như lời nhắc chọn một trọng tâm suy nghĩ thay vì ôm quá nhiều việc.';
      else if (line.key === 'life') shapeNote = line.straightness < 0.88
        ? 'Nét có cung cong quanh vùng gốc ngón cái; trong nhân tướng học dân gian, cung này thường được liên hệ với nhịp sống và khả năng thích nghi, tuyệt đối không dùng để đoán tuổi thọ.'
        : 'Nét sinh đạo hiện khá thoáng hoặc ít cong; chỉ nên xem như một biểu tượng chiêm nghiệm về nhịp sống, không phải chỉ báo sức khỏe.';
      else shapeNote = line.coverage > 0.68
        ? 'Nét dọc hiện tương đối liền trong vùng dò được; có thể dùng để suy ngẫm về cảm giác định hướng và mức độ nhất quán với mục tiêu.'
        : 'Chỉ một phần nét dọc đủ tương phản để đánh dấu; chưa thể kết luận về độ liền mạch của đường này.';
      return `
      <article class="sub-panel rounded-2xl p-4 space-y-1.5">
        <div class="flex items-center justify-between gap-2"><h4 class="font-display font-bold text-base" style="color:${line.color}">${line.name}</h4><span class="text-[10px] rounded-full bg-white/5 px-2 py-1 text-purple-100/75">${Math.round(line.confidence * 100)}% rõ</span></div>
        <p class="text-xs leading-relaxed text-purple-100/85">${line.meaning}</p>
        <p class="text-xs leading-relaxed text-purple-100/75">${shapeNote}</p>
      </article>`).join('') : '<div class="sub-panel rounded-2xl p-4 text-sm leading-relaxed text-amber-100">Ảnh có bàn tay nhưng chưa thấy đường chỉ nào đủ rõ để đánh dấu. Hãy thử ảnh sáng và nét hơn, chụp vuông góc, lấy nét vào lòng bàn tay.</div>';
    box.innerHTML = `
      <div class="sub-panel rounded-2xl p-4 space-y-2">
        <h4 class="font-display font-bold text-gold-200">Kết quả nhận diện</h4>
        <p class="text-xs leading-relaxed text-purple-100/85">Đã xác định bàn tay qua các điểm khớp. Phần tô màu là vùng có nét tối tương phản với vùng da lân cận; số phần trăm biểu thị độ rõ của tín hiệu ảnh, không phải độ chính xác của lời luận giải.</p>
        <div class="flex flex-wrap gap-2 text-[10px]">${allFound.map(key => `<span class="rounded-full px-2.5 py-1 border" style="color:${LINE_INFO[key].color};border-color:${LINE_INFO[key].color}66">${LINE_INFO[key].name}</span>`).join('') || '<span class="text-purple-200/65">Chưa tìm thấy nét đủ rõ</span>'}</div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${legend}</div>
      <div class="rounded-2xl border border-amber-300/20 bg-amber-300/5 p-3 text-[11px] leading-relaxed text-amber-100/80">Đây là phần diễn giải biểu tượng theo nhân tướng học dân gian, không phải kết luận khoa học hay tư vấn y tế. Nhận diện chỉ tay từ ảnh còn thử nghiệm; ánh sáng, độ nét, góc chụp và nếp da có thể làm kết quả sai hoặc thiếu.</div>`;
    box.classList.remove('hidden');
  }
  async function analyze() {
    if (!sourceImage) return;
    const button = $('palm-analyze-btn'); button.disabled = true;
    $('palm-result').classList.add('hidden');
    const canvas = $('palm-preview'), ctx = canvas.getContext('2d');
    try {
      showStatus(imageQualityIssues.length ? `${qualityWarning()} Đang thử nhận diện ảnh…` : 'Đang tải mô hình nhận diện bàn tay để chạy trong trình duyệt. Lần đầu cần kết nối Internet; ảnh không được gửi lên máy chủ.', imageQualityIssues.length ? 'warn' : 'info');
      const landmarker = await getLandmarker();
      ctx.drawImage(sourceImage, 0, 0, canvas.width, canvas.height);
      showStatus('Đang tìm bàn tay và phân tích tương phản các nếp trên lòng bàn tay…', 'info');
      const result = landmarker.detect(canvas);
      if (!result.landmarks || result.landmarks.length === 0) {
        showStatus(imageQualityIssues.length ? qualityWarning() : 'Chưa nhận diện được bàn tay. Hãy đặt lòng bàn tay gần giữa ảnh, đủ sáng và không bị che. Chức năng vẫn đang trong giai đoạn phát triển; ảnh có bàn tay nhỏ hoặc thiếu nét có thể chưa nhận diện được.', 'warn');
        return;
      }
      if (result.landmarks.length > 1) {
        showStatus('Ảnh có nhiều hơn một bàn tay. Hãy chụp riêng một lòng bàn tay để kết quả dễ kiểm tra. Chức năng vẫn đang trong giai đoạn phát triển.', 'warn');
        return;
      }
      const landmarks = result.landmarks[0];
      const source = getGray(canvas);
      const lines = findPalmLines(source, landmarks, canvas);
      drawLandmarks(canvas, landmarks);
      renderReading(lines, lines.map(line => line.key));
      if (lines.length && !imageQualityIssues.length) showStatus(`Đã đánh dấu ${lines.length} đường có tín hiệu ảnh đủ rõ. Hãy đối chiếu với ảnh gốc; các đoạn không chắc đã được lược bỏ.`, 'good');
      else if (imageQualityIssues.length) showStatus(`${qualityWarning()} Đã đánh dấu ${lines.length} đường; hãy đối chiếu trực tiếp với ảnh gốc.`, 'warn');
      else showStatus('Đã nhận diện bàn tay nhưng chưa tìm thấy nếp nào đủ rõ để vẽ. Ảnh có thể thiếu nét hoặc tương phản; chức năng đang trong giai đoạn phát triển. Hãy thử chụp gần hơn, đủ sáng và vuông góc với lòng bàn tay.', 'warn');
    } catch (error) {
      console.error('Palm analysis failed', error);
      showStatus('Không tải được mô hình nhận diện. Kiểm tra kết nối Internet rồi thử lại. Ảnh chưa được gửi đi phân tích.', 'error');
    } finally {
      button.disabled = false;
    }
  }
  function clear() {
    sourceImage = null;
    imageQualityIssues = [];
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    imageUrl = '';
    const input = $('palm-image-input'); if (input) input.value = '';
    $('palm-preview-wrap').classList.add('hidden');
    $('palm-result').classList.add('hidden');
    $('palm-clear-btn').classList.add('hidden');
    $('palm-analyze-btn').disabled = true;
    $('palm-status').className = 'hidden';
  }
  function chooseAnother() {
    const input = $('palm-image-input');
    if (!input) return;
    input.value = '';
    input.click();
  }
  function init() {
    if (initialized) return;
    initialized = true;
  }
  global.PALM_READER = { init, loadImage, analyze, clear, chooseAnother };
})(window);
