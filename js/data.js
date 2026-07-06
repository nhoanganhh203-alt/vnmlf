/* ==========================================
   STATIC DATABASES (VIETNAMESE CONTEXT)
   ========================================== */
const PROVINCES = [
  'Hà Nội', 'TP Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Quảng Ninh', 'Bắc Ninh', 'Bình Dương',
  'Đồng Nai', 'Lâm Đồng', 'Khánh Hòa', 'Nghệ An', 'Thanh Hóa', 'Hà Tĩnh', 'Thừa Thiên Huế', 'Quảng Nam',
  'Đắk Lắk', 'Gia Lai', 'Tây Ninh', 'Bến Tre', 'Cà Mau', 'An Giang', 'Lạng Sơn', 'Lào Cai', 'Bắc Giang',
  'Bắc Kạn', 'Bạc Liêu', 'Bình Định', 'Bình Phước', 'Bình Thuận', 'Cao Bằng', 'Đắk Nông', 'Điện Biên',
  'Đồng Tháp', 'Hà Giang', 'Hà Nam', 'Hải Dương', 'Hậu Giang', 'Hòa Bình', 'Hưng Yên', 'Kon Tum',
  'Lai Châu', 'Long An', 'Nam Định', 'Ninh Bình', 'Ninh Thuận', 'Phú Thọ', 'Phú Yên', 'Quảng Bình',
  'Quảng Ngãi', 'Quảng Trị', 'Sóc Trăng', 'Sơn La', 'Thái Bình', 'Thái Nguyên', 'Tiền Giang', 'Trà Vinh',
  'Tuyên Quang', 'Vĩnh Long', 'Vĩnh Phúc', 'Yên Bái', 'Bà Rịa - Vũng Tàu'
];

const MALE_FIRST = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý'];
const MALE_MID = ['Văn', 'Đức', 'Hữu', 'Minh', 'Anh', 'Quốc', 'Thành', 'Tuấn', 'Mạnh', 'Đình', 'Xuân', 'Gia', 'Duy', 'Khánh'];
const MALE_LAST = ['Anh', 'Bảo', 'Cường', 'Dũng', 'Đạt', 'Đông', 'Duy', 'Gia', 'Hải', 'Hiếu', 'Hoàng', 'Hùng', 'Huy', 'Khoa', 'Kiên', 'Lâm', 'Long', 'Minh', 'Nam', 'Phong', 'Phúc', 'Quân', 'Quang', 'Sơn', 'Tài', 'Tân', 'Thành', 'Trung', 'Tuấn', 'Việt', 'Vy'];

const FEMALE_FIRST = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý'];
const FEMALE_MID = ['Thị', 'Ngọc', 'Phương', 'Minh', 'Thu', 'Thanh', 'Kiều', 'Như', 'Khánh', 'Diệu', 'Hồng', 'Tuyết', 'Cát', 'Trúc', 'Mỹ'];
const FEMALE_LAST = ['Anh', 'An', 'Chi', 'Cúc', 'Dung', 'Đào', 'Giang', 'Hà', 'Hân', 'Hằng', 'Hoa', 'Huệ', 'Hương', 'Huyền', 'Khánh', 'Lan', 'Linh', 'Liên', 'Mai', 'Mi', 'My', 'Nga', 'Ngọc', 'Nhi', 'Nhung', 'Oanh', 'Phương', 'Quỳnh', 'Thảo', 'Trang', 'Trinh', 'Tú', 'Vân', 'Vy', 'Yến'];

function generateName(gender) {
  let poolF = gender === 'Nam' ? MALE_FIRST : FEMALE_FIRST;
  let poolM = gender === 'Nam' ? MALE_MID : FEMALE_MID;
  let poolL = gender === 'Nam' ? MALE_LAST : FEMALE_LAST;
  let f = poolF[Math.floor(Math.random() * poolF.length)];
  let m = poolM[Math.floor(Math.random() * poolM.length)];
  let l = poolL[Math.floor(Math.random() * poolL.length)];
  return `${f} ${m} ${l}`;
}

// Hàm sinh tên ngẫu nhiên buộc trùng họ bố
function generateNameWithSurname(gender, surname) {
  let poolM = gender === 'Nam' ? MALE_MID : FEMALE_MID;
  let poolL = gender === 'Nam' ? MALE_LAST : FEMALE_LAST;
  let m = poolM[Math.floor(Math.random() * poolM.length)];
  let l = poolL[Math.floor(Math.random() * poolL.length)];
  return `${surname} ${m} ${l}`;
}

// Helper formatNumber locally inside data.js (before it is loaded in state.js)
function localFormatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function formatWealth(num) {
  if (num >= 1000000000000) {
    let rawBillion = num / 1000000000;
    return localFormatNumber(Math.round(rawBillion)) + " tỷ";
  } else if (num >= 1000000000) {
    let rawBillion = num / 1000000000;
    if (rawBillion % 1 === 0) return rawBillion + " tỷ";
    return rawBillion.toFixed(1).replace('.', ',') + " tỷ";
  } else if (num >= 1000000) {
    let rawMillion = num / 1000000;
    if (rawMillion % 1 === 0) return rawMillion + " triệu";
    return rawMillion.toFixed(1).replace('.', ',') + " triệu";
  } else if (num >= 1000) {
    return localFormatNumber(Math.round(num / 1000)) + " nghìn";
  }
  return num + " đồng";
}

const PRESET_FAMILY_BACKGROUNDS = [
  {
    name: "Gia đình YouTuber nổi tiếng ⭐⭐⭐⭐⭐",
    fatherJob: "YouTuber 5,2 triệu người đăng ký",
    motherJob: "Quản lý kênh & thương hiệu",
    residence: "Biệt thự 800m² tại TP.HCM",
    vehicles: ["Rolls-Royce Cullinan", "Ferrari 296 GTB", "Mercedes-Maybach GLS600"],
    familyWealth: 380000000000,
    cash: 1500000000,
    statsMod: { happiness: 20, health: 5, intellect: -5, appearance: 15, prestige: 35, integrity: -20, relationships: 15 }
  },
  {
    name: "Gia đình Chủ tập đoàn bất động sản ⭐⭐⭐⭐⭐",
    fatherJob: "Chủ tịch tập đoàn bất động sản",
    motherJob: "Phó Chủ tịch HĐQT",
    residence: "Dinh thự ven sông",
    vehicles: ["Máy bay riêng", "Trực thăng"],
    familyWealth: 12000000000000,
    cash: 30000000000,
    statsMod: { happiness: 20, health: 5, intellect: -5, appearance: 15, prestige: 40, integrity: -25, relationships: 15 }
  },
  {
    name: "Gia đình Chủ doanh nghiệp MMO ⭐⭐⭐⭐⭐",
    fatherJob: "Founder công ty MMO & Digital Marketing",
    motherJob: "CEO công ty quảng cáo",
    residence: "Biệt thự thông minh",
    vehicles: ["Lamborghini Urus", "Mercedes S-Class"],
    familyWealth: 620000000000,
    cash: 8000000000,
    statsMod: { happiness: 20, health: 5, intellect: -5, appearance: 15, prestige: 35, integrity: -20, relationships: 15 }
  },
  {
    name: "Gia đình Streamer số 1 ⭐⭐⭐⭐⭐",
    fatherJob: "Streamer 20 triệu follower",
    motherJob: "Idol TikTok",
    residence: "Penthouse hạng sang",
    vehicles: [],
    familyWealth: 250000000000,
    cash: 3000000000,
    statsMod: { happiness: 20, health: 5, intellect: -5, appearance: 15, prestige: 35, integrity: -20, relationships: 15 }
  },
  {
    name: "Gia đình Chủ ngân hàng ⭐⭐⭐⭐⭐",
    fatherJob: "Chủ tịch ngân hàng tư nhân",
    motherJob: "Thành viên HĐQT",
    residence: "Biệt phủ",
    vehicles: [],
    familyWealth: 25000000000000,
    cash: 50000000000,
    statsMod: { happiness: 20, health: 5, intellect: -5, appearance: 15, prestige: 40, integrity: -25, relationships: 15 }
  },
  {
    name: "Gia đình Chủ chuỗi siêu thị ⭐⭐⭐⭐",
    fatherJob: "Chủ chuỗi siêu thị toàn quốc",
    motherJob: "Giám đốc tài chính",
    residence: "Biệt thự cao cấp",
    vehicles: [],
    familyWealth: 1800000000000,
    cash: 15000000000,
    statsMod: { happiness: 15, health: 5, intellect: 10, appearance: 10, prestige: 25, integrity: -15, relationships: 10 }
  },
  {
    name: "Gia đình Chủ hãng game ⭐⭐⭐⭐",
    fatherJob: "Founder studio game",
    motherJob: "Giám đốc vận hành",
    residence: "Villa",
    vehicles: [],
    familyWealth: 520000000000,
    cash: 5000000000,
    statsMod: { happiness: 15, health: 5, intellect: 10, appearance: 10, prestige: 25, integrity: -15, relationships: 10 }
  },
  {
    name: "Gia đình Bác sĩ nổi tiếng ⭐⭐⭐⭐",
    fatherJob: "Giám đốc bệnh viện tư",
    motherJob: "Bác sĩ chuyên khoa",
    residence: "Biệt thự",
    vehicles: [],
    familyWealth: 65000000000,
    cash: 800000000,
    statsMod: { happiness: 15, health: 10, intellect: 15, appearance: 10, prestige: 25, integrity: 10, relationships: 12 }
  },
  {
    name: "Gia đình Luật sư ⭐⭐⭐⭐",
    fatherJob: "Luật sư điều hành hãng luật",
    motherJob: "Công chứng viên",
    residence: "Nhà phố cao cấp",
    vehicles: [],
    familyWealth: 48000000000,
    cash: 600000000,
    statsMod: { happiness: 12, health: 5, intellect: 20, appearance: 10, prestige: 25, integrity: 10, relationships: 12 }
  },
  {
    name: "Gia đình Chủ chuỗi nhà hàng ⭐⭐⭐⭐",
    fatherJob: "Chủ chuỗi lẩu nướng",
    motherJob: "Điều hành nhà hàng",
    residence: "Biệt thự",
    vehicles: [],
    familyWealth: 180000000000,
    cash: 2000000000,
    statsMod: { happiness: 15, health: 5, intellect: 10, appearance: 10, prestige: 25, integrity: -15, relationships: 10 }
  },
  {
    name: "Gia đình Chủ nhà máy ⭐⭐⭐⭐",
    fatherJob: "Chủ nhà máy sản xuất nội thất",
    motherJob: "Kế toán trưởng",
    residence: "Villa",
    vehicles: [],
    familyWealth: 120000000000,
    cash: 1200000000,
    statsMod: { happiness: 15, health: 5, intellect: 10, appearance: 10, prestige: 25, integrity: -15, relationships: 10 }
  },
  {
    name: "Gia đình Công an ⭐⭐⭐",
    fatherJob: "Lãnh đạo đơn vị công an cấp tỉnh",
    motherJob: "Giáo viên THPT",
    residence: "Nhà phố",
    vehicles: [],
    familyWealth: 12000000000,
    cash: 200000000,
    statsMod: { happiness: 10, health: 5, intellect: 15, appearance: 5, prestige: 20, integrity: 10, relationships: 15 }
  },
  {
    name: "Gia đình Quân đội ⭐⭐⭐",
    fatherJob: "Sĩ quan cấp tá",
    motherJob: "Bác sĩ quân y",
    residence: "Nhà công vụ",
    vehicles: [],
    familyWealth: 8000000000,
    cash: 120000000,
    statsMod: { happiness: 10, health: 10, intellect: 15, appearance: 0, prestige: 20, integrity: 15, relationships: 12 }
  },
  {
    name: "Gia đình Giáo viên ⭐⭐",
    fatherJob: "Giáo viên THPT",
    motherJob: "Giảng viên đại học",
    residence: "Nhà phố nhỏ",
    vehicles: [],
    familyWealth: 4000000000,
    cash: 80000000,
    statsMod: { happiness: 10, health: 5, intellect: 10, appearance: 0, prestige: 10, integrity: 15, relationships: 10 }
  },
  {
    name: "Gia đình Kỹ sư công nghệ ⭐⭐⭐",
    fatherJob: "Kỹ sư AI",
    motherJob: "Product Manager",
    residence: "Chung cư cao cấp",
    vehicles: [],
    familyWealth: 22000000000,
    cash: 350000000,
    statsMod: { happiness: 10, health: 5, intellect: 20, appearance: 5, prestige: 15, integrity: 10, relationships: 10 }
  },
  {
    name: "Gia đình Chủ cửa hàng điện thoại ⭐⭐⭐",
    fatherJob: "Chủ chuỗi cửa hàng điện thoại",
    motherJob: "Quản lý kinh doanh",
    residence: "Nhà mặt phố",
    vehicles: [],
    familyWealth: 30000000000,
    cash: 500000000,
    statsMod: { happiness: 10, health: 0, intellect: 15, appearance: 10, prestige: 15, integrity: -5, relationships: 15 }
  },
  {
    name: "Gia đình Tiểu thương ⭐⭐",
    fatherJob: "Kinh doanh vật liệu xây dựng",
    motherJob: "Bán quần áo",
    residence: "Nhà mặt tiền",
    vehicles: [],
    familyWealth: 9000000000,
    cash: 150000000,
    statsMod: { happiness: 5, health: 0, intellect: 5, appearance: 5, prestige: 5, integrity: 5, relationships: 20 }
  },
  {
    name: "Gia đình Công nhân ⭐",
    fatherJob: "Công nhân khu công nghiệp",
    motherJob: "Công nhân may",
    residence: "Nhà cấp 4",
    vehicles: [],
    familyWealth: 700000000,
    cash: 5000000,
    statsMod: { happiness: 5, health: 10, intellect: 5, appearance: -5, prestige: -10, integrity: 15, relationships: 10 }
  },
  {
    name: "Gia đình Nông dân ⭐",
    fatherJob: "Trồng cây ăn quả",
    motherJob: "Chăn nuôi",
    residence: "Nhà vườn",
    vehicles: [],
    familyWealth: 1500000000,
    cash: 10000000,
    statsMod: { happiness: -5, health: 15, intellect: 0, appearance: -10, prestige: -15, integrity: 20, relationships: 5 }
  },
  {
    name: "Gia đình Hộ nghèo ⭐",
    fatherJob: "Lao động tự do",
    motherJob: "Bán hàng rong",
    residence: "Nhà cấp 4 cũ",
    vehicles: [],
    familyWealth: 80000000,
    cash: 500000,
    statsMod: { happiness: -10, health: 5, intellect: 5, appearance: -10, prestige: -20, integrity: 20, relationships: 5 }
  }
];

