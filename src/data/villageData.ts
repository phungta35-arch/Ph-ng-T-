import { VillageSpot, LocalProduct, CulturalItem, VillageEvent, GalleryItem, ReviewEntry } from '../types';

export const VILLAGE_INFO = {
  name: "THÔN SƠN THÀNH",
  commune: "Xã Hồ Thầu",
  district: "Tỉnh Tuyên Quang",
  fullAddress: "Thôn Sơn Thành, Xã Hồ Thầu, Tỉnh Tuyên Quang",
  email: "sonthanh.hothau@tuyenquang.gov.vn",
  phone: "0988 345 678",
  hotline: "0123 456 789",
  workingHours: "07:30 - 17:00 (Thứ 2 - Thứ 6)",
  area: "1,250 ha",
  population: "185 hộ / 820 nhân khẩu",
  ethnicities: ["Dao Tiền", "Dao Đỏ", "Tày", "Kinh", "H'Mông"],
  weather: {
    temp: "22°C",
    condition: "Mát mẻ, nắng nhẹ",
    humidity: "78%",
    airQuality: "Rất tốt (AQI 15)"
  },
  slogan: "Cảnh quan thiên nhiên xanh mát - Bản sắc văn hóa đậm đà - Con người nồng hậu hiếu khách"
};

