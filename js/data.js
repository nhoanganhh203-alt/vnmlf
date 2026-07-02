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

const FAMILY_BACKGROUNDS = [
  {
    name: "Đại gia Bất động sản",
    desc: "Bạn sinh ra trong một căn biệt thự Vinhomes lộng lẫy. Bố bạn là chủ tịch tập đoàn địa ốc khét tiếng, mẹ là phu nhân quý phái.",
    cash: 800000000,
    statsMod: { happiness: 15, health: 5, intellect: -5, appearance: 15, prestige: 20, integrity: -20, relationships: 10 }
  },
  {
    name: "Trí thức cao cấp",
    desc: "Bố bạn là Viện trưởng Viện nghiên cứu khoa học, Mẹ là phó giáo sư y khoa tại bệnh viện lớn. Sách vở ngập tràn tuổi thơ bạn.",
    cash: 150000000,
    statsMod: { happiness: 10, health: 5, intellect: 25, appearance: 0, prestige: 15, integrity: 15, relationships: 5 }
  },
  {
    name: "Tiểu thương buôn bán",
    desc: "Mẹ bạn là tiểu thương có sạp lớn ở chợ Đồng Xuân, bố là tài xế xe tải đường dài. Cuộc sống nhộn nhịp, nhạy bén từ nhỏ.",
    cash: 50000000,
    statsMod: { happiness: 5, health: 0, intellect: 5, appearance: 5, prestige: 5, integrity: 5, relationships: 20 }
  },
  {
    name: "Nông dân nghèo",
    desc: "Bạn cất tiếng khóc chào đời tại một ngôi nhà ngói đơn sơ vùng thôn quê. Bố mẹ cấy lúa nuôi bạn lớn khôn trong lam lũ.",
    cash: 3000000,
    statsMod: { happiness: -5, health: 20, intellect: 0, appearance: -10, prestige: -10, integrity: 20, relationships: 5 }
  },
  {
    name: "Gia đình chính trị",
    desc: "Bố bạn là Chánh án Tòa án nhân dân tỉnh, Mẹ là phó giám đốc sở. Bạn được học nề nếp gia phong nghiêm cẩn.",
    cash: 300000000,
    statsMod: { happiness: 10, health: 0, intellect: 15, appearance: 5, prestige: 30, integrity: -10, relationships: 20 }
  }
];

// Định nghĩa phân loại BĐS: Đất nền hoặc nhà đã xây sẵn
const REAL_ESTATE_ITEMS = [
  { id: 're1', name: 'Chung cư mini (Quận 9 / Hà Đông)', price: 1500000000, rent: 60000000, type: 'house' },
  { id: 're2', name: 'Nhà phố liền kề (Bình Chánh / Nam Từ Liêm)', price: 5000000000, rent: 180000000, type: 'house' },
  { id: 're3', name: 'Đất nền dự án (Thủ Thiêm / Hòa Lạc)', price: 2000000000, rent: 0, type: 'land', buildCost: 1000000000, rentAfterBuild: 120000000 },
  { id: 're4', name: 'Biệt thự sân vườn (Thảo Điền / Ciputra)', price: 25000000000, rent: 800000000, type: 'house' }
];

// Danh mục phương tiện ở Việt Nam
const VEHICLE_DATABASE = [
  { id: 'v1', name: 'Xe máy Honda Wave Alpha', price: 20000000, maintenance: 1000000, minAge: 16, prestigeMod: 2, appearanceMod: 0 },
  { id: 'v2', name: 'Xe tay ga Honda SH', price: 100000000, maintenance: 3000000, minAge: 18, prestigeMod: 8, appearanceMod: 5 },
  { id: 'v3', name: 'Ô tô điện VinFast VF8', price: 1100000000, maintenance: 20000000, minAge: 18, prestigeMod: 25, appearanceMod: 12 },
  { id: 'v4', name: 'Siêu xe Mercedes-Benz S-Class', price: 5000000000, maintenance: 80000000, minAge: 18, prestigeMod: 50, appearanceMod: 20 }
];