const DYNAMIC_JOBS_FATHER = {
  tier1: [
    "Phụ hồ công trình", "Người bán vé số dạo", "Người thu mua phế liệu", "Tài xế Grab chở khách", 
    "Xe ôm truyền thống", "Phục vụ quán trà sữa", "Bảo vệ dân phố", "Bốc xếp ở chợ đầu mối", 
    "Thợ đánh giày", "Lao động tự do", "Công nhân dệt may", "Công nhân da giày", 
    "Thợ lò khai thác than", "Thợ hàn xì tự do", "Thợ cơ khí sửa xe cỏ", "Nông dân cấy lúa", 
    "Ngư dân đi biển thuê", "Thợ sửa khóa vỉa hè", "Thợ thông cống", "Người làm vườn thuê"
  ],
  tier2: [
    "Giáo viên tiểu học công lập", "Giáo viên mầm non tư thục", "Công chức UBND xã", 
    "Nhân viên văn thư lưu trữ", "Tài xế taxi công nghệ", "Thợ làm tóc tiệm bình dân", 
    "Thợ xăm hình nghệ thuật", "Kế toán viên doanh nghiệp nhỏ", "Nhân viên tín dụng ngân hàng", 
    "Kỹ thuật viên lắp đặt mạng", "Nhân viên bán hàng siêu thị", "Thợ điện nước dân dụng", 
    "Chủ tiệm tạp hóa nhỏ", "Tiểu thương bán rau chợ lẻ", "Tài xế lái xe tải nhỏ", 
    "Nhân viên giữ kho", "Tiếp tân khách sạn 2 sao", "Thiết kế đồ họa junior", 
    "Biên tập viên báo điện tử", "Trưởng ca siêu thị mini"
  ],
  tier3: [
    "Giáo viên THPT chuyên", "Giảng viên đại học công lập", "Kỹ sư phần mềm Fullstack", 
    "Kỹ sư AI & Machine Learning", "Chuyên viên phân tích tài chính SSI", "Trưởng phòng nhân sự công ty nhỏ", 
    "Bác sĩ đa khoa bệnh viện tỉnh", "Luật sư tư vấn doanh nghiệp", "Kỹ sư giám sát công trình xây dựng", 
    "Kiểm toán viên KPMG", "Tiếp viên hàng không Vietnam Airlines", "Phi công phó Vietjet Air", 
    "Phóng viên báo Tuổi Trẻ", "Biên dịch viên cabin tự do", "Kiến trúc sư thiết kế nội thất", 
    "Quản lý nhà hàng ẩm thực", "Trưởng nhóm Marketing Agency", "Chủ tiệm sửa xe phân khối lớn", 
    "Thầu xây dựng nhà dân dụng", "Chủ tiệm vàng bạc nhỏ"
  ],
  tier4: [
    "Giám đốc chi nhánh Vietcombank", "Trưởng khoa bệnh viện phụ sản", "Bác sĩ thẩm mỹ viện uy tín", 
    "Luật sư tranh tụng danh tiếng", "Founder studio game di động", "Chủ chuỗi lẩu nướng BBQ", 
    "Chủ nhà máy sản xuất đồ nội thất", "Chủ xưởng may mặc xuất khẩu", "Cơ trưởng Boeing 787", 
    "CEO startup công nghệ AI", "Nhà đầu vt bất động sản tự do", "Chủ chuỗi cửa hàng điện thoại di động", 
    "KOL Streamer có tiếng", "YouTuber review công nghệ (100k sub)", "Giám đốc tài chính (CFO) công ty lớn", 
    "Giám đốc vận hành (COO) doanh nghiệp logistics"
  ],
  tier5: [
    "Chủ tịch tập đoàn bất động sản", "Chủ tịch ngân hàng tư nhân lớn", "Founder công ty MMO & Digital Marketing", 
    "Streamer hàng đầu (20M follower)", "YouTuber nổi tiếng (5.2M subscriber)", "Phó Chủ tịch HĐQT tập đoàn thép lớn", 
    "CEO tổng công ty logistics xuyên quốc gia", "Chủ chuỗi siêu thị bán lẻ toàn quốc", "Chủ hãng hàng không tư nhân", 
    "Nhà đầu tư tài chính quốc tế", "Nhà đầu tư chứng khoán mập cá nhân", "Trùm xuất khẩu nông sản hàng đầu", 
    "Chủ chuỗi resort nghỉ dưỡng 5 sao"
  ]
};

const DYNAMIC_JOBS_MOTHER = {
  tier1: [
    "Bán hàng rong vỉa hè", "Lao công dọn dẹp vệ sinh", "Công nhân may khu công nghiệp", 
    "Công nhân da giày", "Thợ may vá tại nhà", "Phục vụ quán cơm bình dân", 
    "Thu mua ve chai phế liệu", "Nội trợ chăm lo gia đình", "Trồng trọt chăn nuôi lợn", 
    "Bán vé số dạo", "Nhân viên rửa bát quán ăn", "Giúp việc gia đình theo giờ", 
    "Bán hoa quả dạo", "Công nhân phân loại rác", "Nhân viên đóng gói hàng hóa"
  ],
  tier2: [
    "Giáo viên mầm non công lập", "Giáo viên tiểu học tư thục", "Kế toán viên doanh nghiệp nhỏ", 
    "Nhân viên phòng giao dịch ngân hàng", "Bán hàng online quần áo", "Tiểu thương sạp chợ lẻ", 
    "Tiếp tân thẩm mỹ viện nhỏ", "Nhân viên tư vấn bảo hiểm", "Thủ quỹ công ty", 
    "Nhân viên chăm sóc khách hàng", "Nhân viên bán thuốc tây", "Trang điểm cô dâu tự do", 
    "Nữ công gia chánh làm bánh bán", "Nhân viên hành chính văn phòng", "Quản lý tiệm giặt là"
  ],
  tier3: [
    "Giảng viên đại học tư thục", "Bác sĩ khoa nhi bệnh viện quận", "Dược sĩ đại học chủ nhà thuốc", 
    "Trưởng nhóm tuyển dụng nhân sự", "Biên dịch viên tiếng Anh chuyên nghiệp", "Kiểm toán viên EY", 
    "Tiếp viên hàng không trưởng", "Nhà báo viết mảng kinh tế", "Nhà thiết kế thời trang local brand", 
    "Kiến trúc sư thiết kế cảnh quan", "Quản lý spa chăm sóc sắc đẹp", "Chuyên viên truyền thông Marketing", 
    "Chủ tiệm bánh ngọt nổi tiếng", "Chủ tiệm làm tóc & móng VIP", "Chuyên viên phân tích chứng khoán"
  ],
  tier4: [
    "Giám đốc nhân sự (CHRO) tập đoàn", "Bác sĩ chuyên khoa thẩm mỹ", "Giám đốc tài chính (CFO) chuỗi siêu thị", 
    "Phó giám đốc bệnh viện tư nhân", "CEO công ty quảng cáo truyền thông", "Đại lý phân phối mỹ phẩm độc quyền", 
    "Điều hành chuỗi nhà hàng lẩu", "Kế toán trưởng tổng công ty", "Livestreamer bán hàng nổi tiếng", 
    "KOL Tik Tok nổi tiếng", "Chủ thương hiệu trang sức đá quý", "Giám đốc vận hành studio game"
  ],
  tier5: [
    "Phó Chủ tịch HĐQT tập đoàn bất động sản", "Thành viên HĐQT ngân hàng thương mại", 
    "CEO công ty quảng cáo & sự kiện lớn", "Idol TikTok hàng đầu Việt Nam", "Quản lý thương hiệu & kênh YouTube lớn", 
    "Nhà đầu tư chứng khoán chuyên nghiệp chuyên sỉ", "Chủ tịch Quỹ từ thiện Tập đoàn", 
    "Chủ tịch chuỗi hệ thống giáo dục quốc tế", "Phu nhân tập đoàn danh tiếng", "Cổ đông lớn tập đoàn bán lẻ"
  ]
};

const WEALTH_LEVELS = [
  {
    level: 1,
    stars: 1,
    name: "Hộ nghèo",
    tier: "tier1",
    familyWealthRange: [80000000, 150000000],
    playerCashRange: [500000, 1000000],
    residences: ["Nhà cấp 4 cũ dột nát", "Phòng trọ hộp diêm chật hẹp", "Nhà tạm bợ ven sông"],
    statsMod: { happiness: -10, health: 5, intellect: 5, appearance: -10, prestige: -20, integrity: 20, relationships: 5 }
  },
  {
    level: 2,
    stars: 1,
    name: "Cận nghèo / Nông dân",
    tier: "tier1",
    familyWealthRange: [150000000, 500000000],
    playerCashRange: [5000000, 10000000],
    residences: ["Nhà vườn nông thôn", "Nhà ngói đơn sơ miền quê", "Nhà cấp 4 vùng ven"],
    statsMod: { happiness: -5, health: 15, intellect: 0, appearance: -10, prestige: -15, integrity: 20, relationships: 5 }
  },
  {
    level: 3,
    stars: 1,
    name: "Gia đình Công nhân",
    tier: "tier1",
    familyWealthRange: [500000000, 1000000000],
    playerCashRange: [5000000, 20000000],
    residences: ["Nhà cấp 4 kiên cố", "Căn hộ chung cư nhà ở xã hội", "Nhà tập thể cũ"],
    statsMod: { happiness: 5, health: 10, intellect: 5, appearance: -5, prestige: -10, integrity: 15, relationships: 10 }
  },
  {
    level: 4,
    stars: 2,
    name: "Gia đình Tiểu thương bình dân",
    tier: "tier2",
    familyWealthRange: [1500000000, 4000000000],
    playerCashRange: [50000000, 150000000],
    residences: ["Nhà mặt tiền nhỏ kinh doanh", "Nhà trong ngõ hẻm xe máy", "Căn hộ chung cư giá rẻ"],
    statsMod: { happiness: 5, health: 0, intellect: 5, appearance: 5, prestige: 5, integrity: 5, relationships: 20 }
  },
  {
    level: 5,
    stars: 2,
    name: "Gia đình Giáo viên / Công chức",
    tier: "tier2",
    familyWealthRange: [4000000000, 8000000000],
    playerCashRange: [80000000, 200000000],
    residences: ["Nhà phố nhỏ trung tâm", "Căn hộ chung cư trung cấp", "Nhà ngõ rộng ô tô đỗ"],
    statsMod: { happiness: 10, health: 5, intellect: 10, appearance: 0, prestige: 10, integrity: 15, relationships: 10 }
  },
  {
    level: 6,
    stars: 3,
    name: "Gia đình Kỹ sư / Chuyên gia",
    tier: "tier3",
    familyWealthRange: [9000000000, 22000000000],
    playerCashRange: [250000000, 400000000],
    residences: ["Căn hộ chung cư cao cấp", "Nhà phố liên kề hiện đại", "Nhà mặt phố sầm uất nhỏ"],
    statsMod: { happiness: 10, health: 5, intellect: 20, appearance: 5, prestige: 15, integrity: 10, relationships: 10 }
  },
  {
    level: 7,
    stars: 3,
    name: "Gia đình Chủ cửa hàng / Doanh nghiệp nhỏ",
    tier: "tier3",
    familyWealthRange: [23000000000, 45000000000],
    playerCashRange: [450000000, 900000000],
    residences: ["Nhà mặt phố kinh doanh lớn", "Biệt thự song lập ven đô", "Căn hộ Penthouse nhỏ"],
    statsMod: { happiness: 10, health: 0, intellect: 15, appearance: 10, prestige: 15, integrity: -5, relationships: 15 }
  },
  {
    level: 8,
    stars: 4,
    name: "Gia đình Luật sư / Bác sĩ nổi tiếng",
    tier: "tier4",
    familyWealthRange: [48000000000, 90000000000],
    playerCashRange: [600000000, 1500000000],
    residences: ["Nhà phố cao cấp trung tâm Q.1", "Căn hộ Duplex sang trọng", "Biệt thự đơn lập VIP"],
    statsMod: { happiness: 12, health: 5, intellect: 20, appearance: 10, prestige: 25, integrity: 10, relationships: 12 }
  },
  {
    level: 9,
    stars: 4,
    name: "Gia đình Chủ nhà máy / Hãng game",
    tier: "tier4",
    familyWealthRange: [100000000000, 550000000000],
    playerCashRange: [1200000000, 6000000000],
    residences: ["Villa sân vườn rộng lớn", "Dinh thự kiểu Pháp", "Căn hộ Penthouse view sông Sài Gòn"],
    statsMod: { happiness: 15, health: 5, intellect: 15, appearance: 12, prestige: 30, integrity: -10, relationships: 15 }
  },
  {
    level: 10,
    stars: 5,
    name: "Gia đình Tài phiệt / Chủ tập đoàn",
    tier: "tier5",
    familyWealthRange: [600000000000, 25000000000000],
    playerCashRange: [1500000000, 50000000000],
    residences: ["Biệt phủ nguy nga rộng 1000m²", "Dinh thự ven sông Thảo Điền", "Lâu đài kiến trúc hoàng gia Pháp"],
    statsMod: { happiness: 20, health: 5, intellect: -5, appearance: 15, prestige: 35, integrity: -20, relationships: 15 }
  }
];