export const VILLAGE_SPOTS: VillageSpot[] = [
  {
    id: "doi-che-shan-tuyet",
    name: "Đồi Chè Shan Tuyết Cổ Thụ Sơn Thành",
    category: "agricultural",
    description: "Quần thể những cây chè Shan Tuyết cổ thụ hàng trăm năm tuổi ngự trên đỉnh núi quanh năm sương phủ.",
    fullDetails: "Đồi chè Shan Tuyết cổ thụ Thôn Sơn Thành nằm ở độ cao trên 1.000m so với mực nước biển. Những cội chè cổ thụ có thân xù xì, bám rêu phong xanh thẫm, búp chè to phủ một lớp lông tơ trắng mịn như tuyết. Tại đây du khách được trải nghiệm tự tay hái búp chè cùng người Dao, tham gia quy trình sao chè thủ công bằng chảo đồng truyền thống và thưởng thức chén trà ngát hương hậu ngọt bùi sâu lắng.",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80",
    location: "Khu vực núi cao Đỉnh Sơn Thành",
    activities: ["Hái chè cổ thụ", "Trải nghiệm sao chè thủ công", "Thưởng trà Shan Tuyết", "Chụp ảnh ngắm bình minh"],
    highlights: ["Chè Shan Tuyết OCOP 4 sao", "Cây chè cổ thụ trên 100 năm tuổi", "Sương mù huyền ảo mỗi sáng"],
    bestTimeToVisit: "Tháng 3 - Tháng 10 (Các lứa hái chè búp xuân & chè thu)"
  },
  {
    id: "ruong-bac-thang",
    name: "Ruộng Bậc Thang Sơn Thành",
    category: "natural",
    description: "Công trình nghệ thuật kiến tạo từ bàn tay cần cù của người dân bản địa uốn lượn lưng chừng núi.",
    fullDetails: "Ruộng bậc thang Thôn Sơn Thành là minh chứng rõ nét cho sự sáng tạo và hòa hợp với thiên nhiên của cộng đồng người Dao, Tày. Mùa nước đổ (tháng 5-6) ruộng lấp lánh như những chiếc gương khổng lồ phản chiếu mây trời. Mùa lúa chín (tháng 9-10) cả thung lũng khoác lên mình dải lụa vàng óng rực rỡ, tỏa hương thơm lúa nương ngào ngạt.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    location: "Sườn núi phía Đông Thôn Sơn Thành",
    activities: ["Trekking ngắm ruộng bậc thang", "Săn ảnh mùa nước đổ & mùa lúa chín", "Gặt lúa cùng bà con"],
    highlights: ["Khung cảnh uốn lượn hùng vĩ", "Góc check-in panorama toàn cảnh thung lũng"],
    bestTimeToVisit: "Tháng 5-6 (Mùa nước đổ) & Tháng 9-10 (Mùa lúa chín vàng)"
  },
  {
    id: "suoi-cua-rung",
    name: "Suối Cửa Rừng Hồ Thầu",
    category: "natural",
    description: "Dòng suối trong mát chảy từ lõi rừng nguyên sinh qua các ghềnh đá tự nhiên thơ mộng.",
    fullDetails: "Suối Cửa Rừng bắt nguồn từ dãy núi cao Hồ Thầu, nước quanh năm trong vắt có thể nhìn rõ những viên đá cội ngọc bích và đàn cá suối tung tăng bơi lội. Đệm dưới bóng mát cây rừng cổ thụ, nơi đây là điểm nghỉ chân cắm trại lý tưởng cho du khách yêu thiên nhiên hoang sơ.",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
    location: "Chân đại ngàn Sơn Thành - Hồ Thầu",
    activities: ["Tắm suối thiên nhiên", "Cắm trại Dã ngoại", "Bắt cá suối nướng muối ớt", "Thư giãn dạo bước dưới vòm rừng"],
    highlights: ["Nước suối mát lạnh mát dịu", "Khí hậu trong lành tuyệt đối"],
    bestTimeToVisit: "Tháng 4 - Tháng 9"
  },
  {
    id: "nha-van-hoa-son-thanh",
    name: "Nhà Văn Hóa Thôn Sơn Thành",
    category: "cultural",
    description: "Trung tâm sinh hoạt cộng đồng mang kiến trúc nhà sàn truyền thống độc đáo.",
    fullDetails: "Nhà văn hóa thôn Sơn Thành được dựng theo mẫu nhà sàn truyền thống gỗ chắc chắn, mái lợp ngói âm dương hòa mình cùng khung cảnh xanh tươi. Đây là nơi diễn ra các buổi họp thôn, các đợt tập huấn mô hình nông nghiệp mới, triển lãm sản phẩm đặc sản và là sân khấu chính tổ chức các đêm giao lưu văn nghệ lửa trại, múa xòe, hát páo dung đón du khách.",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    location: "Trung tâm Thôn Sơn Thành",
    activities: ["Đêm nhạc lửa trại", "Giao lưu văn nghệ dân tộc", "Tìm hiểu phong tục bản địa", "Trưng bày sản phẩm OCOP"],
    highlights: ["Không gian ấm cúng, đoàn kết", "Biểu diễn điệu múa xòe & tiếng khèn Dao"],
    bestTimeToVisit: "Quanh năm (Đặc biệt các dịp lễ tết, cuối tuần)"
  },
  {
    id: "homestay-ban-dao",
    name: "Làng Homestay Bản Dao Sơn Thành",
    category: "homestay",
    description: "Trải nghiệm lưu trú tại những căn nhà sàn gỗ thơm mùi khói bếp và sự nồng hậu của gia chủ.",
    fullDetails: "Cụm Homestay tại Sơn Thành cung cấp chỗ nghỉ sạch sẽ, thoáng mát đầy đủ tiện nghi cơ bản theo phong cách dân dã. Du khách được sống cùng gia đình người Dao, cùng nấu mâm cơm chiều ngát hương thơm rau rừng, trải nghiệm tắm thùng gỗ với nước lá thuốc cổ truyền ngâm từ hơn 20 loại thảo mộc rừng xanh giúp thư giãn xương khớp và hồi phục năng lượng.",
    image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80",
    location: "Xóm Bản Dao, Thôn Sơn Thành",
    activities: ["Nghỉ dưỡng nhà sàn", "Tắm lá thuốc người Dao cổ truyền", "Nấu ăn ẩm thực bản địa", "Nghe chuyện kể dân gian"],
    highlights: ["Thuốc tắm người Dao trứ danh", "Ẩm thực chuẩn vị gia đình vùng cao"],
    bestTimeToVisit: "Quanh năm"
  },
  {
    id: "dinh-san-may",
    name: "Đỉnh Săn Mây Sơn Thành",
    category: "natural",
    description: "Tọa độ lý tưởng cho các tín đồ mê xô dịch ngắm biển mây cuồn cuộn lúc bình minh.",
    fullDetails: "Đỉnh săn mây Sơn Thành tọa lạc ở điểm cao nhất trong thôn. Vào những sáng sớm sương lạnh, dải mây trắng bồng bềnh phủ tràn thung lũng, nhô lên giữa biển mây là những ngọn núi xanh thẫm tựa chốn bồng lai tiên cảnh. Khi ánh mặt trời chiếu rọi, rạng đông hắt ánh hồng qua từng làn mây tạo nên bức tranh huyền ảo vô cùng ấn tượng.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    location: "Đỉnh Mây Khau Làng, Sơn Thành",
    activities: ["Trekking sáng sớm", "Săn mây chụp ảnh panorama", "Uống trà ngắm bình minh trên đỉnh núi"],
    highlights: ["Biển mây trắng cuồn cuộn", "Không khí vô cùng tinh khôi"],
    bestTimeToVisit: "Tháng 10 - Tháng 4 năm sau (Mùa sương mây dày)"
  }
];

