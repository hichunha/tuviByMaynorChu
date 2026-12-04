// ============================================================================
// MYSTIC CAT KNOWLEDGE BASE (js/kb.js)
// Grounded Tarot (78), Tea Leaf (30), Zodiac (12), Spreads & Safety Rules
// ============================================================================
(function (global) {
  const CAN = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'];
  const CHI = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'];
  const NAP_AM = {
    'Giáp Tý': ['Hải Trung Kim', 'Kim'], 'Ất Sửu': ['Hải Trung Kim', 'Kim'],
    'Bính Dần': ['Lư Trung Hỏa', 'Hỏa'], 'Đinh Mão': ['Lư Trung Hỏa', 'Hỏa'],
    'Mậu Thìn': ['Đại Lâm Mộc', 'Mộc'], 'Kỷ Tỵ': ['Đại Lâm Mộc', 'Mộc'],
    'Canh Ngọ': ['Lộ Bàng Thổ', 'Thổ'], 'Tân Mùi': ['Lộ Bàng Thổ', 'Thổ'],
    'Nhâm Thân': ['Kiếm Phong Kim', 'Kim'], 'Quý Dậu': ['Kiếm Phong Kim', 'Kim'],
    'Giáp Tuất': ['Sơn Đầu Hỏa', 'Hỏa'], 'Ất Hợi': ['Sơn Đầu Hỏa', 'Hỏa'],
    'Bính Tý': ['Giản Hạ Thủy', 'Thủy'], 'Đinh Sửu': ['Giản Hạ Thủy', 'Thủy'],
    'Mậu Dần': ['Thành Đầu Thổ', 'Thổ'], 'Kỷ Mão': ['Thành Đầu Thổ', 'Thổ'],
    'Canh Thìn': ['Bạch Lạp Kim', 'Kim'], 'Tân Tỵ': ['Bạch Lạp Kim', 'Kim'],
    'Nhâm Ngọ': ['Dương Liễu Mộc', 'Mộc'], 'Quý Mùi': ['Dương Liễu Mộc', 'Mộc'],
    'Giáp Thân': ['Tuyền Trung Thủy', 'Thủy'], 'Ất Dậu': ['Tuyền Trung Thủy', 'Thủy'],
    'Bính Tuất': ['Ốc Thượng Thổ', 'Thổ'], 'Đinh Hợi': ['Ốc Thượng Thổ', 'Thổ'],
    'Mậu Tý': ['Tích Lịch Hỏa', 'Hỏa'], 'Kỷ Sửu': ['Tích Lịch Hỏa', 'Hỏa'],
    'Canh Dần': ['Tùng Bách Mộc', 'Mộc'], 'Tân Mão': ['Tùng Bách Mộc', 'Mộc'],
    'Nhâm Thìn': ['Trường Lưu Thủy', 'Thủy'], 'Quý Tỵ': ['Trường Lưu Thủy', 'Thủy'],
    'Giáp Ngọ': ['Sa Trung Kim', 'Kim'], 'Ất Mùi': ['Sa Trung Kim', 'Kim'],
    'Bính Thân': ['Sơn Hạ Hỏa', 'Hỏa'], 'Đinh Dậu': ['Sơn Hạ Hỏa', 'Hỏa'],
    'Mậu Tuất': ['Bình Địa Mộc', 'Mộc'], 'Kỷ Hợi': ['Bình Địa Mộc', 'Mộc'],
    'Canh Tý': ['Bích Thượng Thổ', 'Thổ'], 'Tân Sửu': ['Bích Thượng Thổ', 'Thổ'],
    'Nhâm Dần': ['Kim Bạch Kim', 'Kim'], 'Quý Mão': ['Kim Bạch Kim', 'Kim'],
    'Giáp Thìn': ['Phú Đăng Hỏa', 'Hỏa'], 'Ất Tỵ': ['Phú Đăng Hỏa', 'Hỏa'],
    'Bính Ngọ': ['Thiên Hà Thủy', 'Thủy'], 'Đinh Mùi': ['Thiên Hà Thủy', 'Thủy'],
    'Mậu Thân': ['Đại Trạch Thổ', 'Thổ'], 'Kỷ Dậu': ['Đại Trạch Thổ', 'Thổ'],
    'Canh Tuất': ['Thoa Xuyến Kim', 'Kim'], 'Tân Hợi': ['Thoa Xuyến Kim', 'Kim'],
    'Nhâm Tý': ['Tang Đố Mộc', 'Mộc'], 'Quý Sửu': ['Tang Đố Mộc', 'Mộc'],
    'Giáp Dần': ['Đại Khê Thủy', 'Thủy'], 'Ất Mão': ['Đại Khê Thủy', 'Thủy'],
    'Bính Thìn': ['Sa Trung Thổ', 'Thổ'], 'Đinh Tỵ': ['Sa Trung Thổ', 'Thổ'],
    'Mậu Ngọ': ['Thiên Thượng Hỏa', 'Hỏa'], 'Kỷ Mùi': ['Thiên Thượng Hỏa', 'Hỏa'],
    'Canh Thân': ['Thạch Lựu Mộc', 'Mộc'], 'Tân Dậu': ['Thạch Lựu Mộc', 'Mộc'],
    'Nhâm Tuất': ['Đại Hải Thủy', 'Thủy'], 'Quý Hợi': ['Đại Hải Thủy', 'Thủy']
  };
  const SINH = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
  const KHAC = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };
  const TAM_HOP = [['Thân', 'Tý', 'Thìn'], ['Dần', 'Ngọ', 'Tuất'], ['Hợi', 'Mão', 'Mùi'], ['Tỵ', 'Dậu', 'Sửu']];
  const LUC_XUNG = { Tý: 'Ngọ', Ngọ: 'Tý', Sửu: 'Mùi', Mùi: 'Sửu', Dần: 'Thân', Thân: 'Dần', Mão: 'Dậu', Dậu: 'Mão', Thìn: 'Tuất', Tuất: 'Thìn', Tỵ: 'Hợi', Hợi: 'Tỵ' };
  const LIFE_PATH = {
    1: 'Tiên phong, độc lập & bản lĩnh dẫn đầu', 2: 'Nhạy cảm, hòa giải & trực giác sâu sắc',
    3: 'Sáng tạo, giao tiếp & lan tỏa niềm vui', 4: 'Kỷ luật, thực tế & xây dựng nền móng vững',
    5: 'Tự do, linh hoạt & trải nghiệm mới mẻ', 6: 'Trách nhiệm, yêu thương & chữa lành gia đạo',
    7: 'Chiêm nghiệm, trí tuệ & tìm kiếm chân lý', 8: 'Điều hành, tài chính & thành tựu vật chất',
    9: 'Nhân ái, bao dung & hoàn thiện tâm thức', 11: 'Bậc thầy trực giác & truyền cảm hứng',
    22: 'Kiến trúc sư đại tài biến ước mơ thành thật', 33: 'Trái tim từ bi & phụng sự cộng đồng'
  };

  const MAJOR_RAW = [
    ['0', 'The Fool', 'Kẻ Khờ Mộng Mơ', 'Mộc', 'Khí / Khởi Đầu Tự Do', 'Khởi đầu mới tinh khôi, niềm tin vào hành trình phía trước, bước nhảy dũng cảm', 'Liều lĩnh thiếu cân nhắc, chần chừ trước cơ hội mới, sợ thay đổi'],
    ['I', 'The Magician', 'Nhà Ảo Thuật', 'Kim', 'Khí / Ý Chí & Sáng Tạo', 'Tập trung ý chí biến ý tưởng thành hiện thực, đầy đủ công cụ và năng lực', 'Thao túng, thiếu tự tin vào năng lực bản thân, kế hoạch chưa rõ ràng'],
    ['II', 'The High Priestess', 'Nữ Tư Tế Tối Cao', 'Thủy', 'Nước / Trực Giác & Bí Ẩn', 'Trực giác nhạy bén, tri thức ẩn giấu, sự tĩnh lặng để lắng nghe tiếng nói bên trong', 'Bỏ qua linh cảm, giữ bí mật gây hiểu lầm, cảm xúc bị kìm nén'],
    ['III', 'The Empress', 'Nữ Hoàng Trù Phú', 'Mộc', 'Đất / Nuôi Dưỡng & Sáng Tạo', 'Sự trù phú, dịu dàng, chăm sóc bản thân, sáng tạo nảy nở và tình yêu ấm áp', 'Phụ thuộc cảm xúc, bỏ quên nhu cầu cá nhân, sáng tạo tạm chững'],
    ['IV', 'The Emperor', 'Hoàng Đế Uy Nghi', 'Hỏa', 'Lửa / Trật Tự & Kỷ Luật', 'Cấu trúc vững chắc, quyền tự chủ, bảo vệ ranh giới và tầm nhìn lãnh đạo', 'Cứng nhắc kiểm soát, bảo thủ hoặc thiếu kỷ luật trong hành động'],
    ['V', 'The Hierophant', 'Giáo Hoàng Truyền Thống', 'Thổ', 'Đất / Tri Thức & Giá Trị', 'Học hỏi từ người thầy, tôn trọng nguyên tắc, cam kết bền vững và giá trị cốt lõi', 'Phá vỡ khuôn mẫu cũ, nghi ngờ giáo điều, tìm con đường riêng'],
    ['VI', 'The Lovers', 'Tình Nhân', 'Kim', 'Khí / Hòa Hợp & Lựa Chọn', 'Tình yêu sâu sắc, sự đồng điệu tâm hồn, lựa chọn xuất phát từ trái tim chân thành', 'Mất cân bằng trong quan hệ, do dự trước ngã rẽ, xung đột giá trị cá nhân'],
    ['VII', 'The Chariot', 'Cỗ Xe Chiến Thắng', 'Thủy', 'Nước / Ý Chí & Tiến Bước', 'Chiến thắng nhờ quyết tâm cao độ, làm chủ cảm xúc đối nghịch, tiến lên mạnh mẽ', 'Mất phương hướng, nóng vội mất kiểm soát, bị phân tán năng lượng'],
    ['VIII', 'Strength', 'Sức Mạnh Nội Tâm', 'Hỏa', 'Lửa / Lòng Dũng Cảm & Dịu Dàng', 'Bản lĩnh kiên cường, chế ngự bản năng bằng lòng bao dung, sự bền bỉ thầm lặng', 'Tự ti, dễ nổi nóng, kiệt sức vì gồng mình quá lâu'],
    ['IX', 'The Hermit', 'Ẩn Sĩ', 'Thổ', 'Đất / Chiêm Nghiệm & Soi Sáng', 'Quay vào nội tâm tìm chân lý, sự tĩnh tâm cần thiết, ánh sáng trí tuệ dẫn đường', 'Cô lập bản thân quá mức, thu mình trốn tránh thực tại, cảm giác cô đơn'],
    ['X', 'Wheel of Fortune', 'Bánh Xe Số Phận', 'Hỏa', 'Lửa / Chu Kỳ & Bước Ngoặt', 'Bước ngoặt may mắn, vận hội xoay chiều tích cực, nắm bắt thời cơ của vũ trụ', 'Chậm trễ ngoài ý muốn, kháng cự sự thay đổi, chu kỳ thử thách tạm thời'],
    ['XI', 'Justice', 'Công Lý', 'Kim', 'Khí / Công Bằng & Nhân Quả', 'Sự thật sáng tỏ, quyết định công minh, luật nhân quả vận hành rõ ràng', 'Thiếu khách quan, né tránh trách nhiệm, trì hoãn phán quyết quan trọng'],
    ['XII', 'The Hanged Man', 'Người Treo Ngược', 'Thủy', 'Nước / Buông Bỏ & Góc Nhìn Mới', 'Tạm dừng để nhìn nhận đa chiều, chấp nhận hy sinh nhỏ để đạt giác ngộ lớn', 'Bế tắc vì cố chấp, trì hoãn vô ích, chưa sẵn sàng buông bỏ cái cũ'],
    ['XIII', 'Death', 'Sự Chuyển Hóa', 'Thủy', 'Nước / Kết Thúc & Tái Sinh', 'Khép lại một chương cũ hoàn toàn để mở ra bình minh tái sinh mạnh mẽ', 'Bám víu quá khứ, sợ hãi thay đổi khiến quá trình chuyển hóa kéo dài'],
    ['XIV', 'Temperance', 'Sự Chừng Mực', 'Hỏa', 'Lửa / Cân Bằng & Chữa Lành', 'Hài hòa tuyệt vời, kiên nhẫn dung hòa các thái cực, dòng chảy chữa lành êm dịu', 'Mất cân bằng nhịp sống, thiếu kiên nhẫn, cực đoan trong phản ứng'],
    ['XV', 'The Devil', 'Ác Quỷ Ràng Buộc', 'Thổ', 'Đất / Dục Vọng & Xiềng Xích Tâm Lý', 'Nhận diện nỗi sợ, thói quen hoặc mối ràng buộc đang kìm hãm tự do của bạn', 'Giải thoát khỏi xiềng xích tinh thần, thức tỉnh và lấy lại quyền làm chủ'],
    ['XVI', 'The Tower', 'Tòa Tháp Sụp Đổ', 'Hỏa', 'Lửa / Đột Biến & Thức Tỉnh', 'Biến cố bất ngờ phá vỡ nền móng giả tạo để xây dựng lại sự thật vững bền', 'Trì hoãn sự thay đổi tất yếu, lo sợ khủng hoảng hoặc đang phục hồi sau cú sốc'],
    ['XVII', 'The Star', 'Ngôi Sao Hy Vọng', 'Kim', 'Khí / Niềm Tin & Cảm Hứng', 'Hy vọng bừng sáng sau giông bão, bình an nội tâm, nguồn cảm hứng thanh khiết', 'Nghi ngờ bản thân, tạm thời mất niềm tin, cần chăm sóc lại tinh thần'],
    ['XVIII', 'The Moon', 'Ánh Trăng Ảo Ảnh', 'Thủy', 'Nước / Tiềm Thức & Mơ Hồ', 'Những điều ẩn giấu trong tiềm thức, trực giác sâu sắc giữa màn sương mơ hồ', 'Sương mù dần tan, giải tỏa nỗi sợ vô hình, nhìn thấu sự thật ẩn khuất'],
    ['XIX', 'The Sun', 'Mặt Trời Rực Rỡ', 'Hỏa', 'Lửa / Thành Công & Niềm Vui', 'Thành công rực rỡ, năng lượng tích cực tràn đầy, mọi việc sáng tỏ hanh thông', 'Niềm vui tạm thời bị che khuất, kỳ vọng hơi cao hoặc cần thêm kiên nhẫn'],
    ['XX', 'Judgement', 'Sự Phán Xét & Thức Tỉnh', 'Hỏa', 'Lửa / Tiếng Gọi Tâm Thức', 'Tiếng gọi thức tỉnh, tổng kết bài học quá khứ để bước sang tầm cao mới', 'Tự phán xét bản thân khắt khe, chần chừ trước tiếng gọi thay đổi'],
    ['XXI', 'The World', 'Thế Giới Viên Mãn', 'Thổ', 'Đất / Hoàn Thành & Trọn Vẹn', 'Hoàn thành viên mãn một chu kỳ lớn, thành tựu trọn vẹn và hòa hợp với vũ trụ', 'Còn thiếu một mảnh ghép nhỏ để khép lại hành trình, cần hoàn tất việc dang dở']
  ];
  const MAJOR_ARCANA = MAJOR_RAW.map((r, i) => ({
    id: 'maj_' + i, idx: i, num: r[0], name: r[1], vi: r[2],
    category: 'major', suitVi: 'Ẩn Chính', element: r[3], elementFull: r[4], up: r[5], rev: r[6]
  }));

  const SUIT_CONFIG = [
    { key: 'wands', name: 'Wands', vi: 'Gậy', suitVi: 'Bộ Gậy (Hỏa)', element: 'Hỏa', elementFull: 'Hành Hỏa • Đam Mê & Hành Động', ranks: [
      ['Ace', 'Ace of Wands', 'Át Gậy', 'Tia lửa sáng tạo bùng nổ, khởi đầu đầy nhiệt huyết và cảm hứng mới', 'Trì hoãn ý tưởng, thiếu động lực khởi động hoặc năng lượng bị phân tán'],
      ['II', 'Two of Wands', '2 Gậy', 'Hoạch định tầm nhìn dài hạn, đứng trước ngưỡng cửa mở rộng chân trời mới', 'Ngần ngại rời vùng an toàn, thiếu kế hoạch cụ thể cho tương lai'],
      ['III', 'Three of Wands', '3 Gậy', 'Những nỗ lực đầu tiên bắt đầu đơm hoa, mở rộng hợp tác và tầm nhìn xa', 'Chậm trễ tiến độ, kỳ vọng chưa khớp thực tế cần điều chỉnh chiến lược'],
      ['IV', 'Four of Wands', '4 Gậy', 'Ăn mừng thành quả, nền tảng vững vàng, niềm vui sum họp và ổn định', 'Thiếu sự gắn kết nội bộ, niềm vui chưa trọn vẹn hoặc trì hoãn lễ kỷ niệm'],
      ['V', 'Five of Wands', '5 Gậy', 'Cạnh tranh sôi nổi, va chạm quan điểm giúp mài giũa năng lực', 'Tránh né xung đột cần thiết hoặc căng thẳng nội bộ dần được hóa giải'],
      ['VI', 'Six of Wands', '6 Gậy', 'Chiến thắng vẻ vang, được công nhận xứng đáng và sự tự tin tỏa sáng', 'Thiếu sự ghi nhận từ bên ngoài, tự mãn hoặc lo lắng về vị thế'],
      ['VII', 'Seven of Wands', '7 Gậy', 'Kiên cường bảo vệ lập trường, giữ vững vị thế trước thử thách', 'Cảm thấy quá tải, phòng thủ thái quá hoặc dễ nhượng bộ trước áp lực'],
      ['VIII', 'Eight of Wands', '8 Gậy', 'Tin tức đến nhanh chóng, tiến triển thần tốc và dòng chảy thuận lợi', 'Trì hoãn giao tiếp, vội vàng hấp tấp dễ gây hiểu lầm'],
      ['IX', 'Nine of Wands', '9 Gậy', 'Bền bỉ kiên trì ở chặng cuối dù đã trải qua nhiều thử thách', 'Kiệt sức, cảnh giác quá mức, cần nghỉ ngơi để phục hồi sinh lực'],
      ['X', 'Ten of Wands', '10 Gậy', 'Gánh vác trách nhiệm nặng nề khi sắp chạm đích thành công', 'Học cách buông bớt gánh nặng, san sẻ công việc thay vì ôm đồm'],
      ['Page', 'Page of Wands', 'Tiểu Đồng Gậy', 'Tin vui khởi đầu, tinh thần khám phá háo hức và ý tưởng tươi mới', 'Thiếu kiên nhẫn, bốc đồng trong lời nói hoặc kế hoạch chưa chín muồi'],
      ['Knight', 'Knight of Wands', 'Kỵ Sĩ Gậy', 'Hành động táo bạo, nhiệt huyết cuồng nhiệt và tinh thần tiên phong', 'Nóng nảy, thiếu kiên định, dễ bỏ dở giữa chừng khi hết hứng thú'],
      ['Queen', 'Queen of Wands', 'Hoàng Hậu Gậy', 'Tự tin lôi cuốn, ấm áp độc lập và khả năng truyền cảm hứng mạnh mẽ', 'Ghen tuông, nóng tính hoặc tạm thời đánh mất sự tự tin vốn có'],
      ['King', 'King of Wands', 'Quốc Vương Gậy', 'Tầm nhìn lãnh đạo xuất sắc, bản lĩnh tiên phong và quyết đoán', 'Độc đoán, thiếu kiên nhẫn với người khác hoặc áp đặt ý chí']
    ] },
    { key: 'cups', name: 'Cups', vi: 'Cốc', suitVi: 'Bộ Cốc (Thủy)', element: 'Thủy', elementFull: 'Hành Thủy • Cảm Xúc & Nhân Duyên', ranks: [
      ['Ace', 'Ace of Cups', 'Át Cốc', 'Khởi đầu tình cảm thuần khiết, trái tim rộng mở và trực giác dạt dào', 'Kìm nén cảm xúc, tự khép lòng hoặc cần tự yêu thương bản thân trước'],
      ['II', 'Two of Cups', '2 Cốc', 'Sự kết nối tri kỷ, hòa hợp đôi lứa và cam kết chân thành bình đẳng', 'Mất kết nối trong giao tiếp, hiểu lầm nhỏ cần lắng nghe thấu cảm'],
      ['III', 'Three of Cups', '3 Cốc', 'Niềm vui hội ngộ, tình bạn chân thành và sự sẻ chia ấm áp', 'Cảm giác lạc lõng trong tập thể hoặc cần ranh giới rõ ràng trong quan hệ'],
      ['IV', 'Four of Cups', '4 Cốc', 'Trầm tư nội tâm, tạm thời thờ ơ với cơ hội mới đang được trao tới', 'Thức tỉnh khỏi sự chán nản, sẵn sàng mở lòng đón nhận cơ hội mới'],
      ['V', 'Five of Cups', '5 Cốc', 'Tiếc nuối điều đã qua mà chưa nhìn thấy những giá trị vẫn còn bên cạnh', 'Chấp nhận chữa lành, buông bỏ nỗi buồn cũ để hướng về phía trước'],
      ['VI', 'Six of Cups', '6 Cốc', 'Ký ức đẹp đẽ, sự chân thành hồn nhiên hoặc tái ngộ người xưa', 'Sống quá nhiều trong hoài niệm, cần trở về với thực tại hiện hữu'],
      ['VII', 'Seven of Cups', '7 Cốc', 'Nhiều lựa chọn và mơ mộng phong phú, cần tỉnh táo phân biệt thực ảo', 'Sáng suốt gạt bỏ ảo tưởng, tập trung vào mục tiêu thực tế nhất'],
      ['VIII', 'Eight of Cups', '8 Cốc', 'Can đảm rời bỏ điều không còn phù hợp để tìm kiếm ý nghĩa sâu sắc hơn', 'Do dự chưa dám bước đi, sợ hãi sự trống trải khi rời vùng quen thuộc'],
      ['IX', 'Nine of Cups', '9 Cốc', 'Ước nguyện thành hiện thực, sự hài lòng trọn vẹn và niềm vui nội tâm', 'Tìm kiếm hạnh phúc bền vững từ bên trong thay vì vẻ hào nhoáng bên ngoài'],
      ['X', 'Ten of Cups', '10 Cốc', 'Hạnh phúc gia đình viên mãn, bình yên sâu sắc và tình yêu bền lâu', 'Bất đồng nhỏ trong gia đình, kỳ vọng hoàn hảo gây áp lực cho nhau'],
      ['Page', 'Page of Cups', 'Tiểu Đồng Cốc', 'Thông điệp yêu thương bất ngờ, tâm hồn mộng mơ và trực giác tinh tế', 'Nhạy cảm quá mức, dễ tổn thương hoặc né tránh thực tế'],
      ['Knight', 'Knight of Cups', 'Kỵ Sĩ Cốc', 'Lời mời lãng mạn, hành động theo tiếng gọi con tim và sự ga-lăng', 'Mơ mộng thiếu thực tế, cảm xúc thất thường khó nắm bắt'],
      ['Queen', 'Queen of Cups', 'Hoàng Hậu Cốc', 'Trực giác sâu sắc, lòng trắc ẩn dịu dàng và sự thấu hiểu cảm xúc', 'Quá nhập tâm vào nỗi buồn người khác, cần bảo vệ ranh giới cảm xúc'],
      ['King', 'King of Cups', 'Quốc Vương Cốc', 'Làm chủ cảm xúc điềm tĩnh, bao dung và cố vấn khôn ngoan đáng tin', 'Kìm nén tâm sự quá sâu, lạnh lùng bề ngoài hoặc né tránh đối thoại']
    ] },
    { key: 'swords', name: 'Swords', vi: 'Kiếm', suitVi: 'Bộ Kiếm (Kim)', element: 'Kim', elementFull: 'Hành Kim / Khí • Trí Tuệ & Quyết Đoán', ranks: [
      ['Ace', 'Ace of Swords', 'Át Kiếm', 'Tư duy sắc bén đột phá, sự thật sáng tỏ và quyết định dứt khoát', 'Suy nghĩ rối ren, thiếu thông tin xác thực hoặc lưỡng lự chưa dám cắt bỏ'],
      ['II', 'Two of Swords', '2 Kiếm', 'Thế giằng co nội tâm giữa hai lựa chọn, cần tháo bỏ tấm che mắt', 'Đã sẵn sàng đối mặt sự thật và đưa ra quyết định rõ ràng'],
      ['III', 'Three of Swords', '3 Kiếm', 'Nỗi buồn hoặc lời nói thẳng chạm vào vết thương để giải phóng cảm xúc', 'Quá trình hàn gắn vết thương lòng đang diễn ra, chấp nhận tha thứ'],
      ['IV', 'Four of Swords', '4 Kiếm', 'Nghỉ ngơi phục hồi tinh thần, tĩnh lặng sau giai đoạn căng thẳng', 'Kiệt sức vì không chịu nghỉ ngơi, hoặc đã sẵn sàng quay lại nhịp sống'],
      ['V', 'Five of Swords', '5 Kiếm', 'Tranh thắng thua vô ích, cần chọn bình yên thay vì cố chứng minh đúng sai', 'Muốn giảng hòa, khép lại mâu thuẫn và rút kinh nghiệm khôn ngoan'],
      ['VI', 'Six of Swords', '6 Kiếm', 'Rời bỏ vùng nước động sang bến bờ bình yên hơn, chuyển giao nhẹ nhàng', 'Chậm bước vì lưu luyến quá khứ, khó thích nghi với môi trường mới'],
      ['VII', 'Seven of Swords', '7 Kiếm', 'Cần chiến lược khéo léo, cẩn trọng với thông tin chưa minh bạch', 'Sự thật bị phơi bày, thay đổi cách làm thành minh bạch và thẳng thắn'],
      ['VIII', 'Eight of Swords', '8 Kiếm', 'Cảm giác bị trói buộc bởi chính suy nghĩ lo âu tự đặt ra', 'Tự tháo gỡ giới hạn tâm lý, nhận ra mình luôn có quyền lựa chọn'],
      ['IX', 'Nine of Swords', '9 Kiếm', 'Lo âu về đêm và suy nghĩ quá mức khiến vấn đề nặng nề hơn thực tế', 'Áp lực tinh thần dịu dần, tìm được người chia sẻ và góc nhìn thực tế'],
      ['X', 'Ten of Swords', '10 Kiếm', 'Chạm đáy một giai đoạn khó khăn để bình minh mới bắt đầu ló dạng', 'Đang từng bước hồi phục, từ chối đóng vai nạn nhân của hoàn cảnh'],
      ['Page', 'Page of Swords', 'Tiểu Đồng Kiếm', 'Trí tò mò sắc sảo, quan sát nhanh nhạy và tinh thần học hỏi mạnh mẽ', 'Nói năng thiếu cân nhắc, vội vàng kết luận khi chưa đủ bằng chứng'],
      ['Knight', 'Knight of Swords', 'Kỵ Sĩ Kiếm', 'Tư duy thần tốc, hành động quyết liệt thẳng tới mục tiêu', 'Nóng nảy, thiếu lắng nghe và dễ gây va chạm trong giao tiếp'],
      ['Queen', 'Queen of Swords', 'Hoàng Hậu Kiếm', 'Độc lập, rạch ròi, nhìn thẳng bản chất vấn đề với trí tuệ sắc sảo', 'Khắt khe quá mức, giữ khoảng cách lạnh lùng để tự vệ'],
      ['King', 'King of Swords', 'Quốc Vương Kiếm', 'Tư duy chiến lược công minh, lý trí vững vàng và chuẩn mực đạo đức cao', 'Lạm dụng lý trí áp đặt người khác, thiếu sự mềm dẻo đồng cảm']
    ] },
    { key: 'pentacles', name: 'Pentacles', vi: 'Tiền', suitVi: 'Bộ Tiền (Thổ)', element: 'Thổ', elementFull: 'Hành Thổ • Tài Chính & Thực Tại', ranks: [
      ['Ace', 'Ace of Pentacles', 'Át Tiền', 'Cơ hội tài chính, công việc mới vững chắc và hạt giống thịnh vượng', 'Bỏ lỡ cơ hội thực tế, kế hoạch tài chính thiếu nền tảng rõ ràng'],
      ['II', 'Two of Pentacles', '2 Tiền', 'Khéo léo cân bằng nhiều đầu việc, dòng tiền linh hoạt thích nghi tốt', 'Quá tải vì ôm đồm, chi tiêu mất cân đối cần sắp xếp lại ưu tiên'],
      ['III', 'Three of Pentacles', '3 Tiền', 'Hợp tác ăn ý, phát huy tay nghề chuyên môn và được tập thể ghi nhận', 'Thiếu phối hợp trong nhóm, công việc thiếu sự chăm chút tỉ mỉ'],
      ['IV', 'Four of Pentacles', '4 Tiền', 'Giữ gìn tài sản an toàn, tiết kiệm thận trọng và ổn định vật chất', 'Nỗi sợ mất mát khiến bỏ lỡ cơ hội đầu tư phát triển bản thân'],
      ['V', 'Five of Pentacles', '5 Tiền', 'Giai đoạn thắt chặt vật chất hoặc cảm giác thiếu chỗ dựa, hãy tìm sự trợ giúp', 'Khó khăn tài chính dần qua, tìm thấy hướng phục hồi và đồng hành'],
      ['VI', 'Six of Pentacles', '6 Tiền', 'Sự hào phóng cân bằng giữa cho và nhận, quý nhân hỗ trợ đúng lúc', 'Cho đi mất cân đối, phụ thuộc hoặc thiếu minh bạch trong lợi ích'],
      ['VII', 'Seven of Pentacles', '7 Tiền', 'Kiên nhẫn chờ hạt giống đơm hoa, đánh giá hiệu quả đầu tư dài hạn', 'Nóng vội muốn thấy kết quả ngay, cần điều chỉnh phương pháp làm việc'],
      ['VIII', 'Eight of Pentacles', '8 Tiền', 'Chăm chỉ rèn luyện kỹ năng, tỉ mỉ từng chi tiết tạo nên uy tín vững bền', 'Làm việc máy móc thiếu cảm hứng, hoặc vội vàng bỏ qua chất lượng'],
      ['IX', 'Nine of Pentacles', '9 Tiền', 'Tự chủ tài chính, tận hưởng thành quả lao động với phong thái thanh lịch', 'Phụ thuộc vật chất vào người khác, làm việc quá sức quên tận hưởng'],
      ['X', 'Ten of Pentacles', '10 Tiền', 'Thịnh vượng bền vững, di sản gia đình sung túc và nền tảng an toàn lâu dài', 'Bất đồng quan điểm tài sản gia đình, cần minh bạch kế hoạch dài hạn'],
      ['Page', 'Page of Pentacles', 'Tiểu Đồng Tiền', 'Học hỏi kỹ năng thực tế, cơ hội học bổng hoặc dự án khởi đầu đầy hứa hẹn', 'Thiếu tập trung, trì hoãn bắt tay vào việc cụ thể'],
      ['Knight', 'Knight of Pentacles', 'Kỵ Sĩ Tiền', 'Kiên trì bền bỉ, đáng tin cậy tuyệt đối và tiến từng bước chắc chắn', 'Quá cầu toàn chậm chạp, ngại đổi mới phương pháp làm việc'],
      ['Queen', 'Queen of Pentacles', 'Hoàng Hậu Tiền', 'Đảm đang thực tế, biết chăm sóc bản thân và quản lý tài chính khéo léo', 'Lo lắng vật chất quá mức, quên cân bằng giữa công việc và nghỉ ngơi'],
      ['King', 'King of Pentacles', 'Quốc Vương Tiền', 'Bản lĩnh kinh doanh vững vàng, thịnh vượng ổn định và chỗ dựa đáng tin', 'Bảo thủ với tiền bạc, đặt nặng vật chất hơn giá trị tinh thần']
    ] }
  ];

  const MINOR_ARCANA = [];
  SUIT_CONFIG.forEach(s => s.ranks.forEach((r, idx) => MINOR_ARCANA.push({
    id: `${s.key}_${idx + 1}`, idx, numVal: idx + 1, num: r[0], name: r[1], vi: r[2],
    category: s.key, suitVi: s.suitVi, element: s.element, elementFull: s.elementFull, up: r[3], rev: r[4]
  })));
  const FULL_TAROT_DECK = [...MAJOR_ARCANA, ...MINOR_ARCANA];

  const TEA_LEAF_DECK = [
    { id: 'tea_1', name: 'The Four-Leaf Clover', vi: 'Cỏ Bốn Lá', sym: 'clover', cupPos: 'Vành tách (Tương lai gần)', time: '3–7 ngày tới', meaning: 'May mắn bất ngờ, quý nhân xuất hiện đúng lúc giúp công việc hoặc tình cảm hanh thông bất ngờ.' },
    { id: 'tea_2', name: 'The Golden Ring', vi: 'Chiếc Nhẫn Vàng', sym: 'ring', cupPos: 'Thành tách (Hiện tại)', time: '1–3 tháng tới', meaning: 'Cam kết bền chặt, lời hứa nghiêm túc trong tình yêu hoặc hợp đồng hợp tác giá trị cao.' },
    { id: 'tea_3', name: 'The Wise Owl', vi: 'Cú Mèo Thông Thái', sym: 'owl', cupPos: 'Đáy tách (Tiềm thức)', time: 'Ngay tuần này', meaning: 'Lời khuyên hãy quan sát kỹ, giữ bí mật kế hoạch và tin vào trực giác sắc bén của bạn.' },
    { id: 'tea_4', name: 'The High Mountain', vi: 'Ngọn Núi Cao', sym: 'mountain', cupPos: 'Thành tách (Thử thách)', time: '1–2 tháng', meaning: 'Thử thách đòi hỏi sức bền; vượt qua đỉnh dốc này là thành tựu vững chắc và tầm nhìn rộng mở.' },
    { id: 'tea_5', name: 'The Sailing Ship', vi: 'Con Thuyền Ra Khơi', sym: 'ship', cupPos: 'Vành tách (Dịch chuyển)', time: '2–6 tuần tới', meaning: 'Chuyến đi xa, chuyển việc, thay đổi môi trường hoặc cơ hội giao thương từ phương xa.' },
    { id: 'tea_6', name: 'The Silver Key', vi: 'Chìa Khóa Bạc', sym: 'key', cupPos: 'Vành tách (Giải pháp)', time: 'Trong 14 ngày', meaning: 'Cánh cửa cơ hội mở ra, giải pháp cho vấn đề bế tắc bấy lâu bất ngờ xuất hiện.' },
    { id: 'tea_7', name: 'The Crimson Heart', vi: 'Trái Tim Ấm Áp', sym: 'heart', cupPos: 'Thành tách (Tình cảm)', time: 'Rất gần (vài ngày)', meaning: 'Tình cảm chân thành, sự quan tâm sâu sắc từ người thương hoặc tin vui nhân duyên.' },
    { id: 'tea_8', name: 'The Butterfly', vi: 'Cánh Bướm Chuyển Mình', sym: 'butterfly', cupPos: 'Vành tách (Biến đổi)', time: '2–4 tuần', meaning: 'Sự lột xác nhẹ nhàng, buông bỏ thói quen cũ để đón phiên bản tự tin và rạng rỡ hơn.' },
    { id: 'tea_9', name: 'The Celestial Dragon', vi: 'Thần Long Bay Lên', sym: 'dragon', cupPos: 'Đỉnh tách (Vận hội)', time: '1–3 tháng', meaning: 'Vận hội lớn về công danh, uy tín thăng hoa và bước tiến vượt bậc ngoài mong đợi.' },
    { id: 'tea_10', name: 'The Harbor Anchor', vi: 'Mỏ Neo Bình Yên', sym: 'anchor', cupPos: 'Đáy tách (Nền tảng)', time: 'Giai đoạn ổn định', meaning: 'Sự an toàn, bến đỗ vững vàng về tài chính và cảm xúc; đừng lo lắng quá mức.' },
    { id: 'tea_11', name: 'The Passing Cloud', vi: 'Đám Mây Trôi', sym: 'cloud', cupPos: 'Vành tách (Tạm thời)', time: 'Vài ngày tới', meaning: 'Suy nghĩ mơ hồ hoặc hiểu lầm nhẹ chỉ thoáng qua, không nên quyết định vội khi chưa rõ.' },
    { id: 'tea_12', name: 'The Radiant Sun', vi: 'Mặt Trời Rực Sáng', sym: 'sun', cupPos: 'Trung tâm tách', time: 'Trong tháng này', meaning: 'Năng lượng dồi dào, mọi u ám tan biến, thành công và niềm vui sáng tỏ rõ ràng.' },
    { id: 'tea_13', name: 'The Crescent Moon', vi: 'Vầng Trăng Khuyết', sym: 'moon', cupPos: 'Thành tách (Nội tâm)', time: 'Chu kỳ trăng mới', meaning: 'Tín hiệu từ giấc mơ và tiềm thức, thời điểm đẹp cho nghệ thuật, chữa lành và tình yêu lãng mạn.' },
    { id: 'tea_14', name: 'The Rainbow Bridge', vi: 'Cây Cầu Nối Nhịp', sym: 'bridge', cupPos: 'Thành tách (Kết nối)', time: '2–5 tuần', meaning: 'Hòa giải hiểu lầm, kết nối lại với người cũ hoặc bắc nhịp sang cơ hội nghề nghiệp mới.' },
    { id: 'tea_15', name: 'The Brass Compass', vi: 'La Bàn Định Hướng', sym: 'compass', cupPos: 'Đáy tách (Định hướng)', time: 'Ngay bây giờ', meaning: 'Hãy xác định lại mục tiêu cốt lõi; một hướng đi đúng đắn sắp hiện rõ trước mắt.' },
    { id: 'tea_16', name: 'The Royal Crown', vi: 'Vương Miện Danh Giá', sym: 'crown', cupPos: 'Vành tách (Thành tựu)', time: '1–3 tháng', meaning: 'Sự công nhận xứng đáng, thăng tiến vị thế hoặc đạt thành tích nổi bật.' },
    { id: 'tea_17', name: 'The Sealed Letter', vi: 'Bức Thư Kín', sym: 'letter', cupPos: 'Vành tách (Tin tức)', time: '1–5 ngày tới', meaning: 'Tin nhắn quan trọng, email công việc, lời mời hoặc thông tin bạn đang chờ sắp tới.' },
    { id: 'tea_18', name: 'The Ancient Tree', vi: 'Cây Cổ Thụ Xanh', sym: 'tree', cupPos: 'Đáy tách (Gốc rễ)', time: 'Dài hạn (3–6 tháng)', meaning: 'Gia đạo yên ấm, sức khỏe hồi phục và kế hoạch tăng trưởng bền vững theo thời gian.' },
    { id: 'tea_19', name: 'The Hourglass', vi: 'Đồng Hồ Cát', sym: 'hourglass', cupPos: 'Thành tách (Thời gian)', time: 'Cần kiên nhẫn 2–4 tuần', meaning: 'Thời điểm chín muồi đang đến gần; đừng thúc ép, mọi việc đang vận hành đúng nhịp.' },
    { id: 'tea_20', name: 'The Clever Fox', vi: 'Chú Cáo Tinh Anh', sym: 'fox', cupPos: 'Thành tách (Cảnh giác)', time: 'Ngay lúc này', meaning: 'Hãy khéo léo và tỉnh táo trong giao tiếp, giữ kỹ bí mật cá nhân và đọc kỹ điều khoản.' },
    { id: 'tea_21', name: 'The Overflowing Cup', vi: 'Chén Trà Đầy', sym: 'cup', cupPos: 'Trung tâm tách', time: 'Trong tuần tới', meaning: 'Niềm vui sum vầy, sự đủ đầy tinh thần và lòng biết ơn mang lại thêm phúc lộc.' },
    { id: 'tea_22', name: 'The White Feather', vi: 'Lông Vũ Trắng', sym: 'feather', cupPos: 'Vành tách (Nhẹ nhàng)', time: 'Vài ngày tới', meaning: 'Sự nhẹ nhõm sau lo âu, thông điệp bình an nhắc bạn buông bỏ gánh nặng không đáng.' },
    { id: 'tea_23', name: 'The North Star', vi: 'Ngôi Sao Phương Bắc', sym: 'star', cupPos: 'Vành tách (Dẫn lối)', time: '1–2 tháng', meaning: 'Ước mơ lớn có ánh sáng dẫn đường, giữ vững niềm tin bạn sẽ chạm tới đích.' },
    { id: 'tea_24', name: 'The Golden Scales', vi: 'Cán Cân Vàng', sym: 'scales', cupPos: 'Thành tách (Công bằng)', time: '2–4 tuần', meaning: 'Sự công bằng được lập lại, giấy tờ pháp lý thuận lợi hoặc cân bằng lại cuộc sống.' },
    { id: 'tea_25', name: 'The Blooming Lotus', vi: 'Hoa Sen Nở Rộ', sym: 'lotus', cupPos: 'Trung tâm tách', time: 'Giai đoạn hiện tại', meaning: 'Chữa lành tâm hồn, bình an vượt lên hoàn cảnh khó khăn và giác ngộ nhẹ nhàng.' },
    { id: 'tea_26', name: 'The Open Book', vi: 'Cuốn Sách Mở', sym: 'book', cupPos: 'Thành tách (Tri thức)', time: '1–3 tuần', meaning: 'Tiếp thu kiến thức mới, thi cử thuận lợi hoặc một sự thật thú vị được hé mở.' },
    { id: 'tea_27', name: 'The Glowing Candle', vi: 'Ngọn Nến Sáng', sym: 'candle', cupPos: 'Đáy tách (Hy vọng)', time: 'Ngay tuần này', meaning: 'Ánh sáng hy vọng giữa lúc băn khoăn, nguồn cảm hứng sáng tạo ấm áp đang trở lại.' },
    { id: 'tea_28', name: 'The Twin Coins', vi: 'Đôi Đồng Tiền', sym: 'coins', cupPos: 'Vành tách (Tài lộc)', time: '2–4 tuần', meaning: 'Khoản thu bất ngờ, thưởng, hoàn tiền hoặc hai nguồn thu nhập song song.' },
    { id: 'tea_29', name: 'The Peace Dove', vi: 'Chim Bồ Câu Trắng', sym: 'dove', cupPos: 'Vành tách (Hòa bình)', time: 'Vài ngày tới', meaning: 'Tin lành, sự tha thứ và không khí hòa thuận trở lại trong mối quan hệ.' },
    { id: 'tea_30', name: 'The Crossroads', vi: 'Ngã Tư Đường', sym: 'crossroads', cupPos: 'Thành tách (Lựa chọn)', time: '1–2 tuần tới', meaning: 'Ngã rẽ quan trọng sắp tới; hãy lắng nghe cả lý trí lẫn trái tim trước khi chọn hướng.' }
  ];

  const SPREADS = [
    { count: 1, key: 'one', name: 'One Card — Thông Điệp Nhanh', short: 'One Card', desc: 'Câu trả lời trực diện hoặc năng lượng chủ đạo trong ngày.', positions: ['Thông Điệp Cốt Lõi & Lời Khuyên'] },
    { count: 3, key: 'ppf', name: 'Past – Present – Future', short: 'Quá Khứ • Hiện Tại • Tương Lai', desc: 'Dòng chảy thời gian kinh điển giúp nhìn rõ nguyên nhân, thực tại và xu hướng sắp tới.', positions: ['Quá Khứ (Nền tảng)', 'Hiện Tại (Trọng tâm)', 'Tương Lai (Xu hướng)'] },
    { count: 4, key: 'career', name: 'Career & Path — Sự Nghiệp & Lộ Trình', short: 'Career Reading', desc: 'Soi chiếu toàn diện công việc: năng lực hiện tại, cơ hội, trở ngại và định hướng bứt phá.', positions: ['Tình Hình Công Việc Hiện Tại', 'Điểm Mạnh & Cơ Hội', 'Trở Ngại Cần Tháo Gỡ', 'Hướng Đi & Kết Quả Dự Kiến'] },
    { count: 6, key: 'love', name: 'Love Reading — Lục Giác Tình Cảm', short: 'Love Reading', desc: 'Chuyên sâu cho tình yêu hoặc kết nối đôi lứa: bạn, đối phương, sợi dây liên kết, thử thách, lời khuyên và triển vọng.', positions: ['Năng Lượng Của Bạn', 'Năng Lượng Đối Phương', 'Sợi Dây Kết Nối', 'Thử Thách Cần Vượt Qua', 'Lời Khuyên Cho Hai Người', 'Triển Vọng Tương Lai'] },
    { count: 10, key: 'celtic', name: 'Celtic Cross — Thập Tự Celtic (10 Lá)', short: 'Celtic Cross', desc: 'Trải bài kinh điển và sâu sắc nhất của Tarot, giải mã toàn cảnh vấn đề, nội tâm và kết cục.', positions: ['1. Hiện Tại (Cốt lõi vấn đề)', '2. Thử Thách / Yếu Tố Chéo', '3. Nền Tảng Quá Khứ Xa', '4. Quá Khứ Gần (Vừa qua)', '5. Mục Tiêu / Ý Thức Cao Nhất', '6. Tương Lai Gần (Sắp tới)', '7. Thái Độ & Nội Tâm Của Bạn', '8. Môi Trường & Tác Động Bên Ngoài', '9. Hy Vọng & Nỗi Sợ Thầm Kín', '10. Kết Cục Tổng Thể'] }
  ];

  const TOPICS = [
    { key: 'Tổng quan vận trình', icon: 'fa-globe', samples: ['Năng lượng tổng quan và điều tôi cần lưu tâm nhất trong 3 tháng tới là gì?', 'Tôi nên tập trung vào điều gì trong giai đoạn này?', 'Điều gì đang cản trở sự tiến triển của tôi?'] },
    { key: 'Tình yêu & Mối quan hệ', icon: 'fa-heart', samples: ['Mối quan hệ hiện tại của tôi đang hướng tới đâu và tôi nên làm gì để hòa hợp hơn?', 'Người ấy đang nghĩ gì về tôi?', 'Người cũ có quay lại hay tôi nên mở lòng đón duyên mới?'] },
    { key: 'Sự nghiệp & Công danh', icon: 'fa-briefcase', samples: ['Tôi có nên nắm bắt cơ hội thay đổi công việc hoặc dự án mới trong giai đoạn này không?', 'Con đường sự nghiệp của tôi sẽ ra sao trong 6 tháng tới?', 'Tôi cần cải thiện điều gì để được thăng tiến?'] },
    { key: 'Tài chính & Đầu tư', icon: 'fa-coins', samples: ['Vận trình tài chính sắp tới của tôi có điểm sáng hay rủi ro nào cần đề phòng?', 'Tôi có nên cân nhắc kế hoạch tài chính này trong thời gian tới không?', 'Làm sao để quản lý chi tiêu ổn định hơn?'] },
    { key: 'Phát triển bản thân & Tâm linh', icon: 'fa-seedling', samples: ['Bài học tâm thức lớn nhất mà vũ trụ đang muốn gửi gắm cho tôi lúc này là gì?', 'Tôi cần buông bỏ điều gì để nhẹ lòng hơn?', 'Thế mạnh nội tại nào của tôi đang bị bỏ quên?'] },
    { key: 'Quyết định & Lựa chọn', icon: 'fa-code-branch', samples: ['Giữa hai hướng đi hiện tại, lựa chọn nào phù hợp với tôi hơn?', 'Tôi có nên đồng ý với đề nghị này không?', 'Nếu tôi chọn đi tiếp, điều gì cần chuẩn bị?'] }
  ];

  const ZODIAC_SIGNS = [
    { id: 'aries', name: 'Bạch Dương', en: 'Aries', sym: '♈', dates: '21/03 – 19/04', start: [3, 21], end: [4, 19], element: 'Lửa', elementKey: 'fire', quality: 'Tiên phong', ruler: 'Sao Hỏa', color: '#f87171', catTitle: 'Mèo Chiến Binh Lửa',
      traits: 'Nhiệt huyết, thẳng thắn, dũng cảm mở đường và không ngại thử thách mới. Đôi khi hơi nóng vội nhưng trái tim cực kỳ chân thành.',
      love: 'Yêu hết mình, thích sự rõ ràng và rung động mạnh mẽ; cần học cách lắng nghe nhịp độ của đối phương thay vì quá vội.',
      career: 'Tỏa sáng ở vai trò dẫn dắt, khởi xướng dự án mới hoặc môi trường cạnh tranh năng động.',
      friendship: 'Người bạn trung thành, luôn sẵn sàng đứng ra bảo vệ bạn bè và rủ rê những trải nghiệm thú vị.',
      bestMatch: ['sagi', 'leo', 'gemini', 'aquarius'],
      catTip: 'Hãy dành 5 phút hít thở trước khi phản hồi lúc nóng giận — sức mạnh thật sự của bạn nằm ở sự điềm tĩnh.' },
    { id: 'taurus', name: 'Kim Ngưu', en: 'Taurus', sym: '♉', dates: '20/04 – 20/05', start: [4, 20], end: [5, 20], element: 'Đất', elementKey: 'earth', quality: 'Kiên định', ruler: 'Sao Kim', color: '#34d399', catTitle: 'Mèo Quý Tộc Vườn Trà',
      traits: 'Điềm tĩnh, thực tế, yêu cái đẹp và có sức bền đáng nể. Coi trọng sự an toàn, chân thành và những giá trị bền lâu.',
      love: 'Chung thủy, ấm áp và thể hiện tình cảm qua sự quan tâm thực tế; cần tránh cố chấp giữ im lặng khi có bất đồng.',
      career: 'Xuất sắc trong tài chính, thiết kế, ẩm thực, quản trị bền vững và công việc đòi hỏi sự tỉ mỉ.',
      friendship: 'Chỗ dựa đáng tin cậy nhất nhóm, luôn nhớ sở thích của bạn bè và tạo cảm giác bình yên.',
      bestMatch: ['virgo', 'capricorn', 'cancer', 'pisces'],
      catTip: 'Đừng ngại bước ra khỏi vùng quen thuộc khi cơ hội tốt gõ cửa — sự ổn định đẹp nhất là ổn định có tăng trưởng.' },
    { id: 'gemini', name: 'Song Tử', en: 'Gemini', sym: '♊', dates: '21/05 – 20/06', start: [5, 21], end: [6, 20], element: 'Khí', elementKey: 'air', quality: 'Linh hoạt', ruler: 'Sao Thủy', color: '#fbbf24', catTitle: 'Mèo Thủ Thư Tò Mò',
      traits: 'Thông minh, hoạt ngôn, tò mò với mọi tri thức mới và thích nghi cực nhanh. Tâm trí luôn đầy ắp ý tưởng thú vị.',
      love: 'Bị thu hút bởi sự đồng điệu trí tuệ và những cuộc trò chuyện bất tận; cần giữ sự nhất quán để đối phương an tâm.',
      career: 'Phù hợp truyền thông, viết lách, công nghệ, giảng dạy, kinh doanh và kết nối đối tác.',
      friendship: 'Linh hồn của mọi cuộc vui, luôn cập nhật tin tức mới và lắng nghe đa chiều.',
      bestMatch: ['libra', 'aquarius', 'aries', 'leo'],
      catTip: 'Chọn 1–2 mục tiêu quan trọng nhất để hoàn thành trọn vẹn trước khi nhảy sang ý tưởng mới nhé!' },
    { id: 'cancer', name: 'Cự Giải', en: 'Cancer', sym: '♋', dates: '21/06 – 22/07', start: [6, 21], end: [7, 22], element: 'Nước', elementKey: 'water', quality: 'Tiên phong', ruler: 'Mặt Trăng', color: '#93c5fd', catTitle: 'Mèo Ánh Trăng Dịu Dàng',
      traits: 'Giàu lòng trắc ẩn, trực giác nhạy bén và gắn bó sâu sắc với gia đình, ký ức. Vẻ ngoài mềm mại nhưng nội tâm rất kiên cường.',
      love: 'Chăm sóc tận tụy, sâu sắc và mong muốn một mái ấm an toàn; cần nói thẳng nhu cầu thay vì để tâm trạng tự thu vào vỏ ốc.',
      career: 'Giỏi trong tâm lý, giáo dục, nghệ thuật, chăm sóc sức khỏe, nhân sự và xây dựng cộng đồng.',
      friendship: 'Người bạn lắng nghe thấu cảm nhất, luôn nhớ từng kỷ niệm nhỏ và bảo vệ người thân.',
      bestMatch: ['scorpio', 'pisces', 'taurus', 'virgo'],
      catTip: 'Bảo vệ ranh giới cảm xúc của mình — bạn không cần gánh thay nỗi buồn của tất cả mọi người.' },
    { id: 'leo', name: 'Sư Tử', en: 'Leo', sym: '♌', dates: '23/07 – 22/08', start: [7, 23], end: [8, 22], element: 'Lửa', elementKey: 'fire', quality: 'Kiên định', ruler: 'Mặt Trời', color: '#f59e0b', catTitle: 'Mèo Hoàng Gia Mặt Trời',
      traits: 'Rạng rỡ, hào phóng, có khí chất tự tin và trái tim ấm áp. Luôn truyền cảm hứng và động lực cho người xung quanh.',
      love: 'Lãng mạn, chân thành và tự hào về người mình thương; cần chia sẻ ánh hào quang để cả hai cùng tỏa sáng.',
      career: 'Phù hợp lãnh đạo, sáng tạo nội dung, nghệ thuật biểu diễn, quản lý thương hiệu.',
      friendship: 'Rộng lượng, bảo vệ bạn bè hết lòng và luôn mang lại năng lượng tích cực.',
      bestMatch: ['aries', 'sagi', 'gemini', 'libra'],
      catTip: 'Giá trị của bạn không phụ thuộc vào lời khen bên ngoài — hãy tỏa sáng từ niềm vui thật sự bên trong.' },
    { id: 'virgo', name: 'Xử Nữ', en: 'Virgo', sym: '♍', dates: '23/08 – 22/09', start: [8, 23], end: [9, 22], element: 'Đất', elementKey: 'earth', quality: 'Linh hoạt', ruler: 'Sao Thủy', color: '#a7f3d0', catTitle: 'Mèo Giả Kim Tỉ Mỉ',
      traits: 'Tinh tế, logic, chu đáo và luôn hướng tới sự hoàn thiện. Nhìn ra những chi tiết nhỏ mà người khác dễ bỏ sót.',
      love: 'Quan tâm bằng hành động cụ thể, âm thầm lo lắng cho đối phương; cần giảm bớt tự phê bình và cho phép tình yêu được tự nhiên.',
      career: 'Xuất sắc trong phân tích dữ liệu, y tế, biên tập, nghiên cứu, vận hành và kiểm soát chất lượng.',
      friendship: 'Người bạn luôn đưa ra lời khuyên thực tế nhất và sẵn sàng giúp đỡ khi bạn gặp rắc rối.',
      bestMatch: ['taurus', 'capricorn', 'cancer', 'scorpio'],
      catTip: 'Hoàn thành tốt hơn hoàn hảo! Hãy khen ngợi bản thân vì những bước tiến nhỏ mỗi ngày.' },
    { id: 'libra', name: 'Thiên Bình', en: 'Libra', sym: '♎', dates: '23/09 – 22/10', start: [9, 23], end: [10, 22], element: 'Khí', elementKey: 'air', quality: 'Tiên phong', ruler: 'Sao Kim', color: '#f9a8d4', catTitle: 'Mèo Cân Bằng Thanh Lịch',
      traits: 'Hòa nhã, yêu thẩm mỹ, công bằng và có khả năng ngoại giao tinh tế. Luôn tìm kiếm sự hài hòa trong mọi mối quan hệ.',
      love: 'Lãng mạn, dịu dàng và trân trọng sự đồng hành bình đẳng; cần quyết đoán hơn để không làm đối phương bối rối.',
      career: 'Tỏa sáng trong luật, thiết kế, ngoại giao, tư vấn, nghệ thuật và quản lý quan hệ khách hàng.',
      friendship: 'Cầu nối hòa giải tuyệt vời, lịch thiệp và luôn tạo không khí dễ chịu.',
      bestMatch: ['gemini', 'aquarius', 'leo', 'sagi'],
      catTip: 'Đừng quá cố gắng làm hài lòng tất cả mọi người — lựa chọn ưu tiên cho chính mình cũng là một dạng công bằng.' },
    { id: 'scorpio', name: 'Bọ Cạp', en: 'Scorpio', sym: '♏', dates: '23/10 – 21/11', start: [10, 23], end: [11, 21], element: 'Nước', elementKey: 'water', quality: 'Kiên định', ruler: 'Sao Diêm Vương', color: '#c084fc', catTitle: 'Mèo Huyền Bí Bóng Đêm',
      traits: 'Sâu sắc, trực giác mạnh mẽ, quyết tâm phi thường và nhìn thấu bản chất vấn đề. Khi đã tin tưởng, vô cùng chung thủy.',
      love: 'Đam mê, sâu nặng và khao khát sự chân thật tuyệt đối; cần học cách mở lòng chia sẻ thay vì giữ nghi ngờ trong im lặng.',
      career: 'Rất mạnh ở nghiên cứu chuyên sâu, tâm lý, tài chính đầu tư, điều tra và chiến lược.',
      friendship: 'Ít nhưng chất lượng — sẵn sàng đi cùng bạn qua những giai đoạn khó khăn nhất.',
      bestMatch: ['cancer', 'pisces', 'virgo', 'capricorn'],
      catTip: 'Buông bỏ quyền kiểm soát những điều ngoài tầm tay sẽ giúp trực giác của bạn sáng rõ hơn gấp bội.' },
    { id: 'sagi', name: 'Nhân Mã', en: 'Sagittarius', sym: '♐', dates: '22/11 – 21/12', start: [11, 22], end: [12, 21], element: 'Lửa', elementKey: 'fire', quality: 'Linh hoạt', ruler: 'Sao Mộc', color: '#fb923c', catTitle: 'Mèo Du Hành Sao Băng',
      traits: 'Lạc quan, yêu tự do, ham học hỏi triết lý và thích khám phá chân trời mới. Luôn giữ tinh thần cởi mở và hài hước.',
      love: 'Cần không gian tự do và người bạn đồng hành cùng khám phá cuộc sống; tránh hứa vội khi chưa sẵn sàng.',
      career: 'Phù hợp du lịch, giáo dục, xuất bản, thương mại quốc tế, triết học và sáng tạo.',
      friendship: 'Vui tính, thẳng thắn và luôn rủ bạn bè mở mang tầm mắt.',
      bestMatch: ['aries', 'leo', 'libra', 'aquarius'],
      catTip: 'Tự do tuyệt vời nhất là khi đi kèm với cam kết nhỏ mỗi ngày cho ước mơ lớn của bạn.' },
    { id: 'capricorn', name: 'Ma Kết', en: 'Capricorn', sym: '♑', dates: '22/12 – 19/01', start: [12, 22], end: [1, 19], element: 'Đất', elementKey: 'earth', quality: 'Tiên phong', ruler: 'Sao Thổ', color: '#94a3b8', catTitle: 'Mèo Kiến Trúc Sư Đỉnh Núi',
      traits: 'Kỷ luật, tham vọng bền bỉ, chín chắn và có trách nhiệm cao. Biết cách biến mục tiêu dài hạn thành hiện thực.',
      love: 'Chậm mà chắc, nghiêm túc và luôn lo cho tương lai chung; cần cho phép bản thân thể hiện sự mềm yếu và lãng mạn nhiều hơn.',
      career: 'Xuất sắc trong quản trị, tài chính, kỹ thuật, luật, xây dựng sự nghiệp lâu dài.',
      friendship: 'Trầm ổn, thực tế và luôn là người bạn đưa ra giải pháp sáng suốt khi cần.',
      bestMatch: ['taurus', 'virgo', 'scorpio', 'pisces'],
      catTip: 'Nghỉ ngơi cũng là một phần của chiến lược đường dài — đừng đợi đến khi chạm đỉnh mới cho phép mình mỉm cười.' },
    { id: 'aquarius', name: 'Bảo Bình', en: 'Aquarius', sym: '♒', dates: '20/01 – 18/02', start: [1, 20], end: [2, 18], element: 'Khí', elementKey: 'air', quality: 'Kiên định', ruler: 'Sao Thiên Vương', color: '#38bdf8', catTitle: 'Mèo Tinh Tú Độc Bản',
      traits: 'Độc đáo, tư duy cấp tiến, nhân văn và yêu sự độc lập. Luôn nhìn thấy tương lai theo cách rất riêng.',
      love: 'Cần sự tôn trọng cá tính và kết nối bạn bè – tri kỷ trước khi gắn bó sâu; cần quan tâm hơn tới cảm xúc thường ngày của đối phương.',
      career: 'Tỏa sáng ở công nghệ, khoa học, đổi mới sáng tạo, hoạt động xã hội và thiết kế tương lai.',
      friendship: 'Thoáng đạt, không phán xét và luôn có những góc nhìn bất ngờ.',
      bestMatch: ['gemini', 'libra', 'aries', 'sagi'],
      catTip: 'Những ý tưởng khác biệt của bạn là món quà quý — hãy diễn đạt chúng bằng ngôn ngữ gần gũi để mọi người cùng đồng hành.' },
    { id: 'pisces', name: 'Song Ngư', en: 'Pisces', sym: '♓', dates: '19/02 – 20/03', start: [2, 19], end: [3, 20], element: 'Nước', elementKey: 'water', quality: 'Linh hoạt', ruler: 'Sao Hải Vương', color: '#e879f9', catTitle: 'Mèo Mộng Mơ Ngân Hà',
      traits: 'Nhạy cảm, giàu trí tưởng tượng, nhân hậu và có tâm hồn nghệ sĩ. Kết nối tự nhiên với thế giới biểu tượng và cảm xúc.',
      love: 'Lãng mạn sâu lắng, vị tha và dễ đồng cảm; cần giữ ranh giới tỉnh táo để không lý tưởng hóa quá mức.',
      career: 'Phù hợp nghệ thuật, âm nhạc, thiết kế, chữa lành, tâm linh và công việc nhân đạo.',
      friendship: 'Dịu dàng, biết lắng nghe không phán xét và luôn mang lại cảm giác được thấu hiểu.',
      bestMatch: ['cancer', 'scorpio', 'taurus', 'capricorn'],
      catTip: 'Ghi chép lại những giấc mơ và cảm hứng của bạn vào thực tế mỗi ngày để phép màu không trôi đi mất.' }
  ];

  const ELEMENT_COMPAT = {
    'Lửa-Lửa': { score: 68, label: 'Cùng nhịp, cần cân bằng', desc: 'Theo lăng kính nguyên tố, hai bên có thể chia sẻ nhịp hành động mạnh mẽ; chủ động nhường nhau giúp tránh cạnh tranh không cần thiết.' },
    'Khí-Khí': { score: 68, label: 'Cùng nhịp, cần cân bằng', desc: 'Cả hai có thể coi trọng trao đổi ý tưởng và giao tiếp; sự nhất quán trong hành động giúp kết nối bền hơn.' },
    'Đất-Đất': { score: 68, label: 'Cùng nhịp, cần cân bằng', desc: 'Hai bên có thể cùng coi trọng tính ổn định và thực tế; linh hoạt trước thay đổi giúp tránh trở nên cứng nhắc.' },
    'Nước-Nước': { score: 68, label: 'Cùng nhịp, cần cân bằng', desc: 'Hai bên có thể nhạy với cảm xúc và cần sự an toàn; nói rõ nhu cầu giúp tránh suy diễn thay cho nhau.' },
    'Lửa-Khí': { score: 78, label: 'Có nét bổ trợ', desc: 'Lửa và Khí thường được xem là dễ khơi gợi hành động, ý tưởng cho nhau; kết quả thực tế vẫn tùy cách hai bên giao tiếp.' },
    'Đất-Nước': { score: 76, label: 'Có nét bổ trợ', desc: 'Đất và Nước thường được xem là có thể cân bằng tính thực tế với sự nhạy cảm; hãy trao đổi rõ thay vì mặc định đã hiểu nhau.' },
    'Lửa-Đất': { score: 56, label: 'Khác nhịp, cần kiên nhẫn', desc: 'Tốc độ hành động và nhu cầu ổn định có thể khác nhau; thống nhất nhịp độ và kỳ vọng sẽ giúp giảm va chạm.' },
    'Lửa-Nước': { score: 50, label: 'Khác biệt cần thấu hiểu', desc: 'Cách thể hiện trực tiếp và nhạy cảm có thể lệch nhịp; lắng nghe trước khi phản hồi giúp hai bên hiểu đúng ý nhau hơn.' },
    'Khí-Đất': { score: 54, label: 'Khác nhịp, cần kiên nhẫn', desc: 'Ý tưởng mới và ưu tiên tính thực tế đôi khi kéo hai bên theo hướng khác nhau; thống nhất bước làm cụ thể sẽ hữu ích.' },
    'Khí-Nước': { score: 56, label: 'Khác biệt cần thấu hiểu', desc: 'Lý giải bằng lời và cảm nhận cảm xúc có thể khác nhịp; hỏi lại và diễn đạt nhu cầu rõ ràng giúp hạn chế hiểu lầm.' }
  };

  function getZodiacByDate(month, day) {
    return ZODIAC_SIGNS.find(z => {
      const [sm, sd] = z.start, [em, ed] = z.end;
      if (sm <= em) return (month === sm && day >= sd) || (month === em && day <= ed) || (month > sm && month < em);
      return (month === sm && day >= sd) || (month === em && day <= ed) || month > sm || month < em;
    }) || ZODIAC_SIGNS[0];
  }

  function getZodiacCompatibility(id1, id2) {
    const z1 = ZODIAC_SIGNS.find(z => z.id === id1) || ZODIAC_SIGNS[0];
    const z2 = ZODIAC_SIGNS.find(z => z.id === id2) || ZODIAC_SIGNS[0];
    const k1 = `${z1.element}-${z2.element}`, k2 = `${z2.element}-${z1.element}`;
    const base = ELEMENT_COMPAT[k1] || ELEMENT_COMPAT[k2] || { score: 72, label: 'Hài hòa', desc: 'Có thể đồng hành tốt nhờ sự tôn trọng lẫn nhau.' };
    const z1RecommendsZ2 = z1.bestMatch.includes(z2.id);
    const z2RecommendsZ1 = z2.bestMatch.includes(z1.id);
    const bonus = z1.id === z2.id ? 1 : z1RecommendsZ2 && z2RecommendsZ1 ? 4 : z1RecommendsZ2 || z2RecommendsZ1 ? 2 : 0;
    const score = base.score + bonus;
    return { z1, z2, score, label: base.label, desc: base.desc };
  }

  const SAFETY_RULES = {
    disclaimerGeneral: 'Thông điệp mang tính biểu tượng chiêm nghiệm và định hướng tinh thần, không khẳng định chắc chắn tương lai.',
    disclaimerFinance: 'Lưu ý: Phân tích mang tính tham khảo góc nhìn tâm lý, không phải lời khuyên đầu tư hay tài chính chuyên nghiệp.',
    disclaimerMedical: 'Lưu ý: Các biểu tượng huyền học không thay thế chẩn đoán hay điều trị y khoa; với vấn đề sức khỏe hãy thăm khám bác sĩ.',
    disclaimerLegal: 'Lưu ý: Nội dung không thay thế tư vấn pháp lý chuyên môn; mọi quyết định hợp đồng cần đối chiếu văn bản thực tế.'
  };

  global.MYSTIC_KB = {
    CAN, CHI, NAP_AM, SINH, KHAC, TAM_HOP, LUC_XUNG, LIFE_PATH,
    MAJOR_ARCANA, MINOR_ARCANA, FULL_TAROT_DECK, TEA_LEAF_DECK,
    SPREADS, TOPICS, ZODIAC_SIGNS, ELEMENT_COMPAT,
    getZodiacByDate, getZodiacCompatibility, SAFETY_RULES
  };
})(window);