const INDUSTRY_COMPETITORS = {
  "Công nghệ & Viễn thông": [
    "Viettel Group", "FPT Corporation", "Vingroup", "CMC Corporation", "VNPT", "MobiFone", 
    "VNG Corporation", "One Mount Group", "MISA", "Base.vn", "Sapo", "Haravan", "Cốc Cốc", 
    "Be Group", "MoMo", "ZaloPay", "Sky Mavis", "TMA Solutions", "NashTech Vietnam", "Rikkeisoft", 
    "KMS Technology", "Axon Active", "GMO-Z.com RUNSYSTEM", "GHTK Technology", "VCCorp", 
    "Appota", "NextTech Group", "VTI Group", "Gapo"
  ],
  "Ngân hàng": [
    "Vietcombank", "BIDV", "VietinBank", "Agribank", "Techcombank", "MB Bank", "ACB", 
    "VPBank", "HDBank", "TPBank", "SHB", "Sacombank", "SeABank", "OCB", "Eximbank", 
    "ABBank", "Nam A Bank", "LPBank", "PVcomBank", "VIB"
  ],
  "Bất động sản": [
    "Vingroup", "Novaland", "Sun Group", "Ecopark", "BIM Group", "Khang Điền", "Nam Long", 
    "Đất Xanh", "Phát Đạt", "Văn Phú Invest", "CEO Group", "Hải Phát", "Hưng Thịnh", 
    "Masterise Homes", "Gamuda Land Việt Nam"
  ],
  "Sản xuất": [
    "Hòa Phát", "Hoa Sen Group", "Tôn Đông Á", "VinFast", "THACO", "VEAM", "Viglacera", 
    "Vicostone", "An Phát Holdings", "Nhựa Bình Minh", "Nhựa Tiền Phong"
  ],
  "Thực phẩm": [
    "Masan Group", "Vinamilk", "TH True Milk", "Nutifood", "Acecook Việt Nam", "Vissan", 
    "KIDO Group", "Dabaco", "PAN Group", "Minh Phú Seafood", "Vĩnh Hoàn", "Ba Huân"
  ],
  "Bán lẻ": [
    "WinCommerce", "Thế Giới Di Động", "FPT Retail", "CellphoneS", "Hoàng Hà Mobile", 
    "Điện Máy Chợ Lớn", "Nguyễn Kim", "Con Cưng", "KidsPlaza", "Pharmacity", "Long Châu", "An Khang"
  ],
  "Logistics": [
    "Viettel Post", "Vietnam Post", "Giao Hàng Nhanh", "Giao Hàng Tiết Kiệm", "Ninja Van", 
    "BEST Express", "J&T Express", "DHL Việt Nam", "FedEx Việt Nam", "UPS Việt Nam"
  ],
  "Hàng không": [
    "Vietnam Airlines", "Vietjet Air", "Bamboo Airways", "Pacific Airlines", "Vasco"
  ],
  "Du lịch": [
    "Saigontourist", "Vietravel", "Fiditour", "BestPrice", "Lux Travel DMC", "Flamingo Holdings"
  ],
  "Game": [
    "VNGGames", "Sky Mavis", "Amanotes", "Falcon Game Studio", "iKame Global", "ABI Game Studio", "Onesoft"
  ],
  "Truyền thông": [
    "VCCorp", "Yeah1", "DatVietVAC", "Galaxy Media", "POPS Worldwide", "Yeah1 Network"
  ],
  "Y tế": [
    "Hoàn Mỹ", "Vinmec", "Tâm Anh", "FV Hospital", "Medlatec", "Thu Cúc"
  ],
  "Giáo dục": [
    "Vinschool", "FPT Education", "Nguyễn Hoàng Group", "ILA", "Apollo English", "VUS", "YOLA", 
    "IELTS Fighter", "The IELTS Workshop"
  ]
};

function generateDynamicFamilyBackground() {
  let rand = Math.random();
  let level = 1;
  if (rand < 0.10) level = 1;
  else if (rand < 0.22) level = 2;
  else if (rand < 0.35) level = 3;
  else if (rand < 0.50) level = 4;
  else if (rand < 0.65) level = 5;
  else if (rand < 0.77) level = 6;
  else if (rand < 0.87) level = 7;
  else if (rand < 0.94) level = 8;
  else if (rand < 0.98) level = 9;
  else level = 10;

  let config = WEALTH_LEVELS[level - 1];
  let fJob = DYNAMIC_JOBS_FATHER[config.tier][Math.floor(Math.random() * DYNAMIC_JOBS_FATHER[config.tier].length)];
  let mJob = DYNAMIC_JOBS_MOTHER[config.tier][Math.floor(Math.random() * DYNAMIC_JOBS_MOTHER[config.tier].length)];
  
  let familyWealth = Math.round(config.familyWealthRange[0] + Math.random() * (config.familyWealthRange[1] - config.familyWealthRange[0]));
  let playerCash = Math.round(config.playerCashRange[0] + Math.random() * (config.playerCashRange[1] - config.playerCashRange[0]));
  let residence = config.residences[Math.floor(Math.random() * config.residences.length)];
  
  let starStr = "⭐".repeat(config.stars);
  let name = `Gia đình ${config.name} ${starStr}`;
  let desc = `👨 Bố: ${fJob}\n👩 Mẹ: ${mJob}\n🏠 ${residence}\n💰 Tổng tài sản gia đình: ${formatWealth(familyWealth)}\n🎁 Quỹ cho bạn từ nhỏ: ${formatWealth(playerCash)}`;

  return {
    name: name,
    desc: desc,
    fatherJob: fJob,
    motherJob: mJob,
    residence: residence,
    vehicles: [],
    familyWealth: familyWealth,
    cash: playerCash,
    statsMod: config.statsMod
  };
}

function getRandomFamilyBackground() {
  if (Math.random() < 0.5) {
    let preset = PRESET_FAMILY_BACKGROUNDS[Math.floor(Math.random() * PRESET_FAMILY_BACKGROUNDS.length)];
    let copy = { ...preset };
    let vehicleStr = copy.vehicles && copy.vehicles.length > 0 ? `\n🚗 ${copy.vehicles.join(', ')}` : "";
    copy.desc = `👨 Bố: ${copy.fatherJob}\n👩 Mẹ: ${copy.motherJob}\n🏠 ${copy.residence}${vehicleStr}\n💰 Tổng tài sản gia đình: ${formatWealth(copy.familyWealth)}\n🎁 Tiền đứng tên bạn khi sinh: ${formatWealth(copy.cash)}`;
    return copy;
  } else {
    return generateDynamicFamilyBackground();
  }
}

const FAMILY_BACKGROUNDS = PRESET_FAMILY_BACKGROUNDS;

const REAL_ESTATE_ITEMS = [
  // PHÂN KHÚC NHÀ Ở / CHUNG CƯ / BIỆT THỰ
  { id: 're1', name: 'Phòng trọ hộp diêm (Cầu Giấy / Tân Bình)', price: 300000000, rent: 18000000, type: 'house' },
  { id: 're2', name: 'Chung cư tái định cư cũ (Hoàng Mai / Quận 8)', price: 900000000, rent: 48000000, type: 'house' },
  { id: 're3', name: 'Chung cư mini (Quận 9 / Hà Đông)', price: 1500000000, rent: 60000000, type: 'house' },
  { id: 're4', name: 'Nhà tập thể cũ trung tâm (Đống Đa / Quận 3)', price: 2200000000, rent: 84000000, type: 'house' },
  { id: 're5', name: 'Nhà ngõ hẻm xe máy (Thanh Xuân / Gò Vấp)', price: 3500000000, rent: 120000000, type: 'house' },
  { id: 're6', name: 'Nhà phố liền kề (Bình Chánh / Nam Từ Liêm)', price: 5000000000, rent: 180000000, type: 'house' },
  { id: 're7', name: 'Căn hộ chung cư cao cấp (Vinhomes / Sala)', price: 8000000000, rent: 360000000, type: 'house' },
  { id: 're8', name: 'Nhà mặt phố kinh doanh sầm uất (Quận 1 / Hoàn Kiếm)', price: 45000000000, rent: 1500000000, type: 'house' },
  { id: 're9', name: 'Biệt thự sân vườn VIP (Thảo Điền / Ciputra)', price: 25000000000, rent: 800000000, type: 'house' },
  { id: 're10', name: 'Penthouse thông tầng view sông Sài Gòn / Hồ Tây', price: 60000000000, rent: 2400000000, type: 'house' },

  // PHÂN KHÚC ĐẤT NỀN DỰ ÁN (CÓ THỂ XÂY DỰNG KHAI THÁC)
  { id: 're11', name: 'Đất nông nghiệp chờ lên thổ cư (Củ Chi / Sóc Sơn)', price: 800000000, rent: 0, type: 'land', buildCost: 500000000, rentAfterBuild: 36000000 },
  { id: 're12', name: 'Đất nền phân lô vùng ven (Long An / Bắc Ninh)', price: 1200000000, rent: 0, type: 'land', buildCost: 800000000, rentAfterBuild: 60000000 },
  { id: 're13', name: 'Đất nền dự án (Thủ Thiêm / Hòa Lạc)', price: 2000000000, rent: 0, type: 'land', buildCost: 1000000000, rentAfterBuild: 120000000 },
  { id: 're14', name: 'Lô đất góc ven biển nghỉ dưỡng (Đà Nẵng / Phú Quốc)', price: 12000000000, rent: 0, type: 'land', buildCost: 5000000000, rentAfterBuild: 600000000 },

  // PHÂN KHÚC BẤT ĐỘNG SẢN THƯƠNG MẠI
  { id: 'cre1', name: 'Sạp hàng chợ đầu mối (Đồng Xuân / Bến Thành)', price: 1500000000, rent: 120000000, type: 'commercial' },
  { id: 'cre2', name: 'Kios nhà phố thương mại (Shophouse Vinhomes)', price: 6000000000, rent: 450000000, type: 'commercial' },
  { id: 'cre3', name: 'Khách sạn boutique / Homestay nghỉ dưỡng vùng ven', price: 15000000000, rent: 1100000000, type: 'commercial' },
  { id: 'cre4', name: 'Đất nông nghiệp làm trang trại sinh thái', price: 3000000000, rent: 180000000, type: 'commercial' },
  { id: 'cre5', name: 'Tòa nhà văn phòng cho thuê (Trung tâm Q.1 / Cầu Giấy)', price: 80000000000, rent: 5500000000, type: 'commercial' }
];

const VEHICLE_DATABASE = [
  // PHÂN KHÚC XE MÁY / XE HAI BÁNH
  { id: 'v1', name: 'Xe đạp điện Asama học sinh', price: 8000000, maintenance: 200000, minAge: 12, prestigeMod: 0, appearanceMod: 0 },
  { id: 'v16', name: 'Xe đạp Thống Nhất cổ truyền', price: 1500000, maintenance: 50000, minAge: 10, prestigeMod: 0, appearanceMod: 0 },
  { id: 'v17', name: 'Xe máy Honda Cub cúp 50cc', price: 15000000, maintenance: 400000, minAge: 15, prestigeMod: 1, appearanceMod: 1 },
  { id: 'v2', name: 'Xe máy Honda Wave Alpha', price: 20000000, maintenance: 1000000, minAge: 16, prestigeMod: 2, appearanceMod: 0 },
  { id: 'v3', name: 'Xe côn tay Yamaha Exciter "Trẻ trâu"', price: 45000000, maintenance: 2000000, minAge: 18, prestigeMod: 4, appearanceMod: -2 },
  { id: 'v4', name: 'Xe tay ga Honda Vision quốc dân', price: 35000000, maintenance: 1500000, minAge: 18, prestigeMod: 3, appearanceMod: 3 },
  { id: 'v18', name: 'Xe tay ga Vespa Sprint thời trang', price: 90000000, maintenance: 2500000, minAge: 18, prestigeMod: 8, appearanceMod: 8 },
  { id: 'v5', name: 'Xe tay ga Honda SH Ý sang chảnh', price: 100000000, maintenance: 3000000, minAge: 18, prestigeMod: 10, appearanceMod: 7 },
  { id: 'v6', name: 'Phân khối lớn Ducati Monster', price: 400000000, maintenance: 15000000, minAge: 18, prestigeMod: 15, appearanceMod: 12 },

  // PHÂN KHÚC Ô TÔ TIÊU DÙNG & GIA ĐÌNH
  { id: 'v7', name: 'Ô tô cỏ Kia Morning cũ chạy dịch vụ', price: 250000000, maintenance: 8000000, minAge: 18, prestigeMod: 5, appearanceMod: 1 },
  { id: 'v8', name: 'Ô tô điện VinFast VF5', price: 500000000, maintenance: 5000000, minAge: 18, prestigeMod: 8, appearanceMod: 4 },
  { id: 'v9', name: 'Xe bán tải Ford Ranger hầm hố', price: 800000000, maintenance: 18000000, minAge: 18, prestigeMod: 15, appearanceMod: 8 },
  { id: 'v19', name: 'Xe bán tải điện VinFast VF Wild', price: 900000000, maintenance: 15000000, minAge: 18, prestigeMod: 20, appearanceMod: 10 },
  { id: 'v10', name: 'Ô tô điện VinFast VF8 thời thượng', price: 1100000000, maintenance: 20000000, minAge: 18, prestigeMod: 25, appearanceMod: 12 },
  { id: 'v20', name: 'Ô tô điện VinFast VF9 (Xe chủ tịch nội địa)', price: 2200000000, maintenance: 35000000, minAge: 18, prestigeMod: 35, appearanceMod: 15 },
  { id: 'v11', name: 'Sedan gia đình Toyota Camry', price: 1400000000, maintenance: 22000000, minAge: 18, prestigeMod: 28, appearanceMod: 10 },

  // PHÂN KHÚC XE HẠNG SANG & SIÊU XE ĐẠI GIA
  { id: 'v12', name: 'SUV hạng sang Mercedes-Benz GLC 300', price: 2800000000, maintenance: 50000000, minAge: 18, prestigeMod: 40, appearanceMod: 18 },
  { id: 'v13', name: 'Xe VIP dành cho doanh nhân Porsche Panamera', price: 6000000000, maintenance: 90000000, minAge: 18, prestigeMod: 60, appearanceMod: 25 },
  { id: 'v22', name: 'Xe siêu sang Bentley Continental GT', price: 20000000000, maintenance: 180000000, minAge: 18, prestigeMod: 80, appearanceMod: 32 },
  { id: 'v14', name: 'Siêu xe thể thao Lamborghini Huracan', price: 18000000000, maintenance: 200000000, minAge: 18, prestigeMod: 85, appearanceMod: 35 },
  { id: 'v21', name: 'Siêu xe Ferrari SF90 Stradale', price: 40000000000, maintenance: 300000000, minAge: 18, prestigeMod: 95, appearanceMod: 38 },
  { id: 'v15', name: 'Đỉnh cao chủ tịch Rolls-Royce Phantom', price: 50000000000, maintenance: 400000000, minAge: 18, prestigeMod: 100, appearanceMod: 40 }
];