export const LOCAL_PRODUCTS: LocalProduct[] = [
  {
    id: "tra-shan-tuyet",
    name: "Trà Shan Tuyết Cổ Thụ Hồ Thầu",
    category: "tea",
    price: "350.000",
    unit: "Hộp 200g",
    description: "Thu hái từ những cội chè cổ thụ hàng trăm năm tuổi trên đỉnh núi cao sương phủ Thôn Sơn Thành.",
    origin: "Đồi chè cổ thụ Sơn Thành - Xã Hồ Thầu",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    badge: "Sản phẩm OCOP 4 sao",
    ingredientsOrDetails: "100% búp chè Shan Tuyết cổ thụ 1 tôm 2 lá, sao thủ công, nước trà màu mật ong óng ả, hương ngát, vị chát dịu hậu ngọt đượm."
  },
  {
    id: "mat-ong-rung",
    name: "Mật Ong Rừng Nguyên Chất Sơn Thành",
    category: "food",
    price: "280.000",
    unit: "Chai 500ml",
    description: "Mật ong tự nhiên thu hoạch từ các dải rừng nguyên sinh Hồ Thầu, ngọt sánh thơm mùi hoa rừng.",
    origin: "Rừng đại ngàn Hồ Thầu - Sơn Thành",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1587049352847-81a56d773cae?auto=format&fit=crop&w=800&q=80",
    badge: "Đặc sản tự nhiên",
    ingredientsOrDetails: "Mật ong rừng tự nhiên nguyên chất, không pha trộn, giàu vi chất dưỡng chất bồi bổ sức khỏe."
  },
  {
    id: "cam-sanh-tuyen-quang",
    name: "Cam Sành Tuyên Quang Sơn Thành",
    category: "fruit",
    price: "45.000",
    unit: "kg",
    description: "Trái cam vỏ dày sần sùi, tép cam mọng nước, vị ngọt thanh tự nhiên đậm đà dư vị núi rừng.",
    origin: "Vườn cam hữu cơ Thôn Sơn Thành",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800&q=80",
    badge: "Mùa chính vụ",
    ingredientsOrDetails: "Trồng theo quy trình VietGAP an toàn, thu hoạch chín cây không dùng chất bảo quản."
  },
  {
    id: "mang-truc-muoi-ot",
    name: "Măng Trúc Núi Ngâm Ớt Mắc Khén",
    category: "food",
    price: "75.000",
    unit: "Hũ 800g",
    description: "Măng trúc rừng giòn sần sật ngâm cùng tỏi ớt núi và hạt mắc khén thơm nức mũi.",
    origin: "Chế biến thủ công bởi phụ nữ người Dao Sơn Thành",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    badge: "Bán chạy",
    ingredientsOrDetails: "Măng trúc tươi rừng Hồ Thầu, ớt cay, tỏi ta, hạt mắc khén, giấm nếp cẩm."
  },
  {
    id: "lap-xuong-gac-bep",
    name: "Lạp Xưởng Gác Bếp Thổ Cẩm",
    category: "food",
    price: "220.000",
    unit: "Gói 500g",
    description: "Thịt lợn đen bản địa ướp hạt dổi, mắc khén và gác trên bếp than củi màng khói thơm đặc trưng.",
    origin: "Hợp tác sản xuất ẩm thực Sơn Thành",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    badge: "Đặc sản Vùng cao",
    ingredientsOrDetails: "Thịt lợn bản đen tươi, ruột lợn, rượu men lá, gia vị mắc khén dổi rừng hun khói củi bã mía."
  },
  {
    id: "la-thuoc-tam-nguoi-dao",
    name: "Thuốc Tắm Thảo Mộc Người Dao Sơn Thành",
    category: "craft",
    price: "150.000",
    unit: "Túi 3 gói đun",
    description: "Bài thuốc tắm cổ truyền thu hái từ hơn 20 loại cây thuốc quý sâu trong lòng đại ngàn Hồ Thầu.",
    origin: "Bài thuốc gia truyền Dòng họ Lý - Sơn Thành",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80",
    badge: "Bài thuốc gia truyền",
    ingredientsOrDetails: "Lá đòn gãy, dây chằng phầy, cây màng tang, quế rừng, sả chanh núi... Giúp lưu thông khí huyết, sảng khoái tinh thần."
  }
];