const LUXURY_ITEMS = [
  // ĐỒNG HỒ CAO CẤP
  { id: 'lux_rolex_sub', name: 'Đồng hồ Rolex Submariner', price: 450000000, prestigeMod: 15, desc: 'Biểu tượng lịch lãm và thành đạt.' },
  { id: 'lux_rolex_day', name: 'Đồng hồ Rolex Daytona', price: 950000000, prestigeMod: 22, desc: 'Đồng hồ bấm giờ thể thao huyền thoại.' },
  { id: 'lux_rolex_gmt', name: 'Đồng hồ Rolex GMT Master II', price: 650000000, prestigeMod: 18, desc: 'Thiết kế vành Pepsi độc đáo.' },
  { id: 'lux_patek_naut', name: 'Đồng hồ Patek Philippe Nautilus', price: 3200000000, prestigeMod: 45, desc: 'Tuyệt tác thép cao cấp sang trọng nhất.' },
  { id: 'lux_patek_aqua', name: 'Đồng hồ Patek Philippe Aquanaut', price: 2100000000, prestigeMod: 38, desc: 'Hiện đại, cá tính và thể thao.' },
  { id: 'lux_ap_oak', name: 'Đồng hồ Audemars Piguet Royal Oak', price: 1800000000, prestigeMod: 35, desc: 'Thiết kế bát giác kinh điển.' },
  { id: 'lux_rm_rm011', name: 'Đồng hồ Richard Mille RM011', price: 6500000000, prestigeMod: 65, desc: 'Kỹ nghệ chế tác hàng không vũ trụ.' },
  { id: 'lux_rm_rm67', name: 'Đồng hồ Richard Mille RM67', price: 4800000000, prestigeMod: 55, desc: 'Thiết kế siêu mỏng nhẹ thời thượng.' },
  { id: 'lux_hublot_bb', name: 'Đồng hồ Hublot Big Bang', price: 380000000, prestigeMod: 12, desc: 'Phong cách fusion năng động, trẻ trung.' },
  
  // TRANG SỨC & ĐÁ QUÝ
  { id: 'lux_jwl_diamond_ring', name: 'Nhẫn kim cương Doji 1.2 carat', price: 350000000, prestigeMod: 14, desc: 'Lấp lánh sang trọng.' },
  { id: 'lux_jwl_diamond_neck', name: 'Dây chuyền kim cương PNJ', price: 850000000, prestigeMod: 20, desc: 'Chế tác tinh xảo, quý phái.' },
  { id: 'lux_jwl_gold_set', name: 'Bộ trang sức vàng ta 24K', price: 220000000, prestigeMod: 10, desc: 'Vàng ròng truyền thống Việt Nam.' },
  { id: 'lux_jwl_ruby', name: 'Nhẫn đá Ruby tự nhiên', price: 150000000, prestigeMod: 8, desc: 'Đá hồng ngọc quý hiếm.' },
  { id: 'lux_jwl_sapphire', name: 'Lắc tay đá Sapphire xanh', price: 180000000, prestigeMod: 9, desc: 'Đá lam ngọc thanh nhã.' },
  { id: 'lux_jwl_emerald', name: 'Mặt dây chuyền Emerald bảo ngọc', price: 280000000, prestigeMod: 12, desc: 'Đá ngọc lục bảo rực rỡ.' },
  
  // HÀNG HIỆU & THỜI TRANG
  { id: 'lux_lv_bag', name: 'Túi xách Louis Vuitton Keepall', price: 85000000, prestigeMod: 4, desc: 'Hàng hiệu thời thượng.' },
  { id: 'lux_dior_suit', name: 'Bộ Suit cao cấp Dior Men', price: 180000000, prestigeMod: 8, desc: 'Lịch lãm mọi sự kiện.' },
  { id: 'lux_gucci_jacket', name: 'Áo khoác da cá sấu Gucci', price: 250000000, prestigeMod: 10, desc: 'Khẳng định đẳng cấp.' },
  { id: 'lux_chanel_bag', name: 'Túi xách Chanel Classic Flap', price: 320000000, prestigeMod: 15, desc: 'Món quà ao ước của mọi phu nhân.' },
  { id: 'lux_hermes_birkin', name: 'Túi xách Hermès Birkin 30', price: 750000000, prestigeMod: 25, desc: 'Đỉnh cao xa xỉ phẩm thế giới.' },
  { id: 'lux_prada_coat', name: 'Áo măng tô dạ Prada', price: 120000000, prestigeMod: 6, desc: 'Phong cách tối giản tinh tế.' },
  { id: 'lux_bal_sneaker', name: 'Giày thể thao Balenciaga limited', price: 45000000, prestigeMod: 2, desc: 'Đột phá thời trang đường phố.' }
];

const ULTRA_RICH_ITEMS = [
  { id: 'ur_cessna', name: 'Máy bay Cessna 172 Skyhawk', price: 15000000000, maintenance: 600000000, prestigeMod: 45, minAge: 18, desc: "Máy bay cánh bằng cá nhân nhỏ gọn." },
  { id: 'ur_g650', name: 'Chuyên cơ siêu sang Gulfstream G650', price: 145000000000, maintenance: 4500000000, prestigeMod: 95, minAge: 21, desc: "Phi cơ siêu sang tốt nhất cho giới tài phiệt." },
  { id: 'ur_global7500', name: 'Siêu chuyên cơ Bombardier Global 7500', price: 180000000000, maintenance: 6000000000, prestigeMod: 100, minAge: 21, desc: "Chuyên cơ doanh nhân tầm xa lớn nhất." },
  { id: 'ur_bbj', name: 'Boeing Business Jet (BBJ) siêu khủng', price: 280000000000, maintenance: 12000000000, prestigeMod: 100, minAge: 25, desc: "Khách sạn bay di động siêu đắt đỏ." },
  
  { id: 'ur_bell505', name: 'Trực thăng Bell 505 Jet Ranger X', price: 32000000000, maintenance: 1200000000, prestigeMod: 60, minAge: 18, desc: "Trực thăng đa năng tiện di chuyển nhanh." },
  { id: 'ur_bell429', name: 'Trực thăng hạng sang Bell 429', price: 78000000000, maintenance: 2500000000, prestigeMod: 80, minAge: 18, desc: "Dòng trực thăng động cơ kép êm ái." },
  { id: 'ur_h145', name: 'Trực thăng siêu VIP Airbus H145', price: 110000000000, maintenance: 3500000000, prestigeMod: 88, minAge: 18, desc: "Lựa chọn của các nguyên thủ và đại gia lớn." },
  
  { id: 'ur_azimut', name: 'Du thuyền thể thao Azimut S8', price: 65000000000, maintenance: 2000000000, prestigeMod: 75, minAge: 18, desc: "Du thuyền Ý thiết kế carbon thể thao." },
  { id: 'ur_princess', name: 'Du thuyền Princess Y85 sang trọng', price: 120000000000, maintenance: 4000000000, prestigeMod: 85, minAge: 18, desc: "Hãng du thuyền hoàng gia Anh sang trọng." },
  { id: 'ur_sunseeker', name: 'Du thuyền Sunseeker Predator 74', price: 95000000000, maintenance: 3200000000, prestigeMod: 80, minAge: 18, desc: "Mạnh mẽ và phong cách từ Vương quốc Anh." },
  { id: 'ur_benetti', name: 'Siêu du thuyền Benetti Oasis 40M', price: 380000000000, maintenance: 10000000000, prestigeMod: 98, minAge: 21, desc: "Biệt thự nổi sang trọng bậc nhất thế giới." },
  { id: 'ur_lurssen', name: 'Siêu du thuyền khổng lồ Lürssen 100M', price: 1200000000000, maintenance: 45000000000, prestigeMod: 100, minAge: 21, desc: "Lâu đài di động đại dương cho tỷ phú đô-la." }
];

const COLLECTIBLE_ITEMS = [
  { id: 'col_painting_bui', name: 'Bức tranh sơn dầu phố cổ Bùi Xuân Phái', price: 5000000000, prestigeMod: 25, desc: "Tác phẩm mỹ thuật độc bản có giá trị nghệ thuật cao." },
  { id: 'col_vase_chu', name: 'Cổ vật bình gốm Chu Đậu cổ thế kỷ 15', price: 2000000000, prestigeMod: 18, desc: "Bình gốm thời Lý-Trần được bảo tồn nguyên vẹn." },
  { id: 'col_coin_kd', name: 'Đồng tiền vàng Khải Định Thông Bảo cổ', price: 300000000, prestigeMod: 8, desc: "Cổ tiền vàng đúc triều Nguyễn cực kỳ hiếm gặp." },
  { id: 'col_stamp_indochina', name: 'Bộ sưu tập tem cổ Đông Dương quý hiếm', price: 150000000, prestigeMod: 5, desc: "Tem thư bưu chính thời Pháp thuộc cực kỳ giá trị." },
  { id: 'col_car_classic_sl', name: 'Xe cổ Mercedes-Benz 190SL (1955)', price: 12000000000, prestigeMod: 40, desc: "Dòng roadster mui trần cổ điển đỉnh cao sưu tầm." }
];

const ACADEMIC_TITLES = [
  { id: 'ac1', name: 'Bằng Thạc sĩ (Kinh tế / Luật / Hành chính)', price: 200000000, reqIntellect: 75, reqPrev: null, desc: 'Tăng +15 Uy tín. Điều kiện thăng tiến chức vụ cấp Tỉnh.' },
  { id: 'ac2', name: 'Bằng Tiến sĩ chuyên ngành', price: 500000000, reqIntellect: 80, reqPrev: 'ac1', desc: 'Tăng +30 Uy tín. Điều kiện bắt buộc để thăng tiến cấp Trung ương.' },
  { id: 'ac3', name: 'Học hàm Phó Giáo sư', price: 800000000, reqIntellect: 85, reqPrev: 'ac2', reqPrestige: 70, desc: 'Tăng +50 Uy tín. Nâng cao tầm ảnh hưởng khoa học.' },
  { id: 'ac4', name: 'Học hàm Giáo sư', price: 1200000000, reqIntellect: 90, reqPrev: 'ac3', reqPrestige: 80, desc: 'Tăng +80 Uy tín. Đỉnh phong học thuật quốc gia.' },
  
  // Danh hiệu ngành nghề
  { id: 'ac5', name: 'Danh hiệu Thầy thuốc Ưu tú', price: 100000000, reqBranch: 'Y tế & Phòng khám', reqLevel: 2, desc: 'Danh hiệu cao quý ngành Y. Tăng +20 Uy tín.' },
  { id: 'ac6', name: 'Danh hiệu Thầy thuốc Nhân dân', price: 300000000, reqBranch: 'Y tế & Phòng khám', reqPrev: 'ac5', reqLevel: 4, desc: 'Vinh dự tối cao ngành Y tế. Tăng +40 Uy tín.' },
  
  { id: 'ac7', name: 'Danh hiệu Nghệ sĩ Ưu tú (NSƯT)', price: 150000000, reqBranch: 'Nghệ thuật & Giải trí (KOLs)', reqLevel: 2, desc: 'Thừa nhận nghệ thuật chính thức. Tăng +25 Uy tín.' },
  { id: 'ac8', name: 'Danh hiệu Nghệ sĩ Nhân dân (NSND)', price: 400000000, reqBranch: 'Nghệ thuật & Giải trí (KOLs)', reqPrev: 'ac7', reqLevel: 4, desc: 'Vinh quang cao quý giới nghệ sĩ. Tăng +50 Uy tín.' },
  
  { id: 'ac9', name: 'Huân chương Chiến công Hạng Ba', price: 100000000, reqBranch: 'An ninh - Quốc phòng', reqLevel: 2, desc: 'Ghi nhận chiến công quân đội/cảnh sát. Tăng +20 Uy tín.' },
  { id: 'ac10', name: 'Huân chương Chiến công Hạng Nhất', price: 300000000, reqBranch: 'An ninh - Quốc phòng', reqPrev: 'ac9', reqLevel: 4, desc: 'Chiến công xuất sắc đặc biệt bảo vệ Tổ quốc. Tăng +40 Uy tín.' }
];

const CAREER_MATRIX = {
  1: {
    level: "Tập sự",
    salary: 8000000,
    party: "Đảng viên dự bị sinh hoạt Chi bộ Xã/Khối",
    government: "Công chức tập sự UBND Xã",
    police: "Học viên Học viện Công an nhân dân",
    military: "Chiến sĩ tập sự Lục quân",
    parliament: "Nhân viên giúp việc Văn phòng Đoàn ĐBQH Tỉnh",
    judiciary: "Thư ký Tòa án / Thư ký Kiểm sát cấp Huyện",
    minAge: 18,
    minIntellect: 50,
    minIntegrity: 50
  },
  2: {
    level: "Chuyên viên Xã",
    salary: 12000000,
    party: "Đảng viên chính thức sinh hoạt Chi bộ Xã",
    government: "Công chức chuyên môn Xã (Văn phòng, Địa chính, Tư pháp)",
    police: "Thiếu úy Công an Xã (Cán bộ chuyên môn)",
    military: "Trung đội trưởng Lục quân (Thiếu úy)",
    parliament: "Ứng cử viên Đại biểu HĐND Xã",
    judiciary: "Thẩm tra viên / Kiểm tra viên TAND/VKS Huyện",
    minAge: 21,
    minIntellect: 55,
    minIntegrity: 55
  },
  3: {
    level: "Lãnh đạo Xã",
    salary: 15000000,
    party: "Phó Bí thư Chi bộ Đảng ủy Xã",
    government: "Phó Chủ tịch UBND Xã",
    police: "Phó Trưởng Công an Xã (Trung úy)",
    military: "Đại đội phó Lực lượng vũ trang (Trung úy)",
    parliament: "Đại biểu HĐND Xã chính thức",
    judiciary: "Thẩm phán sơ cấp TAND Huyện / Kiểm sát viên sơ cấp VKS Huyện",
    minAge: 23,
    minIntellect: 60,
    minIntegrity: 60
  },
  4: {
    level: "Chủ chốt Xã",
    salary: 18000000,
    party: "Bí thư Đảng ủy Xã (Ủy viên BCH Đảng bộ Xã)",
    government: "Chủ tịch UBND Xã",
    police: "Trưởng Công an Xã (Đại úy)",
    military: "Đại đội trưởng Lực lượng vũ trang (Đại úy)",
    parliament: "Ủy viên Thường trực HĐND Xã",
    judiciary: "Phó Chánh án TAND Huyện / Phó Viện trưởng VKS Huyện",
    minAge: 25,
    minIntellect: 62,
    minIntegrity: 62
  },
  5: {
    level: "Chuyên viên Huyện",
    salary: 22000000,
    party: "Đảng viên Chi bộ Văn phòng Ủy ban Huyện",
    government: "Chuyên viên các Phòng ban Huyện (Nội vụ, Kinh tế, Giáo dục...)",
    police: "Điều tra viên / Trinh sát viên Công an Huyện (Thiếu tá)",
    military: "Tiểu đoàn phó lực lượng chiến đấu (Thiếu tá)",
    parliament: "Chuyên viên giúp việc Văn phòng HĐND Huyện",
    judiciary: "Chánh án Tòa án nhân dân Huyện / Viện trưởng VKS Huyện",
    minAge: 27,
    minIntellect: 65,
    minIntegrity: 65
  },
  6: {
    level: "Lãnh đạo Huyện",
    salary: 26000000,
    party: "Huyện ủy viên (Ủy viên BCH Đảng bộ Huyện)",
    government: "Trưởng phòng chuyên môn Huyện / Chánh Văn phòng HĐND & UBND Huyện",
    police: "Phó Trưởng Công an Quận / Huyện (Trung tá)",
    military: "Tiểu đoàn trưởng lực lượng chiến đấu (Trung tá)",
    parliament: "Phó Chủ tịch HĐND Quận / Huyện",
    judiciary: "Thẩm phán trung cấp TAND Tỉnh / Kiểm sát viên trung cấp VKS Tỉnh",
    minAge: 29,
    minIntellect: 68,
    minIntegrity: 68
  },
  7: {
    level: "Chủ chốt Huyện",
    salary: 32000000,
    party: "Phó Bí thư Thường trực Huyện ủy (Ủy viên Ban Thường vụ Huyện ủy)",
    government: "Chủ tịch UBND Quận / Huyện",
    police: "Trưởng Công an Quận / Huyện (Thượng tá)",
    military: "Trung đoàn trưởng Lực lượng vũ trang (Thượng tá)",
    parliament: "Chủ tịch HĐND Quận / Huyện",
    judiciary: "Phó Chánh án TAND Tỉnh / Phó Viện trưởng VKS Tỉnh",
    minAge: 32,
    minIntellect: 70,
    minIntegrity: 70
  },
  8: {
    level: "Sở ngành Tỉnh",
    salary: 40000000,
    party: "Bí thư Huyện ủy / Quận ủy",
    government: "Giám đốc Sở ngành Tỉnh (Tài chính, KH&ĐT, Nội vụ...) / Chánh Văn phòng UBND Tỉnh",
    police: "Trưởng phòng nghiệp vụ Công an Tỉnh (C03, C06...) / Đại tá",
    military: "Chỉ huy trưởng Ban CHQS Huyện / Thượng tá quân đội",
    parliament: "Đại biểu Quốc hội chuyên trách cấp Tỉnh",
    judiciary: "Chánh án Tòa án nhân dân Tỉnh / Viện trưởng VKSND Tỉnh",
    minAge: 35,
    minIntellect: 72,
    minIntegrity: 72
  },
  9: {
    level: "Lãnh đạo Tỉnh",
    salary: 50000000,
    party: "Ủy viên Ban Thường vụ Tỉnh ủy (Trưởng Ban Tổ chức / Nội chính / Tuyên giáo Tỉnh ủy)",
    government: "Phó Chủ tịch UBND Tỉnh / Thành phố trực thuộc",
    police: "Phó Giám đốc Công an Tỉnh (Đại tá / Thiếu tướng)",
    military: "Chỉ huy trưởng Bộ CHQS Tỉnh / Sư đoàn trưởng Sư đoàn bộ binh (Đại tá)",
    parliament: "Phó Trưởng đoàn chuyên trách Đoàn ĐBQH Tỉnh",
    judiciary: "Thẩm phán TAND Cấp cao / Kiểm sát viên VKSND Cấp cao",
    minAge: 38,
    minIntellect: 75,
    minIntegrity: 75
  },
  10: {
    level: "Chủ chốt Tỉnh",
    salary: 65000000,
    party: "Bí thư Tỉnh ủy / Thành ủy trực thuộc Trung ương (Ủy viên BCH TW)",
    government: "Chủ tịch UBND Tỉnh / Thành phố trực thuộc",
    police: "Giám đốc Công an Tỉnh / Thành phố trực thuộc (Hàm Thiếu tướng)",
    military: "Tư lệnh Quân đoàn / Phó Tư lệnh Quân khu (Thiếu tướng)",
    parliament: "Ủy viên Thường trực Ủy ban của Quốc hội",
    judiciary: "Thẩm phán Tòa án nhân dân Tối cao / Kiểm sát viên VKSND Tối cao",
    minAge: 42,
    minIntellect: 78,
    minIntegrity: 78
  },
  11: {
    level: "Thứ trưởng / Trung ương",
    salary: 80000000,
    party: "Ủy viên chính thức Ban Chấp hành Trung ương Đảng",
    government: "Thứ trưởng các Bộ ngành Trung ương (Tài chính, Công Thương, Nội vụ, Ngoại giao...)",
    police: "Phó Cục trưởng các Cục nghiệp vụ Bộ Công an (C03, A05, A08...)",
    military: "Phó Tư lệnh / Phó Chính ủy Quân khu / Quân chủng / Binh chủng",
    parliament: "Phó Chủ nhiệm Ủy ban chuyên môn của Quốc hội",
    judiciary: "Phó Chánh án TAND Tối cao / Phó Viện trưởng VKSND Tối cao",
    minAge: 45,
    minIntellect: 80,
    minIntegrity: 80
  },
  12: {
    level: "Bộ trưởng / Trung ương",
    salary: 100000000,
    party: "Trưởng ban Đảng Trung ương (Ban Tổ chức, Nội chính...) / Chánh Văn phòng TW Đảng",
    government: "Bộ trưởng các Bộ (Quốc phòng, Công an, Ngoại giao, Tài chính, Nội vụ, Tư pháp...)",
    police: "Cục trưởng Cục nghiệp vụ Bộ Công an / Tư lệnh Cảnh sát cơ động",
    military: "Tư lệnh Quân khu / Quân chủng / Binh chủng (Hàm Trung tướng / Thượng tướng)",
    parliament: "Chủ nhiệm Ủy ban của Quốc hội / Tổng Thư ký Quốc hội",
    judiciary: "Chánh án Tòa án nhân dân Tối cao / Viện trưởng Viện kiểm sát nhân dân Tối cao",
    minAge: 48,
    minIntellect: 82,
    minIntegrity: 82
  },
  13: {
    level: "Lãnh đạo Đảng / Nhà nước",
    salary: 130000000,
    party: "Ủy viên Bộ Chính trị / Thường trực Ban Bí thư Trung ương Đảng",
    government: "Phó Thủ tướng Chính phủ nước CHXHCN Việt Nam",
    police: "Thứ trưởng Bộ Công an (Hàm Thượng tướng)",
    military: "Thứ trưởng Bộ Quốc phòng / Tổng Tham mưu trưởng (Hàm Thượng tướng)",
    parliament: "Phó Chủ tịch Quốc hội",
    judiciary: "Thành viên Hội đồng Thẩm phán Tòa án nhân dân Tối cao",
    minAge: 50,
    minIntellect: 85,
    minIntegrity: 85
  },
  14: {
    level: "Tứ trụ / Lãnh đạo cao cấp",
    salary: 180000000,
    party: "Ủy viên Bộ Chính trị khóa cao",
    government: "Thủ tướng Chính phủ / Chủ tịch nước CHXHCN Việt Nam",
    police: "Bộ trưởng Bộ Công an (Hàm Đại tướng / Ủy viên Bộ Chính trị)",
    military: "Bộ trưởng Bộ Quốc phòng (Hàm Đại tướng / Ủy viên Bộ Chính trị)",
    parliament: "Chủ tịch Quốc hội nước CHXHCN Việt Nam",
    judiciary: "Chánh án TAND Tối cao (Ủy viên Bộ Chính trị / Bí thư TW Đảng)",
    minAge: 52,
    minIntellect: 88,
    minIntegrity: 88
  },
  15: {
    level: "Tổng Bí thư",
    salary: 250000000,
    party: "Tổng Bí thư Ban Chấp hành Trung ương Đảng Cộng sản Việt Nam",
    government: "Tổng Bí thư kiêm Chủ tịch nước CHXHCN Việt Nam",
    police: "Ủy viên Thường vụ Đảng ủy Công an Trung ương / Đại tướng",
    military: "Phó Bí thư Quân ủy Trung ương / Đại tướng Quân đội",
    parliament: "Đại biểu Quốc hội khóa cao",
    judiciary: "Ủy viên BCH Trung ương Đảng khối Pháp luật",
    minAge: 55,
    minIntellect: 90,
    minIntegrity: 90
  }
};

const FAMOUS_HIGH_SCHOOLS = {
  'Hà Nội': [
    { name: 'THPT Chuyên Hà Nội - Amsterdam', type: 'chuyen', minIntellect: 70, tuition: 3000000 },
    { name: 'THPT Chuyên Nguyễn Huệ', type: 'chuyen', minIntellect: 68, tuition: 3000000 },
    { name: 'THPT Chu Văn An', type: 'public', minIntellect: 65, tuition: 2000000 },
    { name: 'THPT Kim Liên', type: 'public', minIntellect: 60, tuition: 2000000 },
    { name: 'THPT Phan Đình Phùng', type: 'public', minIntellect: 58, tuition: 2000000 },
    { name: 'THPT Marie Curie', type: 'private', minIntellect: 50, tuition: 60000000 },
    { name: 'THPT Lomonoxop', type: 'private', minIntellect: 48, tuition: 45000000 }
  ],
  'TP Hồ Chí Minh': [
    { name: 'THPT Chuyên Lê Hồng Phong', type: 'chuyen', minIntellect: 70, tuition: 3000000 },
    { name: 'THPT Chuyên Trần Đại Nghĩa', type: 'chuyen', minIntellect: 68, tuition: 3000000 },
    { name: 'THPT Gia Định', type: 'public', minIntellect: 63, tuition: 2000000 },
    { name: 'THPT Nguyễn Thị Minh Khai', type: 'public', minIntellect: 60, tuition: 2000000 },
    { name: 'THPT Lê Quý Đôn', type: 'public', minIntellect: 58, tuition: 2000000 },
    { name: 'THPT Đinh Thiện Lý', type: 'private', minIntellect: 50, tuition: 80000000 },
    { name: 'THPT Marie Curie (TP.HCM)', type: 'private', minIntellect: 45, tuition: 50000000 }
  ],
  'Đà Nẵng': [
    { name: 'THPT Chuyên Lê Quý Đôn', type: 'chuyen', minIntellect: 68, tuition: 3000000 },
    { name: 'THPT Phan Châu Trinh', type: 'public', minIntellect: 60, tuition: 2000000 },
    { name: 'THPT Hoàng Hoa Thám', type: 'public', minIntellect: 55, tuition: 2000000 },
    { name: 'THPT Hòa Vang', type: 'public', minIntellect: 52, tuition: 2000000 },
    { name: 'THPT Tư thục Quang Trung', type: 'private', minIntellect: 40, tuition: 35000000 }
  ],
  'Nghệ An': [
    { name: 'THPT Chuyên Phan Bội Châu', type: 'chuyen', minIntellect: 68, tuition: 3000000 },
    { name: 'THPT Chuyên Đại học Vinh', type: 'chuyen', minIntellect: 65, tuition: 4000000 },
    { name: 'THPT Huỳnh Thúc Kháng', type: 'public', minIntellect: 58, tuition: 2000000 },
    { name: 'THPT Hà Huy Tập', type: 'public', minIntellect: 50, tuition: 2000000 },
    { name: 'THPT Tư thục Nguyễn Trường Tộ', type: 'private', minIntellect: 40, tuition: 25000000 }
  ]
};

function getHighSchoolsForProvince(province) {
  if (FAMOUS_HIGH_SCHOOLS[province]) {
    return FAMOUS_HIGH_SCHOOLS[province];
  }
  return [
    { name: `THPT Chuyên ${province}`, type: 'chuyen', minIntellect: 65, tuition: 3000000 },
    { name: `THPT Công lập ${province}`, type: 'public', minIntellect: 50, tuition: 2000000 },
    { name: `THPT Tư thục ${province}`, type: 'private', minIntellect: 40, tuition: 30000000 }
  ];
}