export const CULTURAL_ITEMS: CulturalItem[] = [
  {
    id: "le-cap-sac",
    title: "Lễ Cấp Sắc Dân Tộc Dao",
    ethnicGroup: "Người Dao Tiền / Dao Đỏ",
    type: "festival",
    summary: "Nghi lễ trưởng thành quan trọng nhất mang giá trị tâm linh & giáo dục sâu sắc của người Dao.",
    description: "Lễ Cấp Sắc (còn gọi là Quầy Tăng) là nghi lễ bắt buộc chứng nhận người nam giới Dao đã trưởng thành, có tâm đức để gánh vác việc gia đình và cộng đồng. Trong nghi lễ, các thầy tào thực hiện các bài cúng cổ truyền, rèn luyện tính kỷ luật, lòng hiếu thảo và nghĩa khí. Đây là di sản văn hóa phi vật thể quốc gia tiêu biểu tại Tuyên Quang.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80",
    significance: "Giáo dục đạo đức, hướng thiện, bảo tồn cội nguồn dòng họ",
    period: "Tháng 11 - Tháng 1 âm lịch hàng năm"
  },
  {
    id: "trang-phuc-tho-cam",
    title: "Nghệ Thuật Thêu Thổ Cẩm Sơn Thành",
    ethnicGroup: "Người Dao & Tày",
    type: "costume",
    summary: "Những hoa văn tinh xảo thêu tay hoa lá, muông thú thể hiện tình yêu thiên nhiên đất trời.",
    description: "Trang phục truyền thống của người phụ nữ Dao tại Sơn Thành được chế tác hoàn toàn thủ công. Từ việc trồng lanh, nhuộm chàm đến từng nét thêu hoa văn chỉ màu rực rỡ trên tà áo, khăn đội đầu và yếm cài. Mỗi họa tiết là một câu chuyện huyền thoại về nguồn gốc lịch sử dân tộc.",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80",
    significance: "Lưu giữ nghệ thuật dân gian và bản sắc may mặc độc đáo",
    period: "Thực hiện quanh năm"
  },
  {
    id: "hat-pao-dung",
    title: "Làn Điệu Hát Páo Dung & Hát Then",
    ethnicGroup: "Người Dao & Tày",
    type: "music",
    summary: "Điệu hát giao duyên ngọt ngào, ngân vang giữa đại ngàn núi rừng Tuyên Quang.",
    description: "Páo Dung là tiếng lòng, là làn điệu dân ca mộc mạc của người Dao gửi gắm tâm tư tình cảm, lời răn dạy con cháu và tình yêu đôi lứa. Đi kèm với cây đàn Tính của người Tày, các buổi giao lưu Páo Dung dưới ánh lửa trại đêm Sơn Thành mang lại trải nghiệm lắng đọng sâu sắc cho du khách.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
    significance: "Bảo tồn làn điệu dân ca truyền thống vùng cao",
    period: "Các dịp lễ hội, mừng thọ, cưới hỏi và đón khách du lịch"
  },
  {
    id: "am-thuc-xoi-ngu-sac",
    title: "Mâm Cơm Ẩm Thực Vùng Cao Sơn Thành",
    ethnicGroup: "Cộng đồng các dân tộc",
    type: "cuisine",
    summary: "Sự kết hợp tinh tế từ nguyên liệu rau rừng, cá suối, nếp nương thơm dẻo.",
    description: "Mâm cơm đãi khách Sơn Thành rực rỡ sắc màu với Xôi Ngũ Sắc được nhuộm hoàn toàn bằng lá cẩm, củ nghệ, lá nếp rừng; Cá suối kẹp thanh trúc nướng than hồng; Măng đắng xào ngọn su su và thịt lợn bản đen quay giòn bì thơm phức.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
    significance: "Ngợi ca sự phong phú tài nguyên thiên nhiên ẩm thực địa phương",
    period: "Thưởng thức quanh năm"
  }
];