const UNIVERSITIES = [
  // 1. Đại học & Học viện (dai_hoc, hoc_vien)
  { id: 'hust', name: 'Đại học Bách Khoa Hà Nội', type: 'dai_hoc', location: 'Hà Nội', reqIntellect: 75, reqIntegrity: 0, tuition: 38000000, scholarshipChance: 0.15, jobRate: 0.96, duration: 4, avgStartingSalary: 16000000, recruitingPartners: ['FPT', 'Viettel', 'Samsung', 'Vingroup'], majors: ['Khoa học máy tính', 'Kỹ thuật Điện tử', 'Cơ khí động lực', 'An toàn thông tin'], dormFee: 1500000, rank: 2 },
  { id: 'ftu', name: 'Đại học Ngoại thương (FTU)', type: 'dai_hoc', location: 'Hà Nội', reqIntellect: 78, reqIntegrity: 0, tuition: 35000000, scholarshipChance: 0.12, jobRate: 0.97, duration: 4, avgStartingSalary: 18000000, recruitingPartners: ['Vietcombank', 'Unilever', 'Big4 Accounting', 'Shopee'], majors: ['Kinh tế đối ngoại', 'Tài chính quốc tế', 'Quản trị kinh doanh', 'Kinh doanh quốc tế'], dormFee: 1600000, rank: 3 },
  { id: 'neu', name: 'Đại học Kinh tế Quốc dân (NEU)', type: 'dai_hoc', location: 'Hà Nội', reqIntellect: 72, reqIntegrity: 0, tuition: 32000000, scholarshipChance: 0.10, jobRate: 0.94, duration: 4, avgStartingSalary: 14000000, recruitingPartners: ['MB Bank', 'Deloitte', 'Vingroup', 'VPBank'], majors: ['Quản trị kinh doanh', 'Kế toán - Kiểm toán', 'Tài chính ngân hàng', 'Kinh tế số'], dormFee: 1500000, rank: 4 },
  { id: 'hmu', name: 'Đại học Y Hà Nội', type: 'dai_hoc', location: 'Hà Nội', reqIntellect: 84, reqIntegrity: 0, tuition: 55000000, scholarshipChance: 0.08, jobRate: 0.99, duration: 6, avgStartingSalary: 20000000, recruitingPartners: ['Bệnh viện Bạch Mai', 'Bệnh viện Việt Đức', 'Bệnh viện Vinmec'], majors: ['Y khoa đa khoa', 'Răng Hàm Mặt', 'Y học cổ truyền'], dormFee: 1200000, rank: 5 },
  { id: 'ump', name: 'Đại học Y Dược TP.HCM', type: 'dai_hoc', location: 'TP Hồ Chí Minh', reqIntellect: 85, reqIntegrity: 0, tuition: 68000000, scholarshipChance: 0.08, jobRate: 0.99, duration: 6, avgStartingSalary: 21000000, recruitingPartners: ['Bệnh viện Chợ Rẫy', 'Bệnh viện Đại học Y Dược', 'Bệnh viện FV'], majors: ['Y khoa đa khoa', 'Dược học', 'Răng Hàm Mặt'], dormFee: 1400000, rank: 6 },
  { id: 'dav', name: 'Học viện Ngoại giao (DAV)', type: 'hoc_vien', location: 'Hà Nội', reqIntellect: 76, reqIntegrity: 0, tuition: 30000000, scholarshipChance: 0.10, jobRate: 0.91, duration: 4, avgStartingSalary: 15000000, recruitingPartners: ['Bộ Ngoại giao', 'Thông tấn xã Việt Nam', 'VTV'], majors: ['Quan hệ quốc tế', 'Truyền thông quốc tế', 'Luật quốc tế'], dormFee: 1800000, rank: 9 },
  { id: 't01', name: 'Học viện An ninh nhân dân (T01)', type: 'hoc_vien', location: 'Hà Nội', reqIntellect: 75, reqIntegrity: 75, tuition: 0, scholarshipChance: 1.0, jobRate: 1.0, duration: 4, avgStartingSalary: 11000000, recruitingPartners: ['Bộ Công an', 'Công an địa phương'], majors: ['Điều tra hình sự', 'An ninh mạng', 'Trinh sát phòng chống tội phạm'], dormFee: 0, rank: 11 },
  { id: 't02', name: 'Học viện Cảnh sát nhân dân (T02)', type: 'hoc_vien', location: 'Hà Nội', reqIntellect: 73, reqIntegrity: 73, tuition: 0, scholarshipChance: 1.0, jobRate: 1.0, duration: 4, avgStartingSalary: 11000000, recruitingPartners: ['Bộ Công an', 'Cảnh sát giao thông', 'Cảnh sát hình sự'], majors: ['Cảnh sát điều tra', 'Cảnh sát giao thông', 'Quản lý hành chính trật tự xã hội'], dormFee: 0, rank: 12 },
  { id: 'mta', name: 'Học viện Kỹ thuật Quân sự (MTA)', type: 'hoc_vien', location: 'Hà Nội', reqIntellect: 74, reqIntegrity: 70, tuition: 0, scholarshipChance: 1.0, jobRate: 1.0, duration: 4, avgStartingSalary: 12000000, recruitingPartners: ['Bộ Quốc phòng', 'Tập đoàn Viettel'], majors: ['Kỹ thuật Vũ khí', 'An ninh thông tin', 'Kỹ thuật điều khiển'], dormFee: 0, rank: 10 },
  { id: 'napa', name: 'Học viện Hành chính Quốc gia', type: 'hoc_vien', location: 'Hà Nội', reqIntellect: 60, reqIntegrity: 0, tuition: 22000000, scholarshipChance: 0.10, jobRate: 0.86, duration: 4, avgStartingSalary: 9000000, recruitingPartners: ['Ủy ban nhân dân các cấp', 'Bộ Nội vụ'], majors: ['Quản lý công', 'Luật hành chính', 'Chính sách công'], dormFee: 1000000, rank: 20 },
  { id: 'vnu', name: 'Đại học Quốc gia Hà Nội (VNU)', type: 'dai_hoc', location: 'Hà Nội', reqIntellect: 73, reqIntegrity: 0, tuition: 26000000, scholarshipChance: 0.15, jobRate: 0.92, duration: 4, avgStartingSalary: 13000000, recruitingPartners: ['FPT', 'Vingroup', 'Viettel'], majors: ['Khoa học máy tính', 'Báo chí và Truyền thông', 'Ngôn ngữ Anh'], dormFee: 1200000, rank: 1 },
  { id: 'vnuhcm', name: 'Đại học Quốc gia TP.HCM', type: 'dai_hoc', location: 'TP Hồ Chí Minh', reqIntellect: 73, reqIntegrity: 0, tuition: 28000000, scholarshipChance: 0.15, jobRate: 0.93, duration: 4, avgStartingSalary: 13500000, recruitingPartners: ['VNG', 'Tiki', 'FPT Software'], majors: ['Khoa học dữ liệu', 'Công nghệ phần mềm', 'Quản trị dịch vụ du lịch'], dormFee: 1300000, rank: 7 },
  { id: 'hlu', name: 'Đại học Luật Hà Nội (HLU)', type: 'dai_hoc', location: 'Hà Nội', reqIntellect: 68, reqIntegrity: 0, tuition: 28000000, scholarshipChance: 0.10, jobRate: 0.89, duration: 4, avgStartingSalary: 12000000, recruitingPartners: ['Tòa án Nhân dân', 'Văn phòng luật sư tư nhân', 'Viện Kiểm sát'], majors: ['Luật dân sự', 'Luật hình sự', 'Luật thương mại'], dormFee: 1400000, rank: 13 },
  { id: 'ulhcm', name: 'Đại học Luật TP.HCM', type: 'dai_hoc', location: 'TP Hồ Chí Minh', reqIntellect: 67, reqIntegrity: 0, tuition: 30000000, scholarshipChance: 0.10, jobRate: 0.90, duration: 4, avgStartingSalary: 12500000, recruitingPartners: ['Tòa án TP.HCM', 'Công ty Luật YKVN', 'Baker McKenzie'], majors: ['Luật thương mại quốc tế', 'Luật hành chính', 'Luật dân sự'], dormFee: 1300000, rank: 14 },
  { id: 'rmit', name: 'Đại học RMIT Việt Nam', type: 'dai_hoc', location: 'TP Hồ Chí Minh', reqIntellect: 55, reqIntegrity: 0, tuition: 360000000, scholarshipChance: 0.05, jobRate: 0.97, duration: 4, avgStartingSalary: 25000000, recruitingPartners: ['Unilever', 'P&G', 'Coca-Cola', 'Lazada'], majors: ['Kinh doanh quốc tế', 'Truyền thông chuyên nghiệp', 'Thiết kế số'], dormFee: 12000000, rank: 8 },
  { id: 'fpt', name: 'Đại học FPT', type: 'dai_hoc', location: 'Hà Nội', reqIntellect: 62, reqIntegrity: 0, tuition: 110000000, scholarshipChance: 0.10, jobRate: 0.96, duration: 4, avgStartingSalary: 15500000, recruitingPartners: ['FPT Software', 'FPT Telecom', 'VNG', 'FPT Retail'], majors: ['Kỹ thuật phần mềm', 'Thiết kế đồ họa', 'Trí tuệ nhân tạo'], dormFee: 3000000, rank: 15 },
  { id: 'tdtu', name: 'Đại học Tôn Đức Thắng (TDTU)', type: 'dai_hoc', location: 'TP Hồ Chí Minh', reqIntellect: 65, reqIntegrity: 0, tuition: 25000000, scholarshipChance: 0.10, jobRate: 0.94, duration: 4, avgStartingSalary: 11000000, recruitingPartners: ['Tập đoàn Hòa Phát', 'Thế Giới Di Động'], majors: ['Khoa học máy tính', 'Quản trị tài chính', 'Kiến trúc'], dormFee: 1000000, rank: 16 },
  { id: 'hcmut', name: 'Đại học Bách Khoa - ĐHQG-HCM', type: 'dai_hoc', location: 'TP Hồ Chí Minh', reqIntellect: 76, reqIntegrity: 0, tuition: 30000000, scholarshipChance: 0.12, jobRate: 0.96, duration: 4, avgStartingSalary: 16500000, recruitingPartners: ['Intel', 'Bosch', 'Viettel', 'Grab'], majors: ['Khoa học máy tính', 'Kỹ thuật hóa học', 'Kỹ thuật Xây dựng'], dormFee: 1200000, rank: 17 },
  { id: 'ueh', name: 'Đại học Kinh tế TP.HCM (UEH)', type: 'dai_hoc', location: 'TP Hồ Chí Minh', reqIntellect: 72, reqIntegrity: 0, tuition: 33000000, scholarshipChance: 0.10, jobRate: 0.95, duration: 4, avgStartingSalary: 14500000, recruitingPartners: ['KPMG', 'EY', 'PwC', 'ACB'], majors: ['Kinh doanh quốc tế', 'Tài chính doanh nghiệp', 'Marketing'], dormFee: 1500000, rank: 18 },
  { id: 'ptit', name: 'Học viện Công nghệ Bưu chính Viễn thông', type: 'hoc_vien', location: 'Hà Nội', reqIntellect: 68, reqIntegrity: 0, tuition: 26000000, scholarshipChance: 0.10, jobRate: 0.93, duration: 4, avgStartingSalary: 13000000, recruitingPartners: ['VNPT', 'MobiFone', 'Viettel', 'FPT'], majors: ['Công nghệ thông tin', 'An toàn thông tin', 'Công nghệ đa phương tiện'], dormFee: 1500000, rank: 19 },
  { id: 'hnue', name: 'Đại học Sư phạm Hà Nội', type: 'dai_hoc', location: 'Hà Nội', reqIntellect: 65, reqIntegrity: 0, tuition: 0, scholarshipChance: 0.20, jobRate: 0.88, duration: 4, avgStartingSalary: 9500000, recruitingPartners: ['Sở Giáo dục và Đào tạo', 'Hệ thống Vinschool', 'Trường THPT Chu Văn An'], majors: ['Sư phạm Toán', 'Sư phạm Văn', 'Sư phạm Tiếng Anh'], dormFee: 800000, rank: 21 },
  { id: 'ulis', name: 'Đại học Ngoại ngữ - ĐHQGHN', type: 'dai_hoc', location: 'Hà Nội', reqIntellect: 70, reqIntegrity: 0, tuition: 25000000, scholarshipChance: 0.10, jobRate: 0.91, duration: 4, avgStartingSalary: 12000000, recruitingPartners: ['Samsung', 'LG', 'VTV', 'Văn phòng dịch thuật Nhà nước'], majors: ['Ngôn ngữ Anh', 'Ngôn ngữ Trung Quốc', 'Ngôn ngữ Nhật Bản'], dormFee: 1200000, rank: 22 },
  { id: 'aof', name: 'Học viện Tài chính (AOF)', type: 'hoc_vien', location: 'Hà Nội', reqIntellect: 70, reqIntegrity: 0, tuition: 28000000, scholarshipChance: 0.10, jobRate: 0.92, duration: 4, avgStartingSalary: 12500000, recruitingPartners: ['Tổng cục Thuế', 'Kho bạc Nhà nước', 'Agribank'], majors: ['Tài chính ngân hàng', 'Kế toán doanh nghiệp', 'Hải quan'], dormFee: 1400000, rank: 23 },
  { id: 'ba', name: 'Học viện Ngân hàng (BA)', type: 'hoc_vien', location: 'Hà Nội', reqIntellect: 68, reqIntegrity: 0, tuition: 27000000, scholarshipChance: 0.10, jobRate: 0.92, duration: 4, avgStartingSalary: 12000000, recruitingPartners: ['BIDV', 'VietinBank', 'Agribank', 'Techcombank'], majors: ['Tài chính ngân hàng', 'Hệ thống thông tin quản lý', 'Quản trị kinh doanh'], dormFee: 1300000, rank: 24 },
  { id: 'buv', name: 'Đại học Anh Quốc Việt Nam (BUV)', type: 'dai_hoc', location: 'Hưng Yên', reqIntellect: 55, reqIntegrity: 0, tuition: 320000000, scholarshipChance: 0.05, jobRate: 0.98, duration: 3, avgStartingSalary: 24000000, recruitingPartners: ['HSBC', 'Nestle', 'L\'Oreal', 'Nike'], majors: ['Quản trị du lịch', 'Tài chính kế toán', 'Marketing quốc tế'], dormFee: 8000000, rank: 25 },
  { id: 'dtu', name: 'Đại học Duy Tân (DTU)', type: 'dai_hoc', location: 'Đà Nẵng', reqIntellect: 58, reqIntegrity: 0, tuition: 30000000, scholarshipChance: 0.08, jobRate: 0.91, duration: 4, avgStartingSalary: 10500000, recruitingPartners: ['Enclave', 'KMS Technology', 'Sun Group'], majors: ['Công nghệ thông tin', 'Quản trị khách sạn', 'Điều dưỡng'], dormFee: 1200000, rank: 26 },

  // 2. Cao đẳng (cao_dang)
  { id: 'fptpoly', name: 'Cao đẳng FPT Polytechnic', type: 'cao_dang', location: 'Toàn quốc', reqIntellect: 50, reqIntegrity: 0, tuition: 24000000, scholarshipChance: 0.05, jobRate: 0.92, duration: 3, avgStartingSalary: 9500000, recruitingPartners: ['FPT Software', 'Thế Giới Di Động', 'Sendo'], majors: ['Lập trình Web/Mobile', 'Thiết kế đồ họa', 'Ứng dụng phần mềm'], dormFee: 2000000, rank: 30 },
  { id: 'caothang', name: 'Cao đẳng Kỹ thuật Cao Thắng', type: 'cao_dang', location: 'TP Hồ Chí Minh', reqIntellect: 52, reqIntegrity: 0, tuition: 18000000, scholarshipChance: 0.05, jobRate: 0.95, duration: 3, avgStartingSalary: 10000000, recruitingPartners: ['Toyota Việt Nam', 'Sanyo', 'Mitsubishi'], majors: ['Công nghệ kỹ thuật ô tô', 'Cơ điện tử', 'Kỹ thuật điện'], dormFee: 1000000, rank: 31 },
  { id: 'tdc', name: 'Cao đẳng Công nghệ Thủ Đức', type: 'cao_dang', location: 'TP Hồ Chí Minh', reqIntellect: 50, reqIntegrity: 0, tuition: 15000000, scholarshipChance: 0.05, jobRate: 0.89, duration: 3, avgStartingSalary: 8500000, recruitingPartners: ['Samsung Vina', 'FPT Shop'], majors: ['Quản trị mạng', 'Kỹ thuật máy tính', 'Kế toán doanh nghiệp'], dormFee: 800000, rank: 32 },
  { id: 'cofer', name: 'Cao đẳng Kinh tế Đối ngoại', type: 'cao_dang', location: 'TP Hồ Chí Minh', reqIntellect: 52, reqIntegrity: 0, tuition: 16000000, scholarshipChance: 0.05, jobRate: 0.91, duration: 3, avgStartingSalary: 9000000, recruitingPartners: ['Tân Cảng Sài Gòn', 'Lotte Mart'], majors: ['Logistics', 'Kinh doanh xuất nhập khẩu', 'Thương mại điện tử'], dormFee: 1100000, rank: 33 },

  // 3. Trung cấp / Nghề (trung_cap)
  { id: 'tcgtvt', name: 'Trung cấp Nghề Giao thông Vận tải', type: 'trung_cap', location: 'Hà Nội', reqIntellect: 40, reqIntegrity: 0, tuition: 10000000, scholarshipChance: 0.05, jobRate: 0.85, duration: 2, avgStartingSalary: 7500000, recruitingPartners: ['Tổng công ty Đường sắt', 'Các hãng Taxi lớn'], majors: ['Lái xe & Sửa chữa ô tô', 'Kỹ thuật cơ khí', 'Vận tải đường bộ'], dormFee: 600000, rank: 40 },
  { id: 'tcbk', name: 'Trung cấp Bách khoa TP.HCM', type: 'trung_cap', location: 'TP Hồ Chí Minh', reqIntellect: 42, reqIntegrity: 0, tuition: 12000000, scholarshipChance: 0.05, jobRate: 0.87, duration: 2, avgStartingSalary: 8000000, recruitingPartners: ['Nhà máy lắp ráp điện tử Q9', 'Công ty dệt may'], majors: ['Kỹ thuật điện gia dụng', 'Kế toán viên', 'May thời trang'], dormFee: 800000, rank: 41 }
];

const BANKS = [
  { id: 'vcb', name: 'Ngân hàng Ngoại thương (Vietcombank)', savingsRate: 4.8, loanRate: 7.5, limitMult: 1.5, minCredit: 650 },
  { id: 'bid', name: 'Ngân hàng Đầu tư & Phát triển (BIDV)', savingsRate: 5.0, loanRate: 7.8, limitMult: 1.4, minCredit: 630 },
  { id: 'ctg', name: 'Ngân hàng Công thương (VietinBank)', savingsRate: 4.9, loanRate: 7.7, limitMult: 1.4, minCredit: 630 },
  { id: 'tcb', name: 'Ngân hàng Kỹ thương (Techcombank)', savingsRate: 4.5, loanRate: 8.5, limitMult: 2.0, minCredit: 600 },
  { id: 'mbb', name: 'Ngân hàng Quân đội (MB Bank)', savingsRate: 4.7, loanRate: 8.0, limitMult: 1.6, minCredit: 610 },
  { id: 'vpb', name: 'Ngân hàng Thịnh vượng (VPBank)', savingsRate: 5.2, loanRate: 9.0, limitMult: 2.2, minCredit: 580 },
  { id: 'acb', name: 'Ngân hàng Á Châu (ACB)', savingsRate: 4.6, loanRate: 8.2, limitMult: 1.8, minCredit: 620 },
  { id: 'stb', name: 'Ngân hàng Sài Gòn Thương Tín (Sacombank)', savingsRate: 4.8, loanRate: 8.7, limitMult: 1.7, minCredit: 600 },
  { id: 'tpb', name: 'Ngân hàng Tiên Phong (TPBank)', savingsRate: 4.6, loanRate: 8.6, limitMult: 1.9, minCredit: 600 },
  { id: 'vib', name: 'Ngân hàng Quốc tế (VIB)', savingsRate: 4.9, loanRate: 8.9, limitMult: 2.0, minCredit: 600 },
  { id: 'hdb', name: 'Ngân hàng Phát triển TP.HCM (HDBank)', savingsRate: 5.1, loanRate: 8.8, limitMult: 1.6, minCredit: 600 },
  { id: 'msb', name: 'Ngân hàng Hàng Hải (MSB)', savingsRate: 4.8, loanRate: 8.8, limitMult: 1.7, minCredit: 600 },
  { id: 'shb', name: 'Ngân hàng Sài Gòn - Hà Nội (SHB)', savingsRate: 5.2, loanRate: 8.7, limitMult: 1.5, minCredit: 600 },
  { id: 'lpb', name: 'Ngân hàng Lộc Phát (LPBank)', savingsRate: 5.3, loanRate: 8.6, limitMult: 1.4, minCredit: 600 },
  { id: 'seb', name: 'Ngân hàng Đông Nam Á (SeABank)', savingsRate: 5.0, loanRate: 8.9, limitMult: 1.5, minCredit: 600 },
  { id: 'ocb', name: 'Ngân hàng Phương Đông (OCB)', savingsRate: 5.1, loanRate: 9.2, limitMult: 1.7, minCredit: 580 },
  { id: 'agri', name: 'Ngân hàng Nông nghiệp (Agribank)', savingsRate: 5.1, loanRate: 7.2, limitMult: 1.2, minCredit: 640 }
];

const COUNTRIES = [
  { name: 'Việt Nam', continent: 'Châu Á', gdpPerCapita: 4300, taxRate: 15, housePriceFactor: 1.0, visaPolicy: 'Miễn phí', salaryFactor: 1.0 },
  { name: 'Hoa Kỳ', continent: 'Châu Mỹ', gdpPerCapita: 76000, taxRate: 25, housePriceFactor: 4.5, visaPolicy: 'Yêu cầu Visa khó', salaryFactor: 6.5 },
  { name: 'Anh Quốc', continent: 'Châu Âu', gdpPerCapita: 46000, taxRate: 22, housePriceFactor: 4.0, visaPolicy: 'Yêu cầu Visa khó', salaryFactor: 5.2 },
  { name: 'Nhật Bản', continent: 'Châu Á', gdpPerCapita: 34000, taxRate: 20, housePriceFactor: 3.2, visaPolicy: 'Yêu cầu Visa vừa', salaryFactor: 4.0 },
  { name: 'Hàn Quốc', continent: 'Châu Á', gdpPerCapita: 32000, taxRate: 19, housePriceFactor: 3.5, visaPolicy: 'Yêu cầu Visa vừa', salaryFactor: 3.8 },
  { name: 'Singapore', continent: 'Châu Á', gdpPerCapita: 82000, taxRate: 17, housePriceFactor: 5.5, visaPolicy: 'Miễn Visa du lịch', salaryFactor: 5.8 },
  { name: 'Đức', continent: 'Châu Âu', gdpPerCapita: 48000, taxRate: 30, housePriceFactor: 3.8, visaPolicy: 'Yêu cầu Visa khó', salaryFactor: 4.8 },
  { name: 'Pháp', continent: 'Châu Âu', gdpPerCapita: 42000, taxRate: 28, housePriceFactor: 3.9, visaPolicy: 'Yêu cầu Visa khó', salaryFactor: 4.5 },
  { name: 'Úc', continent: 'Châu Đại Dương', gdpPerCapita: 65000, taxRate: 24, housePriceFactor: 4.2, visaPolicy: 'Yêu cầu Visa khó', salaryFactor: 5.5 },
  { name: 'Canada', continent: 'Châu Mỹ', gdpPerCapita: 53000, taxRate: 22, housePriceFactor: 4.0, visaPolicy: 'Yêu cầu Visa khó', salaryFactor: 5.0 },
  { name: 'Thụy Sĩ', continent: 'Châu Âu', gdpPerCapita: 93000, taxRate: 18, housePriceFactor: 6.0, visaPolicy: 'Yêu cầu Visa khó', salaryFactor: 7.2 },
  { name: 'Nga', continent: 'Châu Âu', gdpPerCapita: 12000, taxRate: 13, housePriceFactor: 2.0, visaPolicy: 'Yêu cầu Visa vừa', salaryFactor: 2.2 },
  { name: 'Thái Lan', continent: 'Châu Á', gdpPerCapita: 75000, taxRate: 15, housePriceFactor: 1.2, visaPolicy: 'Miễn Visa', salaryFactor: 1.3 },
  { name: 'Trung Quốc', continent: 'Châu Á', gdpPerCapita: 12500, taxRate: 20, housePriceFactor: 2.5, visaPolicy: 'Yêu cầu Visa vừa', salaryFactor: 2.0 }
];

/* ==========================================
   HỆ THỐNG KỸ NĂNG (SKILL SYSTEM)
   ========================================== */
const SKILL_DATABASE = [
  { id:'english', name:'Tiếng Anh', icon:'🇬🇧', desc:'Kỹ năng tiếng Anh giao tiếp và học thuật.', cost:5000000, gainPerTrain:8, statEffect:{intellect:2} },
  { id:'programming', name:'Lập trình / AI', icon:'💻', desc:'Kỹ năng code và phát triển AI.', cost:3000000, gainPerTrain:10, statEffect:{intellect:3} },
  { id:'leadership', name:'Lãnh đạo & Quản trị', icon:'👑', desc:'Điều hành và dẫn dắt đội nhóm.', cost:8000000, gainPerTrain:7, statEffect:{prestige:2, relationships:1} },
  { id:'communication', name:'Giao tiếp & Thuyết trình', icon:'🎤', desc:'Thuyết phục, đàm phán và diễn thuyết.', cost:2000000, gainPerTrain:10, statEffect:{relationships:2, prestige:1} },
  { id:'martial', name:'Võ thuật & Thể lực', icon:'🥋', desc:'Vovinam, Judo, Boxing, gym.', cost:1500000, gainPerTrain:12, statEffect:{health:3, appearance:1} },
  { id:'cooking', name:'Nấu ăn', icon:'🍜', desc:'Ẩm thực Việt Nam.', cost:500000, gainPerTrain:15, statEffect:{happiness:2} },
  { id:'music', name:'Âm nhạc / Nghệ thuật', icon:'🎵', desc:'Guitar, piano, hội họa.', cost:3000000, gainPerTrain:8, statEffect:{happiness:3, appearance:1} },
  { id:'finance', name:'Tài chính & Đầu tư', icon:'📈', desc:'Phân tích tài chính và quản lý danh mục.', cost:5000000, gainPerTrain:8, statEffect:{intellect:2} },
  { id:'law', name:'Luật & Pháp lý', icon:'⚖️', desc:'Hiểu biết pháp luật Việt Nam.', cost:4000000, gainPerTrain:7, statEffect:{integrity:2, intellect:1} },
  { id:'driving', name:'Lái xe (Bằng B2)', icon:'🚗', desc:'Kỹ năng lái xe ô tô an toàn.', cost:7000000, gainPerTrain:20, statEffect:{} },
  { id:'foreign', name:'Ngoại ngữ thứ 2 (Nhật/Hàn/Hoa)', icon:'🌏', desc:'Tiếng Nhật, Hàn hoặc Trung.', cost:6000000, gainPerTrain:6, statEffect:{intellect:2, prestige:1} },
  { id:'socialMedia', name:'Content & Social Media', icon:'📱', desc:'Làm content TikTok, YouTube.', cost:2000000, gainPerTrain:10, statEffect:{appearance:1} },
  { id:'medical', name:'Sơ cấp cứu & Y tế', icon:'🏥', desc:'CPR và chăm sóc sức khỏe cơ bản.', cost:2500000, gainPerTrain:10, statEffect:{health:2} },
  { id:'negotiation', name:'Đàm phán & Kinh doanh', icon:'🤝', desc:'Thương thảo hợp đồng và giao dịch.', cost:3000000, gainPerTrain:8, statEffect:{prestige:1, relationships:1} },
  { id:'gardening', name:'Nông nghiệp / Làm vườn', icon:'🌱', desc:'Trồng rau sạch, cây cảnh.', cost:500000, gainPerTrain:15, statEffect:{happiness:2, health:1} }
];

/* ==========================================
   HỆ THỐNG CHỨNG CHỈ (CERTIFICATE SYSTEM)
   ========================================== */
const CERT_DATABASE = [
  { id:'ielts7', name:'IELTS 7.0+', icon:'🇬🇧', cost:5000000, req:{skill:'english', minLevel:70}, effect:{intellect:10, prestige:15}, unlocks:'Du học và việc làm quốc tế' },
  { id:'toeic900', name:'TOEIC 900+', icon:'📝', cost:1800000, req:{skill:'english', minLevel:55}, effect:{intellect:5, prestige:8}, unlocks:'Cơ hội thăng tiến tại công ty FDI' },
  { id:'awsCert', name:'AWS Solutions Architect', icon:'☁️', cost:8000000, req:{skill:'programming', minLevel:65}, effect:{intellect:12, prestige:20}, unlocks:'Tăng lương IT 30%, Remote Work' },
  { id:'cfa', name:'CFA Chartered Financial Analyst', icon:'💹', cost:30000000, req:{skill:'finance', minLevel:75}, effect:{intellect:15, prestige:25}, unlocks:'Fund Manager, CIO' },
  { id:'acca', name:'ACCA – Kế toán Quốc tế', icon:'📊', cost:25000000, req:{skill:'finance', minLevel:60}, effect:{intellect:10, prestige:18}, unlocks:'CFO và kiểm toán Big 4' },
  { id:'pmp', name:'PMP – Project Management', icon:'📋', cost:15000000, req:{skill:'leadership', minLevel:60}, effect:{prestige:15, relationships:8}, unlocks:'Project Manager, VP' },
  { id:'driverB2', name:'Bằng lái xe B2', icon:'🚗', cost:7000000, req:{skill:'driving', minLevel:40}, effect:{}, unlocks:'Mua và lái ô tô hợp pháp' },
  { id:'lawyerLicense', name:'Chứng chỉ Luật sư Tập sự', icon:'⚖️', cost:20000000, req:{skill:'law', minLevel:70}, effect:{prestige:20, integrity:10}, unlocks:'Hành nghề Luật sư' },
  { id:'jlptN2', name:'JLPT N2 – Tiếng Nhật', icon:'🇯🇵', cost:2000000, req:{skill:'foreign', minLevel:55}, effect:{intellect:8, prestige:12}, unlocks:'Công việc tại Nhật Bản' },
  { id:'topik4', name:'TOPIK 4 – Tiếng Hàn', icon:'🇰🇷', cost:1500000, req:{skill:'foreign', minLevel:50}, effect:{intellect:7, prestige:10}, unlocks:'Công ty Hàn Quốc' }
];

/* ==========================================
   HỆ THỐNG THÀNH TỰU (ACHIEVEMENT SYSTEM)
   ========================================== */
const ACHIEVEMENT_LIST = [
  { id:'ach_millionaire', name:'💰 Triệu Phú', desc:'Tích lũy 1 tỷ đồng tiền mặt.', check:(c,s)=>c.cash>=1000000000, reward:{prestige:10} },
  { id:'ach_billionaire', name:'🤑 Tỷ Phú', desc:'Tích lũy 50 tỷ đồng.', check:(c,s)=>c.cash>=50000000000, reward:{prestige:25, happiness:15} },
  { id:'ach_centenarian', name:'🎂 Trăm Tuổi', desc:'Sống đến 100 tuổi.', check:(c,s)=>c.age>=100, reward:{happiness:30} },
  { id:'ach_happy_family', name:'👨‍👩‍👧‍👦 Gia Đình Hạnh Phúc', desc:'Kết hôn và có ít nhất 2 con.', check:(c,s)=>!!(s.family.spouse&&s.family.children&&s.family.children.length>=2), reward:{happiness:20, relationships:15} },
  { id:'ach_ceo', name:'🏢 Nhà Lãnh Đạo', desc:'Đạt chức CEO/Giám đốc điều hành.', check:(c,s)=>c.job.includes('CEO')||c.job.includes('Tổng Giám đốc'), reward:{prestige:20} },
  { id:'ach_politician', name:'🏛️ Chính Khách Vang Danh', desc:'Đạt chức Chủ tịch Tỉnh hoặc cao hơn.', check:(c,s)=>c.job.includes('Chủ tịch')||c.job.includes('Bộ trưởng')||c.job.includes('Thủ tướng'), reward:{prestige:35} },
  { id:'ach_general', name:'⭐ Tướng Lĩnh', desc:'Đạt cấp Thiếu tướng trở lên.', check:(c,s)=>c.job.includes('Thiếu tướng')||c.job.includes('Trung tướng')||c.job.includes('Đại tướng'), reward:{prestige:40} },
  { id:'ach_integrity', name:'😇 Liêm Khiết Vẹn Toàn', desc:'Đạt Liêm chính 100%.', check:(c,s)=>c.stats.integrity>=100, reward:{prestige:15, happiness:10} },
  { id:'ach_realEstate', name:'🏠 Đại Gia BĐS', desc:'Sở hữu 3 bất động sản.', check:(c,s)=>!!(s.assets.realEstate&&s.assets.realEstate.length>=3), reward:{prestige:20} },
  { id:'ach_stock', name:'📈 Phù Thủy CK', desc:'Danh mục cổ phiếu vượt 10 tỷ đồng.', check:(c,s)=>{if(!s.stock||!s.stock.portfolio)return false;let t=0;for(let sym in s.stock.portfolio)t+=(s.stock.portfolio[sym]||0)*(s.stock.prices[sym]||0);return t>=10000000000;}, reward:{prestige:20, intellect:10} },
  { id:'ach_influencer', name:'📱 Siêu KOL', desc:'Đạt 1 triệu followers.', check:(c,s)=>{if(!c.socialMedia)return false;return Object.values(c.socialMedia).some(p=>p.followers>=1000000);}, reward:{prestige:30, happiness:15} },
  { id:'ach_polyglot', name:'🌍 Đa Ngôn Ngữ', desc:'Level 70+ cả tiếng Anh và ngoại ngữ 2.', check:(c,s)=>{let sk=c.skills||{};return(sk.english||0)>=70&&(sk.foreign||0)>=70;}, reward:{intellect:20, prestige:15} },
  { id:'ach_master_skill', name:'🏅 Bậc Thầy Kỹ Năng', desc:'Đạt level 100 bất kỳ kỹ năng.', check:(c,s)=>{let sk=c.skills||{};return Object.values(sk).some(v=>v>=100);}, reward:{prestige:10} },
  { id:'ach_startup_unicorn', name:'🦄 Startup Unicorn', desc:'Công ty định giá 1 nghìn tỷ đồng.', check:(c,s)=>!!(c.companies&&c.companies.some(co=>co.valuation>=1000000000000)), reward:{prestige:40, happiness:20} },
  { id:'ach_multi_cert', name:'📜 Chứng Chỉ Đa Năng', desc:'Có từ 3 chứng chỉ quốc tế.', check:(c,s)=>!!(c.certs&&c.certs.length>=3), reward:{intellect:15, prestige:10} },
  { id:'ach_healthcare', name:'💊 Sức Khỏe Vàng', desc:'Sức khỏe >= 95% ở tuổi 50+.', check:(c,s)=>c.age>=50&&c.stats.health>=95, reward:{happiness:20} },
  { id:'ach_clean_hand', name:'🙌 Bàn Tay Trong Sạch', desc:'Sống đến 60 tuổi không bị bắt hay kỷ luật.', check:(c,s)=>c.age>=60&&!c.everJailed&&!c.everDisciplined, reward:{integrity:20, prestige:15} },
  { id:'ach_lottery', name:'🎰 Vận May Vietlott', desc:'Trúng xổ số Vietlott ít nhất một lần.', check:(c,s)=>c.wonLottery===true, reward:{happiness:15} },
  { id:'ach_philanthropist', name:'❤️ Nhà Từ Thiện', desc:'Tổng quyên góp từ thiện vượt 100 triệu.', check:(c,s)=>(c.totalDonated||0)>=100000000, reward:{integrity:20, prestige:20, happiness:15} },
  { id:'ach_travel', name:'✈️ Đi Đây Đi Đó', desc:'Du lịch nước ngoài ít nhất 3 lần.', check:(c,s)=>(c.overseasTrips||0)>=3, reward:{happiness:15, intellect:10} }
];