export const VILLAGE_EVENTS: VillageEvent[] = [
  {
    id: "ev-1",
    title: "Ngày Hội Văn Hóa & Du Lịch Thôn Sơn Thành",
    date: "15-10-2026",
    lunarDate: "15/09 Âm Lịch",
    location: "Nhà Văn Hóa Thôn Sơn Thành",
    description: "Sự kiện lớn nhất trong năm với các hoạt động thi giã xôi ngũ sắc, thi hái chè Shan Tuyết nhanh, biểu diễn Páo Dung và hội chợ gian hàng nông sản OCOP.",
    category: "tourism",
    status: "upcoming"
  },
  {
    id: "ev-2",
    title: "Lễ Cấp Sắc Truyền Thống Người Dao Tiền",
    date: "20-11-2026",
    lunarDate: "12/10 Âm Lịch",
    location: "Khu dân cư Bản Dao Sơn Thành",
    description: "Lễ hội tâm linh tôn vinh sự trưởng thành cho các nam thanh niên trong thôn, nghi lễ cúng tổ tiên nghiêng mình kính cẩn.",
    category: "festival",
    status: "annual"
  },
  {
    id: "ev-3",
    title: "Mùa Thu Hoạch Chè Thu Shan Tuyết Cổ Thụ",
    date: "05-09-2026",
    lunarDate: "25/07 Âm Lịch",
    location: "Đồi chè Shan Tuyết Sơn Thành",
    description: "Bà con lên đồi hái những búp chè thu thơm nhất, đón du khách trải nghiệm sao chè và thưởng trà trực tiếp tại xưởng.",
    category: "agricultural",
    status: "ongoing"
  },
  {
    id: "ev-4",
    title: "Hội Chợ Phiên Xã Hồ Thầu",
    date: "Chủ nhật hàng tuần",
    location: "Sân trung tâm Xã Hồ Thầu",
    description: "Nơi giao lưu trao đổi hàng hóa nông sản, váy thổ cẩm, đồ kim khí và gặp gỡ bạn bè rộn rã sắc màu áo dân tộc.",
    category: "meeting",
    status: "annual"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Đồi Chè Shan Tuyết Trong Sương",
    category: "landscape",
    imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80",
    caption: "Bình minh lên trên những cội chè cổ thụ bám rêu phong tại Sơn Thành.",
    photographer: "Nguyễn Văn Hùng"
  },
  {
    id: "g2",
    title: "Ruộng Bậc Thang Mùa Lúa Chín",
    category: "landscape",
    imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    caption: "Sắc vàng rực rỡ trải dài lưng chừng núi đồi Hồ Thầu.",
    photographer: "Lý Thị Mai"
  },
  {
    id: "g3",
    title: "Thiếu Nữ Dao Trong Trang Phục Thổ Cẩm",
    category: "people",
    imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80",
    caption: "Nụ cười rạng rỡ của người con gái bản Dao trong ngày hội làng.",
    photographer: "Trần Anh Tuấn"
  },
  {
    id: "g4",
    title: "Mâm Cơm Ẩm Thực Mùa Lúa Mới",
    category: "food",
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    caption: "Mâm cơm sum họp với xôi ngũ sắc, cá suối và lợn gác bếp.",
    photographer: "Homestay Sơn Thành"
  },
  {
    id: "g5",
    title: "Suối Cửa Rừng Trong Vắt",
    category: "landscape",
    imageUrl: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
    caption: "Dòng suối nguồn mát rượi chảy qua lòng thung lũng.",
    photographer: "Đoàn Phượt Việt"
  },
  {
    id: "g6",
    title: "Đêm Lửa Trại Tại Nhà Văn Hóa",
    category: "events",
    imageUrl: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
    caption: "Ánh lửa bùng cháy cùng điệu múa xòe thắt chặt tình đoàn kết.",
    photographer: "Đội Văn Nghệ Sơn Thành"
  }
];