const BANK_LIST = [
  { name: "Agribank", group: "Big4", prestige: 5, baseRate: 0.058, maxLimit: 500000000000, difficulty: "Khó" },
  { name: "Vietcombank", group: "Big4", prestige: 5, baseRate: 0.055, maxLimit: 1000000000000, difficulty: "Rất khó" },
  { name: "BIDV", group: "Big4", prestige: 5, baseRate: 0.057, maxLimit: 800000000000, difficulty: "Khó" },
  { name: "VietinBank", group: "Big4", prestige: 5, baseRate: 0.056, maxLimit: 800000000000, difficulty: "Khó" },
  { name: "Techcombank", group: "TMCP", prestige: 4, baseRate: 0.063, maxLimit: 700000000000, difficulty: "Trung bình" },
  { name: "MB Bank", group: "TMCP", prestige: 4, baseRate: 0.062, maxLimit: 600000000000, difficulty: "Trung bình" },
  { name: "ACB", group: "TMCP", prestige: 4, baseRate: 0.064, maxLimit: 500000000000, difficulty: "Trung bình" },
  { name: "VPBank", group: "TMCP", prestige: 3, baseRate: 0.089, maxLimit: 500000000000, difficulty: "Dễ" },
  { name: "TPBank", group: "TMCP", prestige: 3, baseRate: 0.076, maxLimit: 300000000000, difficulty: "Dễ" },
  { name: "HDBank", group: "TMCP", prestige: 3, baseRate: 0.071, maxLimit: 300000000000, difficulty: "Dễ" },
  { name: "SHB", group: "TMCP", prestige: 3, baseRate: 0.074, maxLimit: 250000000000, difficulty: "Dễ" },
  { name: "Sacombank", group: "TMCP", prestige: 4, baseRate: 0.069, maxLimit: 400000000000, difficulty: "Trung bình" },
  { name: "VIB", group: "TMCP", prestige: 4, baseRate: 0.068, maxLimit: 350000000000, difficulty: "Trung bình" },
  { name: "OCB", group: "TMCP", prestige: 3, baseRate: 0.073, maxLimit: 200000000000, difficulty: "Dễ" },
  { name: "LPBank", group: "TMCP", prestige: 3, baseRate: 0.075, maxLimit: 200000000000, difficulty: "Dễ" },
  { name: "SeABank", group: "TMCP", prestige: 3, baseRate: 0.072, maxLimit: 180000000000, difficulty: "Dễ" },
  { name: "Eximbank", group: "TMCP", prestige: 3, baseRate: 0.070, maxLimit: 220000000000, difficulty: "Trung bình" },
  { name: "ABBank", group: "TMCP", prestige: 3, baseRate: 0.077, maxLimit: 150000000000, difficulty: "Dễ" },
  { name: "PVcomBank", group: "TMCP", prestige: 3, baseRate: 0.078, maxLimit: 150000000000, difficulty: "Dễ" },
  { name: "Bac A Bank", group: "TMCP", prestige: 3, baseRate: 0.079, maxLimit: 140000000000, difficulty: "Dễ" },
  { name: "KienlongBank", group: "TMCP", prestige: 3, baseRate: 0.080, maxLimit: 120000000000, difficulty: "Dễ" },
  { name: "VietBank", group: "TMCP", prestige: 3, baseRate: 0.081, maxLimit: 130000000000, difficulty: "Dễ" },
  { name: "BaoViet Bank", group: "TMCP", prestige: 3, baseRate: 0.076, maxLimit: 140000000000, difficulty: "Dễ" },
  { name: "OceanBank", group: "TMCP", prestige: 3, baseRate: 0.075, maxLimit: 120000000000, difficulty: "Dễ" },
  { name: "GPBank", group: "TMCP", prestige: 3, baseRate: 0.078, maxLimit: 100000000000, difficulty: "Dễ" },
  { name: "VietABank", group: "TMCP", prestige: 3, baseRate: 0.077, maxLimit: 110000000000, difficulty: "Dễ" },
  { name: "NCB", group: "TMCP", prestige: 3, baseRate: 0.082, maxLimit: 120000000000, difficulty: "Dễ" },
  { name: "Nam A Bank", group: "TMCP", prestige: 3, baseRate: 0.074, maxLimit: 160000000000, difficulty: "Dễ" }
];

const SAVINGS_RATES_BASE = {
  0: 0.002,  // Không kỳ hạn
  1: 0.032,  // 1 tháng
  2: 0.034,  // 2 tháng
  3: 0.038,  // 3 tháng
  6: 0.048,  // 6 tháng
  9: 0.052,  // 9 tháng
  12: 0.058, // 12 tháng
  18: 0.060, // 18 tháng
  24: 0.062, // 24 tháng
  36: 0.063, // 36 tháng
  60: 0.065  // 60 tháng
};

const BRANDS_LIST = [
  // --- CÔNG NGHỆ (Technology) ---
  "Apple", "Samsung", "ASUS", "Dell", "HP", "Lenovo", "Acer", "MSI", "Intel", "AMD", "NVIDIA", 
  "Canon", "Sony", "DJI", "GoPro", "Anker", "Ugreen", "Baseus", "Logitech", "Razer", "SteelSeries", 
  "Corsair", "TP-Link", "Xiaomi", "Huawei", "realme", "OPPO", "vivo", "Honor", "OnePlus", "Nothing",
  "Keychron", "Akko", "Kingston", "SanDisk", "Western Digital", "Seagate", "Gigabyte", "Sennheiser", 
  "JBL", "Marshall", "Bose", "Audio-Technica", "Edifier", "Pioneer", "Panasonic", "Toshiba", "Sharp", 
  "LG", "Philips", "Nintendo", "PlayStation", "Xbox", "Garmin", "Fitbit", "Amazfit", "Brother", 
  "Epson", "Linksys", "D-Link", "Sandisk", "Crucial", "Dyson", "Tefal", "BlueStone", "Lock&Lock",
  
  // --- XE CỘ (Vehicles) ---
  "Toyota", "Honda", "Mazda", "Ford", "BMW", "Mercedes-Benz", "Audi", "Porsche", "VinFast", "Tesla", 
  "Hyundai", "Kia", "Mitsubishi", "Isuzu", "Yamaha", "Suzuki", "Chevrolet", "Nissan", "Subaru", "Lexus", 
  "Volvo", "Land Rover", "Jaguar", "Maserati", "Ferrari", "Lamborghini", "Ducati", "Kawasaki", "Harley-Davidson", 
  "Vespa", "Rolls-Royce", "Bentley", "Aston Martin", "McLaren", "Mini Cooper", "Peugeot", "Volkswagen",
  
  // --- ĐỒ ĂN & THỨC UỐNG (Food & Beverage) ---
  "McDonald's", "KFC", "Lotteria", "Jollibee", "Pizza Hut", "Highlands Coffee", "Phúc Long", "Starbucks", 
  "Trung Nguyên", "The Coffee House", "Katinat", "Koi Thé", "Gong Cha", "Tocotoco", "Mixue", "Pepsi", 
  "Coca-Cola", "Red Bull", "Monster Energy", "Tiger Beer", "Heineken", "Hanoi Beer", "Saigon Beer", "Vinamilk", 
  "TH True Milk", "Nestlé", "Masan", "Chinsu", "Hảo Hảo", "Omachi", "Kokomi", "Kinh Đô", "Oreo", "KitKat", 
  "Lay's", "Pringles", "Lotte", "Orion", "Gery", "Oishi", "Ajinomoto", "Meizan", "Simply", "Neptune",
  "Dutch Lady", "Milo", "Ovaltin", "Sting", "C2", "Trà Xanh Không Độ", "Dr Thanh", "Number 1", "Strongbow",
  
  // --- NGÂN HÀNG & TÀI CHÍNH (Banks & Finance) ---
  "Vietcombank", "BIDV", "MB Bank", "Techcombank", "VPBank", "ACB", "Sacombank", "HDBank", "VietinBank", 
  "TPBank", "SHB", "VIB", "OCB", "LPBank", "SeABank", "Eximbank", "ABBank", "PVcomBank", "OceanBank", "GPBank", 
  "NCB", "Nam A Bank", "MoMo", "ZaloPay", "Viettel Money", "VNPT Money", "ShopeePay", "Moca", "VNPAY",
  "Standard Chartered", "HSBC", "Shinhan Bank", "KBank", "UOB", "CitiBank", "Manulife", "Prudential", 
  "Dai-ichi Life", "AIA", "Chubb Life", "Bảo Việt", "PTI", "PVI", "VBI", "BIC",
  
  // --- THƯƠNG MẠI ĐIỆN TỬ & MUA SẮM (E-commerce & Shopping) ---
  "Shopee", "Lazada", "Tiki", "TikTok Shop", "Sendo", "Amazon", "AliExpress", "Taobao", "eBay", "Alibaba", 
  "Thế Giới Di Động", "Điện Máy Xanh", "FPT Shop", "CellphoneS", "Hoang Ha Mobile", "GearVN", "Phong Vũ", 
  "An Phát Computer", "Vua Nệm", "Con Cưng", "Kids Plaza", "Bibomart", "Hasaki", "Guardian", "Watsons", 
  "Lotte Mart", "Aeon Mall", "WinMart", "Co.opmart", "Bach Hoa Xanh", "Mega Market", "Big C", "Go!", 
  "Circle K", "FamilyMart", "GS25", "7-Eleven", "B's Mart", "Ministop", "Juno", "Vascara",
  
  // --- THỜI TRANG & MỸ PHẨM (Fashion & Beauty) ---
  "Nike", "Adidas", "Puma", "Reebok", "Fila", "Converse", "Vans", "Uniqlo", "Zara", "H&M", "Mango", 
  "Charles & Keith", "Pedro", "Biti's", "Coolmate", "Routine", "Canifa", "Yody", "Shiseido", "Laneige", 
  "Innisfree", "L'Oreal", "Maybelline", "Estee Lauder", "Kiehl's", "Clinique", "Cocoon", "Lemonade", 
  "M.O.I Cosmetics", "Nivea", "Pond's", "Vaseline", "Sunsilk", "Clear", "Pantene", "Head & Shoulders", 
  "Lifebuoy", "Enchanteur", "Romano", "X-Men", "P/S", "Colgate", "CloseUp", "Sensodyne", "Dior", 
  "Chanel", "Gucci", "Louis Vuitton", "Hermes", "Prada", "Versace", "Armani", "Calvin Klein", "Tommy Hilfiger",
  
  // --- GIẢI TRÍ & DỊCH VỤ (Entertainment & Services) ---
  "Netflix", "Spotify", "CGV", "Lotte Cinema", "Galaxy Cinema", "BHD Star", "VieON", "FPT Play", 
  "Galaxy Play", "Zing MP3", "NhacCuaTui", "Grab", "Gojek", "Be", "Xanh SM", "Vinasun", "Mai Linh", 
  "Traveloka", "Agoda", "Booking.com", "TripAdvisor", "Klook", "VnExpress", "Kênh 14", "CafeF", 
  "GenK", "Tinhte", "Spiderum", "BeatVN", "Schannnel", "VTV", "HTV", "SCTV", "Truyền hình Vĩnh Long",
  "Tiktok", "Facebook", "Instagram", "Threads", "Twitter", "Telegram", "Zalo", "Viber"
];

const FIXED_INCOME_PRODUCTS = [
  { id: "cd", name: "Chứng chỉ tiền gửi (CD)", type: "cd", rate: 0.065, termMonths: 12, riskStars: 1 },
  { id: "gov_bond", name: "Trái phiếu Chính phủ", type: "gov_bond", rate: 0.050, termMonths: 36, riskStars: 1 },
  { id: "corp_bond", name: "Trái phiếu Doanh nghiệp", type: "corp_bond", rate: 0.085, termMonths: 24, riskStars: 3 },
  { id: "money_market", name: "Quỹ thị trường tiền tệ", type: "open_fund", rate: 0.055, termMonths: 6, riskStars: 2 },
  { id: "bond_fund", name: "Quỹ mở Trái phiếu", type: "open_fund", rate: 0.070, termMonths: 12, riskStars: 2 },
  { id: "etf_bond", name: "Quỹ ETF Trái phiếu", type: "etf", rate: 0.075, termMonths: 18, riskStars: 2 }
];