export const INITIAL_REVIEWS: ReviewEntry[] = [
  {
    id: "rev-1",
    author: "Anh Hoàng Nam",
    origin: "Hà Nội",
    rating: 5,
    date: "12/06/2026",
    comment: "Chuyến đi tuyệt vời nhất mùa hè này! Cảnh núi rừng Sơn Thành đẹp bình yên mê hồn, nước lá thuốc tắm người Dao làm mình tỉnh cả người sau ngày leo núi. Mọi người ở đây ai cũng thân thiện nồng hậu!",
    avatarBg: "bg-emerald-600",
    likes: 18
  },
  {
    id: "rev-2",
    author: "Chị Minh Thảo",
    origin: "Hải Phòng",
    rating: 5,
    date: "28/05/2026",
    comment: "Trà Shan Tuyết Hồ Thầu thơm ngọt hậu quá đặc biệt. Mình mua hẳn 5 hộp về làm quà cho ông bà bố mẹ ai cũng khen nức nở. Sẽ còn quay lại Sơn Thành mùa lúa chín tháng 10 này!",
    avatarBg: "bg-teal-600",
    likes: 14
  },
  {
    id: "rev-3",
    author: "Gia đình Tuấn Anh",
    origin: "Tuyên Quang",
    rating: 5,
    date: "03/05/2026",
    comment: "Thôn Sơn Thành đổi thay từng ngày nhưng vẫn giữ nguyên vẹn nếp nhà sàn và bản sắc văn hóa Dao cổ truyền. Món xôi ngũ sắc và măng trúc ngâm ớt ngon khó cưỡng!",
    avatarBg: "bg-green-700",
    likes: 22
  }
];

export const TRAVEL_GUIDE = {
  routes: [
    {
      title: "Từ Hà Nội đến Thôn Sơn Thành (~180km)",
      steps: [
        "Chặng 1: Đi theo Cao tốc Hà Nội - Lào Cai (hoặc Quốc lộ 2) tới Trung tâm TP Tuyên Quang (~130km).",
        "Chặng 2: Tiếp tục di chuyển theo đường Quốc lộ hướng Chiêm Hóa / Hàm Yên để rẽ vào Tỉnh lộ hướng Xã Hồ Thầu (~50km).",
        "Chặng 3: Đi dọc đường bê tông uốn lượn rợp bóng cây xanh vào trung tâm Thôn Sơn Thành."
      ]
    }
  ],
  tips: [
    "Trang phục: Nên mang theo áo khoác mỏng vào mùa hè (vì đêm núi khá se lạnh) và áo ấm dày khi đến vào mùa thu đông.",
    "Giày dép: Chuẩn bị 1 đôi giày thể thao/leo núi chống trơn trượt để thoải mái đi dạo ruộng bậc thang & suối rừng.",
    "Phong tục tập quán: Khi vào nhà sàn, vui lòng bỏ giày dép bên ngoài, không xoa đầu trẻ em hay tự ý chạm vào bàn thờ gia tiên.",
    "Bảo vệ môi trường: Hãy cùng bà con Sơn Thành giữ gìn cảnh quan không vứt rác thải nhựa bừa bãi."
  ]
};
