/* ==========================================
   TOAST SYSTEM OVERRIDE FOR WINDOW.ALERT
   ========================================== */
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  let toast = document.createElement('div');
  toast.className = "toast " + type;
  toast.innerHTML = message.replace(/\n/g, '<br>');
  toast.onclick = () => toast.remove();
  
  container.appendChild(toast);
  
  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 4000);
}

window.alert = function(message) {
  let type = 'success';
  let lower = message.toLowerCase();
  if (lower.includes('không đủ') || lower.includes('thất bại') || lower.includes('chưa') || lower.includes('bị phạt') || lower.includes('trốn thuế') || lower.includes('án tích') || lower.includes('tẩy chay') || lower.includes('sự cố') || lower.includes('phản phản ứng') || lower.includes('từ chối') || lower.includes('lỗi')) {
    type = 'error';
  }
  showToast(message, type);
};

/* ==========================================
   GAME CORE CONTROLLER & MAIN RUNTIME
   ========================================== */
const CAREER_PATHS = {
  "Bố": [
    "Chuyên viên tập sự Sở",
    "Chuyên viên chính thức Sở",
    "Phó Trưởng phòng Sở",
    "Trưởng phòng Sở",
    "Phó Giám đốc Sở",
    "Giám đốc Sở",
    "Phó Chủ tịch UBND Tỉnh",
    "Chủ tịch UBND Tỉnh"
  ],
  "Mẹ": [
    "Nhân viên văn phòng",
    "Chuyên viên nhân sự",
    "Trưởng nhóm tuyển dụng",
    "Phó phòng Hành chính Nhân sự",
    "Trưởng phòng Nhân sự",
    "Giám đốc Nhân sự (CHRO)"
  ],
  "Anh trai": [
    "Thực tập sinh Công nghệ",
    "Lập trình viên Junior",
    "Lập trình viên Senior",
    "Tech Lead dự án",
    "Quản lý kỹ thuật (Engineering Manager)",
    "Giám đốc Công nghệ (CTO)"
  ],
  "Chị gái": [
    "Trợ lý dự án",
    "Nhân viên truyền thông",
    "Chuyên viên Marketing",
    "Trưởng nhóm nhãn hàng (Brand Manager)",
    "Giám đốc Marketing (CMO)"
  ],
  "Em trai": [
    "Sinh viên thực tập",
    "Nhân viên kinh doanh",
    "Trưởng nhóm bán hàng",
    "Giám đốc chi nhánh",
    "Giám đốc kinh doanh (CCO)"
  ],
  "Em gái": [
    "Học viên ngân hàng",
    "Giao dịch viên ngân hàng",
    "Kiểm soát viên giao dịch",
    "Phó giám đốc phòng giao dịch",
    "Giám đốc phòng giao dịch chi nhánh"
  ],
  "Vợ/Chồng": [
    "Nhân viên văn phòng",
    "Chuyên viên phân tích",
    "Trưởng nhóm kiểm toán",
    "Kế toán trưởng",
    "Giám đốc tài chính (CFO)"
  ]
};

const OUTSTANDING_SHARES = {
  VIC: 50000,
  VCB: 40000,
  HPG: 80000,
  FPT: 30000,
  VNM: 50000,
  VJC: 35000
};

const SHARKS = [
  { name: "Shark Bình", offerMod: 1.1, bonusQuality: 12, quote: "Tôi muốn đầu tư vào Long mạch chuyển đổi số và chuyển giao hệ sinh thái NextTech cho bạn!" },
  { name: "Shark Hưng", offerMod: 0.95, bonusUsers: 280000, quote: "Tôi sẽ đưa sản phẩm công nghệ của bạn đi khắp các dự án bất động sản nghỉ dưỡng!" },
  { name: "Shark Phú", offerMod: 1.0, bonusCashReserve: 60000000, quote: "Tôi rót vốn nhưng cần bạn thế chấp bằng nhà hoặc cam kết trả lại tiền nếu thất bại!" },
  { name: "Shark Minh Beta", offerMod: 1.05, bonusPrestige: 18, quote: "Tôi nhìn thấy vibe nghệ thuật, phong cách sống của thế hệ trẻ trong ứng dụng này!" }
];

/* ==========================================
   EFFECT CANVAS PARTICLE ENGINE (Premium Graphic Effects)
   ========================================== */
const EffectEngine = {
  canvas: null,
  ctx: null,
  particles: [],
  mouseHistory: [], // Lưu trữ lịch sử di chuột để vẽ vệt sáng hacker

  init() {
    this.canvas = document.getElementById('effect-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    // Ghi nhận tọa độ di chuột vẽ vệt sáng liên tục
    window.addEventListener('mousemove', (e) => {
      EffectEngine.mouseHistory.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (EffectEngine.mouseHistory.length > 22) {
        EffectEngine.mouseHistory.shift();
      }
    });

    // Bùng nổ hạt lấp lánh khi click chuột
    window.addEventListener('click', (e) => {
      let colors = ['#22c55e', '#10b981', '#3b82f6', '#c084fc', '#fbbf24', '#f43f5e'];
      for (let i = 0; i < 12; i++) {
        let color = colors[Math.floor(Math.random() * colors.length)];
        EffectEngine.addParticle(e.clientX, e.clientY, 'spark', color);
      }
    });

    this.loop();
  },

  resize() {
    if (this.canvas) {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  },

  addParticle(x, y, type, color = '#ffd700', text = '') {
    let vx = (Math.random() * 8 - 4);
    let vy = -Math.random() * 5 - 3;
    let gravity = 0.22;
    let size = Math.random() * 4 + 4;
    let decay = Math.random() * 0.015 + 0.012;

    if (type === 'trail') {
      vx = (Math.random() * 1.0 - 0.5);
      vy = (Math.random() * 1.0 - 0.5) - 0.3; // Bay nhẹ lên
      gravity = 0.0;
      size = Math.random() * 2 + 2;
      decay = 0.035; // Biến mất nhanh
    } else if (type === 'spark') {
      let angle = Math.random() * Math.PI * 2;
      let speed = Math.random() * 4 + 2;
      vx = Math.cos(angle) * speed;
      vy = Math.sin(angle) * speed;
      gravity = 0.06;
      size = Math.random() * 2 + 3;
      decay = 0.03;
    } else if (type === 'coin') {
      vx = (Math.random() * 8 - 4) * 1.5;
      vy = -Math.random() * 5 - 3;
      gravity = 0.35;
      size = Math.random() * 3 + 6;
    } else if (type === 'confetti') {
      vx = (Math.random() * 8 - 4) * 2.5;
      vy = -Math.random() * 8 - 4;
      gravity = 0.22;
      size = Math.random() * 4 + 4;
    }

    this.particles.push({
      x: x,
      y: y,
      vx: vx,
      vy: vy,
      gravity: gravity,
      type: type,
      color: color,
      size: size,
      text: text,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: Math.random() * 0.2 - 0.1,
      life: 1.0,
      decay: decay
    });
  },

  triggerConfetti() {
    let w = window.innerWidth;
    let h = window.innerHeight;
    let colors = ['#f43f5e', '#a855f7', '#3b82f6', '#10b981', '#fbbf24', '#ec4899'];
    for (let i = 0; i < 45; i++) {
      this.addParticle(w * 0.1, h * 0.8, 'confetti', colors[Math.floor(Math.random() * colors.length)]);
      this.addParticle(w * 0.9, h * 0.8, 'confetti', colors[Math.floor(Math.random() * colors.length)]);
    }
  },

  triggerCoinRain() {
    let w = window.innerWidth;
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        this.addParticle(Math.random() * w, -10, 'coin');
      }, i * 25);
    }
  },

  loop() {
    if (!EffectEngine.ctx) return;
    EffectEngine.ctx.clearRect(0, 0, EffectEngine.canvas.width, EffectEngine.canvas.height);

    // 1. Cập nhật và vẽ vệt sáng đuôi chuột dạng laser xanh lá hacker
    for (let i = EffectEngine.mouseHistory.length - 1; i >= 0; i--) {
      EffectEngine.mouseHistory[i].age += 1.2;
      if (EffectEngine.mouseHistory[i].age > 20) {
        EffectEngine.mouseHistory.splice(i, 1);
      }
    }

    if (EffectEngine.mouseHistory.length > 1) {
      EffectEngine.ctx.save();
      // Vẽ vệt sáng kết nối từ điểm này sang điểm kia giảm dần độ dày
      for (let i = 1; i < EffectEngine.mouseHistory.length; i++) {
        let p1 = EffectEngine.mouseHistory[i - 1];
        let p2 = EffectEngine.mouseHistory[i];
        let pct = i / EffectEngine.mouseHistory.length;
        let opacity = pct * (1 - p2.age / 20);

        if (opacity > 0) {
          EffectEngine.ctx.beginPath();
          EffectEngine.ctx.moveTo(p1.x, p1.y);
          EffectEngine.ctx.lineTo(p2.x, p2.y);
          
          EffectEngine.ctx.lineWidth = pct * 5 + 1;
          EffectEngine.ctx.lineCap = 'round';
          EffectEngine.ctx.lineJoin = 'round';
          EffectEngine.ctx.strokeStyle = `rgba(34, 197, 94, ${opacity})`; // Xanh lá hacker matrix
          
          EffectEngine.ctx.shadowBlur = 10;
          EffectEngine.ctx.shadowColor = '#22c55e';
          EffectEngine.ctx.stroke();
        }
      }
      EffectEngine.ctx.restore();
    }

    // 2. Cập nhật vẽ các hạt pháo giấy và tiền rơi nảy tự do
    for (let i = EffectEngine.particles.length - 1; i >= 0; i--) {
      let p = EffectEngine.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotationSpeed;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > EffectEngine.canvas.height + 20 || p.x < -20 || p.x > EffectEngine.canvas.width + 20) {
        EffectEngine.particles.splice(i, 1);
        continue;
      }

      EffectEngine.ctx.save();
      EffectEngine.ctx.translate(p.x, p.y);
      EffectEngine.ctx.rotate(p.rotation);
      EffectEngine.ctx.globalAlpha = p.life;

      if (p.type === 'coin') {
        EffectEngine.ctx.beginPath();
        EffectEngine.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        EffectEngine.ctx.fillStyle = '#f59e0b';
        EffectEngine.ctx.fill();
        EffectEngine.ctx.lineWidth = 1;
        EffectEngine.ctx.strokeStyle = '#d97706';
        EffectEngine.ctx.stroke();
        
        EffectEngine.ctx.beginPath();
        EffectEngine.ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
        EffectEngine.ctx.fillStyle = '#fbbf24';
        EffectEngine.ctx.fill();
      } else if (p.type === 'spark') {
        EffectEngine.ctx.beginPath();
        EffectEngine.ctx.arc(0, 0, p.size * p.life, 0, Math.PI * 2);
        EffectEngine.ctx.fillStyle = p.color;
        EffectEngine.ctx.shadowBlur = 4;
        EffectEngine.ctx.shadowColor = p.color;
        EffectEngine.ctx.fill();
      } else {
        EffectEngine.ctx.fillStyle = p.color;
        EffectEngine.ctx.fillRect(-p.size, -p.size, p.size * 2, p.size);
      }

      EffectEngine.ctx.restore();
    }

    requestAnimationFrame(EffectEngine.loop);
  }
};

function showStartScreen() {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('start-screen').classList.add('active');
}

function showCustomScreen() {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('custom-screen').classList.add('active');
  
  let pSelect = document.getElementById('char-province');
  pSelect.innerHTML = "";
  PROVINCES.forEach(p => {
    let opt = document.createElement('option');
    opt.value = p;
    opt.textContent = p;
    pSelect.appendChild(opt);
  });

  let bgSelect = document.getElementById('char-family-bg');
  if (bgSelect) {
    bgSelect.innerHTML = '<option value="random">Đầu thai ngẫu nhiên (Ngẫu nhiên hoàn toàn)</option>';
    FAMILY_BACKGROUNDS.forEach((bg, idx) => {
      let opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = bg.name + " (" + bg.desc + ")";
      bgSelect.appendChild(opt);
    });
  }
}

function setCustomGender(g) {
  state.customGender = g;
  document.getElementById('gender-nam').classList.toggle('selected', g === 'Nam');
  document.getElementById('gender-nu').classList.toggle('selected', g === 'Nữ');
  AudioSynth.playClick();
}

function startGame(isRandom) {
  AudioSynth.playSuccess();
  EffectEngine.triggerConfetti();
  
  let char = state.character;
  char.age = 0;
  char.alive = true;
  char.jail = false;
  char.companies = [];
  char.education = "Chưa đi học";
  char.job = "Trẻ sơ sinh";
  char.logs = [];
  char.loans = [];
  state.recentEventsQueue = [];
  state.evadedTaxAccumulated = 0;
  state.isTaxEvading = false;
  state.rivals = [];
  
  char.militaryRank = undefined;
  char.politicsLevel = undefined;
  char.politicsProgress = 0;
  char.policeProgress = 0;

  let select = document.getElementById('tax-compliance-select');
  if (select) {
    select.value = 'full';
  }
  state.taxMode = 'full';
  state.isTaxEvading = false;

  // Khởi tạo thông tin Bố & Mẹ theo lộ trình sự nghiệp chính thức
  let dadIdx = Math.floor(Math.random() * 3);
  state.family.father = {
    name: generateName('Nam'),
    age: 22 + Math.floor(Math.random() * 15),
    role: 'Bố',
    careerIndex: dadIdx,
    job: CAREER_PATHS["Bố"][dadIdx],
    relation: 80,
    wealth: 100000000 + Math.floor(Math.random() * 400000000),
    alive: true
  };

  let fatherSurname = state.family.father.name.split(' ')[0];

  let momIdx = Math.floor(Math.random() * 3);
  state.family.mother = {
    name: generateNameWithSurname('Nữ', fatherSurname),
    age: 20 + Math.floor(Math.random() * 15),
    role: 'Mẹ',
    careerIndex: momIdx,
    job: CAREER_PATHS["Mẹ"][momIdx],
    relation: 85,
    wealth: 50000000 + Math.floor(Math.random() * 150000000),
    alive: true
  };

  function replaceSurname(fullName, newSurname) {
    let parts = fullName.split(' ');
    parts[0] = newSurname;
    return parts.join(' ');
  }

  if (isRandom) {
    char.gender = Math.random() < 0.5 ? 'Nam' : 'Nữ';
    char.name = generateNameWithSurname(char.gender, fatherSurname);
    char.province = PROVINCES[Math.floor(Math.random() * PROVINCES.length)];
  } else {
    char.gender = state.customGender;
    let inputName = document.getElementById('char-name').value.trim();
    if (inputName) {
      char.name = inputName;
      let playerSurname = inputName.split(' ')[0];
      if (playerSurname) {
        state.family.father.name = replaceSurname(state.family.father.name, playerSurname);
        fatherSurname = playerSurname; // Đồng bộ họ của bố để anh chị em sinh ra sau cũng mang họ này
      }
    } else {
      char.name = generateNameWithSurname(char.gender, fatherSurname);
    }
    char.province = document.getElementById('char-province').value;
  }

  let bg;
  if (isRandom) {
    bg = FAMILY_BACKGROUNDS[Math.floor(Math.random() * FAMILY_BACKGROUNDS.length)];
  } else {
    let bgVal = document.getElementById('char-family-bg').value;
    if (bgVal === 'random' || !bgVal) {
      bg = FAMILY_BACKGROUNDS[Math.floor(Math.random() * FAMILY_BACKGROUNDS.length)];
    } else {
      bg = FAMILY_BACKGROUNDS[parseInt(bgVal)];
    }
  }
  char.familyBg = bg;
  char.cash = bg.cash;

  // Cấu hình nghề nghiệp bố mẹ thích ứng hoàn toàn với gia cảnh xuất thân
  const BACKGROUND_CAREERS = {
    "Đại gia Bất động sản": {
      father: {
        path: [
          "Phó giám đốc Tập đoàn",
          "Giám đốc điều hành Tập đoàn",
          "Chủ tịch Hội đồng Quản trị",
          "Chủ tịch Tập đoàn Địa ốc"
        ],
        startIndex: 3,
        wealth: 5000000000
      },
      mother: {
        path: [
          "Phu nhân tập đoàn",
          "Phu nhân Quý phái",
          "Chủ tịch Quỹ Từ thiện Tập đoàn",
          "Phó Chủ tịch HĐQT"
        ],
        startIndex: 1,
        wealth: 2000000000
      }
    },
    "Trí thức cao cấp": {
      father: {
        path: [
          "Nghiên cứu viên chính",
          "Phó trưởng phòng Nghiên cứu",
          "Trưởng phòng Khoa học",
          "Phó Viện trưởng",
          "Viện trưởng Viện nghiên cứu"
        ],
        startIndex: 4,
        wealth: 400000000
      },
      mother: {
        path: [
          "Giảng viên chính Đại học",
          "Phó Trưởng khoa Y",
          "Trưởng khoa Y bệnh viện lớn",
          "Phó Giáo sư Y khoa"
        ],
        startIndex: 3,
        wealth: 300000000
      }
    },
    "Tiểu thương buôn bán": {
      father: {
        path: [
          "Tài xế xe tải phụ",
          "Tài xế xe tải đường dài",
          "Chủ xe tải vận chuyển",
          "Giám đốc công ty vận tải nhỏ"
        ],
        startIndex: 1,
        wealth: 80000000
      },
      mother: {
        path: [
          "Tiểu thương sạp nhỏ",
          "Tiểu thương sạp lớn chợ Đồng Xuân",
          "Chủ chuỗi sạp chợ đầu mối",
          "Giám đốc Đại lý bán buôn"
        ],
        startIndex: 1,
        wealth: 120000000
      }
    },
    "Nông dân nghèo": {
      father: {
        path: [
          "Lao động nông nghiệp",
          "Thợ cấy lúa vùng quê",
          "Chủ ruộng lúa địa phương",
          "Chủ hợp tác xã nông nghiệp"
        ],
        startIndex: 1,
        wealth: 10000000
      },
      mother: {
        path: [
          "Làm nông nội trợ",
          "Thợ cấy nông thôn",
          "Chủ hộ chăn nuôi nhỏ",
          "Quản lý hợp tác xã"
        ],
        startIndex: 1,
        wealth: 8000000
      }
    },
    "Gia đình chính trị": {
      father: {
        path: [
          "Chuyên viên Sở Tư pháp",
          "Phó Trưởng phòng Sở",
          "Trưởng phòng Sở",
          "Chánh án Tòa án nhân dân tỉnh",
          "Phó Chủ tịch UBND Tỉnh",
          "Chủ tịch UBND Tỉnh"
        ],
        startIndex: 3,
        wealth: 800000000
      },
      mother: {
        path: [
          "Chuyên viên chính Sở",
          "Phó phòng Sở",
          "Trưởng phòng Sở",
          "Phó Giám đốc Sở",
          "Giám đốc Sở"
        ],
        startIndex: 3,
        wealth: 600000000
      }
    }
  };

  let bgCareer = BACKGROUND_CAREERS[bg.name];
  if (bgCareer) {
    let fCareer = bgCareer.father;
    state.family.father.careerIndex = fCareer.startIndex;
    state.family.father.job = fCareer.path[fCareer.startIndex];
    state.family.father.path = fCareer.path;
    state.family.father.wealth = fCareer.wealth + Math.floor(Math.random() * (fCareer.wealth * 0.5));
    
    let mCareer = bgCareer.mother;
    state.family.mother.careerIndex = mCareer.startIndex;
    state.family.mother.job = mCareer.path[mCareer.startIndex];
    state.family.mother.path = mCareer.path;
    state.family.mother.wealth = mCareer.wealth + Math.floor(Math.random() * (mCareer.wealth * 0.5));
  }
  
  char.stats = {
    happiness: Math.min(100, Math.max(10, 45 + Math.floor(Math.random() * 20) + (bg.statsMod.happiness || 0))),
    health: Math.min(100, Math.max(10, 45 + Math.floor(Math.random() * 20) + (bg.statsMod.health || 0))),
    intellect: Math.min(100, Math.max(10, 45 + Math.floor(Math.random() * 20) + (bg.statsMod.intellect || 0))),
    appearance: Math.min(100, Math.max(10, 45 + Math.floor(Math.random() * 20) + (bg.statsMod.appearance || 0))),
    prestige: Math.min(100, Math.max(10, 45 + Math.floor(Math.random() * 20) + (bg.statsMod.prestige || 0))),
    integrity: Math.min(100, Math.max(10, 60 + Math.floor(Math.random() * 20) + (bg.statsMod.integrity || 0))),
    relationships: Math.min(100, Math.max(10, 45 + Math.floor(Math.random() * 20) + (bg.statsMod.relationships || 0)))
  };
  
  state.prevStats = { ...char.stats };

  // Khởi tạo Anh chị em ruột trùng họ Bố
  state.family.siblings = [];
  let numSiblings = Math.floor(Math.random() * 3);
  for (let i = 0; i < numSiblings; i++) {
    let sibGender = Math.random() < 0.5 ? 'Nam' : 'Nữ';
    let sibAge = Math.floor(Math.random() * 8) + 2;
    let sibRole = sibGender === 'Nam' ? 'Anh trai' : 'Chị gái';
    
    let pathKey = sibRole;
    let path = CAREER_PATHS[pathKey];
    let careerIdx = undefined;
    let job = sibAge >= 22 ? path[Math.floor(Math.random() * 3)] : (sibAge >= 18 ? 'Sinh viên' : 'Học sinh');
    if (sibAge >= 22) {
      careerIdx = Math.floor(Math.random() * 3);
    }
    
    state.family.siblings.push({
      name: generateNameWithSurname(sibGender, fatherSurname),
      gender: sibGender,
      age: sibAge,
      careerIndex: careerIdx,
      job: job,
      relation: 75 + Math.floor(Math.random() * 15),
      role: sibRole,
      alive: true
    });
  }

  state.family.spouse = null;
  state.family.children = [];
  if (typeof initializeExtendedFamily === 'function') initializeExtendedFamily();
  state.character.will = { beneficiary: "none", splitShares: 0, splitRealEstate: 0, splitCash: 0, splitGold: 0 };
  if (typeof initializeExtendedFamily === 'function') initializeExtendedFamily();
  state.character.will = { beneficiary: "none", splitShares: 0, splitRealEstate: 0, splitCash: 0, splitGold: 0 };

  state.assets.realEstate = [];
  state.assets.vehicles = [];
  state.assets.luxuryItems = [];
  state.assets.gold = 0;
  state.assets.usd = 0;
  state.assets.eur = 0;
  state.assets.jpy = 0;
  state.assets.bonds = [];
  state.assets.funds = [];
  char.pets = [];
  state.assets.stocks = {
    VIC: { shares: 0, avgBuyPrice: 0 },
    VCB: { shares: 0, avgBuyPrice: 0 },
    HPG: { shares: 0, avgBuyPrice: 0 },
    FPT: { shares: 0, avgBuyPrice: 0 },
    VNM: { shares: 0, avgBuyPrice: 0 },
    VJC: { shares: 0, avgBuyPrice: 0 }
  };

  state.stockPrices = { VIC: 60000, VCB: 90000, HPG: 30000, FPT: 110000, VNM: 70000, VJC: 100000 };
  state.stockPreviousPrices = { ...state.stockPrices };

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('main-screen').classList.add('active');
  document.getElementById('log-stream').innerHTML = "";
  
  updateUI();
  triggerBirthEvent();
}

function updateUI() {
  let char = state.character;
  let age = char.age;
  
  document.getElementById('cash-value').textContent = formatNumber(char.cash);
  document.getElementById('profile-name').textContent = char.name;
  let displayJob = typeof getCharacterTitle === 'function' ? getCharacterTitle() : char.job;
  document.getElementById('profile-job').textContent = displayJob + " (" + age + " tuổi)";
  document.getElementById('profile-gender').textContent = char.gender;
  document.getElementById('profile-hometown').textContent = char.province;
  document.getElementById('profile-education').textContent = char.education;
  
  if (typeof getMonthlySalary === 'function') {
    document.getElementById('profile-salary').textContent = formatNumber(getMonthlySalary()) + " đ";
  }
  
  if (age < 6) {
    document.getElementById('profile-background').textContent = "Chưa nhận thức (???)";
  } else {
    document.getElementById('profile-background').textContent = char.familyBg ? char.familyBg.name : "Trung lưu";
  }
  
  // RENDER VÀ CHỚP CHỈ SỐ NEON ĐỘNG KHI TĂNG/GIẢM
  for (let s in char.stats) {
    let val = char.stats[s];
    let prevVal = state.prevStats ? state.prevStats[s] : val;
    
    document.getElementById(`stat-${s}-val`).textContent = `${val}%`;
    let bar = document.getElementById(`stat-${s}`);
    if (bar) {
      bar.style.width = `${val}%`;
      if (val > prevVal) {
        bar.classList.remove('stat-flash-up', 'stat-flash-down');
        void bar.offsetWidth;
        bar.classList.add('stat-flash-up');
      } else if (val < prevVal) {
        bar.classList.remove('stat-flash-up', 'stat-flash-down');
        void bar.offsetWidth;
        bar.classList.add('stat-flash-down');
      }
    }
  }
  state.prevStats = { ...char.stats };

  // RENDERING TIẾN TRÌNH QUAN LỘ SĨ QUAN / CÔNG CHỨC
  let progressCard = document.getElementById('career-progress-card');
  if (char.politicsLevel !== undefined) {
    progressCard.style.display = "block";
    document.getElementById('career-progress-title').textContent = "🏛️ Tiến trình thăng tiến Công chức";
    document.getElementById('career-progress-lbl').textContent = "Điểm tín nhiệm tích lũy";
    document.getElementById('career-progress-val').textContent = `${char.politicsProgress}%`;
    document.getElementById('career-progress-bar').style.width = `${char.politicsProgress}%`;
    document.getElementById('btn-career-boost').style.display = "block";
  } else if (char.militaryRank !== undefined && char.militaryRank !== "Học viên") {
    progressCard.style.display = "block";
    document.getElementById('career-progress-title').textContent = "👮 Tiến trình thăng hàm Công an";
    document.getElementById('career-progress-lbl').textContent = "Thành tích phá án tích lũy";
    document.getElementById('career-progress-val').textContent = `${char.policeProgress}%`;
    document.getElementById('career-progress-bar').style.width = `${char.policeProgress}%`;
    document.getElementById('btn-career-boost').style.display = "block";
  } else {
    progressCard.style.display = "none";
  }

  // Khóa tính năng theo độ tuổi - đã tự động hóa trong ACTIVITIES_DATABASE
  let avatar = "👶";
  if (age >= 60) avatar = char.gender === "Nam" ? "👴" : "👵";
  else if (age >= 22) avatar = char.gender === "Nam" ? "👨" : "👩";
  else if (age >= 12) avatar = char.gender === "Nam" ? "🧑" : "👧";
  else if (age >= 6) avatar = "🎒";
  document.getElementById('profile-avatar').textContent = avatar;

  document.getElementById('btn-age-up').disabled = !char.alive || char.jail;
  document.getElementById('btn-action-s').disabled = !char.alive || char.jail || age < 16;

  let totalDebt = char.loans.reduce((acc, curr) => acc + curr.amount, 0);
  let loanBox = document.getElementById('header-debt-box');
  if (totalDebt > 0) {
    loanBox.style.display = "flex";
    document.getElementById('debt-value').textContent = formatNumber(totalDebt);
    
    let activeLoanTexts = char.loans.map(l => `• Vay ${l.type === 'personal' ? 'Cá nhân' : 'DN'}: ${formatNumber(l.amount)} đ (Trả: ${formatNumber(l.annualPayment)}đ/năm, còn ${l.paymentYears} năm)`).join('<br>');
    document.getElementById('loan-sidebar-content').innerHTML = activeLoanTexts;
  } else {
    loanBox.style.display = "none";
    document.getElementById('loan-sidebar-content').textContent = "Không có khoản nợ ngân hàng nào.";
  }

  renderStocksList();
  renderMajorShareholderList();
  renderRealEstateList();
  renderVehiclesList();
  renderLuxuryList();
  renderFamilyList();
  updateStartupPanel();
  renderActivitiesPanel();
  if (state.activeTab === 'my-assets') renderNetWorthPortfolio();
  if (state.activeTab === 'skills') renderSkillsTab();
  if (state.activeTab === 'social') renderSocialMediaPanel();
  if (state.activeTab === 'achievements') renderAchievementsPanel();
}

function switchSidebarTab(tabName) {
  AudioSynth.playClick();
  state.activeTab = tabName;
  document.querySelectorAll('.sidebar-tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content-panel').forEach(panel => panel.classList.remove('active'));
  
  document.getElementById(`tab-btn-${tabName}`).classList.add('active');
  document.getElementById(`tab-${tabName}`).classList.add('active');
  
  if (tabName === 'my-assets') renderNetWorthPortfolio();
  if (tabName === 'skills') renderSkillsTab();
  if (tabName === 'social') renderSocialMediaPanel();
  if (tabName === 'achievements') renderAchievementsPanel();
}

function addLog(text, type = 'NORMAL') {
  let stream = document.getElementById('log-stream');
  if (!stream) return;
  let entry = document.createElement('div');
  entry.className = `log-entry`;
  if (type === 'POSITIVE') entry.className += ' log-positive';
  if (type === 'NEGATIVE') entry.className += ' log-negative';
  if (type === 'ACHIEVEMENT') entry.className += ' log-achievement';

  let ageSpan = document.createElement('span');
  ageSpan.className = 'log-age';
  ageSpan.textContent = `[Tuổi ${state.character.age}]`;

  let textSpan = document.createElement('span');
  textSpan.className = 'log-text';
  textSpan.innerHTML = text;

  entry.appendChild(ageSpan);
  entry.appendChild(textSpan);

  stream.insertBefore(entry, stream.firstChild);
  state.character.logs.push({ age: state.character.age, text, type });
}

/* ==========================================
   STOCK EXCHANGE & MAJOR SHAREHOLDERS
   ========================================== */
function renderStocksList() {
  let tbody = document.getElementById('stocks-tbody');
  if (!tbody) return;
  tbody.innerHTML = "";
  
  for (let ticker in state.assets.stocks) {
    let playerStock = state.assets.stocks[ticker];
    let currentPrice = state.stockPrices[ticker];
    let prevPrice = state.stockPreviousPrices[ticker];
    let diffPct = prevPrice ? ((currentPrice - prevPrice) / prevPrice * 100).toFixed(1) : 0;
    let trendClass = diffPct >= 0 ? "price-up" : "price-down";
    let trendText = (diffPct >= 0 ? "+" : "") + diffPct + "%";
    
    let totalShares = OUTSTANDING_SHARES[ticker];
    let ownershipPct = ((playerStock.shares / totalShares) * 100).toFixed(2);
    
    let tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${ticker}</strong></td>
      <td style="font-family:var(--font-mono);">${formatNumber(currentPrice)}</td>
      <td class="${trendClass}" style="font-weight:700;">${trendText}</td>
      <td>${playerStock.shares} <div class="list-item-sub">${ownershipPct}% cổ phần</div></td>
      <td>
        <div style="display:flex; flex-direction:column; gap:2px;">
          <button class="btn-mini btn-mini-buy" onclick="buyStock('${ticker}', 100)">Mua 100</button>
          <button class="btn-mini btn-mini-buy" onclick="buyStock('${ticker}', 1000)">Mua 1.000</button>
          <button class="btn-mini btn-mini-sell" onclick="sellStock('${ticker}')">Bán hết</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  }
}

function renderMajorShareholderList() {
  let container = document.getElementById('major-shareholder-list');
  let card = document.getElementById('major-shareholder-card');
  if (!container) return;
  container.innerHTML = "";
  
  let positions = [];
  
  for (let ticker in state.assets.stocks) {
    let shares = state.assets.stocks[ticker].shares;
    let total = OUTSTANDING_SHARES[ticker];
    let pct = (shares / total) * 100;
    
    if (pct >= 1.0) {
      let role = "Cổ đông lớn";
      if (pct >= 5.0) role = "Cổ đông chiến lược";
      if (pct > 50.0) role = "Chủ tịch HĐQT";
      
      positions.push({
        ticker: ticker,
        pct: pct.toFixed(2),
        role: role
      });
    }
  }

  if (positions.length > 0) {
    card.style.display = "block";
    positions.forEach(pos => {
      let div = document.createElement('div');
      div.style.background = "rgba(255, 255, 255, 0.02)";
      div.style.border = "1px solid var(--border-light)";
      div.style.padding = "6px";
      div.style.borderRadius = "4px";
      div.innerHTML = `🏛️ <strong>${pos.role}</strong> tập đoàn <strong>${pos.ticker}</strong> (Sở hữu: ${pos.pct}%)`;
      container.appendChild(div);
    });
  } else {
    card.style.display = "none";
  }
}

function buyStock(ticker, qty) {
  if (!state.character.alive) return;
  if (state.character.age < 18) {
    alert("Bạn chưa đủ 18 tuổi để tham gia giao dịch chứng khoán!");
    return;
  }
  let cost = state.stockPrices[ticker] * qty;
  if (state.character.cash < cost) {
    AudioSynth.playFail();
    alert("Bạn không đủ tiền mặt!");
    return;
  }

  AudioSynth.playCoin();
  EffectEngine.triggerCoinRain();
  state.character.cash -= cost;
  
  let pStock = state.assets.stocks[ticker];
  let prevShares = pStock.shares;
  let totalShares = pStock.shares + qty;
  let totalCost = (pStock.shares * pStock.avgBuyPrice) + cost;
  pStock.avgBuyPrice = Math.round(totalCost / totalShares);
  pStock.shares = totalShares;

  let totalOutstanding = OUTSTANDING_SHARES[ticker];
  let oldPct = (prevShares / totalOutstanding) * 100;
  let newPct = (totalShares / totalOutstanding) * 100;

  addLog(`Mua thành công ${qty} cổ phiếu ${ticker} với giá ${formatNumber(state.stockPrices[ticker])} đ/cp.`);

  if (oldPct < 1.0 && newPct >= 1.0) {
    alert(`ỦY BAN CHỨNG KHOÁN THÔNG BÁO!\nBạn đã mua gom và chính thức trở thành Cổ đông lớn của Tập đoàn ${ticker} với tỉ lệ sở hữu trên 1.0%!`);
    addLog(`Được công bố trở thành Cổ đông lớn của tập đoàn ${ticker}.`, 'ACHIEVEMENT');
    EffectEngine.triggerConfetti();
  }
  if (oldPct < 5.0 && newPct >= 5.0) {
    alert(`THÀNH VIÊN CHIẾN LƯỢC!\nBạn chính thức gia nhập danh sách Cổ đông chiến lược công bố thông tin tập đoàn ${ticker} (Sở hữu >= 5%).`);
    EffectEngine.triggerConfetti();
  }
  if (oldPct <= 50.0 && newPct > 50.0) {
    alert(`TÂN CHỦ TỊCH HỘI ĐỒNG QUẢN TRỊ!\nChúc mừng bạn sở hữu đa số biểu quyết (>50%), chính thức nắm quyền kiểm soát tối cao và trở thành Chủ tịch Hội đồng Quản trị tập đoàn ${ticker}!`);
    addLog(`Bổ nhiệm chức vụ Chủ tịch HĐQT tập đoàn ${ticker} lừng lẫy!`, 'ACHIEVEMENT');
    EffectEngine.triggerConfetti();
  }
  
  updateUI();
}

function sellStock(ticker) {
  if (!state.character.alive) return;
  let pStock = state.assets.stocks[ticker];
  if (pStock.shares <= 0) {
    AudioSynth.playFail();
    alert("Bạn không sở hữu cổ phiếu nào!");
    return;
  }

  AudioSynth.playCoin();
  EffectEngine.triggerCoinRain();
  let rawRevenue = pStock.shares * state.stockPrices[ticker];
  let tax = Math.round(rawRevenue * 0.001);
  let revenue = rawRevenue - tax;
  state.character.cash += revenue;
  
  addLog(`Bán thành công toàn bộ ${pStock.shares} cổ phiếu ${ticker} thu về ${formatNumber(revenue)} đ.`);
  
  pStock.shares = 0;
  pStock.avgBuyPrice = 0;
  updateUI();
}

/* ==========================================
   REAL ESTATE
   ========================================== */
function renderRealEstateList() {
  let container = document.getElementById('assets-realestate-list');
  if (!container) return;
  container.innerHTML = "";
  
  if (state.assets.realEstate.length === 0) {
    container.innerHTML = `<div style="font-size:0.75rem;color:var(--color-text-muted);text-align:center;padding:5px;">Chưa sở hữu đất đai.</div>`;
    return;
  }

  state.assets.realEstate.forEach((prop, idx) => {
    let row = document.createElement('div');
    row.className = "list-item-row";
    
    let buildBtn = "";
    if (prop.type === 'land') {
      buildBtn = `<button class="btn-mini" style="margin-right:5px; background:linear-gradient(135deg, #f59e0b, #d97706); color:white; border:none;" onclick="buildHouseOnLand(${idx})">Xây nhà (${formatNumber(prop.buildCost)}đ)</button>`;
    }

    row.innerHTML = `
      <div>
        <div class="list-item-main">🏠 ${prop.name}</div>
        <div class="list-item-sub">Định giá: ${formatNumber(prop.currentPrice)} đ | Thuê: ${formatNumber(prop.rent)}đ/năm</div>
      </div>
      <div style="display:flex; align-items:center;">
        ${buildBtn}
        <button class="btn-mini btn-mini-sell" onclick="sellRealEstate(${idx})">Bán đất</button>
      </div>
    `;
    container.appendChild(row);
  });
}

function openRealEstateMarket() {
  if (!state.character.alive) return;
  document.getElementById('popup-realestate').classList.add('active');
  let container = document.getElementById('realestate-market-list');
  container.innerHTML = "";

  REAL_ESTATE_ITEMS.forEach(item => {
    let card = document.createElement('div');
    card.style.background = "rgba(255,255,255,0.02)";
    card.style.padding = "10px";
    card.style.borderRadius = "8px";
    card.style.border = "1px solid var(--border-light)";
    card.style.display = "flex";
    card.style.justifyContent = "space-between";
    card.style.alignItems = "center";
    
    let details = item.type === 'land' 
      ? `ĐẤT NỀN | Giá mua: ${formatNumber(item.price)} đ (Xây nhà mất thêm: ${formatNumber(item.buildCost)}đ)`
      : `NHÀ SẴN | Giá mua: ${formatNumber(item.price)} đ | Tiền thuê: ${formatNumber(item.rent)} đ/năm`;

    card.innerHTML = `
      <div>
        <div style="font-weight:700; font-size:0.85rem;">🏠 ${item.name}</div>
        <div style="font-size:0.75rem;color:var(--color-text-muted);">${details}</div>
      </div>
      <button class="btn-mini btn-mini-buy" style="padding:6px 10px;" onclick="buyRealEstate('${item.id}')">Mua ngay</button>
    `;
    container.appendChild(card);
  });
}

function buyRealEstate(id) {
  let item = REAL_ESTATE_ITEMS.find(x => x.id === id);
  if (state.character.cash < item.price) {
    AudioSynth.playFail();
    alert("Bạn không đủ tiền mặt!");
    return;
  }

  AudioSynth.playCoin();
  EffectEngine.triggerCoinRain();
  state.character.cash -= item.price;
  state.assets.realEstate.push({
    name: item.name,
    buyPrice: item.price,
    currentPrice: item.price,
    rent: item.rent || 0,
    type: item.type,
    buildCost: item.buildCost || 0,
    rentAfterBuild: item.rentAfterBuild || 0
  });

  addLog(`Mua thành công tài sản: ${item.name} với giá ${formatNumber(item.price)} đ.`, 'POSITIVE');
  closePopup('popup-realestate');
  updateUI();
}

function sellRealEstate(index) {
  let prop = state.assets.realEstate[index];
  AudioSynth.playCoin();
  EffectEngine.triggerCoinRain();
  
  let tax = Math.round(prop.currentPrice * 0.02);
  let payout = prop.currentPrice - tax;
  state.character.cash += payout;
  
  addLog(`Đã bán ${prop.name} thu về ${formatNumber(payout)} đ (Thuế chuyển nhượng 2%: ${formatNumber(tax)} đ).`, 'POSITIVE');
  state.assets.realEstate.splice(index, 1);
  updateUI();
}

function buildHouseOnLand(index) {
  let prop = state.assets.realEstate[index];
  if (state.character.cash < prop.buildCost) {
    AudioSynth.playFail();
    alert("Bạn không đủ tiền mặt để xây dựng!");
    return;
  }

  AudioSynth.playSuccess();
  EffectEngine.triggerConfetti();
  state.character.cash -= prop.buildCost;
  
  prop.name = "Nhà phố xây trên " + prop.name;
  prop.type = 'house';
  prop.rent = prop.rentAfterBuild;
  prop.currentPrice += Math.round(prop.buildCost * 1.35);

  addLog(`Xây dựng nhà phố thành công trên đất nền! Tài sản được định giá tăng vọt và bắt đầu tạo doanh thu cho thuê hàng năm.`, 'POSITIVE');
  updateUI();
}

/* ==========================================
   VEHICLES SYSTEM
   ========================================== */
function renderVehiclesList() {
  let container = document.getElementById('assets-vehicles-list');
  if (!container) return;
  container.innerHTML = "";
  
  if (!state.assets.vehicles || state.assets.vehicles.length === 0) {
    container.innerHTML = `<div style="font-size:0.75rem;color:var(--color-text-muted);text-align:center;padding:5px;">Chưa sở hữu phương tiện nào.</div>`;
    return;
  }

  state.assets.vehicles.forEach((v, idx) => {
    let row = document.createElement('div');
    row.className = "list-item-row";
    row.innerHTML = `
      <div>
        <div class="list-item-main">🏍️ ${v.name}</div>
        <div class="list-item-sub">Bảo dưỡng: ${formatNumber(v.maintenance)}đ/năm | Giá bán lại: ${formatNumber(Math.round(v.price * 0.5))}đ</div>
      </div>
      <button class="btn-mini btn-mini-sell" onclick="sellVehicle(${idx})">Bán xe</button>
    `;
    container.appendChild(row);
  });
}

function openVehicleMarket() {
  if (!state.character.alive) return;
  document.getElementById('popup-realestate').classList.remove('active');
  
  document.getElementById('popup-realestate').classList.add('active');
  let titleEl = document.querySelector('#popup-realestate h3');
  titleEl.textContent = "SÀN GIAO DỊCH PHƯƠNG TIỆN XE CỘ";
  
  let container = document.getElementById('realestate-market-list');
  container.innerHTML = "";

  VEHICLE_DATABASE.forEach(v => {
    let card = document.createElement('div');
    card.style.background = "rgba(255,255,255,0.02)";
    card.style.padding = "10px";
    card.style.borderRadius = "8px";
    card.style.border = "1px solid var(--border-light)";
    card.style.display = "flex";
    card.style.justifyContent = "space-between";
    card.style.alignItems = "center";
    
    card.innerHTML = `
      <div>
        <div style="font-weight:700; font-size:0.85rem;">🏍️ ${v.name}</div>
        <div style="font-size:0.75rem;color:var(--color-text-muted);">Giá mua: ${formatNumber(v.price)} đ | Bảo trì: ${formatNumber(v.maintenance)} đ/năm | Yêu cầu: ${v.minAge} tuổi</div>
      </div>
      <button class="btn-mini btn-mini-buy" style="padding:6px 10px;" onclick="buyVehicle('${v.id}')">Mua xe</button>
    `;
    container.appendChild(card);
  });
}

function buyVehicle(id) {
  let v = VEHICLE_DATABASE.find(x => x.id === id);
  if (state.character.age < v.minAge) {
    alert(`Bạn chưa đủ ${v.minAge} tuổi để mua phương tiện này!`);
    return;
  }
  if (state.character.cash < v.price) {
    AudioSynth.playFail();
    alert("Bạn không đủ tiền mặt mua phương tiện!");
    return;
  }

  AudioSynth.playCoin();
  EffectEngine.triggerCoinRain();
  state.character.cash -= v.price;
  
  state.assets.vehicles.push({
    name: v.name,
    price: v.price,
    maintenance: v.maintenance,
    prestigeMod: v.prestigeMod,
    appearanceMod: v.appearanceMod
  });

  state.character.stats.prestige = Math.min(100, state.character.stats.prestige + v.prestigeMod);
  state.character.stats.appearance = Math.min(100, state.character.stats.appearance + v.appearanceMod);

  addLog(`Mua thành công phương tiện ${v.name}. Uy tín +${v.prestigeMod}%, Ngoại hình +${v.appearanceMod}%.`, 'POSITIVE');
  closePopup('popup-realestate');
  updateUI();
}

function sellVehicle(index) {
  let v = state.assets.vehicles[index];
  AudioSynth.playCoin();
  EffectEngine.triggerCoinRain();
  
  let payout = Math.round(v.price * 0.5);
  state.character.cash += payout;
  
  state.character.stats.prestige = Math.max(5, state.character.stats.prestige - v.prestigeMod);
  state.character.stats.appearance = Math.max(5, state.character.stats.appearance - v.appearanceMod);

  addLog(`Đã thanh lý xe ${v.name} thu hồi nợ: +${formatNumber(payout)} đ.`, 'NEGATIVE');
  state.assets.vehicles.splice(index, 1);
  updateUI();
}

/* ==========================================
   LUXURY ITEMS SYSTEM
   ========================================== */
function renderLuxuryList() {
  let container = document.getElementById('assets-luxury-list');
  if (!container) return;
  container.innerHTML = "";
  
  if (!state.assets.luxuryItems || state.assets.luxuryItems.length === 0) {
    container.innerHTML = `<div style="font-size:0.75rem;color:var(--color-text-muted);text-align:center;padding:5px;">Chưa sở hữu vật phẩm xa xỉ nào.</div>`;
    return;
  }

  state.assets.luxuryItems.forEach((lux, idx) => {
    let row = document.createElement('div');
    row.className = "list-item-row";
    row.innerHTML = `
      <div>
        <div class="list-item-main">💎 ${lux.name}</div>
        <div class="list-item-sub">Trị giá: ${formatNumber(lux.price)} đ | Uy tín: +${lux.prestigeMod}%</div>
      </div>
      <button class="btn-mini btn-mini-sell" onclick="sellLuxuryItem(${idx})">Bán lại</button>
    `;
    container.appendChild(row);
  });
}

function openLuxuryMarket() {
  if (!state.character.alive) return;
  
  document.getElementById('popup-realestate').classList.add('active');
  let titleEl = document.querySelector('#popup-realestate h3');
  if (titleEl) titleEl.textContent = "CỬA HÀNG VẬT PHẨM XA XỈ & ĐỒ HIỆU";
  
  let container = document.getElementById('realestate-market-list');
  container.innerHTML = "";

  LUXURY_ITEMS.forEach(lux => {
    let card = document.createElement('div');
    card.style.background = "rgba(255,255,255,0.02)";
    card.style.padding = "10px";
    card.style.borderRadius = "8px";
    card.style.border = "1px solid var(--border-light)";
    card.style.display = "flex";
    card.style.justifyContent = "space-between";
    card.style.alignItems = "center";
    
    card.innerHTML = `
      <div>
        <div style="font-weight:700; font-size:0.85rem;">💎 ${lux.name}</div>
        <div style="font-size:0.75rem;color:var(--color-text-muted);">Giá: ${formatNumber(lux.price)} đ | Uy tín: +${lux.prestigeMod}%</div>
        <div style="font-size:0.7rem;color:var(--color-text-muted);margin-top:2px;">${lux.desc}</div>
      </div>
      <button class="btn-mini btn-mini-buy" style="padding:6px 10px;" onclick="buyLuxuryItem('${lux.id}')">Mua đồ</button>
    `;
    container.appendChild(card);
  });
}

function buyLuxuryItem(id) {
  let lux = LUXURY_ITEMS.find(x => x.id === id);
  if (state.character.cash < lux.price) {
    AudioSynth.playFail();
    alert("Bạn không đủ tiền mặt để mua vật phẩm này!");
    return;
  }

  AudioSynth.playCoin();
  EffectEngine.triggerCoinRain();
  state.character.cash -= lux.price;
  
  if (!state.assets.luxuryItems) state.assets.luxuryItems = [];
  state.assets.luxuryItems.push({
    name: lux.name,
    price: lux.price,
    prestigeMod: lux.prestigeMod
  });

  state.character.stats.prestige = Math.min(100, state.character.stats.prestige + lux.prestigeMod);

  addLog(`Mua thành công vật phẩm xa xỉ ${lux.name}. Uy tín +${lux.prestigeMod}%.`, 'POSITIVE');
  closePopup('popup-realestate');
  updateUI();
}

function sellLuxuryItem(index) {
  let lux = state.assets.luxuryItems[index];
  AudioSynth.playCoin();
  EffectEngine.triggerCoinRain();
  
  let payout = Math.round(lux.price * 0.7); // Khấu hao 30% khi bán lại
  state.character.cash += payout;
  
  state.character.stats.prestige = Math.max(5, state.character.stats.prestige - lux.prestigeMod);

  addLog(`Đã bán lại vật phẩm xa xỉ ${lux.name}: +${formatNumber(payout)} đ.`, 'NEGATIVE');
  state.assets.luxuryItems.splice(index, 1);
  updateUI();
}

/* ==========================================
   BANK LOANS
   ========================================== */
function openLoanModal() {
  if (!state.character.alive) return;
  if (state.character.age < 18) {
    alert("Bạn chưa đủ 18 tuổi để vay ngân hàng!");
    return;
  }
  document.getElementById('popup-loans').classList.add('active');
  updateLoanLimits();
}

function updateLoanLimits() {
  let type = document.getElementById('loan-type-select').value;
  let limit = 0;
  
  if (type === 'personal') {
    let assetsVal = state.assets.realEstate.reduce((acc, curr) => acc + curr.currentPrice, 0);
    for (let ticker in state.assets.stocks) {
      assetsVal += state.assets.stocks[ticker].shares * state.stockPrices[ticker];
    }
    let totalWealth = state.character.cash + assetsVal;
    limit = Math.round(totalWealth * 0.5);
    limit = Math.min(limit, 3000000000);
    if (limit < 50000000) limit = 50000000;
    document.getElementById('loan-interest-rate').textContent = "10% / năm (Kỳ hạn 5 năm)";
  } else {
    // Tìm hạn mức dựa trên công ty có định giá lớn nhất
    let maxVal = 0;
    if (state.character.companies) {
      state.character.companies.forEach(co => {
        if (co.valuation > maxVal) maxVal = co.valuation;
      });
    }
    limit = Math.round(maxVal * 0.3);
    limit = Math.min(limit, 10000000000);
    document.getElementById('loan-interest-rate').textContent = "8% / năm (Kỳ hạn 5 năm)";
  }
  
  document.getElementById('loan-max-limit').textContent = formatNumber(limit) + " đ";
}

function applyForLoan() {
  let type = document.getElementById('loan-type-select').value;
  let amount = parseInt(document.getElementById('loan-amount-input').value);
  
  let limit = 0;
  let rate = 0.10;
  if (type === 'personal') {
    let assetsVal = state.assets.realEstate.reduce((acc, curr) => acc + curr.currentPrice, 0);
    for (let ticker in state.assets.stocks) {
      assetsVal += state.assets.stocks[ticker].shares * state.stockPrices[ticker];
    }
    limit = Math.round((state.character.cash + assetsVal) * 0.5);
    limit = Math.min(limit, 3000000000);
    if (limit < 50000000) limit = 50000000;
    rate = 0.10;
  } else {
    if (!state.character.companies || state.character.companies.length === 0) {
      alert("Bạn phải mở ít nhất 1 doanh nghiệp để vay kinh doanh!");
      return;
    }
    let maxVal = 0;
    state.character.companies.forEach(co => {
      if (co.valuation > maxVal) maxVal = co.valuation;
    });
    limit = Math.round(maxVal * 0.3);
    limit = Math.min(limit, 10000000000);
    rate = 0.08;
  }

  if (isNaN(amount) || amount < 5000000) {
    alert("Vui lòng nhập số tiền vay tối thiểu 5 triệu!");
    return;
  }
  if (amount > limit) {
    alert("Số tiền vay vượt quá hạn mức tối đa!");
    return;
  }

  AudioSynth.playSuccess();
  EffectEngine.triggerCoinRain();
  state.character.cash += amount;
  
  let annualPayment = Math.round((amount / 5) + (amount * rate));
  state.character.loans.push({
    id: Date.now(),
    type: type,
    amount: amount,
    paymentYears: 5,
    annualPayment: annualPayment,
    rate: rate
  });

  addLog(`Vay ngân hàng thành công khoản vay ${type === 'personal' ? 'Cá nhân' : 'DN'} trị giá ${formatNumber(amount)} đ. Trả góp: ${formatNumber(annualPayment)} đ/năm.`, 'POSITIVE');
  closePopup('popup-loans');
  updateUI();
}

function changeTaxComplianceMode() {
  let select = document.getElementById('tax-compliance-select');
  if (!select) return;
  AudioSynth.playClick();
  let mode = select.value;
  state.taxMode = mode;
  
  let char = state.character;
  if (mode === 'full') {
    state.isTaxEvading = false;
    addLog("Bạn chọn đóng thuế đầy đủ để bảo vệ uy tín và liêm chính cá nhân.", 'POSITIVE');
  } else if (mode === 'evasion') {
    state.isTaxEvading = true;
    char.stats.integrity = Math.max(5, char.stats.integrity - 20);
    addLog("Bạn chọn kê khai tài chính gian lận để trốn thuế. Chỉ số Liêm chính giảm mạnh!", 'NEGATIVE');
  } else if (mode === 'laundering') {
    state.isTaxEvading = true;
    char.stats.integrity = Math.max(5, char.stats.integrity - 35);
    char.stats.prestige = Math.max(5, char.stats.prestige - 15);
    addLog("Bạn lập công ty ma để rửa tiền và né tránh mọi nghĩa vụ thuế pháp lý. Rủi ro pháp luật cực đại!", 'NEGATIVE');
  }
  updateUI();
}

/* ==========================================
   STARTUP DASHBOARD 2.0 (MODIFIED FOR MULTIPLE COMPANIES)
   ========================================== */
const STARTUP_MODELS = {
  "Công nghệ": ["SaaS", "AI", "App Mobile", "Website", "Game Studio", "Fintech", "EdTech", "HealthTech", "Cyber Security", "Cloud", "Blockchain", "IoT", "ERP", "CRM", "Marketplace", "API Platform"],
  "Thương mại": ["Siêu thị", "Minimart", "Đại lý", "Phân phối", "Bán buôn", "Bán lẻ", "Import", "Export", "TMĐT", "Livestream"],
  "Dịch vụ": ["Marketing", "Luật", "Kế toán", "Logistics", "Vận tải", "Bảo vệ", "Dọn vệ sinh", "Spa", "Thẩm mỹ", "Gym", "Khách sạn", "Resort"],
  "Giáo dục": ["Trung tâm IELTS", "Trung tâm Tin học", "Trường Mầm non", "Trường Quốc tế", "Học online", "Khóa học AI", "Gia sư"],
  "Y tế": ["Phòng khám", "Bệnh viện tư", "Nhà thuốc", "Xét nghiệm", "Nha khoa", "Thẩm mỹ viện"],
  "Nông nghiệp": ["Trồng lúa", "Trồng cây ăn quả", "Rau sạch", "Hoa", "Chăn nuôi", "Thủy sản", "Trang trại"],
  "Công nghiệp": ["Xi măng", "Thép", "Gỗ", "Nội thất", "Điện tử", "Ô tô", "Pin", "Robot"],
  "Giải trí": ["Studio", "Công ty phim", "Công ty âm nhạc", "Esports", "Agency", "MCN", "Idol", "Quản lý nghệ sĩ"]
};

function updateStartupModelsDropdown() {
  let typeSelect = document.getElementById('startup-type-select');
  let productSelect = document.getElementById('startup-product-select');
  if (!typeSelect || !productSelect) return;
  
  let selectedType = typeSelect.value;
  let models = STARTUP_MODELS[selectedType] || [];
  
  productSelect.innerHTML = "";
  models.forEach(model => {
    let opt = document.createElement('option');
    opt.value = model;
    opt.textContent = model;
    productSelect.appendChild(opt);
  });
}

function openStartupCreation() {
  let char = state.character;
  if (char.age < 18) {
    alert("Bạn chưa đủ 18 tuổi để khởi nghiệp!");
    return;
  }
  if (char.companies && char.companies.length >= 4) {
    alert("Bạn đang điều hành tối đa 4 công ty con cùng lúc. Hãy giải thể hoặc bán bớt!");
    return;
  }
  if (char.cash < 200000000) {
    alert("Bạn cần tối thiểu 200.000.000 đ tiền mặt túi để lập quỹ công ty!");
    return;
  }
  if (char.stats.intellect < 70) {
    alert("Yêu cầu Trí tuệ tối thiểu >70% để mở công ty!");
    return;
  }
  document.getElementById('popup-startup-creation').classList.add('active');
  updateStartupModelsDropdown();
}

function confirmFoundStartup() {
  let nameInput = document.getElementById('startup-name-input').value.trim();
  let product = document.getElementById('startup-product-select').value;
  if (!nameInput) {
    alert("Vui lòng đặt tên công ty!");
    return;
  }

  let char = state.character;
  AudioSynth.playSuccess();
  EffectEngine.triggerConfetti();
  char.cash -= 200000000;
  
  char.companies.push({
    name: nameInput,
    product: product,
    users: 5000,
    quality: 60,
    developers: 1,
    marketers: 1,
    support: 0,
    valuation: 500000000,
    ipoed: false,
    ownershipPercent: 100,
    cashReserve: 200000000,
    lastYearProfit: 0,
    isConglomerate: false
  });

  addLog(`Sáng lập Startup ${nameInput} mảng ${product}. Quỹ tiền mặt ban đầu: 200M đ.`, 'ACHIEVEMENT');
  closePopup('popup-startup-creation');
  updateUI();
}

function updateStartupPanel() {
  let char = state.character;
  let age = char.age;
  let companiesCount = char.companies ? char.companies.length : 0;
  
  // Nút khởi nghiệp luôn hiển thị nếu dưới 4 công ty con
  document.getElementById('btn-found-startup').style.display = (age >= 18 && companiesCount < 4) ? "block" : "none";

  let listContainer = document.getElementById('startup-companies-list');
  if (!listContainer) return;
  listContainer.innerHTML = "";
  
  if (char.companies && char.companies.length > 0) {
    char.companies.forEach((co, idx) => {
      let card = document.createElement('div');
      card.className = "right-panel-card glass-panel";
      card.style.marginBottom = "10px";
      
      let title = co.isConglomerate ? `🏛️ Tập Đoàn Đa Ngành: ${co.name}` : `🚀 Startup: ${co.name}`;
      let profitStr = (co.lastYearProfit >= 0 ? "+" : "") + formatNumber(co.lastYearProfit) + "đ/năm";
      let profitColor = co.lastYearProfit < 0 ? "var(--color-health)" : "var(--color-happiness)";
      let ipoStatus = co.ipoed ? `Đã IPO (Sở hữu: ${co.ownershipPercent}%)` : `Chưa IPO (Sở hữu: ${co.ownershipPercent}%)`;
      
      let myShare = Math.min(99.9, ((co.users * (co.quality / 100)) / 12000000) * 100);
      let rawBoard = [
        { name: "Viettel Group", share: 32.5 },
        { name: "Vingroup", share: 24.0 },
        { name: "FPT Corporation", share: 18.0 },
        { name: "Masan Group", share: 12.0 },
        { name: "Hoa Phat Group", share: 9.0 }
      ];
      rawBoard.push({ name: co.name, share: parseFloat(myShare.toFixed(2)) });
      rawBoard.sort((a, b) => b.share - a.share);
      let leaderboardHtml = rawBoard.map((item, bIdx) => {
        let boldStyle = item.name === co.name ? `style="background:rgba(168, 85, 247, 0.15); color:#c084fc; font-weight:700; border-radius:2px;"` : "";
        return `<div class="board-row" ${boldStyle} style="display:flex; justify-content:space-between; padding:2px 4px; font-size: 0.75rem;"><span>${bIdx + 1}. ${item.name}</span><span>${item.share}%</span></div>`;
      }).join("");

      let btnConglom = !co.isConglomerate && co.valuation >= 10000000000 && char.cash >= 2000000000
        ? `<button class="btn-mini" style="grid-column:span 2; background:rgba(245,158,11,0.15); color:#f59e0b; border:1px solid rgba(245,158,11,0.3);" onclick="foundConglomerate(${idx})">Thành lập Tập đoàn đa ngành (-2 Tỷ đ)</button>`
        : "";
      
      let btnIpo = !co.ipoed
        ? `<button class="btn-mini btn-mini-sell" style="background:rgba(139,92,246,0.15); color:#c084fc; border-color:rgba(139,92,246,0.3); grid-column:span 2;" onclick="manageStartup(${idx}, 'ipo')">Phát hành IPO lên sàn HoSE</button>`
        : "";

      card.innerHTML = `
        <div class="panel-section-title">${title}</div>
        <div class="startup-stat-grid">
          <div class="startup-stat-box"><div class="startup-stat-lbl">Tên công ty</div><div class="startup-stat-val">${co.name}</div></div>
          <div class="startup-stat-box"><div class="startup-stat-lbl">Mô hình</div><div class="startup-stat-val" style="font-size:0.7rem;">${co.product}</div></div>
          <div class="startup-stat-box"><div class="startup-stat-lbl">Người dùng</div><div class="startup-stat-val">${formatNumber(co.users)}</div></div>
          <div class="startup-stat-box"><div class="startup-stat-lbl">Quỹ tiền mặt</div><div class="startup-stat-val" style="color:var(--color-happiness);">${formatNumber(co.cashReserve)} đ</div></div>
          <div class="startup-stat-box" style="grid-column:span 2;"><div class="startup-stat-lbl">Nhân sự hiện tại</div><div class="startup-stat-val" style="font-size:0.75rem;">${co.developers} Dev | ${co.marketers} Mkt | ${co.support} CSKH</div></div>
          <div class="startup-stat-box" style="grid-column:span 2;"><div class="startup-stat-lbl">Lợi nhuận ròng năm trước</div><div class="startup-stat-val" style="color:${profitColor};">${profitStr}</div></div>
          <div class="startup-stat-box" style="grid-column:span 2;"><div class="startup-stat-lbl">Cổ phần sở hữu / Định giá</div><div class="startup-stat-val" style="font-size:0.7rem;">${ipoStatus} | Định giá: ${formatNumber(co.valuation)}đ</div></div>
        </div>
        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:4px; margin-bottom: 6px; margin-top: 8px;">
          <button class="btn-mini btn-mini-buy" onclick="manageStartup(${idx}, 'hire')">Tuyển Dev (-30M)</button>
          <button class="btn-mini btn-mini-buy" onclick="manageStartup(${idx}, 'marketing')">Marketing (-50M)</button>
          <button class="btn-mini btn-mini-buy" onclick="manageStartup(${idx}, 'hire_support')">Tuyển CSKH (-20M)</button>
          <button class="btn-mini btn-mini-buy" onclick="manageStartup(${idx}, 'upgrade')">Nâng cấp SP (-40M)</button>
        </div>
        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:4px; border-top:1px dashed var(--border-light); padding-top:6px;">
          <button class="btn-mini" style="background:rgba(59,130,246,0.15); color:#60a5fa; border:1px solid rgba(59,130,246,0.3);" onclick="injectStartupCash(${idx})">Bơm vốn túi</button>
          <button class="btn-mini" style="background:rgba(16,185,129,0.15); color:#34d399; border:1px solid rgba(16,185,129,0.3);" onclick="withdrawStartupCash(${idx})">Rút vốn mặt</button>
          <button class="btn-mini btn-mini-sell" style="grid-column:span 2;" onclick="manageStartup(${idx}, 'shark')">Gọi vốn Shark</button>
          ${btnConglom}
          ${btnIpo}
        </div>

        <div class="startup-market-share" style="margin-top: 10px; background:rgba(255,255,255,0.01); padding:8px; border-radius:6px; border:1px dashed var(--border-light);">
          <div style="font-size:0.75rem; font-weight:700; margin-bottom:4px; color:var(--color-integrity);">📊 Thị phần công nghệ tại Việt Nam</div>
          <div style="display:flex; flex-direction:column; gap:2px;">
            ${leaderboardHtml}
          </div>
        </div>
      `;
      listContainer.appendChild(card);
    });
  }
}

// Bơm vốn chỉ mục
function injectStartupCash(idx) {
  let co = state.character.companies[idx];
  if (!co) return;
  let amountStr = prompt(`Bơm vốn cho ${co.name} (đ):`, "100000000");
  let amount = parseInt(amountStr);
  if (isNaN(amount) || amount <= 0) return;
  if (state.character.cash < amount) {
    alert("Bạn không đủ tiền mặt cá nhân!");
    return;
  }
  
  AudioSynth.playSuccess();
  EffectEngine.triggerConfetti();
  state.character.cash -= amount;
  co.cashReserve += amount;
  co.valuation = Math.round(co.valuation + amount);
  addLog(`Bơm thành công ${formatNumber(amount)} đ vào Quỹ công ty ${co.name}.`, 'POSITIVE');
  updateUI();
}

// Rút vốn chỉ mục
function withdrawStartupCash(idx) {
  let co = state.character.companies[idx];
  if (!co) return;
  if (co.cashReserve < 50000000) {
    alert("Quỹ tiền mặt công ty còn dưới 50M đ, không thể rút!");
    return;
  }
  let maxWithdraw = co.cashReserve - 50000000;
  let amountStr = prompt(`Rút vốn từ ${co.name} (Max: ${formatNumber(maxWithdraw)}đ):`, "50000000");
  let amount = parseInt(amountStr);
  if (isNaN(amount) || amount <= 0) return;
  if (amount > maxWithdraw) {
    alert("Số tiền rút vượt quá giới hạn an toàn!");
    return;
  }

  AudioSynth.playCoin();
  EffectEngine.triggerCoinRain();
  co.cashReserve -= amount;
  
  let tax = Math.round(amount * 0.10);
  let netAmt = amount - tax;
  state.character.cash += netAmt;
  co.valuation = Math.max(10000000, Math.round(co.valuation - amount));
  
  addLog(`Rút thành công ${formatNumber(amount)} đ từ ${co.name} về ví cá nhân (Cổ tức 10%: -${formatNumber(tax)}đ).`, 'POSITIVE');
  updateUI();
}

// Nâng cấp Tập đoàn đa ngành chỉ mục
function foundConglomerate(idx) {
  let co = state.character.companies[idx];
  if (!co) return;
  if (co.valuation < 10000000000) {
    alert("Định giá công ty phải đạt tối thiểu 10 Tỷ VNĐ!");
    return;
  }
  if (state.character.cash < 2000000000) {
    alert("Bạn cần tối thiểu 2 Tỷ VNĐ đóng lệ phí!");
    return;
  }

  AudioSynth.playSuccess();
  EffectEngine.triggerConfetti();
  
  state.character.cash -= 2000000000;
  co.isConglomerate = true;
  co.name = "Tập đoàn " + co.name;
  co.valuation = Math.round(co.valuation + 2000000000);
  state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 40);

  addLog(`NÂNG CẤP THÀNH CÔNG: Thành lập tập đoàn đa ngành ${co.name}!`, 'ACHIEVEMENT');
  updateUI();
}

function manageStartup(idx, action) {
  let co = state.character.companies[idx];
  if (!co) return;

  if (action === 'hire') {
    if (co.cashReserve < 30000000) { alert("Quỹ không đủ 30M!"); return; }
    co.cashReserve -= 30000000;
    co.developers++;
    co.quality = Math.min(100, co.quality + 5);
    co.valuation = Math.round(co.valuation + 60000000);
    addLog(`${co.name}: Tuyển 1 lập trình viên (-30 triệu đ quỹ công ty).`, 'POSITIVE');
  } else if (action === 'marketing') {
    if (co.cashReserve < 50000000) { alert("Quỹ không đủ 50M!"); return; }
    co.cashReserve -= 50000000;
    co.marketers++;
    co.users += 450000;
    co.valuation = Math.round(co.valuation + 100000000);
    addLog(`${co.name}: Chạy Marketing (-50 triệu đ quỹ công ty).`, 'POSITIVE');
  } else if (action === 'hire_support') {
    if (co.cashReserve < 20000000) { alert("Quỹ không đủ 20M!"); return; }
    co.cashReserve -= 20000000;
    co.support++;
    co.quality = Math.min(100, co.quality + 8);
    co.valuation = Math.round(co.valuation + 40000000);
    addLog(`${co.name}: Tuyển 1 nhân viên CSKH (-20 triệu đ quỹ công ty).`, 'POSITIVE');
  } else if (action === 'upgrade') {
    if (co.cashReserve < 40000000) { alert("Quỹ không đủ 40M!"); return; }
    co.cashReserve -= 40000000;
    co.quality = Math.min(100, co.quality + 15);
    co.valuation = Math.round(co.valuation + 90000000);
    addLog(`${co.name}: Nâng cấp tính năng sản phẩm (-40 triệu đ quỹ công ty).`, 'POSITIVE');
  } else if (action === 'shark') {
    let shark = SHARKS[Math.floor(Math.random() * SHARKS.length)];
    let baseOffer = Math.round(co.users * 120 + co.quality * 1500000);
    let offer = Math.round(baseOffer * shark.offerMod);
    
    let confirmShark = confirm(`${shark.name} phát biểu: "${shark.quote}"\nShark muốn đầu tư rót ${formatNumber(offer)} đ vào quỹ công ty đổi lấy 20% cổ phần. Bán chứ?`);
    if (confirmShark) {
      AudioSynth.playSuccess();
      EffectEngine.triggerConfetti();
      co.cashReserve += offer;
      co.ownershipPercent = Math.round(co.ownershipPercent * 0.8);
      co.valuation = Math.round(co.valuation + offer * 1.5);
      
      if (shark.bonusQuality) co.quality = Math.min(100, co.quality + shark.bonusQuality);
      if (shark.bonusUsers) co.users += shark.bonusUsers;
      if (shark.bonusCashReserve) co.cashReserve += shark.bonusCashReserve;
      state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 15);
      
      addLog(`Thương thảo Shark Tank thành công với ${shark.name} cho công ty ${co.name}!`, 'ACHIEVEMENT');
    }
  } else if (action === 'ipo') {
    if (co.users < 2000000) {
      alert("Yêu cầu tối thiểu 2.000.000 người dùng để IPO lên sàn HoSE!");
      return;
    }
    let ipoPayout = Math.round(co.valuation * 0.3);
    AudioSynth.playSuccess();
    EffectEngine.triggerConfetti();
    
    state.character.cash += ipoPayout;
    co.ownershipPercent = Math.round(co.ownershipPercent - 30);
    co.ipoed = true;
    
    addLog(`IPO HOÀN TẤT! ${co.name} niêm yết HoSE thành công thu về tiền túi riêng ${formatNumber(ipoPayout)} đ. Cổ phần còn lại: ${co.ownershipPercent}%.`, 'ACHIEVEMENT');
  }
  updateUI();
}

/* ==========================================
   FAMILY & MATCHMAKING
   ========================================== */
function renderFamilyList() {
  let container = document.getElementById('family-list');
  if (!container) return;
  container.innerHTML = "";
  
  let createRow = (name, role, status, rel, detailsHtml = "") => {
    let relCard = document.createElement('div');
    relCard.className = "relationship-card";
    relCard.innerHTML = `
      <div class="rel-header">
        <span>${name} (${role})</span>
        <span>${status}</span>
      </div>
      <div class="rel-details">
        <span>Thân thiết: ${rel}%</span>
        ${detailsHtml}
        <div class="rel-actions">
          <button class="btn-mini btn-mini-buy" onclick="interactFamily('${role}', 'talk')">Trò chuyện</button>
          <button class="btn-mini btn-mini-buy" onclick="interactFamily('${role}', 'gift')">Quà tặng</button>
          <button class="btn-mini" style="background:rgba(59,130,246,0.15); color:#60a5fa; border:1px solid rgba(59,130,246,0.3);" onclick="viewFamilyMemberDetails('${role}')">Chi tiết</button>
        </div>
      </div>
    `;
    return relCard;
  };

  let fam = state.family;
  if (fam.father && fam.father.alive) {
    container.appendChild(createRow(fam.father.name, 'Bố', `${fam.father.age} tuổi - ${fam.father.job}`, fam.father.relation));
  }
  if (fam.mother && fam.mother.alive) {
    container.appendChild(createRow(fam.mother.name, 'Mẹ', `${fam.mother.age} tuổi - ${fam.mother.job}`, fam.mother.relation));
  }
  
  if (fam.siblings) {
    fam.siblings.forEach(sib => {
      if (sib.alive) {
        container.appendChild(createRow(sib.name, sib.role, `${sib.age} tuổi - ${sib.job}`, sib.relation));
      }
    });
  }

  if (fam.spouse) {
    let spouseDetail = `<div style="font-size:0.7rem;color:var(--color-text-muted);margin:4px 0;">Thông gia: ${fam.spouse.parentJob}</div>`;
    container.appendChild(createRow(fam.spouse.name, 'Vợ/Chồng', `${fam.spouse.age} tuổi - ${fam.spouse.job}`, fam.spouse.relation, spouseDetail));
    document.getElementById('btn-have-baby').style.display = "block";
  } else {
    document.getElementById('btn-have-baby').style.display = "none";
  }

  fam.children.forEach((child, index) => {
    let schoolOption = "";
    if (child.age < 18) {
      schoolOption = `
        <select class="kid-school-select" onchange="changeChildSchool(${index}, this.value)">
          <option value="public" ${child.educationLevel === 'Trường công' ? 'selected' : ''}>Trường công (15M)</option>
          <option value="intl" ${child.educationLevel === 'Trường quốc tế' ? 'selected' : ''}>Quốc tế (100M)</option>
        </select>
      `;
    } else if (child.age >= 18 && child.age < 22) {
      schoolOption = `
        <select class="kid-school-select" onchange="changeChildSchool(${index}, this.value)">
          <option value="public" ${child.educationLevel === 'Trường công' ? 'selected' : ''}>Trong nước (30M)</option>
          <option value="abroad" ${child.educationLevel === 'Du học' ? 'selected' : ''}>Du học (300M)</option>
        </select>
      `;
    }
    
    let childInfo = `
      <div style="font-size:0.7rem; margin-top:2px;">
        <div>Tố chất: <strong style="color:var(--color-integrity);">${child.attribute}</strong></div>
        <div>Môi trường học: ${schoolOption || child.educationLevel}</div>
      </div>
    `;
    
    container.appendChild(createRow(child.name, `Con ${child.gender === 'Nam' ? 'trai' : 'gái'}`, `${child.age} tuổi - ${child.job}`, child.relation, childInfo));
  });
}

function viewFamilyMemberDetails(role) {
  let target = null;
  if (role === 'Bố') target = state.family.father;
  else if (role === 'Mẹ') target = state.family.mother;
  else if (role === 'Vợ/Chồng') target = state.family.spouse;
  else if (['Anh trai', 'Chị gái', 'Em trai', 'Em gái'].includes(role)) {
    target = state.family.siblings.find(s => s.role === role);
  } else if (role.startsWith('Con')) {
    target = state.family.children.find(c => `Con ${c.gender === 'Nam' ? 'trai' : 'gái'}` === role);
  }

  if (!target) return;

  let pathKey = role;
  if (role.startsWith('Con')) {
    pathKey = target.gender === 'Nam' ? 'Em trai' : 'Em gái';
  }
  let path = CAREER_PATHS[pathKey];
  let nextRank = "Đã đạt đỉnh cao sự nghiệp hoặc đã nghỉ hưu";
  
  if (path && target.careerIndex !== undefined && target.careerIndex < path.length - 1) {
    nextRank = path[target.careerIndex + 1];
  } else if (target.age < 22 && target.careerIndex === undefined) {
    nextRank = path ? path[0] : "Sẽ đi học và chọn ngành khi đủ 22 tuổi";
  }

  // Xác định cơ quan / đơn vị làm việc của người thân một cách cụ thể
  let job = target.job || "Hộ kinh doanh tự do";
  let agency = "Hộ kinh doanh gia đình tự do";
  
  if (job.includes("Sở") || job.includes("UBND") || job.includes("Chuyên viên") || job.includes("Chính")) {
    let depts = ["Sở Kế hoạch và Đầu tư", "Sở Tài chính", "Sở Tư pháp", "Ủy ban nhân dân Tỉnh/Thành", "Cục Thuế tỉnh"];
    let deptName = depts[Math.abs(target.name.charCodeAt(0) + target.name.charCodeAt(1)) % depts.length];
    agency = `${deptName} ${state.character.province || "Hà Nội"}`;
  } else if (job.includes("Công an") || job.includes("Thiếu úy") || job.includes("Trung úy") || job.includes("Đại úy") || job.includes("CQCSĐT")) {
    agency = `Văn phòng Cơ quan Cảnh sát điều tra Công an Tỉnh ${state.character.province || "Hà Nội"}`;
  } else if (job.includes("Dev") || job.includes("Lập trình") || job.includes("Tech") || job.includes("CTO")) {
    let techCos = ["Tập đoàn Công nghệ FPT Software", "BKSoft Global", "Viettel High Tech Center", "Công ty Giải pháp VNG Corporation"];
    agency = techCos[Math.abs(target.name.charCodeAt(0) + target.name.charCodeAt(1)) % techCos.length];
  } else if (job.includes("Marketing") || job.includes("Truyền thông") || job.includes("Trợ lý") || job.includes("nhãn hàng")) {
    agency = `Tập đoàn Tiêu dùng Masan Group (Bộ phận Brand & Marketing)`;
  } else if (job.includes("Ngân hàng") || job.includes("giao dịch") || job.includes("Kiểm soát")) {
    agency = `Sở Giao dịch Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank VCB)`;
  } else if (job.includes("Kế toán") || job.includes("Nhân sự") || job.includes("văn phòng") || job.includes("phân tích")) {
    let officeCos = ["Công ty Cổ phần Sữa Việt Nam (Vinamilk VNM)", "Hãng hàng không Vietjet Air VJC", "Tập đoàn Hòa Phát HPG"];
    agency = officeCos[Math.abs(target.name.charCodeAt(0) + target.name.charCodeAt(1)) % officeCos.length];
  } else if (job.includes("kinh doanh") || job.includes("bán hàng") || job.includes("chi nhánh")) {
    agency = `Chuỗi siêu thị WinMart thuộc Tập đoàn Masan Group`;
  } else if (job === "Học sinh" || job === "Em bé sơ sinh") {
    agency = `Trường Trung học Phổ thông Chuyên ${state.character.province || "Hà Nội"}`;
  } else if (job === "Sinh viên" || job.includes("Học viên")) {
    agency = `Trường Đại học Bách Khoa HUST / Học viện Hành chính`;
  }

  let desc = `
    👤 <strong>Họ tên:</strong> ${target.name}<br>
    🤝 <strong>Quan hệ:</strong> ${role}<br>
    🎂 <strong>Tuổi:</strong> ${target.age} tuổi<br>
    ❤️ <strong>Trạng thái:</strong> ${target.alive ? "Khỏe mạnh" : "Đã mất"}<br>
    💞 <strong>Mức độ thân thiết:</strong> ${target.relation}%<br>
    <hr style="border:1px dashed var(--border-light); margin:8px 0;">
    💼 <strong>Chức danh công việc:</strong> ${job}<br>
    🏛️ <strong>Đơn vị công tác:</strong> ${agency}<br>
    📈 <strong>Mục tiêu thăng tiến tiếp theo:</strong> ${nextRank}<br>
    💰 <strong>Mức thu nhập ước tính:</strong> ${formatNumber(target.wealth ? Math.round(target.wealth * 0.1) : 120000000)} đ/năm
  `;

  state.activeEvent = {
    title: `HỒ SƠ THÀNH VIÊN: ${target.name.toUpperCase()}`,
    tag: "family",
    desc: desc,
    options: [
      {
        text: "Đóng xem chi tiết",
        action: () => {}
      }
    ]
  };
  renderEventCard();
}

function changeChildSchool(index, val) {
  let child = state.family.children[index];
  if (val === 'intl') {
    child.educationLevel = 'Trường quốc tế';
    child.expense = 100000000;
  } else if (val === 'abroad') {
    child.educationLevel = 'Du học';
    child.expense = 300000000;
  } else {
    child.educationLevel = 'Trường công';
    child.expense = child.age < 18 ? 15000000 : 30000000;
  }
  addLog(`Thay đổi môi trường học cho con ${child.name} sang ${child.educationLevel}.`);
  updateUI();
}

// CHI TIẾT TƯƠNG TÁC QUÀ TẶNG VÀ LỰA CHỌN MÓN QUÀ GIA ĐÌNH
function interactFamily(role, type) {
  let char = state.character;
  
  let target = null;
  if (role === 'Bố') target = state.family.father;
  else if (role === 'Mẹ') target = state.family.mother;
  else if (role === 'Vợ/Chồng') target = state.family.spouse;
  else if (['Anh trai', 'Chị gái', 'Em trai', 'Em gái'].includes(role)) {
    target = state.family.siblings.find(s => s.role === role);
  } else if (role.startsWith('Con')) {
    target = state.family.children.find(c => `Con ${c.gender === 'Nam' ? 'trai' : 'gái'}` === role);
  }

  if (!target) return;

  if (type === 'talk') {
    target.relation = Math.min(100, target.relation + 8);
    AudioSynth.playSuccess();
    addLog(`Bạn trò chuyện tâm sự cùng với ${target.name} (${target.role}).`);
    updateUI();
    return;
  }

  if (type === 'gift') {
    // Xây dựng menu quà tặng cho người chơi lựa chọn
    let giftOptions = [
      {
        text: "💄 Son môi cao cấp Dior (Chi phí: 2.000.000 đ) [Thân thiết +10]",
        action: () => {
          if (char.cash < 2000000) { alert("Không đủ tiền mặt!"); return; }
          char.cash -= 2000000;
          target.relation = Math.min(100, target.relation + 10);
          addLog(`Bạn mua tặng son môi Dior cho ${target.name} (${target.role}).`, 'POSITIVE');
        }
      },
      {
        text: "⌚ Đồng hồ Rolex xa xỉ (Chi phí: 200.000.000 đ) [Thân thiết +35]",
        action: () => {
          if (char.cash < 200000000) { alert("Không đủ tiền mặt!"); return; }
          char.cash -= 200000000;
          target.relation = Math.min(100, target.relation + 35);
          addLog(`Bạn tặng đồng hồ hiệu Rolex Thụy Sĩ cho ${target.name} (${target.role}).`, 'POSITIVE');
          EffectEngine.triggerConfetti();
        }
      },
      {
        text: "🚗 Xe ô tô điện VinFast VF5 (Chi phí: 500.000.000 đ) [Thân thiết +50]",
        action: () => {
          if (char.cash < 500000000) { alert("Không đủ tiền mặt!"); return; }
          char.cash -= 500000000;
          target.relation = Math.min(100, target.relation + 50);
          addLog(`Bạn mua tặng xe ô tô điện VinFast VF5 cho ${target.name} (${target.role}).`, 'POSITIVE');
          EffectEngine.triggerConfetti();
        }
      },
      {
        text: "🏠 Căn hộ chung cư Vinhomes (Chi phí: 2.000.000.000 đ) [Thân thiết +80, Uy tín +15]",
        action: () => {
          if (char.cash < 2000000000) { alert("Không đủ tiền mặt!"); return; }
          char.cash -= 2000000000;
          target.relation = Math.min(100, target.relation + 80);
          char.stats.prestige = Math.min(100, char.stats.prestige + 15);
          addLog(`Bạn mua tặng căn hộ chung cư Vinhomes cho ${target.name} (${target.role}).`, 'POSITIVE');
          EffectEngine.triggerConfetti();
        }
      }
    ];

    // Cho phép tặng 5% cổ phần của các công ty đang sở hữu
    if (char.companies && char.companies.length > 0) {
      char.companies.forEach((co, cIdx) => {
        if (co.ownershipPercent > 5) {
          giftOptions.push({
            text: `📈 Chuyển nhượng tặng 5% cổ phần công ty ${co.name} [Thân thiết +30]`,
            action: () => {
              co.ownershipPercent -= 5;
              target.relation = Math.min(100, target.relation + 30);
              addLog(`Bạn tặng 5% cổ phần công ty ${co.name} cho ${target.name} (${target.role}).`, 'POSITIVE');
              EffectEngine.triggerConfetti();
            }
          });
        }
      });
    }

    state.activeEvent = {
      title: `LỰA CHỌN QUÀ TẶNG CHO ${target.name.toUpperCase()}`,
      tag: "family",
      desc: `Hãy chọn một món quà ý nghĩa để gửi tặng cho ${target.name} (${target.role}):`,
      options: giftOptions
    };
    
    renderEventCard();
    updateUI();
  }
}

function haveBaby() {
  let char = state.character;
  if (!state.family.spouse) return;
  if (char.cash < 80000000) {
    alert("Cần tối thiểu 80.000.000 đ chi phí sinh con!");
    return;
  }

  char.cash -= 80000000;
  AudioSynth.playSuccess();
  EffectEngine.triggerConfetti();
  
  let fatherSurname = state.family.father.name.split(' ')[0];
  let childGender = Math.random() < 0.5 ? 'Nam' : 'Nữ';
  let childName = generateNameWithSurname(childGender, fatherSurname);
  
  let rand = Math.random();
  let trait = "Bình thường";
  if (rand < 0.15) trait = "Thiên tài";
  else if (rand < 0.30) trait = "Phá gia chi tử";

  let baby = {
    name: childName,
    gender: childGender,
    age: 0,
    job: "Em bé sơ sinh",
    relation: 85,
    educationLevel: "Trường công",
    attribute: trait,
    expense: 15000000,
    alive: true
  };

  state.family.children.push(baby);
  addLog(`Gia đình đón chào con ${childGender === 'Nam' ? 'trai' : 'gái'} đặt tên là ${childName}. Tố chất: ${trait}.`, 'POSITIVE');
  updateUI();
}

function generateMatchmakeCandidate() {
  let names = ['Nguyễn Thảo Chi', 'Trần Khánh Vy', 'Lê Minh Anh', 'Phạm Quỳnh Anh', 'Vũ Quốc Anh', 'Hoàng Gia Bảo'];
  let name = names[Math.floor(Math.random() * names.length)];
  
  let suitorBg = {
    job: "Kỹ sư văn phòng",
    parentJob: "Công chức bình dân",
    dowry: 100000000
  };

  if (state.character.stats.prestige > 70 || state.character.cash > 500000000) {
    let highStatusList = [
      { job: "Nhà đầu tư", parentJob: "Chủ tịch Tập đoàn lớn", dowry: 800000000 },
      { job: "Chuyên viên Sở", parentJob: "Bộ trưởng Bộ ngành", dowry: 600000000 },
      { job: "Kiểm sát viên", parentJob: "Chánh án Tòa án tỉnh", dowry: 500000000 }
    ];
    suitorBg = highStatusList[Math.floor(Math.random() * highStatusList.length)];
  }

  return {
    name: name,
    age: state.character.age + (Math.floor(Math.random() * 5) - 2),
    job: suitorBg.job,
    parentJob: suitorBg.parentJob,
    dowry: suitorBg.dowry,
    relation: 50
  };
}

/* ==========================================
   ACTIVITIES & ACTIONS
   ========================================== */
function activityAction(act) {
  if (!state.character.alive) return;
  let char = state.character;

  if (act === 'matchmake') {
    if (char.cash < 10000000) { alert("Không đủ tiền mặt đi xem mắt!"); return; }
    char.cash -= 10000000;
    AudioSynth.playClick();
    
    let candidate = generateMatchmakeCandidate();
    
    state.activeEvent = {
      title: "CUỘC HẸN XEM MẮT CAO CẤP",
      tag: "family",
      desc: `Gia đình xếp lịch gặp mặt đối tượng: ${candidate.name} (${candidate.age} tuổi). Lý lịch: làm ${candidate.job}, bố mẹ làm ${candidate.parentJob}.`,
      options: [
        {
          text: `Đồng ý kết hôn (Chi phí đám cưới: 100 Triệuđ)`,
          action: () => {
            if (char.cash < 100000000) {
              alert("Không đủ tiền làm đám cưới!");
              return;
            }
            char.cash -= 100000000;
            char.cash += candidate.dowry;
            
            state.family.spouse = {
              name: candidate.name,
              age: candidate.age,
              role: 'Vợ/Chồng',
              job: candidate.job,
              parentJob: candidate.parentJob,
              relation: 85,
              alive: true
            };

            char.stats.happiness = Math.min(100, char.stats.happiness + 20);
            char.stats.prestige = Math.min(100, char.stats.prestige + 25);
            char.stats.relationships = Math.min(100, char.stats.relationships + 20);
            
            if (char.job.includes("Developer") || char.job.includes("Engineer")) {
              char.job = "Tech Lead & Manager";
              addLog("Kết nối quyền lực! Sức ảnh hưởng gia đình thông gia giúp bạn thăng hàm lên Tech Lead.", 'ACHIEVEMENT');
            } else if (char.job.includes("Cơ động") || char.job.includes("Cảnh sát")) {
              char.job = "Phó Thủ trưởng CQCSĐT";
              addLog("Quan lộ rộng mở! Gia thế của thông gia giúp bạn thăng hàm bổ nhiệm Phó Thủ trưởng CQCSĐT.", 'ACHIEVEMENT');
            }

            EffectEngine.triggerConfetti();
            addLog(`Đám cưới diễn ra hoành tráng. Nhận hồi môn cưới từ nhà thông gia ${formatNumber(candidate.dowry)} đ.`, 'POSITIVE');
          }
        },
        {
          text: `Chỉ giữ mối quan hệ xã giao`,
          action: () => {
            char.stats.relationships = Math.min(100, char.stats.relationships + 10);
            addLog("Bạn từ chối đề nghị, giữ mối quan hệ bạn bè.");
          }
        }
      ]
    };
  } else if (act === 'bar') {
    if (char.cash < 5000000) { alert("Không đủ tiền đi bar!"); return; }
    char.cash -= 5000000;
    AudioSynth.playClick();
    
    state.activeEvent = {
      title: "VŨ TRƯỜNG LẤP LÁNH NEON",
      tag: "active",
      desc: "Nhạc dội mạnh, khói mờ ảo. Có người chào bán bóng cười và chất kích thích xả stress.",
      options: [
        {
          text: "Từ chối, chỉ uống bia giải trí nhẹ",
          action: () => {
            char.stats.health = Math.min(100, char.stats.health + 5);
            addLog("Bạn vui chơi lành mạnh, ra về khỏe mạnh.");
          }
        },
        {
          text: "Chơi thử thuốc bay lắc hết mình!",
          action: () => {
            char.stats.health = Math.max(5, char.stats.health - 30);
            char.stats.integrity = Math.max(5, char.stats.integrity - 25);
            char.stats.happiness = Math.min(100, char.stats.happiness + 20);
            addLog("Cơn bay lắc thâu đêm khiến sức khỏe của bạn suy sụp trầm trọng.", 'NEGATIVE');
          }
        }
      ]
    };
  } else if (act === 'hospital') {
    if (char.cash < 2000000) { alert("Không đủ tiền!"); return; }
    char.cash -= 2000000;
    AudioSynth.playSuccess();
    char.stats.health = Math.min(100, char.stats.health + 20);
    addLog("Bạn đi khám sức khỏe định kỳ và phục hồi thể trạng.");
  } else if (act === 'charity') {
    if (char.cash < 10000000) { alert("Không đủ tiền!"); return; }
    char.cash -= 10000000;
    AudioSynth.playSuccess();
    EffectEngine.triggerConfetti();
    char.stats.happiness = Math.min(100, char.stats.happiness + 15);
    char.stats.integrity = Math.min(100, char.stats.integrity + 20);
    char.stats.prestige = Math.min(100, char.stats.prestige + 20);
    addLog("Quyên góp giúp đỡ đồng bào vùng lũ lụt khó khăn.", 'ACHIEVEMENT');
  } else if (act === 'vietlott') {
    buyVietlottTicket();
  } else if (act === 'reunion') {
    classReunionEvent();
  } else if (act === 'travel_domestic') {
    travelTrip(false);
  } else if (act === 'travel_intl') {
    travelTrip(true);
  }

  closeAllPopups();
  renderEventCard();
  updateUI();
}

function buyVietlottTicket() {
  let char = state.character;
  if (char.cash < 50000) {
    alert("Bạn không đủ 50.000 đ mua vé số Vietlott!");
    return;
  }

  AudioSynth.playCoin();
  char.cash -= 50000;
  
  if (Math.random() < 0.015) {
    AudioSynth.playSuccess();
    EffectEngine.triggerConfetti();
    EffectEngine.triggerCoinRain();
    char.cash += 2000000000;
    alert("TRÚNG JACKPOT VIETLOTT!\nBạn trúng giải độc đắc trị giá 2.000.000.000 đ!");
    addLog("Bạn trúng độc đắc vé số Vietlott Jackpot thu về 2 Tỷ đồng tiền mặt cực khủng!", 'ACHIEVEMENT');
  } else {
    AudioSynth.playFail();
    addLog("Bạn mua vé số Vietlott 50k mong đổi đời nhưng vé số không trúng thưởng.");
  }
}

function classReunionEvent() {
  let char = state.character;
  if (char.cash < 2000000) {
    alert("Cần 2.000.000 đ tiền mặt đóng quỹ họp lớp!");
    return;
  }

  AudioSynth.playClick();
  char.cash -= 2000000;
  
  let roll = Math.random();
  if (roll < 0.35) {
    char.stats.prestige = Math.min(100, char.stats.prestige + 10);
    char.stats.relationships = Math.min(100, char.stats.relationships + 10);
    addLog("Họp lớp thành công, bạn có dịp kết nối và chia sẻ mối quan hệ làm ăn tốt đẹp.");
  } else if (roll < 0.70) {
    char.stats.happiness = Math.max(5, char.stats.happiness - 10);
    addLog("Họp lớp nhạt nhòa, mọi người chỉ tập trung khoe khoang của cải và so sánh thu nhập.");
  } else {
    state.activeEvent = {
      title: "GẶP LẠI NGƯỜI YÊU CŨ HỌP LỚP",
      tag: "active",
      desc: "Trong buổi họp lớp, bạn tình cờ ngồi cạnh người yêu cũ năm xưa. Đối phương nhìn bạn cười mỉm đầy ẩn ý.",
      options: [
        {
          text: "Trò chuyện vui vẻ hỏi han ôn lại kỷ niệm cũ (+10 Hạnh phúc)",
          action: () => {
            char.stats.happiness = Math.min(100, char.stats.happiness + 10);
            addLog("Hai người trò chuyện vui vẻ lịch sự, chia tay trong tiếng cười hoài niệm.");
          }
        },
        {
          text: "Xin số điện thoại rồi rủ đi cà phê riêng tư sau đó (Tăng rủi ro gia đình nếu đã cưới)",
          action: () => {
            if (state.family.spouse) {
              state.family.spouse.relation = Math.max(5, state.family.spouse.relation - 30);
              char.stats.integrity = Math.max(5, char.stats.integrity - 20);
              addLog("Bạn nhắn tin qua lại với người cũ. Vợ/Chồng phát hiện khiến gia đình cãi vã to tiếng.", 'NEGATIVE');
            } else {
              char.stats.happiness = Math.min(100, char.stats.happiness + 15);
              addLog("Hai người có buổi cà phê riêng đầy lãng mạn ôn lại tình xưa.");
            }
          }
        }
      ]
    };
  }
}

function travelTrip(isIntl) {
  let char = state.character;
  let cost = isIntl ? 100000000 : 15000000;
  
  if (char.cash < cost) {
    alert("Bạn không đủ tiền mặt cho chuyến đi du lịch này!");
    return;
  }

  AudioSynth.playSuccess();
  char.cash -= cost;

  if (isIntl) {
    char.stats.happiness = Math.min(100, char.stats.happiness + 20);
    char.stats.health = Math.min(100, char.stats.health + 15);
    char.stats.prestige = Math.min(100, char.stats.prestige + 20);
    addLog(`Đi du lịch quốc tế VIP sang các nước Châu Âu/Mỹ nghỉ dưỡng. Uy tín +20%, Sức khỏe +15%.`, 'POSITIVE');
  } else {
    char.stats.happiness = Math.min(100, char.stats.happiness + 12);
    char.stats.health = Math.min(100, char.stats.health + 10);
    addLog(`Đi du lịch trong nước (Nha Trang / Phú Quốc) thưởng ngoạn hải sản giải tỏa căng thẳng.`, 'POSITIVE');
  }
}

function triggerActionS() {
  if (!state.character.alive) return;
  let char = state.character;
  if (char.age < 15) {
    alert("Dưới 15 tuổi chưa thể tự quyết định hành động xã hội!");
    return;
  }

  AudioSynth.playClick();
  
  let events = [
    {
      title: "HIẾN MÁU NHÂN ĐẠO CỨU NGƯỜI",
      tag: "active",
      desc: "Đoàn thanh niên phát động ngày hội hiến máu tình nguyện cứu người bệnh.",
      options: [
        {
          text: "Đăng ký hiến 350ml máu (+15 Quan hệ, -10 Sức khỏe)",
          action: () => {
            char.stats.relationships = Math.min(100, char.stats.relationships + 15);
            char.stats.prestige = Math.min(100, char.stats.prestige + 10);
            char.stats.health = Math.max(5, char.stats.health - 10);
            addLog("Hiến máu cứu người, tinh thần thoải mái phấn khởi.");
          }
        },
        {
          text: "Sợ đau nên đi về",
          action: () => {
            addLog("Bạn đứng xem một lúc rồi quay đi.");
          }
        }
      ]
    },
    {
      title: "KẾT GIAO QUAN HỆ CẤP TRÊN",
      tag: "career",
      desc: "Lãnh đạo đơn vị chuẩn bị bổ nhiệm vị trí quản lý mới.",
      options: [
        {
          text: "Tặng giỏ quà cao cấp 10 triệu đồng biếu sếp (-10 Triệuđ)",
          action: () => {
            if (char.cash < 10000000) { addLog("Không đủ tiền mặt!"); return; }
            char.cash -= 10000000;
            char.stats.relationships = Math.min(100, char.stats.relationships + 20);
            char.stats.integrity = Math.max(5, char.stats.integrity - 15);
            addLog("Sếp gật đầu hài lòng, ghi nhận thành ý của bạn.");
          }
        },
        {
          text: "Tập trung cống hiến bằng kết quả công việc sạch (+15 Liêm chính)",
          action: () => {
            char.stats.integrity = Math.min(100, char.stats.integrity + 15);
            char.stats.intellect = Math.min(100, char.stats.intellect + 5);
            addLog("Nỗ lực làm việc chuyên môn, tạo sự tôn trọng thực chất.");
          }
        }
      ]
    },
    {
      title: "RỦ RÊ ĐẦU TƯ TIỀN ẢO LẬU",
      tag: "active",
      desc: "Nhóm kín Telegram phím mua Token đa cấp hứa hẹn lợi nhuận x10.",
      options: [
        {
          text: "Đổ 50 triệu lướt sóng liều ăn nhiều",
          action: () => {
            if (char.cash < 50000000) { addLog("Không đủ tiền mặt!"); return; }
            char.cash -= 50000000;
            if (Math.random() < 0.35) {
              char.cash += 200000000;
              EffectEngine.triggerCoinRain();
              addLog("Thắng đậm! Bán đỉnh Token thu về 200 triệu đ cực hên.", 'POSITIVE');
            } else {
              addLog("Token bị sập sàn (Rug pull), mất trắng 50 triệu đ đầu tư.", 'NEGATIVE');
            }
          }
        },
        {
          text: "Bỏ qua, an toàn tài chính (+10 Liêm chính)",
          action: () => {
            char.stats.integrity = Math.min(100, char.stats.integrity + 10);
            addLog("Bạn bỏ qua lời mời gọi ảo, bảo toàn vốn thành công.");
          }
        }
      ]
    }
  ];

  let attempts = 0;
  let ev = null;
  do {
    ev = events[Math.floor(Math.random() * events.length)];
    attempts++;
  } while (checkRecentQueue(ev.title) && attempts < 10);

  addToRecentQueue(ev.title);
  state.activeEvent = ev;
  renderEventCard();
}

function boostCareerPath() {
  let char = state.character;
  if (char.politicsLevel !== undefined) {
    let cost = (char.politicsLevel + 1) * 80000000;
    if (char.cash < cost) {
      alert(`Không đủ tiền đút lót! Bạn cần ${formatNumber(cost)} đ.`);
      return;
    }
    char.cash -= cost;
    char.politicsProgress = Math.min(100, char.politicsProgress + 35);
    char.stats.integrity = Math.max(5, char.stats.integrity - 25);
    addLog(`Đút lót cấp trên để chạy chức chạy quyền: -${formatNumber(cost)} đ. Tín nhiệm tăng mạnh (+35%) nhưng Liêm chính giảm sụt!`, 'NEGATIVE');
    
    if (char.stats.integrity < 25 && Math.random() < 0.25) {
      triggerArrest("Bị cơ quan Thanh tra phát hiện hành vi đưa hối lộ chạy chức chạy quyền có tổ chức.");
    }
  } else if (char.militaryRank !== undefined) {
    let cost = (char.policeLevel + 1) * 80000000;
    if (char.cash < cost) {
      alert(`Không đủ tiền! Bạn cần ${formatNumber(cost)} đ.`);
      return;
    }
    char.cash -= cost;
    char.policeProgress = Math.min(100, char.policeProgress + 35);
    char.stats.integrity = Math.max(5, char.stats.integrity - 25);
    addLog(`Chi tiền 'ngoại giao' nâng cao thành tích trong ngành: -${formatNumber(cost)} đ. Thành tích tăng thêm (+35%).`, 'NEGATIVE');
    
    if (char.stats.integrity < 25 && Math.random() < 0.25) {
      triggerArrest("Bị thanh tra Bộ Công an điều tra hành vi đưa hối lộ lập công khống thăng hàm.");
    }
  }
  updateUI();
}

function renderEventCard() {
  let container = document.getElementById('event-container');
  if (!container) return;
  container.innerHTML = "";

  if (!state.activeEvent) {
    container.innerHTML = `
      <div class="empty-console-state">
        <div class="empty-icon">🌟</div>
        <h3>Năm mới bình an</h3>
        <p style="margin-top:8px;">Hãy bấm nút <strong>"+1 Tuổi"</strong> hoặc nút <strong>"S"</strong> để trải nghiệm.</p>
      </div>
    `;
    return;
  }

  let ev = state.activeEvent;
  let card = document.createElement('div');
  card.className = "event-box";
  
  let tagClass = `tag-general`;
  if (ev.tag === 'career') tagClass = 'tag-career';
  if (ev.tag === 'family') tagClass = 'tag-family';
  if (ev.tag === 'danger') tagClass = 'tag-danger';
  if (ev.tag === 'active') tagClass = 'tag-active';

  card.innerHTML = `
    <span class="event-tag ${tagClass}">${ev.tag}</span>
    <h2 class="event-title">${ev.title}</h2>
    <p class="event-desc">${ev.desc}</p>
    <div class="event-options" id="event-options-container"></div>
  `;

  container.appendChild(card);

  let optionsWrap = document.getElementById('event-options-container');
  ev.options.forEach((opt, idx) => {
    let btn = document.createElement('button');
    btn.className = "option-btn";
    btn.innerHTML = `<span>${opt.text}</span>`;
    btn.onclick = () => chooseEventOption(idx);
    optionsWrap.appendChild(btn);
  });
}

function chooseEventOption(idx) {
  if (!state.activeEvent) return;
  let opt = state.activeEvent.options[idx];
  opt.action();
  state.activeEvent = null;
  renderEventCard();
  updateUI();
}

/* ==========================================
   GAME LOOPS (+1 TUỔI CHÍNH)
   ========================================== */
function ageUp() {
  if (!state.character.alive) return;
  AudioSynth.playClick();
  
  let char = state.character;
  char.age++;
  
  if (typeof updateStockMarketPrices === 'function') {
    updateStockMarketPrices();
  }

  // A. CHU KỲ BONG BÓNG BẤT ĐỘNG SẢN (8% cơ hội kích hoạt)
  if (Math.random() < 0.08 && state.assets.realEstate.length > 0) {
    let roll = Math.random();
    if (roll < 0.5) {
      let mult = 1.4 + Math.random() * 0.3;
      state.assets.realEstate.forEach(p => {
        p.currentPrice = Math.round(p.currentPrice * mult);
        p.rent = Math.round(p.rent * 1.15);
      });
      addLog(`SỐT ĐẤT VIỆT NAM! Thị trường địa ốc sốt nóng đỉnh điểm, tài sản đất đai của bạn tăng vọt định giá từ 40% - 70%!`, 'ACHIEVEMENT');
      EffectEngine.triggerConfetti();
    } else {
      let mult = 0.6 + Math.random() * 0.1;
      state.assets.realEstate.forEach(p => {
        p.currentPrice = Math.round(p.currentPrice * mult);
        p.rent = Math.round(p.rent * 0.85);
      });
      addLog(`BONG BÓNG ĐỊA ỐC VỠ! Thị trường bất động sản đóng băng, định giá tài sản của bạn giảm sụt 30% - 40%.`, 'NEGATIVE');
    }
  }

  // 1. Cha mẹ & Anh chị em già đi & thừa kế di chúc & thăng tiến sự nghiệp
  let parents = [state.family.father, state.family.mother];
  parents.forEach(p => {
    if (p && p.alive) {
      p.age++;
      
      // Kiểm tra thăng chức sự nghiệp cho Bố / Mẹ
      if (p.careerIndex !== undefined && p.age < 60 && Math.random() < 0.10) {
        let pathKey = p === state.family.father ? "Bố" : "Mẹ";
        let path = CAREER_PATHS[pathKey];
        if (p.careerIndex < path.length - 1) {
          p.careerIndex++;
          p.job = path[p.careerIndex];
          addLog(`Tin vui sự nghiệp: ${pathKey} của bạn (${p.name}) đã được thăng chức lên <strong>${p.job}</strong>!`, 'POSITIVE');
          EffectEngine.triggerConfetti();
        }
      }

      if (p.age > 65 && p.job !== "Nghỉ hưu") {
        p.job = "Nghỉ hưu";
        addLog(`${p.name} (Bố/Mẹ) đã nghỉ hưu dưỡng già.`);
      }
      if (p.age > 70 && Math.random() < 0.15) {
        let sickCost = 50000000;
        let paid = confirm(`${p.name} lâm bệnh cần chi phí chữa trị là ${formatNumber(sickCost)} đ. Bạn có lo viện phí?`);
        if (paid && char.cash >= sickCost) {
          char.cash -= sickCost;
          p.relation = Math.min(100, p.relation + 20);
          addLog(`Bạn chi ${formatNumber(sickCost)} đ viện phí chữa bệnh cho ${p.name}.`, 'POSITIVE');
        } else {
          p.relation = Math.max(5, p.relation - 30);
          addLog(`Do thiếu tiền hoặc từ chối hỗ trợ, sức khỏe ${p.name} suy sụp nhanh chóng.`, 'NEGATIVE');
        }
      }
      if (p.age >= 78 && Math.random() < 0.20) {
        p.alive = false;
        let inheritCash = Math.round(p.wealth * 0.8);
        char.cash += inheritCash;
        addLog(`Đau buồn: ${p.name} đã tạ thế hưởng thọ ${p.age} tuổi. Thừa kế di chúc để lại: +${formatNumber(inheritCash)} đ.`, 'ACHIEVEMENT');
        EffectEngine.triggerCoinRain();
      }
    }
  });

  if (state.family.siblings) {
    state.family.siblings.forEach(sib => {
      if (sib.alive) {
        sib.age++;
        if (sib.age === 22) {
          // Bắt đầu lộ trình công danh khi đủ tuổi
          let pathKey = sib.role;
          let path = CAREER_PATHS[pathKey];
          sib.careerIndex = 0;
          sib.job = path[0];
          addLog(`Sự nghiệp mới: ${sib.role} của bạn (${sib.name}) tốt nghiệp ra trường và đi làm vị trí <strong>${sib.job}</strong>.`, 'POSITIVE');
        } else if (sib.careerIndex !== undefined && sib.age < 60 && Math.random() < 0.10) {
          let pathKey = sib.role;
          let path = CAREER_PATHS[pathKey];
          if (sib.careerIndex < path.length - 1) {
            sib.careerIndex++;
            sib.job = path[sib.careerIndex];
            addLog(`Tin vui sự nghiệp: ${sib.role} của bạn (${sib.name}) được thăng tiến vị trí <strong>${sib.job}</strong>!`, 'POSITIVE');
            EffectEngine.triggerConfetti();
          }
        }
      }
    });
  }

  // LƯA CHỌN ĐẠI HỌC Ở TUỔI 18
  if (char.age === 18) {
    state.activeEvent = {
      title: "TUYỂN SINH ĐẠI HỌC & ĐỊNH HƯỚNG TƯƠNG LAI",
      tag: "career",
      desc: "Hãy chọn con đường học vấn cấp cao hoặc lập nghiệp sớm của bạn tại Việt Nam:",
      options: [
        {
          text: "Đại học Bách Khoa HUST - CNTT (Yêu cầu Trí tuệ >75%)",
          action: () => {
            if (char.stats.intellect > 75) {
              char.education = "CNTT - Đại học Bách Khoa HUST";
              char.job = "Sinh viên công nghệ";
              char.stats.prestige = Math.min(100, char.stats.prestige + 25);
              addLog("Thi đỗ CNTT Đại học Bách Khoa HUST vẻ vang!", 'ACHIEVEMENT');
            } else {
              char.education = "Học nghề"; char.job = "Shipper Grab";
              addLog("Trượt HUST, bạn đành đi chạy Grab kiếm sống sớm.");
            }
          }
        },
        {
          text: "Đại học Công nghệ UET - KHMT (Yêu cầu Trí tuệ >70%)",
          action: () => {
            if (char.stats.intellect > 70) {
              char.education = "KHMT - Đại học Công nghệ UET";
              char.job = "Sinh viên CNTT";
              char.stats.prestige = Math.min(100, char.stats.prestige + 20);
              addLog("Chào đón tân sinh viên Khoa học Máy tính UET!", 'ACHIEVEMENT');
            } else {
              char.education = "Học nghề"; char.job = "Công nhân lắp ráp";
              addLog("Trượt UET, bạn nộp đơn làm công nhân.");
            }
          }
        },
        {
          text: "Đại học FPT - Software Engineering (Học phí 100M VNĐ/năm)",
          action: () => {
            if (char.cash < 100000000) {
              alert("Bạn không đủ 100 triệu đóng học phí năm đầu!");
              return;
            }
            char.cash -= 100000000;
            char.education = "CNPM - Đại học FPT";
            char.job = "Sinh viên FPT";
            addLog("Nhập học Đại học FPT danh giá đóng học phí tự túc.", 'POSITIVE');
          }
        },
        {
          text: "Học viện An ninh nhân dân (Phong quân hàm Thiếu úy khi tốt nghiệp)",
          action: () => {
            if (char.stats.integrity > 75 || char.familyBg.name === "Gia đình chính trị") {
              char.education = "Học viện An ninh nhân dân";
              char.job = "Học viên An ninh";
              char.militaryRank = "Học viên";
              char.policeProgress = 0;
              char.policeLevel = 0;
              addLog("Bạn trúng tuyển Học viện An ninh nhân dân tự hào!", 'ACHIEVEMENT');
            } else {
              char.education = "Lao động tự do"; char.job = "Nhân viên phục vụ";
              addLog("Không trúng tuyển Học viện An ninh do thiếu chỉ số Liêm chính.");
            }
          }
        },
        {
          text: "Học viện Hành chính Quốc gia (Con đường Công chức Chính trị)",
          action: () => {
            char.education = "Học viện Hành chính Quốc gia";
            char.job = "Học viên Hành chính";
            char.politicsLevel = 0;
            char.politicsProgress = 0;
            addLog("Bắt đầu nghiên cứu quản lý hành chính nhà nước.");
          }
        },
        {
          text: "Đại học Ngoại thương FTU - Kinh tế đối ngoại (Trí tuệ >70%)",
          action: () => {
            if (char.stats.intellect > 70) {
              char.education = "Kinh tế - Đại học Ngoại thương FTU";
              char.job = "Sinh viên FTU";
              addLog("Chúc mừng tân sinh viên Ngoại thương năng động!", 'ACHIEVEMENT');
            } else {
              char.education = "Lao động tự do"; char.job = "Phục vụ quán nước";
              addLog("Không đủ điểm FTU.");
            }
          }
        },
        {
          text: "Bỏ học đi làm shipper kiếm tiền ngay (+15M)",
          action: () => {
            char.education = "Tốt nghiệp THPT";
            char.job = "Shipper tự do";
            char.cash += 15000000;
            addLog("Bạn bước ra đời sớm chạy Grab kiếm tiền mặt.");
          }
        }
      ]
    };
    renderEventCard();
    updateUI();
    return;
  }

  // 2. Vợ/Chồng ly hôn rạn nứt & thăng tiến sự nghiệp
  if (state.family.spouse && state.family.spouse.alive) {
    state.family.spouse.age++;
    state.family.spouse.relation = Math.max(0, state.family.spouse.relation - 4);
    
    // Thăng quan tiến chức cho Vợ/Chồng
    if (state.family.spouse.careerIndex === undefined) {
      state.family.spouse.careerIndex = 0;
      state.family.spouse.job = CAREER_PATHS["Vợ/Chồng"][0];
    } else if (state.family.spouse.age < 60 && Math.random() < 0.10) {
      let path = CAREER_PATHS["Vợ/Chồng"];
      if (state.family.spouse.careerIndex < path.length - 1) {
        state.family.spouse.careerIndex++;
        state.family.spouse.job = path[state.family.spouse.careerIndex];
        addLog(`Tin vui gia đình: Vợ/Chồng của bạn (${state.family.spouse.name}) được thăng tiến bổ nhiệm vị trí <strong>${state.family.spouse.job}</strong>.`, 'POSITIVE');
        EffectEngine.triggerConfetti();
      }
    }
    
    if (state.family.spouse.relation < 30 && Math.random() < 0.20 && !state.activeEvent) {
      let splitCash = Math.round(char.cash * 0.5);
      state.activeEvent = {
        title: "ĐƠN LY HÔN GỬI LÊN TÒA ÁN",
        tag: "danger",
        desc: `Quan hệ gia đình nguội lạnh hoàn toàn. Vợ/Chồng bạn gửi đơn ly dị lên Tòa án Nhân dân quận đòi phân chia chia đôi tài sản cá nhân trị giá ${formatNumber(splitCash)} đ.`,
        options: [
          {
            text: `Chấp nhận ly hôn, phân chia 50% tài sản cá nhân (-${formatNumber(splitCash)} đ)`,
            action: () => {
              char.cash -= splitCash;
              state.family.spouse = null;
              char.stats.happiness = Math.max(5, char.stats.happiness - 35);
              addLog(`Hoàn tất thủ tục ly hôn. Bạn chia đôi tài sản và đóng án phí: -${formatNumber(splitCash)} đ.`, 'NEGATIVE');
            }
          }
        ]
      };
      renderEventCard();
      updateUI();
      return;
    }
  }

  // 3. Con cái báo nợ
  state.family.children.forEach(child => {
    char.cash = Math.max(0, char.cash - child.expense);
    
    if (child.age === 22) {
      child.job = "Lao động tự do";
      if (child.attribute === "Thiên tài") {
        child.job = "Kỹ sư AI Big Tech";
        char.stats.prestige = Math.min(100, char.stats.prestige + 20);
        addLog(`Con bạn ${child.name} được Big Tech mời làm kỹ sư AI, làm rạng danh dòng tộc!`, 'ACHIEVEMENT');
        EffectEngine.triggerConfetti();
      } else {
        addLog(`Con bạn ${child.name} tốt nghiệp ra trường bắt đầu đi làm.`);
      }
    }

    if (child.attribute === "Phá gia chi tử" && child.age >= 14 && child.age <= 25 && Math.random() < 0.22) {
      let damageDebt = 1500000000;
      state.activeEvent = {
        title: `CON BÁO NỢ TAI NẠN CỜ BẠC`,
        tag: "danger",
        desc: `Đau đầu! Con bạn ${child.name} quậy phá báo nợ xã hội đen về nhà đòi nợ số tiền ${formatNumber(damageDebt)} đ.`,
        options: [
          {
            text: "Chấp nhận trả nợ đền bù cứu con (-1.5 Tỷđ)",
            action: () => {
              if (char.cash < damageDebt) {
                char.cash = 0;
                char.stats.prestige = Math.max(5, char.stats.prestige - 25);
                addLog("Bạn không đủ tiền nợ nần cho con, uy tín gia tộc sụp đổ.", 'NEGATIVE');
                return;
              }
              char.cash -= damageDebt;
              char.stats.prestige = Math.max(5, char.stats.prestige - 10);
              addLog("Bạn cắn răng rút hầu bao trả nợ cứu con khỏi giang hồ.", 'NEGATIVE');
            }
          },
          {
            text: "Dùng quyền lực dập phốt chìm xuồng (Yêu cầu làm Công an/Chánh án/Bí thư, -150 Tr)",
            action: () => {
              let hasPower = char.job.includes("CQCSĐT") || char.job.includes("Chánh án") || char.job.includes("Bí thư") || char.job.includes("Công an");
              if (!hasPower) {
                alert("Bạn không đủ thế lực để can thiệp án tích!");
                return;
              }
              char.cash -= 150000000;
              char.stats.integrity = Math.max(5, char.stats.integrity - 35);
              addLog("Bạn dùng thế lực để can thiệp ém nhẹm hồ sơ của con, giảm sút Liêm chính nghiêm trọng.", 'NEGATIVE');
            }
          },
          {
            text: "Tuyên bố gạch tên từ con, mặc kệ chịu án giang hồ/pháp luật",
            action: () => {
              char.stats.happiness = Math.max(5, char.stats.happiness - 35);
              char.stats.relationships = Math.max(5, char.stats.relationships - 25);
              state.family.children = state.family.children.filter(c => c.name !== child.name);
              addLog(`Từ con! Bạn tuyên bố gạch tên đứa con phá phách ${child.name} ra khỏi gia phả.`, 'NEGATIVE');
            }
          }
        ]
      };
      renderEventCard();
    }
  });

  // 4. Phụ cấp Chủ tịch HĐQT
  for (let ticker in state.assets.stocks) {
    let shares = state.assets.stocks[ticker].shares;
    let total = OUTSTANDING_SHARES[ticker];
    if ((shares / total) > 0.50) {
      char.cash += 100000000;
      addLog(`Phụ cấp Chủ tịch HĐQT Tập đoàn ${ticker} định kỳ: +100.000.000 đ.`, 'POSITIVE');
      EffectEngine.triggerCoinRain();
    }
  }

  // 5. THĂNG TIẾN CHÍNH TRỊ (CÔNG CHỨC)
  if (char.politicsLevel !== undefined) {
    if (char.politicsLevel === 0 && age >= 22) {
      char.politicsLevel = 1;
      char.politicsProgress = 0;
      char.job = "Chuyên viên Tập sự Sở";
      addLog("Tốt nghiệp Học viện hành chính! Bạn được bổ nhiệm làm Chuyên viên Tập sự Sở Kế hoạch Đầu tư.", 'ACHIEVEMENT');
      EffectEngine.triggerConfetti();
    } else if (char.politicsLevel >= 1) {
      let inc = Math.round((char.stats.intellect * 0.08) + (char.stats.prestige * 0.12) + (char.stats.relationships * 0.12));
      char.politicsProgress = Math.min(100, char.politicsProgress + inc);
      
      if (char.politicsProgress >= 100) {
        char.politicsProgress = 0;
        char.politicsLevel++;
        let pTitles = [
          "None", "Chuyên viên Tập sự Sở", "Chuyên viên chính thức Sở", "Phó Trưởng phòng Sở",
          "Trưởng phòng Sở", "Phó Giám đốc Sở", "Giám đốc Sở", "Phó Chủ tịch UBND Tỉnh",
          "Chủ tịch UBND Tỉnh", "Bí thư Tỉnh ủy"
        ];
        if (char.politicsLevel < pTitles.length) {
          char.job = pTitles[char.politicsLevel];
          char.stats.prestige = Math.min(100, char.stats.prestige + 18);
          addLog(`QUYẾT ĐỊNH BỔ NHIỆM: Thăng chức lên ${char.job} vẻ vang!`, 'ACHIEVEMENT');
          EffectEngine.triggerConfetti();
        } else {
          char.politicsLevel = pTitles.length - 1;
          char.job = pTitles[char.politicsLevel];
        }
      }
    }
  }

  // 6. THĂNG TIẾN LỰC LƯỢNG VŨ TRANG (LLVT CÔNG AN/QUÂN ĐỘI)
  let isPolice = char.education.includes("An ninh") || char.job.includes("Cơ động") || char.job.includes("Công an") || char.job.includes("CQCSĐT");
  if (isPolice) {
    if (!char.militaryRank || char.militaryRank === "Học viên") {
      char.militaryRank = "Thiếu úy";
      char.job = "Thiếu úy Công an tập sự";
      char.policeProgress = 0;
      char.policeLevel = 1;
      addLog("Quyết định phong quân hàm: Bạn chính thức nhận quân hàm Thiếu úy Công an nhân dân Việt Nam.", 'ACHIEVEMENT');
      EffectEngine.triggerConfetti();
    } else {
      let inc = Math.round((char.stats.health * 0.06) + (char.stats.integrity * 0.1) + (char.stats.intellect * 0.06));
      char.policeProgress = Math.min(100, char.policeProgress + inc);
      
      let ranks = ["Học viên", "Thiếu úy", "Trung úy", "Đại úy", "Thiếu tá", "Trung tá", "Thượng tá", "Đại tá"];
      let idx = ranks.indexOf(char.militaryRank);
      
      if (char.policeProgress >= 100 && idx !== -1 && idx < ranks.length - 1) {
        char.policeProgress = 0;
        char.policeLevel++;
        char.militaryRank = ranks[idx + 1];
        char.job = `${char.militaryRank} Công an tỉnh`;
        char.stats.prestige = Math.min(100, char.stats.prestige + 15);
        addLog(`THĂNG QUÂN HÀM VÌ THÀNH TÍCH PHÁ ÁN: Thăng cấp lên ${char.militaryRank}!`, 'ACHIEVEMENT');
        EffectEngine.triggerConfetti();
      }
    }

    if (Math.random() < 0.08 && !state.activeEvent) {
      state.activeEvent = {
        title: "PHÁ CHUYÊN ÁN MA TÚY KHỦNG VÙNG BIÊN GIỚI",
        tag: "danger",
        desc: `Ban chuyên án huy động lực lượng bao vây tụ điểm vận chuyển ma túy có vũ khí nóng tại cửa khẩu biên giới. Bạn được đề xuất đi đầu nhóm phản kích đột kích.`,
        options: [
          {
            text: "Xung phong đi đầu nhóm đặc nhiệm đột kích (Cộng 50 điểm thành tích phá án, 50% trúng đạn hy sinh)",
            action: () => {
              if (Math.random() < 0.5) {
                char.policeProgress = Math.min(100, char.policeProgress + 50);
                char.stats.prestige = Math.min(100, char.stats.prestige + 30);
                addLog(`ĐẠI CHIẾN CÔNG VANG DỘI! Phá chuyên án ma túy thành công, nhận bằng khen của Bộ và cộng 50 điểm thành tích phá án!`, 'ACHIEVEMENT');
                EffectEngine.triggerConfetti();
              } else {
                triggerDeath("Hy sinh anh dũng trong khi làm nhiệm vụ truy quét tội phạm biên giới bảo vệ Tổ quốc.");
              }
            }
          },
          {
            text: "Đảm nhận bọc lót chiến thuật phía sau bảo đảm an toàn tính mạng",
            action: () => {
              char.stats.integrity = Math.max(5, char.stats.integrity - 10);
              addLog("Chuyên án phá thành công, bạn an toàn nhưng không có thành tích nổi bật xuất sắc.");
            }
          }
        ]
      };
      renderEventCard();
      updateUI();
      return;
    }
  }

  // 7. VẬN HÀNH DANH SÁCH NHIỀU CÔNG TY CON (COMPANIES ARRAY LOOP)
  if (char.companies && char.companies.length > 0) {
    for (let cIdx = char.companies.length - 1; cIdx >= 0; cIdx--) {
      let co = char.companies[cIdx];
      
      let staffCost = (co.developers * 40000000) + (co.marketers * 30000000) + (co.support * 25000000);
      
      let serverFeePerUser = 500;
      if (co.product === 'Mạng xã hội B2C') serverFeePerUser = 1000;
      else if (co.product === 'SaaS B2B') serverFeePerUser = 200;
      let serverCost = Math.round(co.users * serverFeePerUser);
      
      let totalOpCost = staffCost + serverCost;
      
      let revenue = 0;
      if (co.product === 'SaaS B2B') {
        revenue = Math.round(co.users * (co.quality / 100) * 5000);
      } else if (co.product === 'Mạng xã hội B2C') {
        revenue = Math.round(co.users * (co.quality / 100) * 800);
      } else if (co.product === 'Thương mại điện tử') {
        revenue = Math.round(co.users * (co.quality / 100) * 15000);
      } else if (co.product === 'FinTech AI') {
        revenue = Math.round(co.users * (co.quality / 100) * 30000);
      }
      
      let netProfit = revenue - totalOpCost;
      co.lastYearProfit = netProfit;
      
      let supportRatio = co.support > 0 ? (co.users / co.support) : co.users;
      let churnRate = 0.05;
      if ((co.product === 'Thương mại điện tử' || co.product === 'FinTech AI') && supportRatio > 40000) {
        churnRate = 0.25;
        co.quality = Math.max(10, co.quality - 8);
      }
      co.users = Math.max(1000, Math.round(co.users * (1 - churnRate)));
      
      if (co.ipoed) {
        if (netProfit > 0) {
          let retained = Math.round(netProfit * 0.5);
          co.cashReserve += retained;
          let payout = netProfit - retained;
          let playerDividend = Math.round(payout * (co.ownershipPercent / 100));
          char.cash += playerDividend;
          addLog(`Cổ tức từ ${co.name} (${co.ownershipPercent}% sở hữu): +${formatNumber(playerDividend)} đ.`, 'POSITIVE');
          EffectEngine.triggerCoinRain();
        } else {
          co.cashReserve += netProfit;
        }
      } else {
        co.cashReserve += netProfit;
      }

      addLog(`Tài chính ${co.name}: DT: ${formatNumber(revenue)}đ | CP: ${formatNumber(totalOpCost)}đ | LN ròng: ${netProfit >= 0 ? "+" : ""}${formatNumber(netProfit)} đ.`, netProfit >= 0 ? 'POSITIVE' : 'NEGATIVE');

      if (co.cashReserve < 0) {
        let needed = Math.abs(co.cashReserve);
        let save = confirm(`Quỹ ${co.name} bị âm ${formatNumber(needed)} đ và sắp phá sản. Bạn có muốn bơm tiền túi để cứu vớt?`);
        if (save && char.cash >= needed) {
          char.cash -= needed;
          co.cashReserve = 0;
          addLog(`Bạn bơm ${formatNumber(needed)} đ cứu vớt công ty con ${co.name}.`, 'POSITIVE');
        } else {
          char.companies.splice(cIdx, 1);
          char.stats.happiness = Math.max(5, char.stats.happiness - 15);
          addLog(`Công ty con ${co.name} cạn tiền mặt giải thể phá sản.`, 'NEGATIVE');
        }
      } else {
        co.valuation = Math.round((co.users * serverFeePerUser * 2) + (co.quality * 3000000) + co.cashReserve);
        if (co.product === 'FinTech AI') co.valuation = Math.round(co.valuation * 1.5);
        else if (co.product === 'SaaS B2B') co.valuation = Math.round(co.valuation * 1.3);
      }

      // Rủi ro FinTech NHNN cho từng công ty FinTech
      if (char.companies[cIdx] && co.product === 'FinTech AI' && Math.random() < 0.15) {
        let penalty = 120000000;
        alert(`THANH TRA NHÀ NƯỚC!\nCông ty FinTech ${co.name} bị phạt hành chính ${formatNumber(penalty)} đ vì thiếu giấy phép.`);
        co.cashReserve -= penalty;
        co.valuation = Math.round(co.valuation * 0.8);
        if (co.cashReserve < 0) {
          let needed = Math.abs(co.cashReserve);
          if (char.cash >= needed) {
            char.cash -= needed;
            co.cashReserve = 0;
            addLog(`Bạn nộp phạt ${formatNumber(penalty)} đ cứu ${co.name}.`, 'NEGATIVE');
          } else {
            char.companies.splice(cIdx, 1);
            addLog(`FinTech ${co.name} bị thu hồi giấy phép đóng cửa.`, 'NEGATIVE');
          }
        } else {
          addLog(`FinTech ${co.name} nộp phạt ${formatNumber(penalty)} đ từ quỹ công ty.`, 'NEGATIVE');
        }
      }

      // Đề nghị Mua đứt (Buyout)
      if (char.companies[cIdx] && co.valuation > 2000000000 && co.quality > 70 && Math.random() < 0.15 && !state.activeEvent) {
        let buyoutPrice = Math.round(co.valuation * (co.ownershipPercent / 100) * 0.95);
        state.activeEvent = {
          title: `ĐỀ NGHỊ MUA LẠI ${co.name.toUpperCase()}`,
          tag: "career",
          desc: `Tập đoàn đối tác gửi đề xuất mua lại toàn bộ cổ phần ${co.name} của bạn với mức giá ${formatNumber(buyoutPrice)} đ tiền mặt. Bạn muốn đồng ý?`,
          options: [
            {
              text: "Đồng ý bán đứt công ty con lấy tiền mặt bỏ túi riêng",
              action: () => {
                char.cash += buyoutPrice;
                char.stats.happiness = Math.min(100, char.stats.happiness + 20);
                char.stats.prestige = Math.min(100, char.stats.prestige + 25);
                addLog(`EXIT ĐẠI THÀNH CÔNG! Bán đứt ${co.name} nhận tiền mặt ${formatNumber(buyoutPrice)} đ.`, 'ACHIEVEMENT');
                EffectEngine.triggerConfetti();
                EffectEngine.triggerCoinRain();
                char.companies.splice(cIdx, 1);
              }
            },
            {
              text: "Từ chối đề nghị sáp nhập",
              action: () => {
                addLog("Quyết tâm giữ lại đứa con cưng tự mình phát triển.");
              }
            }
          ]
        };
        renderEventCard();
        updateUI();
        return;
      }
    }
  }

  // 8. Khấu trừ phí bảo dưỡng xe cộ
  let maintenanceFee = 0;
  if (state.assets.vehicles) {
    state.assets.vehicles.forEach(v => {
      maintenanceFee += v.maintenance;
    });
  }
  if (maintenanceFee > 0) {
    char.cash -= maintenanceFee;
    addLog(`Đóng phí bảo dưỡng vận hành phương tiện xe cộ định kỳ: -${formatNumber(maintenanceFee)} đ.`, 'NEGATIVE');
    if (char.cash < 0) {
      processForeclosure();
    }
  }

  // 9. Khấu trừ thuế hàng năm & kiểm toán trốn thuế
  let salaryIncome = typeof getMonthlySalary === 'function' ? getMonthlySalary() * 12 : 0;

  let rentalIncome = state.assets.realEstate.reduce((acc, curr) => acc + curr.rent, 0);
  let totalAnnualIncome = salaryIncome + rentalIncome;
  let baseTax = Math.round(totalAnnualIncome * 0.15);
  
  // Nhận lương hàng năm (12 tháng) và tiền cho thuê nhà, phụ cấp Đảng viên
  let partyBonus = 0;
  if (char.cadreRecord && char.cadreRecord.partyMember) {
    if (char.cadreRecord.partyTitle === "Đảng viên dự bị") partyBonus = 2000000 * 12;
    else if (char.cadreRecord.partyTitle === "Đảng viên chính thức") partyBonus = 5000000 * 12;
    else if (char.cadreRecord.partyTitle && char.cadreRecord.partyTitle.includes("Bí thư")) partyBonus = 15000000 * 12;
    else partyBonus = 3000000 * 12;
  }
  let netSalaryAdded = salaryIncome + partyBonus;
  if (netSalaryAdded > 0) {
    char.cash += netSalaryAdded;
    addLog("Nhận lương và phụ cấp trách nhiệm Đảng hàng năm (12 tháng): +" + formatNumber(netSalaryAdded) + " đ.", "POSITIVE");
  }
  if (rentalIncome > 0) {
    char.cash += rentalIncome;
    addLog("Nhận doanh thu cho thuê bất động sản hàng năm: +" + formatNumber(rentalIncome) + " đ.", "POSITIVE");
  }
  
  if (state.taxMode === 'evasion') {
    state.evadedTaxAccumulated += baseTax;
    addLog(`Trốn thuế thành công ${formatNumber(baseTax)} đ trong năm qua.`, 'NEGATIVE');
    
    let auditChance = (100 - char.stats.integrity) / 200;
    if (Math.random() < Math.max(0.08, auditChance)) {
      let fine = state.evadedTaxAccumulated * 3;
      alert(`BỊ CƠ QUAN THUẾ SỜ GÁY TRỐN THUẾ!\nKê khai gian lận bị phát hiện. Số tiền phạt gấp 3 lần trốn tránh: ${formatNumber(fine)} đ.`);
      
      if (char.cash < fine) {
        char.cash = 0;
        triggerArrest("Vỡ nợ không thể thanh toán tiền phạt thuế quan sai phạm và trốn thuế hình sự.");
        return;
      } else {
        char.cash -= fine;
        char.stats.integrity = Math.max(5, char.stats.integrity - 35);
        state.evadedTaxAccumulated = 0;
        state.isTaxEvading = false;
        state.taxMode = 'full';
        let select = document.getElementById('tax-compliance-select');
        if (select) select.value = 'full';
        addLog(`Đóng phạt trốn thuế nộp ngân sách nhà nước: -${formatNumber(fine)} đ.`, 'NEGATIVE');
      }
    }
  } else if (state.taxMode === 'laundering') {
    state.evadedTaxAccumulated += baseTax;
    addLog(`Rửa tiền trốn thuế thành công ${formatNumber(baseTax)} đ trong năm qua.`, 'NEGATIVE');
    
    let auditChance = (100 - char.stats.integrity) / 100;
    if (Math.random() < Math.max(0.20, auditChance)) {
      let fine = state.evadedTaxAccumulated * 5;
      alert(`ĐƯỜNG DÂY RỬA TIỀN QUA CÔNG TY MA BỊ TRIỆT PHÁ!\nCông an Kinh tế khởi tố hình sự tội rửa tiền và trốn thuế cực kỳ nghiêm trọng. Số tiền phạt gấp 5 lần trốn tránh: ${formatNumber(fine)} đ.`);
      
      if (char.cash < fine) {
        char.cash = 0;
        triggerArrest("Bị khởi tố hình sự tội trốn thuế và rửa tiền quy mô lớn, không có khả năng nộp phạt khắc phục hậu quả.");
        return;
      } else {
        char.cash -= fine;
        char.stats.integrity = Math.max(5, char.stats.integrity - 50);
        char.stats.prestige = Math.max(5, char.stats.prestige - 40);
        state.evadedTaxAccumulated = 0;
        state.isTaxEvading = false;
        state.taxMode = 'full';
        let select = document.getElementById('tax-compliance-select');
        if (select) select.value = 'full';
        addLog(`Đóng phạt hình sự tội rửa tiền: -${formatNumber(fine)} đ.`, 'NEGATIVE');
        
        if (Math.random() < 0.5) {
          triggerArrest("Bị kết án tù giam vì tội rửa tiền và trốn thuế đặc biệt nghiêm trọng.");
          return;
        }
      }
    }
  } else {
    char.cash = Math.max(0, char.cash - baseTax);
    if (baseTax > 0) {
      addLog(`Tự động đóng thuế thu nhập cá nhân định kỳ hàng năm: -${formatNumber(baseTax)} đ.`);
    }
    // Đóng thuế đầy đủ nhận +10% Uy tín, +10% Liêm chính hàng năm.
    char.stats.integrity = Math.min(100, char.stats.integrity + 10);
    char.stats.prestige = Math.min(100, char.stats.prestige + 10);
  }

  // 10. Trả nợ ngân hàng
  char.loans.forEach(loan => {
    loan.paymentYears--;
    char.cash -= loan.annualPayment;
    addLog(`Đóng tiền định kỳ khoản vay ngân hàng: -${formatNumber(loan.annualPayment)} đ.`);
    
    if (char.cash < 0) {
      processForeclosure();
    }
  });
  char.loans = char.loans.filter(l => l.paymentYears > 0);

  // 10.5. Cập nhật con cái & dòng họ hàng năm
  if (typeof processChildrenAnnualUpdates === 'function') {
    processChildrenAnnualUpdates(char);
  }
  if (typeof processSocialMediaAnnualRevenue === 'function') {
    processSocialMediaAnnualRevenue(char);
  }
  if (state.family.extended) {
    let ext = state.family.extended;
    if (ext.paternalGrandfather && ext.paternalGrandfather.alive) {
      ext.paternalGrandfather.age++;
      if (ext.paternalGrandfather.age >= 95 && Math.random() < 0.25) ext.paternalGrandfather.alive = false;
    }
    if (ext.paternalGrandmother && ext.paternalGrandmother.alive) {
      ext.paternalGrandmother.age++;
      if (ext.paternalGrandmother.age >= 95 && Math.random() < 0.25) ext.paternalGrandmother.alive = false;
    }
    if (ext.maternalGrandfather && ext.maternalGrandfather.alive) {
      ext.maternalGrandfather.age++;
      if (ext.maternalGrandfather.age >= 95 && Math.random() < 0.25) ext.maternalGrandfather.alive = false;
    }
    if (ext.maternalGrandmother && ext.maternalGrandmother.alive) {
      ext.maternalGrandmother.age++;
      if (ext.maternalGrandmother.age >= 95 && Math.random() < 0.25) ext.maternalGrandmother.alive = false;
    }
    if (ext.uncles) {
      ext.uncles.forEach(u => {
        if (u.alive) {
          u.age++;
          if (u.age >= 85 && Math.random() < 0.2) u.alive = false;
        }
      });
    }
    if (ext.aunts) {
      ext.aunts.forEach(a => {
        if (a.alive) {
          a.age++;
          if (a.age >= 85 && Math.random() < 0.2) a.alive = false;
        }
      });
    }
    if (ext.cousins) {
      ext.cousins.forEach(c => {
        if (c.alive) {
          c.age++;
          if (c.age >= 85 && Math.random() < 0.1) c.alive = false;
        }
      });
    }
  }

  // 11. Suy giảm sức khỏe tuổi già
  if (char.age > 45) {
    char.stats.health = Math.max(0, char.stats.health - Math.floor((char.age - 40) / 7));
  }

  // 12. Điều kiện qua đời
  if (char.stats.health <= 0) { triggerDeath("Thể trạng suy kiệt sức khỏe nghiêm trọng."); return; }
  if (char.stats.happiness <= 0) { triggerDeath("Trầm cảm kéo dài không lối thoát."); return; }
  if (char.age >= 98) { triggerDeath("Qua đời do tuổi già hưởng thọ."); return; }

  // 13. Kiểm tra xung đột đối thủ
  checkRivalsTrigger();
  let rivalActed = triggerRivalConflictEvent();
  if (rivalActed) {
    updateUI();
    return;
  }

  triggerAnnualEvent();
  updateUI();
}

function triggerDeath(reason) {
  if (typeof executeWillOnDeath === 'function') {
    executeWillOnDeath();
  }
  let takeoverBtn = document.getElementById('btn-takeover');
  if (takeoverBtn) {
    if (state.takeoverCandidate) {
      takeoverBtn.style.display = "block";
      takeoverBtn.textContent = `TIẾP QUẢN: ${state.takeoverCandidate.name} (${state.takeoverCandidate.age}t)`;
    } else {
      takeoverBtn.style.display = "none";
    }
  }
  AudioSynth.playFail();
  state.character.alive = false;
  
  document.getElementById('death-reason-badge').textContent = `Lý do: ${reason}`;
  document.getElementById('gameover-name').textContent = state.character.name;
  document.getElementById('gameover-age').textContent = `${state.character.age} tuổi`;
  document.getElementById('gameover-cash').textContent = `${formatNumber(state.character.cash)} đ`;
  document.getElementById('gameover-job').textContent = state.character.job;
  document.getElementById('gameover-education').textContent = state.character.education;
  
  let title = "Bình dân vô danh";
  if (state.character.cash > 50000000000) title = "Tỷ phú tài phiệt đất đai Việt Nam";
  else if (state.character.job.includes("Google") || state.character.job.includes("Meta") || state.character.job.includes("CTO") || state.character.job.includes("Tập đoàn")) title = "Ngôi sao tài phiệt lừng lẫy";
  else if (state.character.job.includes("CQCSĐT") || state.character.job.includes("Chánh án") || state.character.job.includes("Bí thư") || state.character.job.includes("Công an") || state.character.job.includes("Chủ tịch")) title = "Chính khách cao cấp quyền quý";
  else if (state.character.jail) title = "Lao lý sa ngã";
  
  document.getElementById('gameover-achievements').textContent = title;

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('gameover-screen').classList.add('active');
}

function triggerArrest(reason) {
  AudioSynth.playFail();
  state.character.jail = true;
  state.character.job = "Tù nhân cải tạo";
  addLog(`Cục Cảnh sát điều tra bắt giữ: ${reason}`, 'NEGATIVE');
  alert(`BẠN ĐÃ BỊ TUYÊN BÁN TÙ GIAM!\n${reason}`);
  triggerDeath(reason);
}

function restartGame() {
  showStartScreen();
}

function closePopup(id) {
  AudioSynth.playClick();
  document.getElementById(id).classList.remove('active');
}

function closeAllPopups() {
  document.querySelectorAll('.popup-overlay').forEach(p => p.classList.remove('active'));
}

/* ==========================================
   TÀI XỈU MINI-GAME
   ========================================== */
function openTaiXiuMiniGame() {
  if (!state.character.alive) return;
  document.getElementById('popup-taixiu').classList.add('active');
  state.activeTaiXiuSide = null;
  document.getElementById('btn-tx-tai').classList.remove('selected');
  document.getElementById('btn-tx-xiu').classList.remove('selected');
  document.getElementById('taixiu-result-text').textContent = "Chọn cửa cược để bắt đầu!";
}

function selectTaiXiuSide(side) {
  AudioSynth.playClick();
  state.activeTaiXiuSide = side;
  document.getElementById('btn-tx-tai').classList.toggle('selected', side === 'TÀI');
  document.getElementById('btn-tx-xiu').classList.toggle('selected', side === 'XỈU');
  document.getElementById('taixiu-result-text').textContent = `Đã chọn: ${side}`;
}

function setTaiXiuBetQuick(val) {
  AudioSynth.playClick();
  let input = document.getElementById('taixiu-bet-amount');
  if (val === 'max') {
    input.value = Math.max(100000, state.character.cash);
  } else {
    input.value = val;
  }
}

function rollTaiXiu() {
  let bet = parseInt(document.getElementById('taixiu-bet-amount').value);
  if (!state.activeTaiXiuSide) {
    alert("Vui lòng chọn cửa cược TÀI hoặc XỈU!");
    return;
  }
  if (isNaN(bet) || bet <= 0) {
    alert("Vui lòng nhập tiền cược hợp lệ!");
    return;
  }
  if (state.character.cash < bet) {
    alert("Bạn không đủ tiền đặt cược mức này!");
    return;
  }

  AudioSynth.playClick();
  let d1 = document.getElementById('dice1');
  let d2 = document.getElementById('dice2');
  let d3 = document.getElementById('dice3');
  
  d1.classList.add('rolling');
  d2.classList.add('rolling');
  d3.classList.add('rolling');
  
  setTimeout(() => {
    d1.classList.remove('rolling');
    d2.classList.remove('rolling');
    d3.classList.remove('rolling');
    
    let v1 = Math.floor(Math.random() * 6) + 1;
    let v2 = Math.floor(Math.random() * 6) + 1;
    let v3 = Math.floor(Math.random() * 6) + 1;
    
    d1.textContent = v1;
    d2.textContent = v2;
    d3.textContent = v3;
    
    let sum = v1 + v2 + v3;
    let resultType = (sum >= 11 && sum <= 17) ? 'TÀI' : 'XỈU';
    
    if (state.activeTaiXiuSide === resultType) {
      AudioSynth.playSuccess();
      EffectEngine.triggerCoinRain();
      state.character.cash += bet;
      document.getElementById('taixiu-result-text').textContent = `Thắng cược! +${formatNumber(bet)} đ.`;
      document.getElementById('taixiu-result-text').style.color = "var(--color-happiness)";
      addLog(`Lắc Tài Xỉu online thắng cửa ${resultType}: +${formatNumber(bet)} đ.`, 'POSITIVE');
    } else {
      AudioSynth.playFail();
      state.character.cash -= bet;
      document.getElementById('taixiu-result-text').textContent = `Thua cược! -${formatNumber(bet)} đ.`;
      document.getElementById('taixiu-result-text').style.color = "var(--color-health)";
      addLog(`Lắc Tài Xỉu online thua cửa ${resultType}: -${formatNumber(bet)} đ.`, 'NEGATIVE');
      
      if (state.character.cash < 0) {
        let debt = Math.abs(state.character.cash) + 50000000;
        state.character.cash = 0;
        state.character.stats.happiness = Math.max(5, state.character.stats.happiness - 20);
        state.character.stats.health = Math.max(5, state.character.stats.health - 15);
        addLog(`Nợ giang hồ! Do cháy túi cờ bạc, bạn bị giang hồ ép nợ nóng ${formatNumber(debt)} đ lãi cắt cổ.`, 'NEGATIVE');
        alert("Cháy túi cờ bạc! Đàn em giang hồ kéo tới ép bạn ký nhận nợ nóng vay tín dụng đen.");
      }
    }
    updateUI();
  }, 700);
}
/* ==========================================
   DYNAMIC ACTIVITIES & ACCORDION SYSTEM
   ========================================== */
const ACTIVITIES_DATABASE = {
  vehicles: {
    title: "🚗 Phương tiện & Gara",
    color: "#34d399",
    items: [
      {
        name: "Rửa xe bọt tuyết",
        cost: 100000,
        minAge: 16,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 2);
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 1);
          return "Bạn mang chiếc xe đi rửa bọt tuyết sạch bóng loáng như mới.";
        }
      },
      {
        name: "Đổ xăng / Sạc điện đầy bình",
        cost: 300000,
        minAge: 16,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 2);
          return "Nạp đầy năng lượng cho chiếc xe cưng sẵn sàng vi vu mọi cung đường.";
        }
      },
      {
        name: "Thay nhớt & Bảo dưỡng động cơ",
        cost: 1200000,
        minAge: 16,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.health = Math.min(100, state.character.stats.health + 1);
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 3);
          return "Động cơ xe êm ái hơn hẳn sau khi được thay nhớt và bảo dưỡng định kỳ.";
        }
      },
      {
        name: "Đăng kiểm định kỳ phương tiện",
        cost: 2000000,
        minAge: 18,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.integrity = Math.min(100, state.character.stats.integrity + 5);
          return "Hoàn tất thủ tục đăng kiểm xe đúng pháp luật, an tâm lưu hành trên đường.";
        }
      },
      {
        name: "Mua bảo hiểm bắt buộc & tự nguyện",
        cost: 4500000,
        minAge: 18,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 5);
          return "Mua gói bảo hiểm xe toàn diện, hạn chế rủi ro đền bù khi xảy ra va chạm.";
        }
      },
      {
        name: "Độ Bodykit thể thao hầm hố",
        cost: 45000000,
        minAge: 18,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 12);
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 8);
          return "Lên đời bộ Bodykit cực ngầu, thu hút mọi ánh nhìn khi xuống phố.";
        }
      },
      {
        name: "Dán phim cách nhiệt & PPF chống xước",
        cost: 25000000,
        minAge: 18,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 8);
          return "Dán lớp PPF bảo vệ sơn xe bóng bẩy, tránh trầy xước từ đá dăm lề đường.";
        }
      },
      {
        name: "Đổi mâm đúc & Thay lốp thể thao VIP",
        cost: 35000000,
        minAge: 18,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 10);
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 4);
          return "Thay thế bộ mâm đúc hợp kim siêu nhẹ và lốp hiệu năng cao đi cực bám đường.";
        }
      },
      {
        name: "Sơn đổi màu xe cá tính độc lạ",
        cost: 18000000,
        minAge: 18,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 6);
          return "Khoác lên chiếc xe màu áo mới nổi bật và cá tính.";
        }
      },
      {
        name: "Thuê tài xế riêng chuyên nghiệp",
        cost: 15000000,
        minAge: 18,
        req: () => state.assets.vehicles.length > 0,
        reqDesc: "Cần sở hữu xe",
        effect: () => {
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 15);
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 8);
          return "Thuê tài xế riêng lái xe, bạn chỉ việc ngồi ghế sau xử lý công việc chuẩn phong cách chủ tịch.";
        }
      }
    ]
  },
  investments: {
    title: "💰 Đầu tư & Tài sản",
    color: "#f59e0b",
    items: [
      {
        name: "Mua 1 lượng Vàng SJC",
        cost: () => state.nationalStats.goldPrice,
        costLabel: () => `${formatNumber(state.nationalStats.goldPrice)} đ`,
        minAge: 18,
        req: () => true,
        effect: () => {
          state.assets.gold = (state.assets.gold || 0) + 1;
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 1);
          return "Mua thành công 1 lượng vàng SJC tích trữ tài sản an toàn.";
        }
      },
      {
        name: "Bán 1 lượng Vàng SJC",
        cost: 0,
        costLabel: () => `Nhận +${formatNumber(Math.round(state.nationalStats.goldPrice * 0.98))} đ`,
        minAge: 18,
        req: () => (state.assets.gold || 0) >= 1,
        reqDesc: "Cần có Vàng",
        effect: () => {
          state.assets.gold -= 1;
          let revenue = Math.round(state.nationalStats.goldPrice * 0.98);
          state.character.cash += revenue;
          return `Đã bán 1 lượng vàng SJC thu về ${formatNumber(revenue)} đ tiền mặt.`;
        }
      },
      {
        name: "Mua ngoại tệ 1.000 USD",
        cost: () => state.nationalStats.usdPrice * 1000,
        costLabel: () => `${formatNumber(state.nationalStats.usdPrice * 1000)} đ`,
        minAge: 18,
        req: () => true,
        effect: () => {
          state.assets.usd = (state.assets.usd || 0) + 1000;
          return "Đã quy đổi tiền mặt sang $1.000 USD cất trữ tủ sắt gia đình.";
        }
      },
      {
        name: "Bán ngoại tệ 1.000 USD",
        cost: 0,
        costLabel: () => `Nhận +${formatNumber(Math.round(state.nationalStats.usdPrice * 990))} đ`,
        minAge: 18,
        req: () => (state.assets.usd || 0) >= 1000,
        reqDesc: "Cần có $1000",
        effect: () => {
          state.assets.usd -= 1000;
          let revenue = Math.round(state.nationalStats.usdPrice * 990);
          state.character.cash += revenue;
          return `Đã quy đổi $1.000 USD thu hồi ${formatNumber(revenue)} đ tiền mặt.`;
        }
      },
      {
        name: "Mua Trái phiếu Chính phủ Việt Nam",
        cost: 20000000,
        minAge: 18,
        req: () => true,
        effect: () => {
          state.assets.bonds = state.assets.bonds || [];
          state.assets.bonds.push({ id: Date.now(), type: 'Chính phủ', principal: 20000000, rate: 0.065, yearsLeft: 3 });
          state.character.stats.integrity = Math.min(100, state.character.stats.integrity + 4);
          return "Đầu tư 20 triệu đồng vào Trái phiếu Chính phủ kiến thiết đất nước, lãi suất 6.5%/năm.";
        }
      },
      {
        name: "Mua Chứng chỉ Quỹ mở / ETF VN30",
        cost: 15000000,
        minAge: 18,
        req: () => true,
        effect: () => {
          state.assets.funds = state.assets.funds || [];
          state.assets.funds.push({ id: Date.now(), principal: 15000000, buyIndex: state.nationalStats.vnIndex });
          return "Gửi 15 triệu đồng vào Quỹ mở ETF VN30 bám đuổi biến động chỉ số chứng khoán HoSE.";
        }
      }
    ]
  },
  social: {
    title: "📱 Mạng xã hội",
    color: "#60a5fa",
    items: [
      {
        name: "Đăng ảnh đi chơi check-in sang chảnh",
        cost: 0,
        minAge: 12,
        req: () => true,
        effect: () => {
          let gained = 50 + Math.floor(Math.random() * 450);
          state.character.socialMedia.facebook.followers += gained;
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 1);
          return `Bạn đăng chùm ảnh đi chơi, nhận về cơn mưa tim và +${gained} người theo dõi mới!`;
        }
      },
      {
        name: "Đăng video múa quạt / bắt trend ngắn",
        cost: 0,
        minAge: 12,
        req: () => true,
        effect: () => {
          let gained = 150 + Math.floor(Math.random() * 850);
          state.character.socialMedia.tiktok.followers += gained;
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 2);
          return `Video ngắn bắt trend lên xu hướng, thu hoạch +${gained} người theo dõi trên TikTok!`;
        }
      },
      {
        name: "Livestream trò chuyện giải đáp tâm sự",
        cost: 0,
        minAge: 14,
        req: () => true,
        effect: () => {
          let gained = 500 + Math.floor(Math.random() * 2500);
          state.character.socialMedia.facebook.followers += gained;
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 2);
          state.character.stats.health = Math.max(5, state.character.stats.health - 3);
          return `Livestream cật lực 2 giờ nói liên tục, thu hút đông đảo người xem và +${gained} followers.`;
        }
      },
      {
        name: "Mở đợt Giveaway tặng quà tri ân",
        cost: 6000000,
        minAge: 14,
        req: () => true,
        effect: () => {
          let gained = 5000 + Math.floor(Math.random() * 15000);
          for (let platform in state.character.socialMedia) {
            state.character.socialMedia[platform].followers += Math.round(gained / 4);
          }
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 6);
          return `Chi 6 Triệu VNĐ làm mini-game tặng quà thu hút bão share và +${gained} followers khắp các nền tảng.`;
        }
      },
      {
        name: "Chạy chiến dịch quảng cáo trang cá nhân",
        cost: 12000000,
        minAge: 16,
        req: () => true,
        effect: () => {
          let gained = 15000 + Math.floor(Math.random() * 35000);
          for (let platform in state.character.socialMedia) {
            state.character.socialMedia[platform].followers += Math.round(gained / 4);
          }
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 8);
          return `Setup chiến dịch chạy quảng cáo Facebook/Tiktok ads, tiếp cận hàng vạn người và +${gained} followers.`;
        }
      },
      {
        name: "Mua tích xanh xác minh tài khoản VIP",
        cost: 20000000,
        minAge: 18,
        req: () => true,
        effect: () => {
          for (let platform in state.character.socialMedia) {
            state.character.socialMedia[platform].followers += 80000;
          }
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 15);
          return "Đăng ký gói tích xanh chính chủ Meta/TikTok VIP. Uy tín tăng vọt, nhận tích xanh quyền lực bên cạnh họ tên.";
        }
      }
    ]
  },
  health: {
    title: "🏥 Sức khỏe & Thẩm mỹ",
    color: "#ec4899",
    items: [
      {
        name: "Khám sức khỏe tổng quát định kỳ",
        cost: 3000000,
        minAge: 1,
        req: () => true,
        effect: () => {
          state.character.stats.health = Math.min(100, state.character.stats.health + 15);
          return "Đi bệnh viện khám tổng quát, bác sĩ tư vấn chế độ dinh dưỡng sinh hoạt khoa học lý tưởng.";
        }
      },
      {
        name: "Tiêm vaccine phòng dịch bệnh",
        cost: 1500000,
        minAge: 1,
        req: () => true,
        effect: () => {
          state.character.stats.health = Math.min(100, state.character.stats.health + 8);
          return "Tiêm đầy đủ mũi vaccine phòng bệnh truyền nhiễm, gia tăng đề kháng đáng kể.";
        }
      },
      {
        name: "Mua Vitamin & Thực phẩm chức năng bổ sung",
        cost: 800000,
        minAge: 10,
        req: () => true,
        effect: () => {
          state.character.stats.health = Math.min(100, state.character.stats.health + 5);
          return "Bổ sung viên uống tổng hợp Vitamin C, Omega-3 và kẽm tăng sức bền cơ thể.";
        }
      },
      {
        name: "Cắt tóc & Chăm sóc da chuyên sâu",
        cost: 600000,
        minAge: 10,
        req: () => true,
        effect: () => {
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 6);
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 4);
          return "Thay đổi kiểu tóc sành điệu hợp mốt và chăm sóc da mặt sáng mịn tự tin.";
        }
      },
      {
        name: "Niềng răng thẩm mỹ chuyên nghiệp",
        cost: 35000000,
        minAge: 12,
        req: () => true,
        effect: () => {
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 20);
          state.character.stats.health = Math.max(5, state.character.stats.health - 6);
          return "Trải qua 2 năm siết niềng răng ê buốt khó ăn uống, đổi lại là nụ cười rạng ngời cực phẩm.";
        }
      },
      {
        name: "Đăng ký tập Gym & Yoga với PT riêng",
        cost: 12000000,
        minAge: 15,
        req: () => true,
        effect: () => {
          state.character.stats.health = Math.min(100, state.character.stats.health + 12);
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 8);
          return "Mua thẻ tập gym/yoga trọn gói có PT riêng chỉnh sửa form dáng, cơ bắp săn chắc rõ rệt.";
        }
      }
    ]
  },
  shopping: {
    title: "🛍 Mua sắm đồ hiệu",
    color: "#f43f5e",
    items: [
      {
        name: "Mua điện thoại iPhone Pro Max mới nhất",
        cost: 38000000,
        minAge: 12,
        req: () => true,
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 15);
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 3);
          return "Đập hộp siêu phẩm iPhone phiên bản cao cấp nhất khẳng định độ chịu chơi.";
        }
      },
      {
        name: "Mua Laptop thiết kế văn phòng siêu mỏng",
        cost: 26000000,
        minAge: 12,
        req: () => true,
        effect: () => {
          state.character.stats.intellect = Math.min(100, state.character.stats.intellect + 8);
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 5);
          return "Tậu máy tính xách tay thế hệ mới phục vụ đắc lực cho công việc và học tập.";
        }
      },
      {
        name: "Sắm dàn PC Gaming tản nhiệt nước khủng",
        cost: 55000000,
        minAge: 14,
        req: () => true,
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 25);
          return "Dựng cỗ máy chiến game hầm hố tản nhiệt nước mát mẻ, cân mọi tựa game cấu hình nặng.";
        }
      },
      {
        name: "Mua kính mát thời trang & nước hoa cao cấp",
        cost: 6000000,
        minAge: 16,
        req: () => true,
        effect: () => {
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 10);
          return "Bộ đôi kính Gentle Monster và nước hoa Chanel lưu giữ hương thơm lịch lãm cuốn hút.";
        }
      },
      {
        name: "May đo bộ vest suit đại gia đẳng cấp",
        cost: 16000000,
        minAge: 18,
        req: () => true,
        effect: () => {
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 12);
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 8);
          return "Bộ vest suit đặt may thủ công tinh xảo, chỉnh chu tuyệt đối cho các hội nghị làm ăn VIP.";
        }
      }
    ]
  },
  banking: {
    title: "🏦 Ngân hàng & Tín dụng",
    color: "#3b82f6",
    items: [
      {
        name: "Đăng ký mở thẻ tín dụng Visa Bạch kim",
        cost: 0,
        minAge: 18,
        req: () => state.character.stats.prestige > 50,
        reqDesc: "Uy tín phải >50%",
        effect: () => {
          state.character.bankAccounts.creditLimit = 150000000;
          state.character.bankAccounts.cardType = 'Visa Platinum';
          return "Mở thẻ tín dụng Visa Platinum thành công với hạn mức 150 Triệu VNĐ chi tiêu trước trả sau.";
        }
      },
      {
        name: "Thanh toán nợ tín dụng hoàn toàn",
        cost: () => state.character.bankAccounts.creditBalance || 0,
        costLabel: () => `${formatNumber(state.character.bankAccounts.creditBalance || 0)} đ`,
        minAge: 18,
        req: () => (state.character.bankAccounts.creditBalance || 0) > 0,
        reqDesc: "Cần có nợ thẻ",
        effect: () => {
          state.character.stats.integrity = Math.min(100, state.character.stats.integrity + 8);
          state.character.bankAccounts.creditBalance = 0;
          return "Thanh toán dứt điểm dư nợ thẻ tín dụng, duy trì lịch sử tín dụng sạch đẹp.";
        }
      },
      {
        name: "Gửi tiết kiệm có kỳ hạn ngân hàng",
        cost: 50000000,
        minAge: 18,
        req: () => true,
        effect: () => {
          let bankName = "Vietcombank";
          let rate = 0.055;
          state.character.bankAccounts.savings = state.character.bankAccounts.savings || [];
          state.character.bankAccounts.savings.push({ bank: bankName, amount: 50000000, rate: rate, monthsLeft: 12 });
          return "Trích 50 Triệu VNĐ lập sổ tiết kiệm kỳ hạn 1 năm hưởng lãi suất 5.5%/năm tại ngân hàng.";
        }
      }
    ]
  },
  business: {
    title: "💼 Doanh nghiệp & Quản lý",
    color: "#8b5cf6",
    items: [
      {
        name: "Tuyển dụng thêm lập trình viên giỏi",
        cost: 30000000,
        minAge: 18,
        req: () => state.character.companies.length > 0,
        reqDesc: "Cần sở hữu công ty",
        effect: () => {
          state.character.companies.forEach(co => {
            co.developers++;
            co.quality = Math.min(100, co.quality + 5);
            co.valuation = Math.round(co.valuation + 60000000);
          });
          return "Bổ sung nguồn lực lập trình viên đẩy nhanh tiến độ hoàn thiện sản phẩm công nghệ.";
        }
      },
      {
        name: "Đẩy mạnh chiến dịch Marketing toàn quốc",
        cost: 50000000,
        minAge: 18,
        req: () => state.character.companies.length > 0,
        reqDesc: "Cần sở hữu công ty",
        effect: () => {
          state.character.companies.forEach(co => {
            co.users += 450000;
            co.valuation = Math.round(co.valuation + 100000000);
          });
          return "Phủ sóng quảng cáo sản phẩm rộng rãi thu hút thêm hơn 450k người dùng mới.";
        }
      },
      {
        name: "Bơm thêm tiền mặt cá nhân làm vốn lưu động",
        cost: 100000000,
        minAge: 18,
        req: () => state.character.companies.length > 0,
        reqDesc: "Cần sở hữu công ty",
        effect: () => {
          state.character.companies.forEach(co => {
            co.cashReserve += 100000000;
            co.valuation = Math.round(co.valuation + 100000000);
          });
          return "Bơm 100 Triệu VNĐ tiền túi gia cố thêm dòng tiền mặt cho quỹ hoạt động của công ty.";
        }
      }
    ]
  },
  travel: {
    title: "✈ Du lịch & Khám phá",
    color: "#06b6d4",
    items: [
      {
        name: "Đi phượt Sa Pa / Đà Lạt cùng nhóm bạn",
        cost: 6000000,
        minAge: 14,
        req: () => true,
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 12);
          state.character.stats.health = Math.min(100, state.character.stats.health + 5);
          return "Hành trình phượt ngắm mây luồn Sa Pa đem lại cảm giác tự do giải stress tuyệt hảo.";
        }
      },
      {
        name: "Nghỉ dưỡng resort 5 sao Nha Trang / Phú Quốc",
        cost: 25000000,
        minAge: 16,
        req: () => true,
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 22);
          state.character.stats.health = Math.min(100, state.character.stats.health + 10);
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 3);
          return "Nghỉ dưỡng bãi biển biệt lập, tận hưởng dịch vụ VIP xua tan hoàn toàn mệt mỏi.";
        }
      },
      {
        name: "Chuyến du lịch quốc tế VIP Châu Âu (Pháp, Ý)",
        cost: 120000000,
        minAge: 18,
        req: () => true,
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 38);
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 15);
          state.character.stats.health = Math.min(100, state.character.stats.health + 8);
          return "Mở rộng tầm mắt check-in tháp Eiffel Pháp, đấu trường La Mã Ý cực kỳ sang chảnh.";
        }
      }
    ]
  },
  pets: {
    title: "🐶 Thú cưng gia đình",
    color: "#eab308",
    items: [
      {
        name: "Nhận nuôi chú Cún Golden đáng yêu",
        cost: 15000000,
        minAge: 10,
        req: () => true,
        effect: () => {
          state.character.pets = state.character.pets || [];
          state.character.pets.push({ name: "Cún Golden", type: "Chó", age: 0, health: 100 });
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 15);
          return "Đón chú cún Golden lông vàng ngoan ngoãn, quấn quýt chủ về bầu bạn.";
        }
      },
      {
        name: "Mua thức ăn hạt cao cấp & đồ chơi thú cưng",
        cost: 2500000,
        minAge: 10,
        req: () => state.character.pets && state.character.pets.length > 0,
        reqDesc: "Cần nuôi thú cưng",
        effect: () => {
          state.character.pets.forEach(p => p.health = Math.min(100, p.health + 20));
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 5);
          return "Sắm đầy đủ nhà cây, xương gặm và hạt dinh dưỡng bồi bổ thú cưng mập mạp.";
        }
      },
      {
        name: "Đưa thú cưng đi tiêm phòng & Spa Spa",
        cost: 3500000,
        minAge: 12,
        req: () => state.character.pets && state.character.pets.length > 0,
        reqDesc: "Cần nuôi thú cưng",
        effect: () => {
          state.character.pets.forEach(p => p.health = 100);
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 8);
          return "Tiêm phòng dại và cắt tỉa lông tạo hình cún mèo sạch đẹp thơm tho cực đáng yêu.";
        }
      }
    ]
  },
  entertainment: {
    title: "🎮 Giải trí & Thể thao",
    color: "#a855f7",
    items: [
      {
        name: "Đăng ký gói xem phim Netflix Premium",
        cost: 2500000,
        minAge: 12,
        req: () => true,
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 8);
          return "Kích hoạt tài khoản Netflix 4K cày phim truyền hình bom tấn mỗi cuối tuần.";
        }
      },
      {
        name: "Đọc sách tinh hoa phát triển tư duy",
        cost: 300000,
        minAge: 8,
        req: () => true,
        effect: () => {
          state.character.stats.intellect = Math.min(100, state.character.stats.intellect + 8);
          state.character.stats.happiness = Math.max(5, state.character.stats.happiness - 2);
          return "Nghiền ngẫm những trang sách tinh hoa kinh tế học nâng cao tư duy nhạy bén.";
        }
      },
      {
        name: "Giao lưu bi-a Billiards cùng hội bạn bè",
        cost: 400000,
        minAge: 14,
        req: () => true,
        effect: () => {
          state.character.stats.relationships = Math.min(100, state.character.stats.relationships + 8);
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 6);
          return "Những cơ đánh bi-a kịch tính sảng khoái giao lưu vui vẻ cùng đám bạn.";
        }
      },
      {
        name: "Trải nghiệm tập chơi Pickleball trào lưu",
        cost: 2000000,
        minAge: 14,
        req: () => true,
        effect: () => {
          state.character.stats.health = Math.min(100, state.character.stats.health + 10);
          state.character.stats.appearance = Math.min(100, state.character.stats.appearance + 5);
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 6);
          return "Lên sân tập Pickleball bắt trend cực hot, rèn luyện sức bền dẻo dai linh hoạt.";
        }
      },
      {
        name: "Chơi Golf quý tộc cùng đối tác VIP",
        cost: 15000000,
        minAge: 18,
        req: () => true,
        effect: () => {
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 15);
          state.character.stats.relationships = Math.min(100, state.character.stats.relationships + 10);
          return "Ra sân golf 18 hố sang trọng giao du kết nối, nâng tầm ảnh hưởng trong giới làm ăn.";
        }
      }
    ]
  },
  admin: {
    title: "📜 Thủ tục hành chính",
    color: "#f43f5e",
    items: [
      {
        name: "Làm Căn cước công dân (CCCD) gắn chip mới",
        cost: 100000,
        minAge: 14,
        req: () => true,
        effect: () => {
          state.character.stats.integrity = Math.min(100, state.character.stats.integrity + 5);
          return "Lên công an quận hoàn thành lăn tay, chụp ảnh làm thẻ căn cước gắn chip đúng quy chuẩn.";
        }
      },
      {
        name: "Mở Hộ chiếu (Passport) phổ thông quốc tế",
        cost: 200000,
        minAge: 14,
        req: () => true,
        effect: () => {
          if (!state.character.certs.includes('passport')) {
            state.character.certs.push('passport');
          }
          return "Đăng ký cấp hộ chiếu online thành công, sẵn sàng cho những chuyến bay ra thế giới.";
        }
      },
      {
        name: "Đăng ký thành lập Doanh nghiệp tư nhân mới",
        cost: 10000000,
        minAge: 18,
        req: () => true,
        effect: () => {
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 10);
          return "Nhận giấy phép kinh doanh sở kế hoạch cấp, sẵn sàng vận hành mô hình startup lớn.";
        }
      }
    ]
  },
  family_relations: {
    title: "👪 Hoạt động Gia đình",
    color: "#10b981",
    items: [
      {
        name: "Gọi điện thoại hỏi thăm sức khỏe bố mẹ",
        cost: 0,
        minAge: 8,
        req: () => (state.family.father && state.family.father.alive) || (state.family.mother && state.family.mother.alive),
        reqDesc: "Bố mẹ cần còn sống",
        effect: () => {
          if (state.family.father && state.family.father.alive) state.family.father.relation = Math.min(100, state.family.father.relation + 12);
          if (state.family.mother && state.family.mother.alive) state.family.mother.relation = Math.min(100, state.family.mother.relation + 12);
          return "Cuộc gọi hỏi thăm chân thành thắt chặt sợi dây tình thân ấm áp.";
        }
      },
      {
        name: "Chuẩn bị quà Tết ý nghĩa biếu bố mẹ",
        cost: 5000000,
        minAge: 14,
        req: () => (state.family.father && state.family.father.alive) || (state.family.mother && state.family.mother.alive),
        reqDesc: "Bố mẹ cần còn sống",
        effect: () => {
          if (state.family.father && state.family.father.alive) state.family.father.relation = Math.min(100, state.family.father.relation + 20);
          if (state.family.mother && state.family.mother.alive) state.family.mother.relation = Math.min(100, state.family.mother.relation + 20);
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 8);
          return "Món quà Tết gói ghém tấm lòng hiếu thảo khiến bố mẹ cười tít mắt vui vẻ.";
        }
      },
      {
        name: "Tổ chức tiệc sinh nhật sum vầy gia đình",
        cost: 15000000,
        minAge: 14,
        req: () => true,
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 15);
          if (state.family.father && state.family.father.alive) state.family.father.relation = Math.min(100, state.family.father.relation + 10);
          if (state.family.mother && state.family.mother.alive) state.family.mother.relation = Math.min(100, state.family.mother.relation + 10);
          if (state.family.spouse && state.family.spouse.alive) state.family.spouse.relation = Math.min(100, state.family.spouse.relation + 10);
          return "Mọi người cùng thổi nến ăn bánh kem vui vẻ, ghi giữ kỷ niệm ấm cúng.";
        }
      }
    ]
  },
  dating_relations: {
    title: "❤️ Tình cảm & Hẹn hò",
    color: "#f43f5e",
    items: [
      {
        name: "💘 Ghé Trung tâm Mai mối & Hẹn hò",
        cost: 0,
        minAge: 18,
        req: () => state.family.spouse === null,
        reqDesc: "Yêu cầu Độc thân",
        effect: () => {
          setTimeout(() => {
            if (typeof openDatingMatchmaker === 'function') {
              openDatingMatchmaker();
            }
          }, 50);
          return "Bạn mở ứng dụng/ghé thăm Trung tâm Mai mối để tìm đối tượng hẹn hò.";
        }
      },
      {
        name: "Nhắn tin chúc buổi sáng ngọt ngào mỗi ngày",
        cost: 0,
        minAge: 16,
        req: () => state.family.spouse !== null,
        reqDesc: "Cần kết hôn/có người yêu",
        effect: () => {
          if (state.family.spouse) state.family.spouse.relation = Math.min(100, state.family.spouse.relation + 8);
          return "Hành động quan tâm nhỏ bé thắp lửa tình cảm lãng mạn mặn nồng.";
        }
      },
      {
        name: "Đưa người thương đi ăn tối lãng mạn",
        cost: 3000000,
        minAge: 18,
        req: () => state.family.spouse !== null,
        reqDesc: "Cần kết hôn/có người yêu",
        effect: () => {
          if (state.family.spouse) state.family.spouse.relation = Math.min(100, state.family.spouse.relation + 18);
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 5);
          return "Buổi tối lung linh nến hoa tại nhà hàng Âu lãng mạn nâng tầm tình cảm đôi lứa.";
        }
      },
      {
        name: "Tặng hoa hồng & quà dịp kỷ niệm đặc biệt",
        cost: 5000000,
        minAge: 18,
        req: () => state.family.spouse !== null,
        reqDesc: "Cần kết hôn/có người yêu",
        effect: () => {
          if (state.family.spouse) state.family.spouse.relation = Math.min(100, state.family.spouse.relation + 25);
          return "Bất ngờ tặng bó hồng rực rỡ và sợi dây chuyền lấp lánh khiến đối phương xúc động.";
        }
      }
    ]
  },
  house_actions: {
    title: "🏡 Nhà cửa & Tiện nghi",
    color: "#8b5cf6",
    items: [
      {
        name: "Sơn sửa sang trang trí lại nhà cửa đón Tết",
        cost: 25000000,
        minAge: 18,
        req: () => state.assets.realEstate.length > 0,
        reqDesc: "Cần sở hữu bất động sản",
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 12);
          return "Khoác áo mới sáng sủa cho ngôi nhà mang lại tài lộc vận may ngập tràn.";
        }
      },
      {
        name: "Sắm mới bộ Sofa & Tivi OLED thông minh",
        cost: 45000000,
        minAge: 18,
        req: () => state.assets.realEstate.length > 0,
        reqDesc: "Cần sở hữu bất động sản",
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 18);
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 3);
          return "Tivi siêu nét, sofa êm ái nâng tầm giải trí thư giãn thượng lưu ngay tại gia.";
        }
      },
      {
        name: "Thi công hồ cá Koi phong thủy cực đẹp",
        cost: 120000000,
        minAge: 18,
        req: () => state.assets.realEstate.length > 0,
        reqDesc: "Cần sở hữu bất động sản",
        effect: () => {
          state.character.stats.happiness = Math.min(100, state.character.stats.happiness + 28);
          state.character.stats.prestige = Math.min(100, state.character.stats.prestige + 15);
          return "Xây dựng sân vườn hồ cá chép Nhật rực rỡ sắc màu, tụ khí sinh tài lộc gia đình.";
        }
      }
    ]
  }
};

function toggleAccordion(id) {
  AudioSynth.playClick();
  state.openAccordions = state.openAccordions || [];
  let idx = state.openAccordions.indexOf(id);
  if (idx === -1) {
    state.openAccordions.push(id);
  } else {
    state.openAccordions.splice(idx, 1);
  }
  renderActivitiesPanel();
}

function renderActivitiesPanel() {
  let container = document.getElementById('activities-panel-inner');
  if (!container) return;
  container.innerHTML = "";
  
  state.openAccordions = state.openAccordions || [];

  for (let key in ACTIVITIES_DATABASE) {
    let cat = ACTIVITIES_DATABASE[key];
    let catId = `accordion-${key}`;
    let isOpen = state.openAccordions.includes(catId);
    
    let itemDiv = document.createElement('div');
    itemDiv.className = "accordion-item";
    itemDiv.style.border = "1px solid var(--border-light)";
    itemDiv.style.borderRadius = "8px";
    itemDiv.style.marginBottom = "6px";
    itemDiv.style.background = "rgba(255,255,255,0.01)";
    itemDiv.style.overflow = "hidden";
    itemDiv.style.flexShrink = "0";
    
    let header = document.createElement('div');
    header.className = "accordion-header";
    header.style.padding = "10px 12px";
    header.style.cursor = "pointer";
    header.style.fontWeight = "600";
    header.style.fontSize = "0.85rem";
    header.style.color = cat.color || "#fff";
    header.style.display = "flex";
    header.style.justifyContent = "space-between";
    header.style.alignItems = "center";
    header.style.background = "rgba(255,255,255,0.02)";
    header.onclick = () => toggleAccordion(catId);
    
    header.innerHTML = `
      <span>${cat.title}</span>
      <span>${isOpen ? '▼' : '▶'}</span>
    `;
    itemDiv.appendChild(header);
    
    if (isOpen) {
      let content = document.createElement('div');
      content.style.padding = "8px 10px";
      content.style.display = "flex";
      content.style.flexDirection = "column";
      content.style.gap = "6px";
      content.style.background = "rgba(0,0,0,0.15)";
      
      cat.items.forEach((item, actIdx) => {
        let btn = document.createElement('button');
        btn.className = "activity-btn";
        btn.style.width = "100%";
        btn.style.textAlign = "left";
        btn.style.fontSize = "0.75rem";
        btn.style.padding = "8px 10px";
        btn.style.display = "flex";
        btn.style.justifyContent = "space-between";
        btn.style.alignItems = "center";
        btn.style.border = "1px solid var(--border-light)";
        btn.style.borderRadius = "6px";
        btn.style.background = "rgba(255,255,255,0.03)";
        btn.style.color = "var(--color-text)";
        btn.style.cursor = "pointer";
        
        let costVal = typeof item.cost === 'function' ? item.cost() : item.cost;
        let costText = "";
        if (costVal > 0) costText = ` (-${formatNumber(costVal)}đ)`;
        if (typeof item.costLabel === 'function') costText = ` (${item.costLabel()})`;
        
        let isMet = true;
        let reasons = [];
        
        if (state.character.age < item.minAge) {
          isMet = false;
          reasons.push(`Cần ${item.minAge} tuổi`);
        }
        
        if (state.character.cash < costVal) {
          isMet = false;
          reasons.push("Không đủ tiền mặt");
        }
        
        if (item.req && !item.req()) {
          isMet = false;
          reasons.push(item.reqDesc || "Chưa đạt yêu cầu");
        }
        
        if (isMet) {
          btn.innerHTML = `
            <span>✨ ${item.name}${costText}</span>
            <span>➔</span>
          `;
          btn.onclick = () => performActivity(key, actIdx);
        } else {
          btn.disabled = true;
          btn.style.opacity = "0.4";
          btn.style.cursor = "not-allowed";
          btn.innerHTML = `
            <span>🔒 ${item.name}${costText}</span>
            <span style="font-size:0.65rem; color:#f87171;">(${reasons.join(', ')})</span>
          `;
        }
        content.appendChild(btn);
      });
      itemDiv.appendChild(content);
    }
    
    container.appendChild(itemDiv);
  }
}

function performActivity(catKey, idx) {
  if (!state.character.alive) return;
  let item = ACTIVITIES_DATABASE[catKey].items[idx];
  let costVal = typeof item.cost === 'function' ? item.cost() : item.cost;
  
  if (state.character.cash < costVal) {
    AudioSynth.playFail();
    alert("Bạn không đủ tiền mặt!");
    return;
  }
  
  state.character.cash -= costVal;
  AudioSynth.playClick();
  
  let msg = item.effect();
  addLog(msg, 'POSITIVE');
  updateUI();
}

/* ==========================================
   SKILLS & STUDIES SYSTEM
   ========================================== */
const SKILLS_DATABASE = [
  { id: "programming", name: "💻 Lập trình & Công nghệ", desc: "Tăng cơ hội thăng tiến ngành IT & Khởi nghiệp.", cost: 8000000 },
  { id: "english", name: "🇬🇧 Ngoại ngữ (IELTS)", desc: "Giúp du lịch nước ngoài và thăng chức quan chức.", cost: 6000000 },
  { id: "business", name: "📈 Quản trị Kinh doanh", desc: "Tăng doanh số và khả năng sinh lời của Startup.", cost: 12000000 },
  { id: "negotiation", name: "🤝 Đàm phán & Ngoại giao", desc: "Gia tăng Tình cảm và cải thiện quan hệ gia tộc.", cost: 10000000 },
  { id: "politics", name: "🏛️ Lý luận Chính trị", desc: "Gia tăng thế lực và Uy tín trong bộ máy nhà nước.", cost: 15000000 }
];

function renderSkillsTab() {
  let container = document.getElementById('skills-tab-content');
  if (!container) return;
  
  state.character.skills = state.character.skills || {};
  state.character.certs = state.character.certs || [];
  
  let skillsHtml = SKILLS_DATABASE.map(skill => {
    let lvl = state.character.skills[skill.id] || 0;
    return `
      <div style="background:rgba(255,255,255,0.02); padding:10px; border-radius:8px; border:1px solid var(--border-light); display:flex; flex-direction:column; gap:4px;">
        <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:700;">
          <span>${skill.name}</span>
          <span style="color:var(--color-intellect);">${lvl}%</span>
        </div>
        <div style="font-size:0.7rem; color:var(--color-text-muted);">${skill.desc}</div>
        <div style="background:rgba(255,255,255,0.1); height:6px; border-radius:3px; overflow:hidden; margin:4px 0;">
          <div style="width:${lvl}%; background:linear-gradient(90deg, #3b82f6, #8b5cf6); height:100%;"></div>
        </div>
        <button class="btn-mini btn-mini-buy" style="align-self:flex-end; font-size:0.7rem; padding:4px 8px; margin-top:2px;" onclick="trainSkill('${skill.id}')">
          Luyện tập (${formatNumber(skill.cost)} đ)
        </button>
      </div>
    `;
  }).join("");
  
  let certsListHtml = state.character.certs.length > 0
    ? state.character.certs.map(c => `<div style="font-size:0.75rem; color:#34d399; background:rgba(16, 185, 129, 0.1); border:1px solid rgba(16, 185, 129, 0.2); padding:6px 10px; border-radius:6px; margin-bottom:4px;">📜 ${c}</div>`).join("")
    : `<div style="font-size:0.7rem; color:var(--color-text-muted); text-align:center; padding:10px;">Chưa đạt chứng chỉ nào. Đạt cấp độ 100% kỹ năng tương ứng để nhận chứng chỉ.</div>`;

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:12px; width:100%;">
      <div class="panel-section-title" style="color:var(--color-intellect); font-size:0.95rem; font-weight:800; border-bottom:1px solid var(--border-light); padding-bottom:6px;">📚 Đào Tạo & Kỹ Năng</div>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${skillsHtml}
      </div>
      
      <div class="panel-section-title" style="color:var(--color-happiness); margin-top:8px; font-size:0.95rem; font-weight:800; border-bottom:1px solid var(--border-light); padding-bottom:6px;">📜 Chứng Chỉ Đã Đạt</div>
      <div>
        ${certsListHtml}
      </div>
    </div>
  `;
}

function trainSkill(id) {
  if (!state.character.alive) return;
  let skill = SKILLS_DATABASE.find(s => s.id === id);
  if (state.character.cash < skill.cost) {
    AudioSynth.playFail();
    alert("Bạn không đủ tiền mặt học khóa học này!");
    return;
  }
  
  state.character.skills = state.character.skills || {};
  let currentLevel = state.character.skills[id] || 0;
  if (currentLevel >= 100) {
    alert("Kỹ năng này đã đạt cấp độ tối đa (100%!)");
    return;
  }
  
  AudioSynth.playClick();
  state.character.cash -= skill.cost;
  
  let gained = 8 + Math.floor(Math.random() * 10);
  let newLevel = Math.min(100, currentLevel + gained);
  state.character.skills[id] = newLevel;
  
  state.character.stats.intellect = Math.min(100, state.character.stats.intellect + 3);
  
  let logMsg = `Đóng học phí ${formatNumber(skill.cost)} đ tham gia đào tạo ${skill.name}. Cấp độ mới: ${newLevel}%.`;
  
  if (newLevel === 100) {
    let certName = "";
    if (id === 'programming') certName = "Chứng chỉ AWS Certified Solutions Architect";
    else if (id === 'english') certName = "Chứng chỉ IELTS Academic 8.0";
    else if (id === 'business') certName = "Bằng Thạc sĩ Quản trị Kinh doanh (MBA)";
    else if (id === 'negotiation') certName = "Chứng chỉ Đàm phán Thương mại Quốc tế";
    else if (id === 'politics') certName = "Bằng Cao cấp Lý luận Chính trị - Hành chính";
    
    if (certName && !state.character.certs.includes(certName)) {
      state.character.certs.push(certName);
      logMsg += ` 🎉 Nhận chứng chỉ: ${certName}!`;
      EffectEngine.triggerConfetti();
    }
  }
  
  addLog(logMsg, 'POSITIVE');
  updateUI();
}

/* ==========================================
   SOCIAL MEDIA PANEL SYSTEM
   ========================================== */
function renderSocialMediaPanel() {
  let container = document.getElementById('social-media-panel');
  if (!container) return;
  
  let media = state.character.socialMedia;
  let totalFollowers = 0;
  for (let key in media) {
    totalFollowers += media[key].followers || 0;
  }
  
  let cardsHtml = Object.keys(media).map(key => {
    let p = media[key];
    let infoText = "";
    let btnHtml = "";
    
    if (!p.created) {
      infoText = '<span style="color:var(--color-text-muted);">Chưa lập kênh</span>';
      btnHtml = '<button class="btn-mini btn-mini-buy" style="margin:0;" onclick="openSocialManagement(\'' + key + '\')">🚀 Lập kênh</button>';
    } else {
      let tick = p.verified ? ' <span style="color:#22d3ee;">✔️</span>' : '';
      infoText = '<div style="font-size:0.7rem; color:var(--color-text-muted); margin-top:2px;">' +
        'Kênh: <strong style="color:#fff;">' + p.name + '</strong>' + tick + '<br>' +
        'Theo dõi: <strong style="color:#10b981;">' + formatNumber(p.followers) + '</strong> flws' +
        '</div>';
      btnHtml = '<button class="btn-mini" style="margin:0; background:rgba(34,211,238,0.15); color:#22d3ee; border:1px solid rgba(34,211,238,0.3);" onclick="openSocialManagement(\'' + key + '\')">⚙️ Quản lý</button>';
    }
    
    return '<div style="background:rgba(255,255,255,0.02); padding:10px; border-radius:8px; border:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center;">' +
      '<div>' +
        '<div style="font-weight:700; font-size:0.8rem; display:flex; align-items:center; gap:6px;">' +
          '<span>' + p.icon + '</span>' +
          '<span>' + p.platform + '</span>' +
        '</div>' +
        infoText +
      '</div>' +
      btnHtml +
    '</div>';
  }).join("");

  container.innerHTML = '<div style="display:flex; flex-direction:column; gap:12px; width:100%;">' +
    '<div class="panel-section-title" style="color:var(--color-relationships); font-size:0.95rem; font-weight:800; border-bottom:1px solid var(--border-light); padding-bottom:6px;">📱 Mạng Xã Hội Cá Nhân</div>' +
    '<div style="background:rgba(6, 182, 212, 0.1); border:1px solid rgba(6, 182, 212, 0.2); padding:10px; border-radius:8px; display:flex; justify-content:space-between; align-items:center;">' +
      '<span style="font-size:0.8rem; font-weight:700; color:var(--color-relationships);">Tổng Reach (Theo dõi):</span>' +
      '<strong style="font-size:0.85rem; color:#fff;">' + formatNumber(totalFollowers) + ' flws</strong>' +
    '</div>' +
    '<div style="display:flex; flex-direction:column; gap:6px; max-height:380px; overflow-y:auto; padding-right:4px;">' +
      cardsHtml +
    '</div>' +
    '<div style="font-size:0.7rem; color:var(--color-text-muted); text-align:center; padding:6px; line-height:1.3; border-top:1px dashed var(--border-light); margin-top:4px;">' +
      '💡 Nhấp <strong>Lập kênh / Quản lý</strong> trên từng nền tảng để đăng bài, mua tích xanh, nhận affiliate Shopee, chạy Ads hoặc ký hợp đồng với MCN!' +
    '</div>' +
  '</div>';
}

/* ==========================================
   ACHIEVEMENTS SYSTEM
   ========================================== */
const ACHIEVEMENTS_DATABASE = [
  { id: "ach_millionaire", title: "💰 Đại gia tiền tỷ", desc: "Tổng giá trị tài sản ròng vượt quá 1 Tỷ đồng.", check: () => calculateNetWorth() >= 1000000000 },
  { id: "ach_multimillionaire", title: "🏛️ Tài phiệt chục tỷ", desc: "Tổng giá trị tài sản ròng vượt quá 10 Tỷ đồng.", check: () => calculateNetWorth() >= 10000000000 },
  { id: "ach_politician", title: "🛡️ Trụ cột tỉnh", desc: "Bổ nhiệm chức vụ Bí thư Tỉnh ủy hoặc Chủ tịch Tỉnh cấp tỉnh.", check: () => state.character.politicsLevel >= 5 },
  { id: "ach_conglomerate", title: "🏢 Chủ tịch tập đoàn", desc: "Sở hữu một Tập đoàn đa ngành quy mô vốn hóa lớn.", check: () => state.character.companies && state.character.companies.some(co => co.isConglomerate) },
  { id: "ach_social_star", title: "👑 KOLs quốc dân", desc: "Đạt hơn 1.000.000 followers trên các nền tảng MXH.", check: () => {
    let total = 0;
    for (let platform in state.character.socialMedia) total += state.character.socialMedia[platform].followers;
    return total >= 1000000;
  }},
  { id: "ach_professor", title: "🎓 Học giả đỉnh phong", desc: "Xét duyệt thành công học hàm Phó Giáo sư / Giáo sư.", check: () => state.character.certs.includes("Học hàm Giáo sư") || state.character.certs.includes("Học hàm Phó Giáo sư") },
  { id: "ach_tax_master", title: "🕵️ Trùm trốn thuế", desc: "Từng rửa tiền hoặc trốn thuế quy mô lớn không bị phạt tù.", check: () => state.character.logs.some(l => l.text.includes("trốn thuế") || l.text.includes("rửa tiền")) && !state.character.everJailed }
];

function calculateNetWorth() {
  let net = state.character.cash;
  
  state.assets.realEstate.forEach(re => {
    net += re.price;
    if (re.isBuilt) net += re.buildCost || 0;
  });
  
  state.assets.vehicles.forEach(v => {
    net += v.price;
  });
  
  if (state.assets.luxuryItems) {
    state.assets.luxuryItems.forEach(l => {
      net += l.price;
    });
  }
  
  for (let ticker in state.assets.stocks) {
    net += state.assets.stocks[ticker].shares * state.stockPrices[ticker];
  }
  
  if (state.character.companies) {
    state.character.companies.forEach(co => {
      net += co.valuation * (co.ownershipPercent / 100);
    });
  }
  
  let totalDebt = state.character.loans ? state.character.loans.reduce((acc, curr) => acc + curr.amount, 0) : 0;
  net -= totalDebt;
  
  return net;
}

function renderAchievementsPanel() {
  let container = document.getElementById('achievements-panel');
  if (!container) return;
  
  state.character.achievements = state.character.achievements || [];
  
  let achievementsHtml = ACHIEVEMENTS_DATABASE.map(ach => {
    let isUnlocked = state.character.achievements.includes(ach.id);
    if (!isUnlocked && ach.check()) {
      state.character.achievements.push(ach.id);
      isUnlocked = true;
      addLog(`🏆 MỞ KHÓA THÀNH TỰU: ${ach.title}!`, 'ACHIEVEMENT');
      EffectEngine.triggerConfetti();
    }
    
    let color = isUnlocked ? "var(--color-integrity)" : "var(--color-text-muted)";
    let opacity = isUnlocked ? "1" : "0.5";
    let border = isUnlocked ? "1px solid rgba(245, 158, 11, 0.3)" : "1px solid var(--border-light)";
    let bg = isUnlocked ? "rgba(245, 158, 11, 0.05)" : "rgba(255,255,255,0.01)";
    
    return `
      <div style="background:${bg}; padding:10px; border-radius:8px; border:${border}; display:flex; align-items:center; gap:10px; opacity:${opacity};">
        <span style="font-size:1.5rem; color:${color};">${isUnlocked ? '🏆' : '🔒'}</span>
        <div>
          <div style="font-weight:700; font-size:0.8rem; color:${isUnlocked ? '#fff' : 'var(--color-text-muted)'};">${ach.title}</div>
          <div style="font-size:0.65rem; color:var(--color-text-muted); margin-top:2px;">${ach.desc}</div>
        </div>
      </div>
    `;
  }).join("");

  let unlockedCount = state.character.achievements.length;
  let totalCount = ACHIEVEMENTS_DATABASE.length;

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:12px; width:100%;">
      <div class="panel-section-title" style="color:var(--color-integrity); font-size:0.95rem; font-weight:800; border-bottom:1px solid var(--border-light); padding-bottom:6px;">🏆 Thành Tựu Trọn Đời (${unlockedCount}/${totalCount})</div>
      <div style="display:flex; flex-direction:column; gap:6px;">
        ${achievementsHtml}
      </div>
    </div>
  `;
}

window.onload = function() {
  showStartScreen();
  EffectEngine.init();
};

function openDatingMatchmakerModal() {
  openDatingMatchmaker();
}


/* ==========================================================================
   EXTENSION: MATCHMAKING, FAMILY SIMULATOR, WILLS, INHERITANCE & FAMILY TREE
   ========================================================================== */

function openDatingMatchmakerModal() {
  openDatingMatchmaker();
}

function initializeExtendedFamily() {
  let fatherSurname = state.family.father ? state.family.father.name.split(' ')[0] : "Nguyễn";
  let motherSurname = state.family.mother ? state.family.mother.name.split(' ')[0] : "Trần";
  
  let dadAge = state.family.father ? state.family.father.age : 40;
  let momAge = state.family.mother ? state.family.mother.age : 38;
  
  state.family.extended = {
    paternalGrandfather: {
      name: generateNameWithSurname('Nam', fatherSurname),
      age: dadAge + 25 + Math.floor(Math.random() * 5),
      role: 'Ông nội',
      alive: Math.random() < 0.35,
      relation: 70
    },
    paternalGrandmother: {
      name: generateName('Nữ'),
      age: dadAge + 22 + Math.floor(Math.random() * 5),
      role: 'Bà nội',
      alive: Math.random() < 0.40,
      relation: 75
    },
    maternalGrandfather: {
      name: generateNameWithSurname('Nam', motherSurname),
      age: momAge + 26 + Math.floor(Math.random() * 5),
      role: 'Ông ngoại',
      alive: Math.random() < 0.35,
      relation: 70
    },
    maternalGrandmother: {
      name: generateName('Nữ'),
      age: momAge + 23 + Math.floor(Math.random() * 5),
      role: 'Bà ngoại',
      alive: Math.random() < 0.40,
      relation: 75
    },
    uncles: [],
    aunts: [],
    cousins: []
  };

  // Chú / Bác bên nội
  let numPatSiblings = 1 + Math.floor(Math.random() * 2);
  for (let i = 0; i < numPatSiblings; i++) {
    let isMale = Math.random() < 0.5;
    let age = dadAge + (Math.random() < 0.5 ? -4 : 4);
    if (isMale) {
      state.family.extended.uncles.push({
        name: generateNameWithSurname('Nam', fatherSurname),
        age: age,
        role: 'Bác nội',
        job: 'Kinh doanh tự do',
        alive: true,
        relation: 65
      });
    } else {
      state.family.extended.aunts.push({
        name: generateName('Nữ'),
        age: age,
        role: 'Cô nội',
        job: 'Nhân viên văn phòng',
        alive: true,
        relation: 65
      });
    }
  }

  // Cậu / Dì bên ngoại
  let numMatSiblings = 1 + Math.floor(Math.random() * 2);
  for (let i = 0; i < numMatSiblings; i++) {
    let isMale = Math.random() < 0.5;
    let age = momAge + (Math.random() < 0.5 ? -4 : 4);
    if (isMale) {
      state.family.extended.uncles.push({
        name: generateNameWithSurname('Nam', motherSurname),
        age: age,
        role: 'Cậu ngoại',
        job: 'Công chức',
        alive: true,
        relation: 60
      });
    } else {
      state.family.extended.aunts.push({
        name: generateName('Nữ'),
        age: age,
        role: 'Dì ngoại',
        job: 'Giáo viên',
        alive: true,
        relation: 65
      });
    }
  }

  // Anh em họ
  let numCousins = 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < numCousins; i++) {
    let cGender = Math.random() < 0.5 ? 'Nam' : 'Nữ';
    let age = Math.max(2, state.character.age + Math.floor(Math.random() * 10) - 2);
    state.family.extended.cousins.push({
      name: generateName(cGender),
      gender: cGender,
      age: age,
      role: 'Anh em họ',
      job: age >= 22 ? 'Nhân viên' : 'Học sinh',
      alive: true,
      relation: 60
    });
  }
}

// ---------------------- DATING & MATCHMAKING ----------------------
let currentDatingCandidate = null;

function openDatingMatchmaker() {
  openPopup('popup-dating-matchmaker');
  let container = document.getElementById('dating-matchmaker-container');
  if (container) {
    container.innerHTML = `
      <div style="text-align:center; color:var(--color-text-muted); margin-top:80px; font-size:0.8rem;">
        <span style="font-size:3rem; display:block; margin-bottom:10px;">💘</span>
        Chọn một phương thức bên trái để tìm kiếm mảnh ghép của bạn.
      </div>
    `;
  }
}

function triggerMatchmakingSearch(mode) {
  let char = state.character;
  let cost = 0;
  let modeName = "";
  
  if (mode === 'mai_moi') { cost = 20000000; modeName = "Trung tâm mai mối"; }
  else if (mode === 'truyen_thong') { cost = 5000000; modeName = "Hẹn hò truyền thống"; }
  else if (mode === 'app') { cost = 500000; modeName = "Ứng dụng hẹn hò"; }
  else if (mode === 'du_lich') { cost = 15000000; modeName = "Du lịch kết giao"; }
  else if (mode === 'dong_nghiep') { cost = 1000000; modeName = "Đồng nghiệp giới thiệu"; }
  else if (mode === 'ban_hoc') { cost = 1000000; modeName = "Bạn học cũ"; }
  else if (mode === 'nguoi_than') { cost = 2000000; modeName = "Người thân giới thiệu"; }
  else if (mode === 'cafe') { cost = 300000; modeName = "Cà phê làm quen"; }
  else if (mode === 'su_kien') { cost = 4000000; modeName = "Sự kiện giao lưu"; }
  else if (mode === 'doi_tac') { cost = 5000000; modeName = "Gặp gỡ đối tác"; }
  else if (mode === 'mxh') { cost = 200000; modeName = "Mạng xã hội"; }
  else if (mode === 'ngau_nhien') { cost = 1000000; modeName = "Ngẫu nhiên"; }
  else if (mode === 'tim_kiem') { cost = 2000000; modeName = "Tìm kiếm đối tượng"; }
  
  if (char.cash < cost) {
    AudioSynth.playFail();
    alert("Bạn không đủ tiền mặt cho hình thức này! Cần: " + formatNumber(cost) + " đ");
    return;
  }
  
  // Generate candidate name
  let gender = char.gender === 'Nam' ? 'Nữ' : 'Nam';
  let fatherSurname = state.family.father ? state.family.father.name.split(' ')[0] : "Nguyễn";
  let candidateName = generateName(gender);
  
  if (mode === 'tim_kiem') {
    let customName = prompt("Nhập họ và tên đối tượng bạn muốn tìm kiếm (Ví dụ: Nguyễn Thị Hoa, Lê Anh Tuấn, v.v.):");
    if (customName === null) {
      return; // Cancel search, don't deduct cost
    }
    customName = customName.trim();
    if (!customName) {
      alert("Tên tìm kiếm không hợp lệ!");
      return;
    }
    candidateName = customName;
  }
  
  char.cash -= cost;
  AudioSynth.playClick();
  
  let suitorBg = {
    job: "Nhân viên văn phòng",
    parentJob: "Công chức bình dân",
    salary: 12000000,
    assets: 100000000,
    dowry: 50000000
  };
  
  if (char.stats.prestige > 70 || char.cash > 1000000000) {
    let highBg = [
      { job: "Chuyên viên Sở", parentJob: "Quan chức Tỉnh", salary: 25000000, assets: 2000000000, dowry: 500000000 },
      { job: "Chủ thương hiệu", parentJob: "Đại gia bất động sản", salary: 80000000, assets: 10000000000, dowry: 2000000000 },
      { job: "Bác sĩ trưởng khoa", parentJob: "Tri thức trung lưu", salary: 45000000, assets: 3000000000, dowry: 800000000 }
    ];
    suitorBg = highBg[Math.floor(Math.random() * highBg.length)];
  } else {
    let lowBg = [
      { job: "Lao động tự do", parentJob: "Lao động phổ thông", salary: 8000000, assets: 20000000, dowry: 10000000 },
      { job: "Giáo viên mầm non", parentJob: "Nông dân bình dân", salary: 7000000, assets: 40000000, dowry: 20000000 },
      { job: "Kế toán viên", parentJob: "Hưu trí bình dân", salary: 11000000, assets: 150000000, dowry: 40000000 }
    ];
    suitorBg = lowBg[Math.floor(Math.random() * lowBg.length)];
  }
  
  let personalities = ["Hiền lành", "Kiêu kỳ", "Thực dụng", "Nổi loạn"];
  let personality = personalities[Math.floor(Math.random() * personalities.length)];
  
  currentDatingCandidate = {
    name: candidateName,
    gender: gender,
    age: char.age + Math.floor(Math.random() * 5) - 2,
    job: suitorBg.job,
    parentJob: suitorBg.parentJob,
    salary: suitorBg.salary,
    assets: suitorBg.assets,
    dowry: suitorBg.dowry,
    relation: 40 + Math.floor(Math.random() * 15),
    personality: personality,
    iq: 70 + Math.floor(Math.random() * 25),
    eq: 70 + Math.floor(Math.random() * 25),
    health: 75 + Math.floor(Math.random() * 20),
    appearance: 65 + Math.floor(Math.random() * 30),
    isPartner: false
  };
  
  // Highlight mode button active
  document.querySelectorAll('#popup-dating-matchmaker .sidebar-tab-btn').forEach(b => b.classList.remove('active'));
  let suffix = mode;
  if (mode === 'mai_moi') suffix = 'matchmaker';
  else if (mode === 'truyen_thong') suffix = 'traditional';
  else if (mode === 'app') suffix = 'app';
  else if (mode === 'nguoi_than') suffix = 'relatives';
  else if (mode === 'dong_nghiep') suffix = 'colleague';
  else if (mode === 'ban_hoc') suffix = 'alumni';
  else if (mode === 'du_lich') suffix = 'travel';
  else if (mode === 'cafe') suffix = 'cafe';
  else if (mode === 'su_kien') suffix = 'event';
  else if (mode === 'doi_tac') suffix = 'b2b';
  else if (mode === 'mxh') suffix = 'social';
  else if (mode === 'ngau_nhien') suffix = 'random';
  else if (mode === 'tim_kiem') suffix = 'custom';
  let modeBtn = document.getElementById('dating-mode-' + suffix);
  if (modeBtn) modeBtn.classList.add('active');
  
  addLog(`Tìm kiếm đối tượng qua &quot;${modeName}&quot;: Gặp gỡ ${currentDatingCandidate.name}.`);
  renderMatchmakerUI();
  updateUI();
}

function renderMatchmakerUI() {
  let container = document.getElementById('dating-matchmaker-container');
  if (!container || !currentDatingCandidate) return;
  
  let c = currentDatingCandidate;
  let statusText = c.isPartner ? "<span style='color:#f472b6;font-weight:bold;'>Đang hẹn hò (Người yêu)</span>" : "Người quen tìm hiểu";
  
  let actionsHtml = "";
  if (!c.isPartner) {
    actionsHtml = `
      <button class="btn-primary" style="background:#3b82f6;" onclick="proposeDateAction('talk')">💬 Trò chuyện tìm hiểu (Free)</button>
      <button class="btn-primary" style="background:#ec4899;" onclick="proposeDateAction('date')">🍽️ Mời đi ăn tối lãng mạn (-3.000.000 đ)</button>
      <button class="btn-primary" style="background:#a855f7;" onclick="proposeDateAction('gift')">🎁 Tặng quà giá trị (-10.000.000 đ)</button>
      <button class="btn-primary" style="background:#ef4444; margin-top:8px;" onclick="proposeDateAction('confess')">💘 Tỏ tình kết đôi</button>
    `;
  } else {
    actionsHtml = `
      <div style="background:rgba(236,72,153,0.1); border:1px solid rgba(236,72,153,0.3); padding:10px; border-radius:8px; text-align:center; font-weight:700; color:#f472b6; margin-bottom:10px;">
        Hai bạn đang trong mối quan hệ tình cảm chính thức!
      </div>
      <button class="btn-primary" style="background:#10b981;" onclick="proposeDateAction('marry')">💍 Cầu hôn & Tổ chức đám cưới</button>
    `;
  }
  
  container.innerHTML = `
    <div style="background:rgba(255,255,255,0.02); padding:15px; border-radius:10px; border:1px solid var(--border-light); display:flex; flex-direction:column; gap:12px;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-light); padding-bottom:8px;">
        <h4 style="margin:0; font-size:1.1rem; color:#f472b6;">👩 ${c.name}</h4>
        <span style="font-size:0.75rem; background:rgba(236,72,153,0.2); color:#f472b6; padding:3px 8px; border-radius:12px; font-weight:bold;">${c.personality}</span>
      </div>
      
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:0.75rem; line-height:1.4;">
        <div>❖ Tuổi: <strong>${c.age} tuổi</strong></div>
        <div>❖ Nghề nghiệp: <strong>${c.job}</strong></div>
        <div>❖ Thu nhập: <strong>${formatNumber(c.salary)} đ/tháng</strong></div>
        <div>❖ Gia thế: <strong>${c.parentJob}</strong></div>
        <div>❖ Hồi môn hứa hẹn: <strong style="color:#10b981;">${formatNumber(c.dowry)} đ</strong></div>
        <div>❖ Trạng thái: <strong>${statusText}</strong></div>
      </div>
      
      <div style="background:rgba(255,255,255,0.01); border:1px dashed var(--border-light); padding:10px; border-radius:8px;">
        <div style="font-size:0.7rem; font-weight:bold; color:var(--color-text-muted); margin-bottom:6px;">Chỉ số đối phương:</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:0.7rem;">
          <div>🧠 Trí tuệ: ${c.iq}%</div>
          <div>😊 EQ: ${c.eq}%</div>
          <div>✨ Ngoại hình: ${c.appearance}%</div>
          <div>💞 Tình cảm: <strong style="color:#f472b6;">${c.relation}%</strong></div>
        </div>
      </div>
      
      <div style="display:flex; flex-direction:column; gap:6px; margin-top:8px;">
        ${actionsHtml}
      </div>
    </div>
  `;
}

function proposeDateAction(actionType) {
  let char = state.character;
  let c = currentDatingCandidate;
  if (!c) return;
  
  if (actionType === 'talk') {
    let roll = Math.random();
    if (roll < 0.65) {
      c.relation = Math.min(100, c.relation + 8);
      alert("Trò chuyện hợp rơ! Đối phương mỉm cười hưởng ứng câu chuyện cười của bạn. Tình cảm +8%");
    } else {
      c.relation = Math.max(0, c.relation - 5);
      alert("Nhạt nhẽo! Lỡ lời đụng trúng chủ đề kiêng kị khiến bầu không khí ngượng ngùng. Tình cảm -5%");
    }
  }
  else if (actionType === 'date') {
    if (char.cash < 3000000) { alert("Không đủ tiền mặt chiêu đãi!"); return; }
    char.cash -= 3000000;
    c.relation = Math.min(100, c.relation + 15);
    alert("Bữa tối lãng mạn! Hai người dùng bữa tối vui vẻ dưới ánh nến lãng mạn. Tình cảm +15%");
  }
  else if (actionType === 'gift') {
    if (char.cash < 10000000) { alert("Không đủ tiền mua quà!"); return; }
    char.cash -= 10000000;
    c.relation = Math.min(100, c.relation + 25);
    alert("Bất ngờ ngập tràn! Món quà tinh tế khiến đối phương vô cùng thích thú. Tình cảm +25%");
  }
  else if (actionType === 'confess') {
    let req = 65;
    if (c.personality === 'Kiêu kỳ') req = 75;
    if (c.personality === 'Thực dụng') req = 70;
    
    if (c.relation >= req) {
      c.isPartner = true;
      alert("TỎ TÌNH THÀNH CÔNG!\n\nChúc mừng! " + c.name + " đã gật đầu đồng ý trở thành người yêu của bạn.");
      addLog("Tỏ tình thành công! Chính thức hẹn hò với " + c.name + ".", "POSITIVE");
      // Add to relationship history
      if (!state.family.relationshipHistory) state.family.relationshipHistory = [];
      state.family.relationshipHistory.push({ name: c.name, age: c.age, job: c.job, dateYear: char.age });
    } else {
      c.relation = Math.max(0, c.relation - 15);
      alert("TỎ TÌNH THẤT BẠI!\n\nĐối phương cảm thấy quá vội vàng và từ chối lời tỏ tình. Tình cảm -15%");
    }
  }
  else if (actionType === 'marry') {
    // Propose ceremony options
    state.activeEvent = {
      title: "LỰA CHỌN QUY MÔ ĐÁM CƯỚI GIA TỘC",
      tag: "family",
      desc: `Hãy chọn quy mô tổ chức đám cưới của bạn với ${c.name}:`,
      options: [
        {
          text: "Đám cưới ấm cúng (Chi phí: 50 Triệu đ, Thân thiết +10, Uy tín +5)",
          action: () => buyWeddingCeremony('cozy', c)
        },
        {
          text: "Đám cưới VIP sang trọng (Chi phí: 500 Triệu đ, Thân thiết +25, Uy tín +25)",
          action: () => buyWeddingCeremony('vip', c)
        },
        {
          text: "Đám cưới Siêu Thượng Lưu Gia Tộc (Chi phí: 5 Tỷ đ, Thân thiết +50, Uy tín +75)",
          action: () => buyWeddingCeremony('super', c)
        },
        {
          text: "Hủy cầu hôn",
          action: () => {}
        }
      ]
    };
    closePopup('popup-dating-matchmaker');
    renderEventCard();
    return;
  }
  
  renderMatchmakerUI();
  updateUI();
}

function buyWeddingCeremony(type, suitor) {
  let char = state.character;
  let cost = 50000000;
  let relBonus = 10;
  let prestigeBonus = 5;
  let text = "ấm cúng";
  
  if (type === 'vip') {
    cost = 500000000; relBonus = 25; prestigeBonus = 25; text = "VIP sang trọng";
  } else if (type === 'super') {
    cost = 5000000000; relBonus = 50; prestigeBonus = 75; text = "Siêu Thượng Lưu";
  }
  
  if (char.cash < cost) {
    AudioSynth.playFail();
    alert("Không đủ tiền mặt để tổ chức lễ cưới!");
    return;
  }
  
  char.cash -= cost;
  char.cash += suitor.dowry;
  
  state.family.spouse = {
    name: suitor.name,
    gender: suitor.gender,
    age: suitor.age,
    role: 'Vợ/Chồng',
    job: suitor.job,
    parentJob: suitor.parentJob,
    salary: suitor.salary,
    assets: suitor.assets,
    relation: Math.min(100, suitor.relation + relBonus),
    loveScore: Math.min(100, suitor.relation + relBonus),
    alive: true
  };
  
  char.stats.happiness = Math.min(100, char.stats.happiness + 25);
  char.stats.prestige = Math.min(100, char.stats.prestige + prestigeBonus);
  char.stats.relationships = Math.min(100, char.stats.relationships + 15);
  
  // Power marriage buffs
  if (suitor.parentJob === "Chủ tịch Tập đoàn lớn" || suitor.parentJob === "Đại gia bất động sản") {
    if (char.job.includes("Developer") || char.job.includes("Engineer")) {
      char.job = "Giám đốc Công nghệ (CTO)";
      addLog("Nhờ gia thế thông gia nâng đỡ, bạn được bổ nhiệm làm Giám đốc Công nghệ (CTO)!", "ACHIEVEMENT");
    } else if (char.job.includes("Chuyên viên") || char.job.includes("Phòng")) {
      char.job = "Giám đốc Điều hành Chi nhánh";
      addLog("Gia tộc thông gia chuyển nhượng quyền lực thăng hàm cho bạn!", "ACHIEVEMENT");
    }
  }
  
  AudioSynth.playSuccess();
  EffectEngine.triggerConfetti();
  addLog(`Lễ cưới ${text} được tổ chức long trọng. Nhận của hồi môn cưới: +	ext{${formatNumber(suitor.dowry)}} đ.`, 'POSITIVE');
  
  currentDatingCandidate = null;
  updateUI();
}

// ---------------------- ADVANCED CHILD BIRTH & EDUCATION ----------------------
function performBirthMode(mode) {
  let char = state.character;
  let cost = 80000000;
  
  if (mode === 'natural') {
    if (!state.family.spouse) {
      alert("Bạn cần kết hôn trước khi có con tự nhiên!");
      return;
    }
    cost = 80000000;
  } else if (mode === 'ivf') {
    cost = 300000000;
  } else if (mode === 'surrogacy') {
    cost = 1500000000;
  } else if (mode === 'adoption') {
    cost = 100000000;
  }
  
  if (char.cash < cost) {
    alert("Không đủ chi phí đóng tiền! Cần: " + formatNumber(cost) + " đ");
    return;
  }
  
  char.cash -= cost;
  AudioSynth.playSuccess();
  EffectEngine.triggerConfetti();
  
  let fatherSurname = state.family.father ? state.family.father.name.split(' ')[0] : "Nguyễn";
  let childGender = Math.random() < 0.5 ? 'Nam' : 'Nữ';
  let childName = generateNameWithSurname(childGender, fatherSurname);
  
  let trait = "Bình thường";
  let iqBonus = 0, eqBonus = 0, rebBonus = 0;
  
  if (mode === 'ivf') {
    let r = Math.random();
    if (r < 0.40) trait = "Thiên tài";
    iqBonus = 15; eqBonus = 10;
  } else if (mode === 'adoption') {
    trait = "Ngoan ngoãn";
    rebBonus = -30;
  } else {
    let r = Math.random();
    if (r < 0.15) trait = "Thiên tài";
    else if (r < 0.30) trait = "Phá gia chi tử";
  }
  
  let baby = {
    name: childName,
    gender: childGender,
    age: 0,
    job: "Em bé sơ sinh",
    relation: 90,
    health: 80,
    iq: 50 + Math.floor(Math.random() * 30) + iqBonus,
    eq: 50 + Math.floor(Math.random() * 30) + eqBonus,
    talent: 30 + Math.floor(Math.random() * 40),
    rebellionScore: Math.max(0, 30 + Math.floor(Math.random() * 30) + rebBonus),
    educationLevel: "Trường công",
    schoolType: "Công lập",
    extracurriculars: [],
    isWorking: false,
    expense: 15000000,
    attribute: trait,
    allowance: "none",
    alive: true
  };
  
  state.family.children.push(baby);
  addLog(`Chào đón con chào đời bằng phương thức ${mode === 'natural' ? 'tự nhiên' : mode === 'ivf' ? 'IVF khoa học' : mode === 'surrogacy' ? 'mang thai hộ' : 'nhận con nuôi'}. Đặt tên con là ${childName}. Tố chất: ${trait}.`, 'POSITIVE');
  updateUI();
}

function processChildrenAnnualUpdates(char) {
  if (!state.family.children) return;
  
  state.family.children.forEach((child, index) => {
    if (!child.alive) return;
    
    child.age++;
    
    // Tinh toán chi phí
    let tuition = 15000000;
    if (child.schoolType === "Tư thục") tuition = 40000000;
    else if (child.schoolType === "Quốc tế") tuition = 100000000;
    
    if (child.age >= 18) {
      if (child.schoolType === "Du học") tuition = 300000000;
      else tuition = tuition * 2; // đại học gấp đôi học phí
    }
    
    let extraCosts = 0;
    child.extracurriculars = child.extracurriculars || [];
    if (child.extracurriculars.includes("piano")) extraCosts += 15000000;
    if (child.extracurriculars.includes("coding")) extraCosts += 25000000;
    if (child.extracurriculars.includes("martial")) extraCosts += 10000000;
    if (child.extracurriculars.includes("debate")) extraCosts += 12000000;
    
    let allowanceCost = 0;
    child.allowance = child.allowance || "none";
    if (child.allowance === "low") {
      allowanceCost = 5000000;
      child.relation = Math.min(100, child.relation + 2);
    } else if (child.allowance === "high") {
      allowanceCost = 20000000;
      child.relation = Math.min(100, child.relation + 8);
      child.rebellionScore = Math.min(100, child.rebellionScore + 5);
    } else {
      child.relation = Math.max(0, child.relation - 3);
      child.rebellionScore = Math.min(100, child.rebellionScore + 2);
    }
    
    let totalExpense = tuition + extraCosts + allowanceCost;
    child.expense = totalExpense;
    char.cash = Math.max(0, char.cash - totalExpense);
    
    // Tăng trưởng chỉ số dựa trên môi trường học
    child.iq = child.iq || 50;
    child.eq = child.eq || 50;
    child.health = child.health || 80;
    child.talent = child.talent || 30;
    child.rebellionScore = child.rebellionScore || 30;
    
    child.iq += 1; child.eq += 1; child.health += 1;
    
    if (child.schoolType === "Công lập") {
      child.iq += 1; child.eq += 1;
    } else if (child.schoolType === "Tư thục") {
      child.iq += 2; child.eq += 1; child.talent += 1;
    } else if (child.schoolType === "Quốc tế" || child.schoolType === "Du học") {
      child.iq += 3; child.eq += 3; child.talent += 2;
    }
    
    // Ngoại khóa bổ trợ
    if (child.extracurriculars.includes("piano")) { child.eq += 2; child.talent += 2; }
    if (child.extracurriculars.includes("coding")) { child.iq += 3; child.talent += 3; }
    if (child.extracurriculars.includes("martial")) { child.health += 4; child.rebellionScore = Math.max(0, child.rebellionScore - 4); }
    if (child.extracurriculars.includes("debate")) { child.iq += 2; child.eq += 3; }
    
    // Cap stats
    child.iq = Math.min(100, child.iq);
    child.eq = Math.min(100, child.eq);
    child.health = Math.min(100, child.health);
    child.talent = Math.min(100, child.talent);
    child.rebellionScore = Math.min(100, child.rebellionScore);
    
    // Định hướng nghề nghiệp khi đến tuổi trưởng thành
    if (child.age === 18) {
      child.job = "Sinh viên";
      addLog(`Con của bạn (${child.name}) tốt nghiệp THPT và thi đỗ Đại học!`, 'POSITIVE');
    }
    else if (child.age === 22) {
      child.isWorking = true;
      if (child.attribute === "Thiên tài" || (child.iq > 80 && child.talent > 70)) {
        child.job = "Kỹ sư AI Big Tech";
        char.stats.prestige = Math.min(100, char.stats.prestige + 20);
        addLog(`Thành tựu xuất sắc: Con bạn ${child.name} tốt nghiệp hạng ưu và được tuyển vào Big Tech làm Kỹ sư AI! Dòng họ rạng danh! `, 'ACHIEVEMENT');
        EffectEngine.triggerConfetti();
      } else if (child.rebellionScore > 75) {
        child.job = "Kinh doanh tiệm nét / Bán hàng tự do";
        addLog(`Con bạn ${child.name} ra trường tự mở tiệm kinh doanh tự do, khá ngổ ngáo.`);
      } else {
        child.job = "Nhân viên văn phòng";
        addLog(`Con bạn ${child.name} tốt nghiệp và đi làm nhân viên văn phòng tại TP.HCM.`);
      }
    }
    
    // Event loop: Rebellion (Báo nợ)
    if (child.age >= 12 && child.age <= 25 && child.rebellionScore > 75 && Math.random() < 0.20 && !state.activeEvent) {
      let damageDebt = 150000000;
      if (child.attribute === "Phá gia chi tử") damageDebt = 1000000000;
      
      state.activeEvent = {
        title: `CON BÁO NỢ: ${child.name.toUpperCase()} ĐÒI NỢ GIA TỘC`,
        tag: "danger",
        desc: `Đau đầu! Đứa con nổi loạn ${child.name} quậy phá báo nợ cá độ, đua xe phá hỏng tài sản người khác và bị xã hội đen đến đòi số tiền nợ ${formatNumber(damageDebt)} đ.`,
        options: [
          {
            text: `Trả nợ cứu con nốt lần này (-${formatNumber(damageDebt)} đ)`,
            action: () => {
              if (char.cash < damageDebt) {
                char.cash = 0;
                child.relation = Math.max(0, child.relation - 20);
                char.stats.prestige = Math.max(5, char.stats.prestige - 20);
                addLog("Gia tộc suy sụp! Bạn không đủ tiền trả nợ cho con, gia phong bại hoại.", 'NEGATIVE');
              } else {
                char.cash -= damageDebt;
                child.rebellionScore = Math.max(0, child.rebellionScore - 30);
                child.relation = Math.min(100, child.relation + 15);
                addLog(`Bạn rút ${formatNumber(damageDebt)} đ trả nợ đền bù cứu con thoát khỏi vòng lao lý.`, 'NEGATIVE');
              }
            }
          },
          {
            text: "Dùng quyền lực trấn áp giang hồ (Cần vị thế Công an / Chánh án, -30 Tr bôi trơn)",
            action: () => {
              let hasPower = char.job.includes("Công an") || char.job.includes("Chánh án") || char.job.includes("Bí thư") || char.job.includes("Cảnh sát");
              if (!hasPower) {
                alert("Bạn không đủ thế lực hành chính để giải quyết án này!");
                return;
              }
              char.cash = Math.max(0, char.cash - 30000000);
              char.stats.integrity = Math.max(5, char.stats.integrity - 20);
              child.rebellionScore = Math.max(0, child.rebellionScore - 15);
              addLog("Bạn dùng thế lực bảo kê ém nhẹm vụ việc của con, suy giảm Liêm chính.", 'NEGATIVE');
            }
          },
          {
            text: "Tuyên bố từ con gạch tên khỏi gia phả, trục xuất khỏi gia đình",
            action: () => {
              state.family.children = state.family.children.filter(c => c.name !== child.name);
              char.stats.happiness = Math.max(5, char.stats.happiness - 25);
              addLog(`Bạn tuyên bố cắt đứt quan hệ huyết thống và trục xuất con phá gia ${child.name} khỏi gia đình.`, 'NEGATIVE');
            }
          }
        ]
      };
      renderEventCard();
    }
    
    // Event loop: Achievement (Thiên tài lập công)
    if (child.age >= 12 && child.age <= 22 && child.rebellionScore < 25 && child.iq > 80 && Math.random() < 0.15 && !state.activeEvent) {
      state.activeEvent = {
        title: `TIN VUI HỌC TẬP: ${child.name.toUpperCase()} THI ĐẠT ĐIỂM CAO`,
        tag: "family",
        desc: `Học giỏi ngoan ngoãn! Con bạn ${child.name} giành giải Nhất học sinh giỏi cấp Quốc gia và nhận được học bổng hỗ trợ ${formatNumber(50000000)} đ.`,
        options: [
          {
            text: "Thưởng thêm cho con để khích lệ (-20 Triệu đ)",
            action: () => {
              char.cash = Math.max(0, char.cash - 20000000);
              char.cash += 50000000;
              child.relation = Math.min(100, child.relation + 20);
              child.iq = Math.min(100, child.iq + 5);
              char.stats.prestige = Math.min(100, char.stats.prestige + 10);
              addLog(`Khen thưởng khích lệ con ${child.name} tiếp tục học tập phấn đấu.`, 'POSITIVE');
              EffectEngine.triggerConfetti();
            }
          },
          {
            text: "Tích trữ toàn bộ tiền học bổng vào quỹ gia đình (+50 Triệu đ)",
            action: () => {
              char.cash += 50000000;
              child.relation = Math.max(0, child.relation - 5);
              addLog(`Thu nhận tiền thưởng học bổng của con sung vào quỹ gia đình.`, 'POSITIVE');
            }
          }
        ]
      };
      renderEventCard();
    }
  });
}

// ---------------------- DETAILS ON FAMILY MEMBER ACTIONS ----------------------
let selectedFamilyMemberRole = null;

function viewFamilyMemberDetails(role) {
  selectedFamilyMemberRole = role;
  openPopup('popup-family-member-actions');
  
  let target = null;
  if (role === 'Bố') target = state.family.father;
  else if (role === 'Mẹ') target = state.family.mother;
  else if (role === 'Vợ/Chồng') target = state.family.spouse;
  else if (role.startsWith('Con')) {
    let index = parseInt(role.split('-')[1]);
    target = state.family.children[index];
  } else {
    // Sibling
    target = state.family.siblings.find(s => s.role === role || s.name === role);
  }
  
  if (!target) return;
  
  // Render Left Info Column
  let infoEl = document.getElementById('family-member-profile-info');
  let statusText = target.alive ? "<span style='color:#10b981;font-weight:bold;'>Khỏe mạnh</span>" : "<span style='color:#ef4444;'>Đã mất</span>";
  
  let attrHtml = "";
  if (target.iq !== undefined) {
    attrHtml = `
      <div style="margin-top:6px; font-size:0.7rem; color:var(--color-text-muted);">
        <div>🧠 Trí tuệ: ${target.iq}%</div>
        <div>😊 EQ: ${target.eq}%</div>
        <div>✨ Tài năng: ${target.talent}%</div>
        <div>🔥 Độ báo nợ: ${target.rebellionScore}%</div>
      </div>
    `;
  }
  
  infoEl.innerHTML = `
    <div style="text-align:center; font-size:3rem; margin-bottom:5px;">${target.gender === 'Nữ' ? '👩' : '👨'}</div>
    <div style="font-weight:700; color:#fff; text-align:center; font-size:0.85rem;">${target.name}</div>
    <div style="font-size:0.7rem; color:var(--color-text-muted); text-align:center; margin-bottom:10px;">${role}</div>
    
    <div style="font-size:0.72rem; display:flex; flex-direction:column; gap:4px; border-top:1px solid var(--border-light); padding-top:8px;">
      <div>❖ Tuổi: <strong>${target.age} tuổi</strong></div>
      <div>❖ Nghề nghiệp: <strong>${target.job || "Không có"}</strong></div>
      <div>❖ Sức khỏe: ${statusText}</div>
      <div>❖ Thân thiết: <strong style="color:#60a5fa;">${target.relation}%</strong></div>
    </div>
    ${attrHtml}
  `;
  
  // Render Right Actions Column
  let actionsEl = document.getElementById('family-member-actions-container');
  actionsEl.innerHTML = "";
  
  if (!target.alive) {
    actionsEl.innerHTML = "<div style='text-align:center; color:var(--color-text-muted); margin-top:50px;'>Người này đã mất. Thành kính phân ưu.</div>";
    return;
  }
  
  // Base actions
  let html = `
    <button class="btn-primary" style="background:rgba(59, 130, 246, 0.15); color:#60a5fa; border:1px solid rgba(59, 130, 246, 0.3); margin:0;" onclick="interactMemberAction('talk')">💬 Trò chuyện tâm sự (+8% Thân thiết)</button>
    <button class="btn-primary" style="background:rgba(16, 185, 129, 0.15); color:#34d399; border:1px solid rgba(16, 185, 129, 0.3); margin:0;" onclick="interactMemberAction('gift_dior')">💄 Tặng son môi cao cấp Dior (-2.000.000 đ)</button>
    <button class="btn-primary" style="background:rgba(234, 179, 8, 0.15); color:#fbbf24; border:1px solid rgba(234, 179, 8, 0.3); margin:0;" onclick="interactMemberAction('gift_rolex')">⌚ Tặng đồng hồ vàng Rolex (-200.000.000 đ)</button>
  `;
  
  // Specific child actions
  if (role.startsWith('Con')) {
    let index = parseInt(role.split('-')[1]);
    let child = state.family.children[index];
    
    let schoolSelectHtml = "";
    if (child.age < 18) {
      schoolSelectHtml = `
        <div class="form-group" style="margin-top:6px;">
          <label style="font-size:0.65rem; font-weight:700; color:var(--color-text-muted);">MÔI TRƯỜNG GIÁO DỤC:</label>
          <select class="form-select" style="font-size:0.7rem; padding:4px;" onchange="changeChildSchoolType(${index}, this.value)">
            <option value="Công lập" ${child.schoolType === 'Công lập' ? 'selected' : ''}>Trường công lập (15 Tr/năm)</option>
            <option value="Tư thục" ${child.schoolType === 'Tư thục' ? 'selected' : ''}>Tư thục chất lượng cao (40 Tr/năm)</option>
            <option value="Quốc tế" ${child.schoolType === 'Quốc tế' ? 'selected' : ''}>Quốc tế song ngữ (100 Tr/năm)</option>
          </select>
        </div>
      `;
    } else if (child.age >= 18 && child.age < 22) {
      schoolSelectHtml = `
        <div class="form-group" style="margin-top:6px;">
          <label style="font-size:0.65rem; font-weight:700; color:var(--color-text-muted);">ĐỊNH HƯỚNG ĐẠI HỌC:</label>
          <select class="form-select" style="font-size:0.7rem; padding:4px;" onchange="changeChildSchoolType(${index}, this.value)">
            <option value="Công lập" ${child.schoolType === 'Công lập' ? 'selected' : ''}>Đại học trong nước (30 Tr/năm)</option>
            <option value="Tư thục" ${child.schoolType === 'Tư thục' ? 'selected' : ''}>Đại học Tư thục lớn (80 Tr/năm)</option>
            <option value="Du học" ${child.schoolType === 'Du học' ? 'selected' : ''}>Liên kết du học nước ngoài (300 Tr/năm)</option>
          </select>
        </div>
      `;
    }
    
    let extraCheckboxesHtml = "";
    if (child.age >= 5 && child.age < 18) {
      extraCheckboxesHtml = `
        <div style="background:rgba(255,255,255,0.01); border:1px solid var(--border-light); padding:8px; border-radius:6px; margin-top:8px;">
          <label style="font-size:0.65rem; font-weight:700; color:var(--color-text-muted); display:block; margin-bottom:4px;">LỚP NGOẠI KHÓA BỔ TRỢ:</label>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:0.68rem;">
            <label><input type="checkbox" ${child.extracurriculars.includes('piano') ? 'checked' : ''} onchange="toggleChildExtra(${index}, 'piano')"> 🎹 Đàn Piano (+15M)</label>
            <label><input type="checkbox" ${child.extracurriculars.includes('coding') ? 'checked' : ''} onchange="toggleChildExtra(${index}, 'coding')"> 🤖 Robot & Coding (+25M)</label>
            <label><input type="checkbox" ${child.extracurriculars.includes('martial') ? 'checked' : ''} onchange="toggleChildExtra(${index}, 'martial')"> 🥋 Võ cổ truyền (+10M)</label>
            <label><input type="checkbox" ${child.extracurriculars.includes('debate') ? 'checked' : ''} onchange="toggleChildExtra(${index}, 'debate')"> 🗣️ Tranh biện tiếng Anh (+12M)</label>
          </div>
        </div>
      `;
    }
    
    let allowanceHtml = `
      <div class="form-group" style="margin-top:6px;">
        <label style="font-size:0.65rem; font-weight:700; color:var(--color-text-muted);">CẤP TIỀN TIÊU VẶT HÀNG NĂM:</label>
        <select class="form-select" style="font-size:0.7rem; padding:4px;" onchange="changeChildAllowance(${index}, this.value)">
          <option value="none" ${child.allowance === 'none' ? 'selected' : ''}>Không cho tiền (Quan hệ -3%, Báo nợ +2%)</option>
          <option value="low" ${child.allowance === 'low' ? 'selected' : ''}>Phụ cấp trung lưu (5 Tr/năm, Thân thiết +2%)</option>
          <option value="high" ${child.allowance === 'high' ? 'selected' : ''}>Cấp cực nhiều (20 Tr/năm, Báo nợ +5%, Thân thiết +8%)</option>
        </select>
      </div>
    `;
    
    html = `
      ${html}
      <hr style="border:1px dashed var(--border-light); margin:8px 0;">
      ${schoolSelectHtml}
      ${extraCheckboxesHtml}
      ${allowanceHtml}
    `;
  }
  
  actionsEl.innerHTML = html;
}

function interactMemberAction(action) {
  let char = state.character;
  let role = selectedFamilyMemberRole;
  
  let target = null;
  if (role === 'Bố') target = state.family.father;
  else if (role === 'Mẹ') target = state.family.mother;
  else if (role === 'Vợ/Chồng') target = state.family.spouse;
  else if (role.startsWith('Con')) {
    let index = parseInt(role.split('-')[1]);
    target = state.family.children[index];
  } else {
    target = state.family.siblings.find(s => s.role === role || s.name === role);
  }
  
  if (!target) return;
  
  if (action === 'talk') {
    target.relation = Math.min(100, target.relation + 8);
    AudioSynth.playSuccess();
    addLog(`Bạn dành thời gian trò chuyện sẻ chia tâm tư với ${target.name} (${role}).`);
  }
  else if (action === 'gift_dior') {
    if (char.cash < 2000000) { alert("Không đủ tiền mặt!"); return; }
    char.cash -= 2000000;
    target.relation = Math.min(100, target.relation + 12);
    AudioSynth.playCoin();
    addLog(`Bạn tặng thỏi son Dior cao cấp trị giá 2 Triệu đ cho ${target.name} (${role}).`, 'POSITIVE');
  }
  else if (action === 'gift_rolex') {
    if (char.cash < 200000000) { alert("Không đủ tiền mặt!"); return; }
    char.cash -= 200000000;
    target.relation = Math.min(100, target.relation + 40);
    AudioSynth.playCoin();
    EffectEngine.triggerConfetti();
    addLog(`Quà xa xỉ! Bạn tặng chiếc đồng hồ Rolex Thụy Sĩ trị giá 200 Triệu đ cho ${target.name} (${role}).`, 'POSITIVE');
  }
  
  viewFamilyMemberDetails(role);
  updateUI();
}

function changeChildSchoolType(index, type) {
  let child = state.family.children[index];
  if (!child) return;
  child.schoolType = type;
  addLog(`Thay đổi định hướng môi trường học của con ${child.name} thành ${type}.`);
  viewFamilyMemberDetails('Con-' + index);
  updateUI();
}

function toggleChildExtra(index, extra) {
  let child = state.family.children[index];
  if (!child) return;
  child.extracurriculars = child.extracurriculars || [];
  let idx = child.extracurriculars.indexOf(extra);
  if (idx === -1) {
    child.extracurriculars.push(extra);
    addLog(`Đăng ký lớp học ngoại khóa ${extra === 'piano' ? 'Đàn Piano' : extra === 'coding' ? 'Robotics & Lập trình' : extra === 'martial' ? 'Võ cổ truyền' : 'Tranh biện'} cho con ${child.name}.`);
  } else {
    child.extracurriculars.splice(idx, 1);
    addLog(`Hủy lớp học ngoại khóa ${extra} của con ${child.name}.`);
  }
  viewFamilyMemberDetails('Con-' + index);
  updateUI();
}

function changeChildAllowance(index, val) {
  let child = state.family.children[index];
  if (!child) return;
  child.allowance = val;
  addLog(`Điều chỉnh mức phụ cấp của con ${child.name} sang: ${val === 'none' ? 'Không phụ cấp' : val === 'low' ? 'Trung cấp' : 'Cao cấp'}.`);
  viewFamilyMemberDetails('Con-' + index);
  updateUI();
}

// Override renderFamilyList to list indices
function renderFamilyList() {
  let container = document.getElementById('family-list');
  if (!container) return;
  container.innerHTML = "";
  
  let createRow = (name, role, status, rel, detailsHtml = "", clickRole = "") => {
    let relCard = document.createElement('div');
    relCard.className = "relationship-card";
    relCard.innerHTML = `
      <div class="rel-header">
        <span>${name} (${role})</span>
        <span>${status}</span>
      </div>
      <div class="rel-details">
        <span>Thân thiết: ${rel}%</span>
        ${detailsHtml}
        <div class="rel-actions">
          <button class="btn-mini btn-mini-buy" onclick="viewFamilyMemberDetails('${clickRole || role}')">Tương tác chi tiết</button>
        </div>
      </div>
    `;
    return relCard;
  };

  let fam = state.family;
  if (fam.father) {
    container.appendChild(createRow(fam.father.name, 'Bố', `${fam.father.age} tuổi - ${fam.father.job}`, fam.father.relation, "", "Bố"));
  }
  if (fam.mother) {
    container.appendChild(createRow(fam.mother.name, 'Mẹ', `${fam.mother.age} tuổi - ${fam.mother.job}`, fam.mother.relation, "", "Mẹ"));
  }
  
  if (fam.siblings) {
    fam.siblings.forEach(sib => {
      container.appendChild(createRow(sib.name, sib.role, `${sib.age} tuổi - ${sib.job}`, sib.relation, "", sib.role));
    });
  }

  if (fam.spouse) {
    let spouseDetail = `<div style="font-size:0.7rem;color:var(--color-text-muted);margin:4px 0;">Thông gia: ${fam.spouse.parentJob} | Hồi môn: ${formatNumber(fam.spouse.dowry)} đ</div>`;
    container.appendChild(createRow(fam.spouse.name, 'Vợ/Chồng', `${fam.spouse.age} tuổi - ${fam.spouse.job}`, fam.spouse.relation, spouseDetail, "Vợ/Chồng"));
    document.getElementById('btn-have-baby').style.display = "block";
  } else {
    document.getElementById('btn-have-baby').style.display = "none";
  }

  if (fam.children) {
    fam.children.forEach((child, index) => {
      let extraText = child.extracurriculars && child.extracurriculars.length > 0 ? " | Ngoại khóa: " + child.extracurriculars.join(", ") : "";
      let childInfo = `
        <div style="font-size:0.7rem; margin-top:2px;">
          <div>Tố chất: <strong style="color:var(--color-integrity);">${child.attribute}</strong></div>
          <div>Môi trường: ${child.schoolType}${extraText}</div>
        </div>
      `;
      container.appendChild(createRow(child.name, `Con ${child.gender === 'Nam' ? 'trai' : 'gái'}`, `${child.age} tuổi - ${child.job}`, child.relation, childInfo, 'Con-' + index));
    });
  }
}

// ---------------------- WILLS & INHERITANCE ----------------------
function openInheritanceWill() {
  openPopup('popup-inheritance-will');
  let char = state.character;
  
  // Calculate total wealth
  let total = char.cash + state.assets.gold * state.nationalStats.goldPrice / 10 + state.assets.usd * state.nationalStats.usdPrice;
  if (state.assets.realEstate) {
    total += state.assets.realEstate.reduce((sum, p) => sum + (p.currentPrice || p.price), 0);
  }
  
  document.getElementById('will-total-assets-val').textContent = formatNumber(total) + " đ";
  
  // Load values
  char.will = char.will || { beneficiary: "none", splitShares: 0, splitRealEstate: 0, splitCash: 0, splitGold: 0 };
  document.getElementById('will-beneficiary-select').value = char.will.beneficiary || "none";
  document.getElementById('will-split-shares').value = char.will.splitShares || 0;
  document.getElementById('will-split-realestate').value = char.will.splitRealEstate || 0;
  document.getElementById('will-split-cash').value = char.will.splitCash || 0;
  document.getElementById('will-split-gold').value = char.will.splitGold || 0;
}

function updateWillSplitUI() {
  // Can add custom logic if needed, right now inputs handle splits
}

function saveWillAndInheritance() {
  let char = state.character;
  let beneficiary = document.getElementById('will-beneficiary-select').value;
  let splitShares = parseInt(document.getElementById('will-split-shares').value) || 0;
  let splitRealEstate = parseInt(document.getElementById('will-split-realestate').value) || 0;
  let splitCash = parseInt(document.getElementById('will-split-cash').value) || 0;
  let splitGold = parseInt(document.getElementById('will-split-gold').value) || 0;
  
  if (splitShares + splitRealEstate + splitCash + splitGold > 100) {
    alert("Tổng tỷ lệ chia tài sản chuyển ngay không được vượt quá 100%!");
    return;
  }
  
  char.will = {
    beneficiary: beneficiary,
    splitShares: splitShares,
    splitRealEstate: splitRealEstate,
    splitCash: splitCash,
    splitGold: splitGold
  };
  
  // Perform immediate transfers if splits > 0
  let detailsText = [];
  let heir = null;
  if (beneficiary === 'spouse' && state.family.spouse) heir = state.family.spouse;
  else if (beneficiary === 'children' && state.family.children && state.family.children.length > 0) heir = state.family.children[0]; // oldest/first child
  
  if (heir) {
    if (splitCash > 0 && char.cash > 0) {
      let cashAmt = Math.round(char.cash * (splitCash / 100));
      char.cash -= cashAmt;
      heir.wealth = (heir.wealth || 0) + cashAmt;
      detailsText.push("Chuyển " + formatNumber(cashAmt) + " đ tiền mặt");
    }
    if (splitGold > 0 && state.assets.gold > 0) {
      let goldAmt = Math.round(state.assets.gold * (splitGold / 100));
      state.assets.gold -= goldAmt;
      detailsText.push("Chuyển " + goldAmt + " lượng vàng SJC");
    }
    if (splitRealEstate > 0 && state.assets.realEstate && state.assets.realEstate.length > 0) {
      // Transfer first property or portion of it
      let prop = state.assets.realEstate[0];
      if (prop) {
        state.assets.realEstate.shift();
        heir.realEstate = heir.realEstate || [];
        heir.realEstate.push(prop);
        detailsText.push("Chuyển nhượng bất động sản: " + prop.name);
      }
    }
  }
  
  AudioSynth.playSuccess();
  closePopup('popup-inheritance-will');
  
  let msg = "Lập di chúc thành công, chỉ định người thừa kế: " + (beneficiary === 'spouse' ? 'Vợ/Chồng' : beneficiary === 'children' ? 'Các con' : beneficiary === 'parents' ? 'Bố mẹ' : beneficiary === 'charity' ? 'Từ thiện 100%' : 'Chưa chỉ định');
  if (detailsText.length > 0) {
    msg += ". Chuyển nhượng ngay: " + detailsText.join(", ");
  }
  addLog(msg, 'POSITIVE');
  updateUI();
}

function executeWillOnDeath() {
  let char = state.character;
  char.will = char.will || { beneficiary: "none", splitShares: 0, splitRealEstate: 0, splitCash: 0, splitGold: 0 };
  let beneficiary = char.will.beneficiary;
  
  let totalEstate = char.cash;
  let message = "";
  
  if (beneficiary === 'spouse' && state.family.spouse && state.family.spouse.alive) {
    state.family.spouse.wealth = (state.family.spouse.wealth || 0) + char.cash;
    state.takeoverCandidate = state.family.spouse;
    message = `Toàn bộ tài sản tiền mặt ${formatNumber(char.cash)} đ và di vật được chuyển giao thừa kế cho Vợ/Chồng (${state.family.spouse.name}).`;
  }
  else if (beneficiary === 'children' && state.family.children && state.family.children.length > 0) {
    let aliveChildren = state.family.children.filter(c => c.alive);
    if (aliveChildren.length > 0) {
      let portion = Math.round(char.cash / aliveChildren.length);
      aliveChildren.forEach(c => c.wealth = (c.wealth || 0) + portion);
      state.takeoverCandidate = aliveChildren[0]; // oldest/first child
      message = `Tài sản thừa kế ${formatNumber(char.cash)} đ được chia đều cho ${aliveChildren.length} đứa con của bạn. Con cả ${aliveChildren[0].name} nhận thừa kế chính.`;
    }
  }
  else if (beneficiary === 'charity') {
    char.totalDonated = (char.totalDonated || 0) + char.cash;
    char.cash = 0;
    state.takeoverCandidate = null;
    message = "Bạn hiến dâng toàn bộ tài sản tích lũy cho Ủy ban Mặt trận Tổ quốc làm từ thiện giúp đỡ đồng bào nghèo.";
  }
  else {
    // Default law: Split among spouse and children
    let heirs = [];
    if (state.family.spouse && state.family.spouse.alive) heirs.push(state.family.spouse);
    if (state.family.children) {
      state.family.children.forEach(c => { if (c.alive) heirs.push(c); });
    }
    
    if (heirs.length > 0) {
      let portion = Math.round(char.cash / heirs.length);
      heirs.forEach(h => h.wealth = (h.wealth || 0) + portion);
      state.takeoverCandidate = heirs[0];
      message = `Không lập di chúc trước đó. Tài sản ${formatNumber(char.cash)} đ được phân chia đều cho người thân theo pháp luật Việt Nam. Người nhận thừa kế chính: ${heirs[0].name}.`;
    } else {
      state.takeoverCandidate = null;
      message = "Không có người thừa kế nào còn sống. Toàn bộ tài sản vô chủ thuộc về công quỹ Nhà nước.";
    }
  }
  
  if (message) {
    alert("DI CHÚC THỪA KẾ THỰC THI!\n\n" + message);
    addLog(message, 'ACHIEVEMENT');
  }
}

function takeoverInheritor() {
  if (!state.takeoverCandidate) return;
  let heir = state.takeoverCandidate;
  let char = state.character;
  
  let oldName = char.name;
  let oldAge = char.age;
  
  // Carry over cash
  let inheritedCash = heir.wealth || 0;
  
  char.name = heir.name;
  char.gender = heir.gender || "Nam";
  char.age = heir.age;
  char.alive = true;
  char.jail = false;
  char.cash = inheritedCash;
  char.cv = { education: [], jobs: [], assetsHistory: [] };
  char.timeline = [];
  char.logs = [];
  
  char.dna = {
    iq: heir.iq || 90,
    eq: heir.eq || 90,
    height: 170,
    weight: 60,
    appearance: heir.appearance || 70,
    health: heir.health || 80
  };
  
  char.stats = {
    happiness: 80,
    health: heir.health || 80,
    intellect: heir.iq || 90,
    appearance: heir.appearance || 70,
    prestige: 30,
    integrity: 80,
    relationships: 55
  };
  
  char.job = heir.job || "Lao động tự do";
  char.education = heir.age >= 22 ? "Đại học" : (heir.age >= 18 ? "Tốt nghiệp THPT" : "Đang đi học");
  
  // Set family for new generation
  if (heir.role === 'Vợ/Chồng') {
    state.family.spouse = null;
    // Children remain children
  } else {
    // Child takes over
    state.family.father = { name: oldName, age: oldAge, role: 'Bố', alive: false, relation: 100, job: char.job };
    state.family.mother = { name: "Mẹ hiền", age: oldAge - 2, role: 'Mẹ', alive: false, relation: 100, job: "Nội trợ" };
    
    // Siblings are other children
    let otherKids = state.family.children.filter(c => c.name !== heir.name);
    state.family.siblings = otherKids.map(c => ({
      name: c.name,
      gender: c.gender,
      age: c.age,
      job: c.job,
      relation: 80,
      role: c.gender === 'Nam' ? 'Em trai' : 'Em gái',
      alive: true
    }));
    
    state.family.spouse = null;
    state.family.children = [];
  }
  
  char.will = { beneficiary: "none", splitShares: 0, splitRealEstate: 0, splitCash: 0, splitGold: 0 };
  state.takeoverCandidate = null;
  
  // Show screen
  document.getElementById('gameover-screen').classList.remove('active');
  document.getElementById('main-screen').classList.add('active');
  document.getElementById('log-stream').innerHTML = "";
  
  addLog(`BẮT ĐẦU CHƯƠNG MỚI: Nhập vai ${char.name} thừa kế dòng tộc gia đình!`, 'ACHIEVEMENT');
  
  updateUI();
}

// ---------------------- GRAPHICAL FAMILY TREE ----------------------
function openFamilyTree() {
  openPopup('popup-family-tree');
  renderFamilyTree();
}

function renderFamilyTree() {
  let container = document.getElementById('family-tree-visual-container');
  if (!container) return;
  
  let fam = state.family;
  
  // Build Generation 1: Grandparents
  let ext = fam.extended || { paternalGrandfather: null, paternalGrandmother: null, maternalGrandfather: null, maternalGrandmother: null, uncles: [], aunts: [], cousins: [] };
  
  let gpPaternalHtml = `
    <div style="display:flex; gap:10px; justify-content:center;">
      ${renderTreeNode(ext.paternalGrandfather, 'Ông nội (Bố đẻ của Bố)', 'gp-pat-gf')}
      ${renderTreeNode(ext.paternalGrandmother, 'Bà nội (Mẹ đẻ của Bố)', 'gp-pat-gm')}
    </div>
  `;
  
  let gpMaternalHtml = `
    <div style="display:flex; gap:10px; justify-content:center;">
      ${renderTreeNode(ext.maternalGrandfather, 'Ông ngoại (Bố đẻ của Mẹ)', 'gp-mat-gf')}
      ${renderTreeNode(ext.maternalGrandmother, 'Bà ngoại (Mẹ đẻ của Mẹ)', 'gp-mat-gm')}
    </div>
  `;
  
  // Build Generation 2: Parents & Uncles/Aunts
  let parentsHtml = `
    <div style="display:flex; gap:12px; justify-content:center; margin-top:15px;">
      ${renderTreeNode(fam.father, 'Bố ruột', 'p-dad')}
      ${renderTreeNode(fam.mother, 'Mẹ ruột', 'p-mom')}
    </div>
  `;
  
  let unclesAuntsHtml = "";
  if ((ext.uncles && ext.uncles.length > 0) || (ext.aunts && ext.aunts.length > 0)) {
    let list = [...(ext.uncles || []), ...(ext.aunts || [])];
    unclesAuntsHtml = `
      <div style="margin-top:10px; text-align:center;">
        <span style="font-size:0.65rem; color:var(--color-text-muted);">BÁC, CHÚ, CÔ, DÌ:</span>
        <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:4px;">
          ${list.map((u, i) => renderTreeNode(u, u.role, 'uncle-aunt-' + i)).join('')}
        </div>
      </div>
    `;
  }
  
  // Build Generation 3: Player, Spouse, Siblings & Cousins
  let sibListHtml = fam.siblings && fam.siblings.length > 0
    ? fam.siblings.map((s, i) => renderTreeNode(s, s.role, 'sibling-' + i)).join('')
    : "";
    
  let cousinListHtml = ext.cousins && ext.cousins.length > 0
    ? ext.cousins.map((c, i) => renderTreeNode(c, 'Anh em họ', 'cousin-' + i)).join('')
    : "";
    
  let playerNodeHtml = `
    <div class="tree-node-box" style="background:rgba(6, 182, 212, 0.2); border: 2px solid #22d3ee; padding:6px 10px; border-radius:6px; font-size:0.75rem; text-align:center; min-width:90px;">
      <div style="font-weight:bold; color:#fff;">${state.character.name}</div>
      <div style="font-size:0.65rem; color:#22d3ee; margin-top:2px;">CÁ NHÂN BẠN</div>
      <div style="font-size:0.62rem; color:var(--color-text-muted); margin-top:2px;">${state.character.age} tuổi | ${state.character.job}</div>
    </div>
  `;
  
  let gen3Html = `
    <div style="display:flex; flex-direction:column; gap:10px; margin-top:20px; align-items:center;">
      <div style="display:flex; gap:12px; justify-content:center; align-items:center;">
        ${sibListHtml}
        ${playerNodeHtml}
        ${renderTreeNode(fam.spouse, 'Vợ/Chồng', 'p-spouse')}
      </div>
      ${cousinListHtml ? `
        <div style="margin-top:6px;">
          <span style="font-size:0.65rem; color:var(--color-text-muted);">ANH EM HỌ (COUSINS):</span>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:4px;">
            ${cousinListHtml}
          </div>
        </div>
      ` : ''}
    </div>
  `;
  
  // Build Generation 4: Children
  let kidsHtml = "";
  if (fam.children && fam.children.length > 0) {
    kidsHtml = `
      <div style="margin-top:20px; text-align:center;">
        <span style="font-size:0.65rem; color:var(--color-text-muted); font-weight:bold; letter-spacing:0.5px;">THẾ HỆ F1 (CÁC CON):</span>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:6px;">
          ${fam.children.map((c, i) => renderTreeNode(c, `Con ${c.gender === 'Nam' ? 'trai' : 'gái'}`, 'child-' + i)).join('')}
        </div>
      </div>
    `;
  }
  
  // Assemble Tree Container
  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:15px; min-width:800px; padding:10px;">
      <!-- Gen 1 -->
      <div style="display:grid; grid-template-columns:1fr 1fr; border-bottom:1px dashed var(--border-light); padding-bottom:12px;">
        <div style="text-align:center;">
          <div style="font-size:0.65rem; color:var(--color-text-muted); margin-bottom:6px;">DÒNG HỌ NỘI (PATERNAL)</div>
          ${gpPaternalHtml}
        </div>
        <div style="text-align:center;">
          <div style="font-size:0.65rem; color:var(--color-text-muted); margin-bottom:6px;">DÒNG HỌ NGOẠI (MATERNAL)</div>
          ${gpMaternalHtml}
        </div>
      </div>
      
      <!-- Gen 2 -->
      <div style="border-bottom:1px dashed var(--border-light); padding-bottom:12px;">
        <div style="font-size:0.65rem; color:var(--color-text-muted); text-align:center;">THẾ HỆ BỐ MẸ</div>
        ${parentsHtml}
        ${unclesAuntsHtml}
      </div>
      
      <!-- Gen 3 -->
      <div style="border-bottom:1px dashed var(--border-light); padding-bottom:12px;">
        <div style="font-size:0.65rem; color:var(--color-text-muted); text-align:center;">THẾ HỆ BẢN THÂN</div>
        ${gen3Html}
      </div>
      
      <!-- Gen 4 -->
      <div>
        ${kidsHtml}
      </div>
    </div>
  `;
}

function renderTreeNode(member, title, domId) {
  if (!member) {
    return `
      <div class="tree-node-box placeholder" style="border: 1px dashed var(--border-light); padding:10px; border-radius:6px; font-size:0.7rem; text-align:center; min-width:90px; color:var(--color-text-muted);">
        Chưa có /<br>	ext{${title}}
      </div>
    `;
  }
  
  let bg = member.alive ? "rgba(16, 185, 129, 0.15)" : "rgba(255,255,255,0.03)";
  let border = member.alive ? "1px solid #10b981" : "1px solid var(--border-light)";
  let labelStyle = member.alive ? "color:#34d399;" : "color:var(--color-text-muted); text-decoration:line-through;";
  let ageText = member.alive ? member.age + " tuổi" : "Đã mất";
  
  return `
    <div class="tree-node-box clickable" id="node-${domId}" style="background:${bg}; border:${border}; padding:6px 10px; border-radius:6px; font-size:0.7rem; text-align:center; min-width:90px; cursor:pointer;" onclick="interactFamilyTreeMember('${domId}', '${member.name}', '${title}')">
      <div style="font-weight:bold; ${labelStyle}">${member.name}</div>
      <div style="font-size:0.62rem; color:var(--color-text-muted); margin-top:2px;">${title}</div>
      <div style="font-size:0.6rem; color:#fff; margin-top:1px;">${ageText}</div>
    </div>
  `;
}

function interactFamilyTreeMember(domId, name, role) {
  let char = state.character;
  
  // Find member object
  let target = null;
  let parentObj = null;
  
  let ext = state.family.extended;
  
  if (domId === 'gp-pat-gf') target = ext.paternalGrandfather;
  else if (domId === 'gp-pat-gm') target = ext.paternalGrandmother;
  else if (domId === 'gp-mat-gf') target = ext.maternalGrandfather;
  else if (domId === 'gp-mat-gm') target = ext.maternalGrandmother;
  else if (domId === 'p-dad') target = state.family.father;
  else if (domId === 'p-mom') target = state.family.mother;
  else if (domId === 'p-spouse') target = state.family.spouse;
  else if (domId.startsWith('uncle-aunt-')) {
    let idx = parseInt(domId.split('-')[2]);
    let list = [...(ext.uncles || []), ...(ext.aunts || [])];
    target = list[idx];
  }
  else if (domId.startsWith('sibling-')) {
    let idx = parseInt(domId.split('-')[1]);
    target = state.family.siblings[idx];
  }
  else if (domId.startsWith('cousin-')) {
    let idx = parseInt(domId.split('-')[1]);
    target = ext.cousins[idx];
  }
  else if (domId.startsWith('child-')) {
    let idx = parseInt(domId.split('-')[1]);
    target = state.family.children[idx];
  }
  
  if (!target) return;
  if (!target.alive) {
    alert(target.name + " đã mất. Mối liên kết tâm linh vẫn còn mãi.");
    return;
  }
  
  closePopup('popup-family-tree');
  
  state.activeEvent = {
    title: `TƯƠNG TÁC GIA TỘC: ${target.name.toUpperCase()}`,
    tag: "family",
    desc: `Bạn đang đứng trước ${target.name} (${role}, ${target.age} tuổi). Hãy chọn một hành động giao lưu gia tộc:`,
    options: [
      {
        text: "Tặng quà chúc mừng lễ tết (-5.000.000 đ, Thân thiết +15)",
        action: () => {
          if (char.cash < 5000000) { alert("Không đủ tiền mặt!"); return; }
          char.cash -= 5000000;
          target.relation = Math.min(100, target.relation + 15);
          addLog(`Bạn tặng hộp quà tết trị giá 5 Triệu đ cho ${target.name} (${role}).`, 'POSITIVE');
          updateUI();
        }
      },
      {
        text: "Vay mượn tiền khẩn cấp (Không lãi suất, yêu cầu Thân thiết >70%, nhận 50M)",
        action: () => {
          if (target.relation < 70) {
            alert("Thất bại! Sức tin cậy quá thấp, người thân từ chối cho bạn vay mượn tiền.");
            return;
          }
          char.cash += 50000000;
          target.relation = Math.max(0, target.relation - 10);
          addLog(`Bạn mượn khẩn cấp không lãi suất 50 Triệu đ từ người thân ${target.name}.`, 'POSITIVE');
          updateUI();
        }
      },
      {
        text: "Hòa giải xung đột xích mích gia đình (Yêu cầu EQ >65)",
        action: () => {
          if (char.stats.relationships < 40) {
            alert("Bạn đang có mối quan hệ xã hội quá kém để hòa giải!");
            return;
          }
          let success = char.dna.eq > 65;
          if (success) {
            target.relation = Math.min(100, target.relation + 20);
            char.stats.relationships = Math.min(100, char.stats.relationships + 10);
            addLog(`Hòa giải thành công mâu thuẫn gia đình với ${target.name}. Tình cảm gia tộc thắt chặt! `, 'POSITIVE');
          } else {
            target.relation = Math.max(0, target.relation - 15);
            addLog(`Hòa giải thất bại. Cuộc cãi vã trở nên căng thẳng hơn.`, 'NEGATIVE');
          }
          updateUI();
        }
      },
      {
        text: "Nhờ giới thiệu/thăng quan thăng chức (Cần người thân làm chức vị lớn, chi 20M quà biếu)",
        action: () => {
          let canRecommend = target.job && (target.job.includes("Bí thư") || target.job.includes("Giám đốc") || target.job.includes("Chánh án") || target.job.includes("Trưởng phòng") || target.job.includes("CTO"));
          if (!canRecommend) {
            alert("Người thân của bạn không có đủ tầm ảnh hưởng/chức vụ lớn để nâng đỡ bạn!");
            return;
          }
          if (char.cash < 20000000) {
            alert("Không đủ 20 Triệu đ mua quà biếu quan chức!");
            return;
          }
          char.cash -= 20000000;
          
          if (char.politicsProgress !== undefined) {
            char.politicsProgress = Math.min(100, char.politicsProgress + 35);
            addLog(`Nhờ sự can thiệp của ${target.name}, bạn được cộng +35 điểm tiến trình thăng quan chính trị.`, 'POSITIVE');
          } else if (char.policeProgress !== undefined) {
            char.policeProgress = Math.min(100, char.policeProgress + 30);
            addLog(`Nhờ nâng đỡ, bạn nhận +30 điểm tiến trình thăng quân hàm công an.`, 'POSITIVE');
          } else {
            char.stats.prestige = Math.min(100, char.stats.prestige + 15);
            addLog(`Nhờ giới thiệu của ${target.name}, bạn nhận được +15 uy tín thương trường.`, 'POSITIVE');
          }
          updateUI();
        }
      },
      {
        text: "Quay lại",
        action: () => {
          setTimeout(() => openFamilyTree(), 50);
        }
      }
    ]
  };
  renderEventCard();
}


/* ==========================================================================
   HELPER & POPUP / CCCD MANAGEMENT
   ========================================================================== */

function openPopup(id) {
  if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playClick === 'function') {
    AudioSynth.playClick();
  }
  let el = document.getElementById(id);
  if (el) {
    el.classList.add('active');
  } else {
    console.error("Popup element not found:", id);
  }
}

function openCitizenIDCard() {
  let char = state.character;
  if (!char) return;
  
  // Generate citizen ID if not present
  if (!char.citizenID) {
    let provinceCode = "030";
    if (char.province === "Hà Nội") provinceCode = "001";
    else if (char.province === "TP.HCM") provinceCode = "079";
    else if (char.province === "Đà Nẵng") provinceCode = "048";
    else if (char.province === "Hải Phòng") provinceCode = "031";
    else if (char.province === "Cần Thơ") provinceCode = "092";
    
    let genderCode = char.gender === "Nam" ? "0" : "1";
    let birthCentury = char.age ? (new Date().getFullYear() - char.age) : new Date().getFullYear();
    let birthYearCode = String(birthCentury).slice(-2);
    
    let randomDigits = "";
    for (let i = 0; i < 6; i++) {
      randomDigits += Math.floor(Math.random() * 10);
    }
    char.citizenID = provinceCode + genderCode + birthYearCode + randomDigits;
  }

  // Basic info
  let cccdId = document.getElementById('cccd-id-val');
  if (cccdId) cccdId.textContent = char.citizenID;
  
  let cccdName = document.getElementById('cccd-name-val');
  if (cccdName) cccdName.textContent = char.name;
  
  let cccdGender = document.getElementById('cccd-gender-val');
  if (cccdGender) cccdGender.textContent = char.gender;
  
  let cccdProvince = document.getElementById('cccd-province-val');
  if (cccdProvince) cccdProvince.textContent = char.province;
  
  // DNA
  let cccdDna = document.getElementById('cccd-dna-val');
  if (cccdDna) {
    let dna = char.dna || { iq: 100, eq: 100 };
    cccdDna.textContent = "IQ: " + (dna.iq || 100) + " | EQ: " + (dna.eq || 100);
  }
  
  // Physical
  let cccdPhysical = document.getElementById('cccd-physical-val');
  if (cccdPhysical) {
    let dna = char.dna || { height: 170, weight: 60 };
    cccdPhysical.textContent = "Cao " + (dna.height || 170) + "cm | Nặng " + (dna.weight || 60) + "kg";
  }
  
  // Title / Achievement
  let cccdAch = document.getElementById('cccd-achievement-val');
  if (cccdAch) {
    let title = "Công dân thường";
    if (char.cash > 10000000000) title = "Tài phiệt chục tỷ";
    else if (char.cash > 1000000000) title = "Đại gia tiền tỷ";
    if (char.job && (char.job.includes("Chánh án") || char.job.includes("Bí thư") || char.job.includes("Chủ tịch"))) title = "Cán bộ cấp cao";
    else if (char.job && (char.job.includes("Công an") || char.job.includes("Cảnh sát"))) title = "Sĩ quan Công an";
    cccdAch.textContent = title;
  }
  
  // Avatar
  let cccdAvatar = document.getElementById('cccd-avatar-wrapper');
  if (cccdAvatar) {
    let avatar = "👶";
    if (char.age >= 60) avatar = char.gender === "Nam" ? "👴" : "👵";
    else if (char.age >= 18) avatar = char.gender === "Nam" ? "👨" : "👩";
    else if (char.age >= 6) avatar = "🧑";
    cccdAvatar.textContent = avatar;
  }
  
  // Family BG and Education
  let cccdFamBg = document.getElementById('cccd-family-bg-val');
  if (cccdFamBg) {
    cccdFamBg.textContent = char.familyBg ? char.familyBg.name : "Trung lưu";
  }
  let cccdEdu = document.getElementById('cccd-education-val');
  if (cccdEdu) {
    cccdEdu.textContent = char.education || "Chưa đi học";
  }

  // Work profile
  let cccdSector = document.getElementById('cccd-sector-val');
  if (cccdSector) {
    cccdSector.textContent = (char.cadreRecord && char.cadreRecord.careerSector) ? char.cadreRecord.careerSector : "Kinh doanh tự do";
  }
  
  let cccdEmployer = document.getElementById('cccd-employer-val');
  if (cccdEmployer) {
    let emp = "Tự do";
    if (char.job && (char.job.includes("Sở") || char.job.includes("UBND") || char.job.includes("Bí thư") || char.job.includes("Công an"))) {
      emp = "Cơ quan Nhà nước";
    } else if (char.job && char.job.includes("Sinh viên")) {
      emp = "Trường Đại học";
    } else if (char.job && char.job.includes("Học sinh")) {
      emp = "Trường học THPT/THCS";
    } else if (char.job && (char.job.includes("Kỹ sư") || char.job.includes("Developer") || char.job.includes("CTO"))) {
      emp = "Doanh nghiệp Công nghệ";
    }
    cccdEmployer.textContent = emp;
  }

  let cccdGovTitle = document.getElementById('cccd-gov-title-val');
  if (cccdGovTitle) {
    cccdGovTitle.textContent = char.job || "Không";
  }

  let cccdPartyTitle = document.getElementById('cccd-party-title-val');
  if (cccdPartyTitle) {
    cccdPartyTitle.textContent = (char.cadreRecord && char.cadreRecord.partyMember) ? (char.cadreRecord.partyTitle || "Đảng viên") : "Quần chúng";
  }

  let cccdPartyAgeRow = document.getElementById('cccd-party-age-row');
  let cccdPartyAge = document.getElementById('cccd-party-age-val');
  if (cccdPartyAgeRow && cccdPartyAge) {
    if (char.cadreRecord && char.cadreRecord.partyMember) {
      cccdPartyAgeRow.style.display = "block";
      cccdPartyAge.textContent = (char.cadreRecord.partyAge || 0) + " năm";
    } else {
      cccdPartyAgeRow.style.display = "none";
    }
  }

  // Financial Info
  let cccdSalary = document.getElementById('cccd-salary-val');
  if (cccdSalary) {
    cccdSalary.textContent = char.salary ? formatNumber(char.salary) + " đ/tháng" : (char.job.includes("Sinh viên") || char.job.includes("Học sinh") || char.job.includes("Thất nghiệp") ? "0 đ/tháng" : "12.000.000 đ/tháng");
  }

  let cccdPension = document.getElementById('cccd-pension-val');
  if (cccdPension) {
    cccdPension.textContent = (char.cadreRecord && char.cadreRecord.pensionAmount) ? formatNumber(char.cadreRecord.pensionAmount) + " đ/tháng" : "0 đ/tháng";
  }

  let cccdGrease = document.getElementById('cccd-grease-val');
  if (cccdGrease) {
    cccdGrease.textContent = (char.cadreRecord && char.cadreRecord.greaseEarned) ? formatNumber(char.cadreRecord.greaseEarned) + " đ" : "0 đ";
  }

  let cccdPassive = document.getElementById('cccd-passive-val');
  if (cccdPassive) {
    let passiveAmt = 0;
    if (state.assets && state.assets.realEstate) {
      passiveAmt += state.assets.realEstate.reduce((sum, r) => sum + (r.rent || 0), 0);
    }
    cccdPassive.textContent = formatNumber(passiveAmt) + " đ/tháng";
  }

  let cccdCreditRating = document.getElementById('cccd-credit-rating-val');
  if (cccdCreditRating) {
    let score = char.creditScore || 600;
    let rating = "B (Trung bình)";
    if (score >= 800) rating = "AAA (Xuất sắc)";
    else if (score >= 700) rating = "AA (Tốt)";
    else if (score >= 600) rating = "A (Khá)";
    else if (score >= 400) rating = "B (Trung bình)";
    else rating = "D (Yếu)";
    cccdCreditRating.textContent = rating;
  }

  let cccdBhxh = document.getElementById('cccd-bhxh-val');
  if (cccdBhxh) {
    let months = (char.cadreRecord && char.cadreRecord.bhxhMonths) ? char.cadreRecord.bhxhMonths : 0;
    cccdBhxh.textContent = months > 0 ? months + " tháng đóng" : "Chưa đóng";
  }

  // Adjust join party button
  let joinBtn = document.getElementById('btn-join-party');
  if (joinBtn) {
    if (char.cadreRecord && char.cadreRecord.partyMember) {
      joinBtn.style.display = "none";
    } else {
      joinBtn.style.display = "block";
    }
  }

  // Adjust early retirement button
  let retireBtn = document.getElementById('btn-retire-early-cccd');
  if (retireBtn) {
    if (char.age >= 50 && char.job !== "Nghỉ hưu" && char.job !== "Thất nghiệp") {
      retireBtn.style.display = "block";
    } else {
      retireBtn.style.display = "none";
    }
  }

  openPopup('popup-citizen-id');
}

function applyToJoinParty() {
  let char = state.character;
  if (!char) return;
  char.cadreRecord = char.cadreRecord || { partyMember: false, partyAge: 0, partyTitle: "Quần chúng ưu tú" };
  if (char.cadreRecord.partyMember) {
    alert("Bạn đã là Đảng viên rồi!");
    return;
  }
  if (char.age < 18) {
    alert("Yêu cầu từ 18 tuổi trở lên để phấn đấu kết nạp Đảng.");
    return;
  }
  
  if (char.stats.integrity > 65 && char.stats.intellect > 60) {
    char.cadreRecord.partyMember = true;
    char.cadreRecord.partyAge = 0;
    char.cadreRecord.partyTitle = "Đảng viên dự bị";
    char.stats.prestige = Math.min(100, char.stats.prestige + 15);
    if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playSuccess === 'function') {
      AudioSynth.playSuccess();
    }
    addLog("🚩 THÀNH TỰU: Bạn vinh dự được kết nạp vào Đảng Cộng sản Việt Nam sau thời gian dài phấn đấu ưu tú!", "ACHIEVEMENT");
    alert("Chúc mừng! Bạn đã được xét duyệt kết nạp vào Đảng Cộng sản Việt Nam.");
    closePopup('popup-citizen-id');
    updateUI();
  } else {
    alert("Đơn xin kết nạp bị từ chối. Bạn cần tích lũy thêm điểm Liêm chính (>65%) và Trí tuệ (>60%) để chứng tỏ bản lĩnh.");
  }
}

function resignFromJob() {
  let char = state.character;
  if (!char) return;
  if (char.job === "Trẻ sơ sinh" || char.job === "Học sinh" || char.job === "Sinh viên") {
    alert("Bạn chưa đi làm chính thức để từ chức!");
    return;
  }
  if (char.job === "Thất nghiệp" || char.job === "Nghỉ hưu") {
    alert("Bạn hiện không có việc làm!");
    return;
  }
  let confirmResign = confirm("Bạn có chắc chắn muốn nộp đơn xin nghỉ việc / từ chức vị trí " + char.job + "?");
  if (confirmResign) {
    addLog("Bạn đã chính thức nộp đơn nghỉ việc, rời vị trí " + char.job + " và trở thành Thất nghiệp.", "NEGATIVE");
    char.job = "Thất nghiệp";
    char.salary = 0;
    if (char.cadreRecord) {
      char.cadreRecord.partyTitle = "Quần chúng";
    }
    char.stats.prestige = Math.max(0, char.stats.prestige - 20);
    closePopup('popup-citizen-id');
    updateUI();
  }
}

function retireEarly() {
  let char = state.character;
  if (!char) return;
  if (char.age < 50) {
    alert("Yêu cầu từ 50 tuổi trở lên để có thể nghỉ hưu dưỡng già.");
    return;
  }
  let confirmRetire = confirm("Bạn có chắc chắn muốn nộp đơn nghỉ hưu? Bạn sẽ nhận lương hưu hàng năm thay vì lương cứng.");
  if (confirmRetire) {
    char.cadreRecord = char.cadreRecord || {};
    char.cadreRecord.isRetired = true;
    char.cadreRecord.pensionAmount = Math.round((char.salary || 12000000) * 0.70);
    char.job = "Nghỉ hưu";
    char.salary = 0;
    addLog("Bạn nghỉ hưu dưỡng già. Nhận lương hưu trí hàng tháng: " + formatNumber(char.cadreRecord.pensionAmount) + " đ.", "POSITIVE");
    updateUI();
  }
}

function requestEarlyRetirement() {
  retireEarly();
  closePopup('popup-citizen-id');
}


/* ==========================================================================
   EXTENSION: PERSONAL SOCIAL MEDIA INTERACTIVE CONTROLLER
   ========================================================================== */

let selectedSocialPlatformKey = null;

function openSocialManagement(key) {
  selectedSocialPlatformKey = key;
  let p = state.character.socialMedia[key];
  if (!p) return;
  
  openPopup('popup-social-management');
  
  document.getElementById('social-platform-title').innerHTML = "📱 " + p.platform.toUpperCase() + " - QUẢN LÝ HOẠT ĐỘNG";
  
  let infoEl = document.getElementById('social-channel-info');
  let statusText = p.created ? "<span style='color:#10b981;font-weight:bold;'>Đã thiết lập</span>" : "<span style='color:#f87171;'>Chưa tạo kênh</span>";
  let tickText = p.verified ? "<span style='color:#22d3ee;font-weight:bold;'>Đã cấp tích xanh ✔️</span>" : "<span style='color:var(--color-text-muted);'>Chưa xác minh</span>";
  let mcnText = p.mcn ? "<strong style='color:#fb923c;'>" + p.mcn + "</strong>" : "<span style='color:var(--color-text-muted);'>Không tham gia</span>";
  
  let affiliateText = "<span style='color:var(--color-text-muted);'>Tắt kiếm tiền liên kết</span>";
  if (p.hasAffiliate && p.affiliateProduct) {
    affiliateText = "<span style='color:#a855f7;font-weight:bold;'>" + p.affiliateProduct + "</span>";
  }
  
  infoEl.innerHTML = 
    "<div style='text-align:center; font-size:3.5rem; margin-bottom:5px;'>" + p.icon + "</div>" +
    "<div style='font-weight:700; color:#fff; text-align:center; font-size:0.85rem;'>" + p.platform + "</div>" +
    "<div style='font-size:0.7rem; color:var(--color-text-muted); text-align:center; margin-bottom:8px;'>Trạng thái: " + statusText + "</div>" +
    "<div style='font-size:0.7rem; display:flex; flex-direction:column; gap:4px; border-top:1px solid var(--border-light); padding-top:8px;'>" +
      "<div>❖ Tên kênh: <strong style='color:#22d3ee;'>" + p.name + "</strong></div>" +
      "<div>❖ Follower: <strong>" + formatNumber(p.followers) + " flws</strong></div>" +
      "<div>❖ Lượt xem: <strong>" + formatNumber(p.views) + " views</strong></div>" +
      "<div>❖ Tích xanh: <strong>" + tickText + "</strong></div>" +
      "<div>❖ Mạng MCN: <strong>" + mcnText + "</strong></div>" +
      "<div>❖ Liên kết: <strong>" + affiliateText + "</strong></div>" +
      "<div>❖ Hội viên: <strong>" + (p.membersCount ? formatNumber(p.membersCount) : "0") + " người</strong> (Giá: " + (p.membershipPrice ? formatNumber(p.membershipPrice) + 'đ' : 'Tắt') + ")</div>" +
    "</div>";
  
  let actionsEl = document.getElementById('social-channel-actions');
  actionsEl.innerHTML = "";
  
  if (!p.created) {
    actionsEl.innerHTML = 
      "<div style='text-align:center; color:var(--color-text-muted); margin-top:60px; font-size:0.8rem; line-height:1.5;'>" +
        "Bạn chưa tạo kênh trên nền tảng " + p.platform + ". Hãy khởi tạo ngay hôm nay để bắt đầu con đường trở thành KOLs / Creator triệu view!<br><br>" +
        "<button class='btn-primary' style='background:#22d3ee; color:#000; width:180px; margin: 10px auto 0 auto;' onclick='createOrRenameSocialChannel()'>🚀 Thiết lập & Tạo kênh</button>" +
      "</div>";
    return;
  }
  
  let tickCost = (key === 'youtube' || key === 'x') ? 20000000 : 5000000;
  let tickBtn = p.verified 
    ? "<button class='btn-primary' style='background:rgba(255,255,255,0.05); color:var(--color-text-muted); border:1px solid var(--border-light); margin:0;' disabled>✔️ Đã sở hữu Tích xanh chính chủ</button>"
    : "<button class='btn-primary' style='background:rgba(34,211,238,0.15); color:#22d3ee; border:1px solid rgba(34,211,238,0.3); margin:0;' onclick='buySocialVerifiedTick(" + tickCost + ")'>✔️ Đăng ký mua Tích xanh chính chủ (-" + formatNumber(tickCost) + " đ)</button>";
    
  let mcnBtn = p.mcn
    ? `<button class='btn-primary' style='background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.3); margin:0;' onclick="joinSocialMCN('leave')">🚪 Rời mạng lưới MCN hiện tại</button>`
    : `<button class='btn-primary' style='background:rgba(249,146,60,0.15); color:#fb923c; border:1px solid rgba(249,146,60,0.3); margin:0;' onclick="chooseSocialMCNNetwork()">🤝 Ký hợp đồng gia nhập MCN hàng đầu...</button>`;
    
  let affiliateBtn = p.hasAffiliate
    ? "<button class='btn-primary' style='background:rgba(168,85,247,0.15); color:#c084fc; border:1px solid rgba(168,85,247,0.3); margin:0;' onclick='chooseSocialAffiliateProduct()'>🔗 Cấu hình tiếp thị liên kết (Thay đổi hoặc Hủy)</button>"
    : "<button class='btn-primary' style='background:rgba(168,85,247,0.15); color:#c084fc; border:1px solid rgba(168,85,247,0.3); margin:0;' onclick='chooseSocialAffiliateProduct()'>🔗 Tham gia tiếp thị liên kết Shopee/Lazada (Nhận hoa hồng thụ động)</button>";
    
  actionsEl.innerHTML = 
    "<button class='btn-primary' style='background:rgba(59,130,246,0.15); color:#60a5fa; border:1px solid rgba(59,130,246,0.3); margin:0;' onclick='createOrRenameSocialChannel()'>✍️ Đổi tên thương hiệu / Kênh cá nhân</button>" +
    "<div style='border-top:1px dashed var(--border-light); margin:4px 0;'></div>" +
    "<div style='display:grid; grid-template-columns:1fr 1fr; gap:8px;'>" +
      `<button class='btn-primary' style='background:#10b981; margin:0;' onclick="postSocialContent('post')">📝 Đăng bài viết / Clip free (Không giới hạn)</button>` +
      `<button class='btn-primary' style='background:#ca8a04; margin:0;' onclick="postSocialContent('livestream')">🎥 Livestream tương tác free (Không giới hạn)</button>` +
    "</div>" +
    "<div style='border-top:1px dashed var(--border-light); margin:4px 0;'></div>" +
    tickBtn +
    affiliateBtn +
    mcnBtn +
    "<div style='border-top:1px dashed var(--border-light); margin:4px 0;'></div>" +
    "<div style='display:flex; flex-direction:column; gap:6px;'>" +
      "<label style='font-size:0.65rem; font-weight:700; color:var(--color-text-muted);'>BƠM QUẢNG CÁO TĂNG TRƯỞNG REACH (ADS):</label>" +
      "<div style='display:grid; grid-template-columns:1fr 1fr; gap:6px;'>" +
        "<button class='btn-mini btn-mini-buy' onclick='boostSocialViews(5000000, 10000)'>🚀 Gói 10k (-5 Tr)</button>" +
        "<button class='btn-mini btn-mini-buy' onclick='boostSocialViews(20000000, 50000)'>🔥 Gói 50k (-20 Tr)</button>" +
        "<button class='btn-mini btn-mini-buy' onclick='boostSocialViews(70000000, 200000)'>⚡ Gói 200k (-70 Tr)</button>" +
        "<button class='btn-mini btn-mini-buy' onclick='boostSocialViews(300000000, 1000000)'>💎 Gói Triệu View (-300 Tr)</button>" +
      "</div>" +
      "<button class='btn-primary' style='background:rgba(6,182,212,0.2); color:#22d3ee; border:1px solid rgba(6,182,212,0.4); margin:2px 0 0 0; font-size:0.7rem; padding:4px;' onclick='customBoostSocialViews()'>⚙️ Tự nhập số tiền Ads tùy chọn theo ý mình...</button>" +
    "</div>" +
    "<div class='form-group' style='margin-top:4px;'>" +
      "<label style='font-size:0.65rem; font-weight:700; color:var(--color-text-muted);'>CẤP PHÍ THAM GIA HỘI VIÊN (MEMBERSHIP PRICE):</label>" +
      "<select class='form-select' style='font-size:0.7rem; padding:4px;' onchange='setSocialMembership(this.value)'>" +
        "<option value='0' " + (p.membershipPrice === 0 ? 'selected' : '') + ">Tắt tính năng hội viên</option>" +
        "<option value='20000' " + (p.membershipPrice === 20000 ? 'selected' : '') + ">20.000 đ/tháng (Nhiều hội viên tham gia)</option>" +
        "<option value='50000' " + (p.membershipPrice === 50000 ? 'selected' : '') + ">50.000 đ/tháng</option>" +
        "<option value='100000' " + (p.membershipPrice === 100000 ? 'selected' : '') + ">100.000 đ/tháng</option>" +
        "<option value='200000' " + (p.membershipPrice === 200000 ? 'selected' : '') + ">200.000 đ/tháng (Cao cấp, ít hội viên)</option>" +
      "</select>" +
    "</div>" +
    "<div style='margin-top:4px;' id='social-brand-deals'>" +
      "<button class='btn-primary' style='background:#ca8a04; border:none; margin:0;' onclick='cooperateWithBrand()'>🤝 Nhận hợp đồng quảng cáo ngành hàng (Booking QC)</button>" +
    "</div>";
}

function createOrRenameSocialChannel() {
  let key = selectedSocialPlatformKey;
  let p = state.character.socialMedia[key];
  if (!p) return;
  
  let currentName = p.name || p.platform;
  let newName = prompt("Nhập tên thương hiệu / kênh cá nhân mới cho " + p.platform + ":", currentName);
  if (newName === null) return;
  newName = newName.trim();
  if (!newName) newName = p.platform + " Creator";
  
  p.name = newName;
  p.created = true;
  if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playSuccess === 'function') {
    AudioSynth.playSuccess();
  }
  addLog("Đã thiết lập kênh mạng xã hội: \"" + p.name + "\" trên nền tảng " + p.platform + ".", "POSITIVE");
  openSocialManagement(key);
  renderSocialMediaPanel();
  updateUI();
}

function buySocialVerifiedTick(cost) {
  let char = state.character;
  let key = selectedSocialPlatformKey;
  let p = char.socialMedia[key];
  if (!p) return;
  
  if (char.cash < cost) {
    alert("Bạn không đủ tiền mặt! Cần: " + formatNumber(cost) + " đ");
    return;
  }
  
  char.cash -= cost;
  p.verified = true;
  char.stats.prestige = Math.min(100, char.stats.prestige + 10);
  if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playSuccess === 'function') {
    AudioSynth.playSuccess();
  }
  if (typeof EffectEngine !== 'undefined' && typeof EffectEngine.triggerConfetti === 'function') {
    EffectEngine.triggerConfetti();
  }
  addLog("Đã mua tích xanh xác minh danh tính cho kênh \"" + p.name + "\": -" + formatNumber(cost) + " đ.", "POSITIVE");
  openSocialManagement(key);
  renderSocialMediaPanel();
  updateUI();
}

function postSocialContent(type) {
  let char = state.character;
  let key = selectedSocialPlatformKey;
  let p = char.socialMedia[key];
  if (!p) return;
  
  let factor = 1.0;
  if (p.verified) factor += 0.5;
  if (p.mcn) factor += 0.3;
  
  if (type === 'post') {
    let eq = char.dna.eq || 50;
    let flwsGained = Math.round((50 + Math.floor(Math.random() * 150) + eq * 2) * factor);
    let viewsGained = flwsGained * (50 + Math.floor(Math.random() * 10));
    
    p.followers += flwsGained;
    if (typeof normalizeSocialStats === 'function') normalizeSocialStats(p);
    p.views += viewsGained;
    char.stats.happiness = Math.min(100, char.stats.happiness + 2);
    
    if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playSuccess === 'function') {
      AudioSynth.playSuccess();
    }
    addLog("Đăng nội dung/sản xuất video lên \"" + p.name + "\": Thu hút +" + formatNumber(viewsGained) + " lượt xem, +" + formatNumber(flwsGained) + " người theo dõi.", "POSITIVE");
    alert("ĐĂNG BÀI THÀNH CÔNG!\n\nKênh \"" + p.name + "\" nhận thêm:\n+ " + formatNumber(viewsGained) + " lượt xem\n+ " + formatNumber(flwsGained) + " người theo dõi");
  } 
  else if (type === 'livestream') {
    let eq = char.dna.eq || 50;
    let app = char.dna.appearance || 50;
    let score = (eq + app) / 2;
    
    let roll = Math.random();
    if (roll < 0.85) {
      let flwsGained = Math.round((100 + Math.floor(Math.random() * 300) + score * 3) * factor);
      
      // Số người xem đồng thời bằng 20% lượng follower của kênh, tối thiểu 500 người
      let liveViewers = Math.round(p.followers * 0.2) + flwsGained * 5;
      if (liveViewers < 500) liveViewers = 500;
      
      let donations = Math.round(flwsGained * (10000 + Math.floor(Math.random() * 5000)));
      
      // Mua sản phẩm affiliate trực tiếp khi livestream
      let affiliateEarns = 0;
      let affText = "";
      if (p.hasAffiliate && p.affiliateCommission) {
        let sales = Math.round(liveViewers * 0.02); // 2% người xem mua hàng trực tiếp
        if (sales > 0) {
          affiliateEarns = sales * p.affiliateCommission;
          char.cash += affiliateEarns;
          affText = "\n+ Nhận hoa hồng liên kết: +" + formatNumber(affiliateEarns) + " đ (" + formatNumber(sales) + " đơn hàng)";
        }
      }
      
      p.followers += flwsGained;
      if (typeof normalizeSocialStats === 'function') normalizeSocialStats(p);
      p.views += flwsGained * 50;
      char.cash += donations;
      
      if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playSuccess === 'function') {
        AudioSynth.playSuccess();
      }
      if (typeof EffectEngine !== 'undefined' && typeof EffectEngine.triggerCoinRain === 'function') {
        EffectEngine.triggerCoinRain();
      }
      addLog("Livestream trên \"" + p.name + "\": Thu hút " + formatNumber(liveViewers) + " người xem đồng thời. Donate: +" + formatNumber(donations) + " đ." + (affiliateEarns > 0 ? " Hoa hồng liên kết: +" + formatNumber(affiliateEarns) + " đ." : ""), "POSITIVE");
      alert("LIVESTREAM THÀNH CÔNG!\n\nThu hút: " + formatNumber(liveViewers) + " người xem trực tiếp\n\nNhận được:\n+ " + formatNumber(flwsGained) + " người theo dõi\n+ " + formatNumber(donations) + " đ tiền mặt donate" + affText);
    } else {
      let lost = Math.round(p.followers * 0.05);
      p.followers = Math.max(0, p.followers - lost);
      addLog("Lỡ lời cãi nhau với viewer khi livestream trên \"" + p.name + "\", bị anti-fan tẩy chay: -" + formatNumber(lost) + " flws.", "NEGATIVE");
      alert("PHẢN PHẢN ỨNG NGƯỢC!\n\nBạn lỡ lời xúc phạm người xem, bị tẩy chay mất -" + formatNumber(lost) + " người theo dõi.");
    }
  }
  
  openSocialManagement(key);
  renderSocialMediaPanel();
  updateUI();
}

function setSocialMembership(val) {
  let key = selectedSocialPlatformKey;
  let p = state.character.socialMedia[key];
  if (!p) return;
  
  p.membershipPrice = parseInt(val);
  if (typeof normalizeSocialStats === 'function') {
    normalizeSocialStats(p);
  }
  if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playClick === 'function') {
    AudioSynth.playClick();
  }
  addLog("Thay đổi mức giá tham gia Hội viên của kênh \"" + p.name + "\" thành: " + (val > 0 ? formatNumber(val) + " đ/tháng" : "Tắt") + ".");
  openSocialManagement(key);
  renderSocialMediaPanel();
  updateUI();
}

function toggleSocialAffiliate(enable) {
  let key = selectedSocialPlatformKey;
  let p = state.character.socialMedia[key];
  if (!p) return;
  
  p.hasAffiliate = enable;
  if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playClick === 'function') {
    AudioSynth.playClick();
  }
  addLog("Cấu hình liên kết tiếp thị Shopee/Lazada của \"" + p.name + "\": " + (enable ? "Kích hoạt" : "Hủy bỏ") + ".");
  openSocialManagement(key);
  renderSocialMediaPanel();
  updateUI();
}

function joinSocialMCN(action) {
  let key = selectedSocialPlatformKey;
  let p = state.character.socialMedia[key];
  if (!p) return;
  
  if (action === 'join') {
    let mcns = ["Schannel MCN", "Điền Quân Network", "Metub Network", "VTVCab MCN"];
    let mcn = mcns[Math.floor(Math.random() * mcns.length)];
    p.mcn = mcn;
    addLog("Ký hợp đồng độc quyền gia nhập đại gia đình \"" + mcn + "\".", "POSITIVE");
    alert("GIA NHẬP MCN THÀNH CÔNG!\n\nKênh \"" + p.name + "\" chính thức trực thuộc quản lý của " + mcn + ".");
  } else {
    p.mcn = null;
    addLog("Đơn phương chấm dứt hợp đồng MCN, tự vận hành kênh độc lập.", "NEGATIVE");
    alert("Đã rời MCN thành công.");
  }
  
  openSocialManagement(key);
  renderSocialMediaPanel();
  updateUI();
}

function boostSocialViews(cost, amount) {
  let char = state.character;
  let key = selectedSocialPlatformKey;
  let p = char.socialMedia[key];
  if (!p) return;
  
  if (char.cash < cost) {
    alert("Không đủ tiền mặt để thanh toán chiến dịch Ads!");
    return;
  }
  
  char.cash -= cost;
  p.views += amount;
  let newFlws = Math.round(amount / 50);
  p.followers += newFlws;
  if (typeof normalizeSocialStats === 'function') normalizeSocialStats(p);
  
  if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playSuccess === 'function') {
    AudioSynth.playSuccess();
  }
  addLog("Chi " + formatNumber(cost) + " đ chạy Ads tăng tương tác: Thu hoạch +" + formatNumber(amount) + " views, +" + formatNumber(newFlws) + " followers.", "POSITIVE");
  alert("BƠM VIEW THÀNH CÔNG!\n\nReach tăng mạnh:\n+ " + formatNumber(amount) + " lượt xem\n+ " + formatNumber(newFlws) + " người theo dõi");
  
  openSocialManagement(key);
  renderSocialMediaPanel();
  updateUI();
}

function cooperateWithBrand() {
  let char = state.character;
  let key = selectedSocialPlatformKey;
  let p = char.socialMedia[key];
  if (!p) return;
  
  if (p.followers < 50000) {
    alert("Yêu cầu tối thiểu 50.000 người theo dõi để nhận booking từ nhãn hàng!");
    return;
  }
  
  let brandName = "Shopee Vietnam";
  let payout = 50000000;
  
  if (p.followers > 500000) {
    brandName = "VinFast EV";
    payout = 800000000;
  } else if (p.followers > 200000) {
    brandName = "Heineken Silver";
    payout = 250000000;
  }
  
  let roll = Math.random();
  if (roll < 0.90) {
    char.cash += payout;
    char.stats.prestige = Math.min(100, char.stats.prestige + 8);
    if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playSuccess === 'function') {
      AudioSynth.playSuccess();
    }
    if (typeof EffectEngine !== 'undefined' && typeof EffectEngine.triggerConfetti === 'function') {
      EffectEngine.triggerConfetti();
    }
    addLog("Hợp tác quảng cáo: Nhận hợp đồng tài trợ từ nhãn hàng " + brandName + ", bỏ túi riêng +" + formatNumber(payout) + " đ.", "ACHIEVEMENT");
    alert("BOOKING THÀNH CÔNG!\n\nBạn thực hiện chiến dịch quảng cáo cho " + brandName + " thành công.\nNhận thanh toán: + " + formatNumber(payout) + " đ");
  } else {
    char.stats.integrity = Math.max(5, char.stats.integrity - 15);
    addLog("Sự cố PR: Quảng cáo nhãn hàng kém chất lượng cho " + brandName + ", bị cộng đồng mạng bóc phốt và chỉ trích.", "NEGATIVE");
    alert("SỰ CỐ PR!\n\nQuảng cáo nhãn hàng kém chất lượng gây phản ứng dữ dội. Liêm chính giảm.");
  }
  
  openSocialManagement(key);
  renderSocialMediaPanel();
  updateUI();
}

function processSocialMediaAnnualRevenue(char) {
  let media = char.socialMedia;
  if (!media) return;
  
  let totalAdRevenue = 0;
  let totalMemberRevenue = 0;
  let totalAffiliateRevenue = 0;
  
  for (let key in media) {
    let p = media[key];
    if (!p.created) continue;
    
    let baseGrowth = 100 + Math.floor(Math.random() * 200);
    if (p.verified) baseGrowth = Math.round(baseGrowth * 1.5);
    if (p.mcn) baseGrowth = Math.round(baseGrowth * 1.35);
    p.followers += baseGrowth;
    if (typeof normalizeSocialStats === 'function') normalizeSocialStats(p);
    
    let viewGrowth = baseGrowth * 50;
    p.views += viewGrowth;
    
    p.membershipPrice = p.membershipPrice || 0;
    if (p.membershipPrice > 0) {
      let memberRatio = 0.01;
      if (p.membershipPrice > 100000) memberRatio = 0.002;
      else if (p.membershipPrice > 50000) memberRatio = 0.005;
      
      p.membersCount = Math.round(p.followers * memberRatio);
      let pEarns = p.membersCount * p.membershipPrice * 12;
      totalMemberRevenue += pEarns;
    } else {
      p.membersCount = 0;
    }
    
    if (p.hasAffiliate) {
      let affiliateEarns = Math.round(p.followers * 0.05 * (10000 + Math.floor(Math.random() * 5000)));
      totalAffiliateRevenue += affiliateEarns;
    }
    
    if (p.views > 100000) {
      let cpm = 100;
      if (key === 'youtube') cpm = 250;
      let adEarns = Math.round(p.views * (cpm / 1000));
      if (p.mcn) {
        adEarns = Math.round(adEarns * 0.85);
      }
      totalAdRevenue += adEarns;
    }

    // Kiểm tra các mốc Milestone Follower nhận thưởng tiền mặt cực khủng từ nền tảng
    p.milestonesReached = p.milestonesReached || [];
    let milestones = [
      { flws: 10000, bonus: 15000000, name: "Nút Bạc Tập Sự" },
      { flws: 50000, bonus: 50000000, name: "Nút Đồng Tiêu Biểu" },
      { flws: 100000, bonus: 200000000, name: "Nút Bạc Vinh Danh" },
      { flws: 500000, bonus: 1000000000, name: "Nút Vàng Danh Giá" },
      { flws: 1000000, bonus: 5000000000, name: "Nút Kim Cương Thượng Lưu" }
    ];
    milestones.forEach(m => {
      if (p.followers >= m.flws && !p.milestonesReached.includes(m.flws)) {
        p.milestonesReached.push(m.flws);
        char.cash += m.bonus;
        char.stats.prestige = Math.min(100, char.stats.prestige + 15);
        addLog("🎉 CỘT MỐC MXH: Kênh \"" + p.name + "\" đạt " + formatNumber(m.flws) + " flws! Nhận tiền thưởng \"" + m.name + "\": +" + formatNumber(m.bonus) + " đ.", "ACHIEVEMENT");
        if (typeof EffectEngine !== 'undefined' && typeof EffectEngine.triggerConfetti === 'function') {
          EffectEngine.triggerConfetti();
        }
        if (typeof EffectEngine !== 'undefined' && typeof EffectEngine.triggerCoinRain === 'function') {
          EffectEngine.triggerCoinRain();
        }
      }
    });
  }
  
  let totalRevenue = totalAdRevenue + totalMemberRevenue + totalAffiliateRevenue;
  if (totalRevenue > 0) {
    char.cash += totalRevenue;
    addLog("Thu nhập từ Mạng Xã Hội: Nhận +" + formatNumber(totalRevenue) + " đ (QC: " + formatNumber(totalAdRevenue) + " đ, Hội viên: " + formatNumber(totalMemberRevenue) + " đ, Affiliate: " + formatNumber(totalAffiliateRevenue) + " đ).", "POSITIVE");
  }
}


/* ==========================================================================
   HELPER FOR MONTHLY SALARY & STOCK PRICES FLUCTUATIONS
   ========================================================================== */

function getMonthlySalary() {
  let char = state.character;
  if (!char || !char.alive || char.jail) return 0;
  
  let jobSalary = 0;
  
  if (char.job !== "Trẻ sơ sinh" && char.job !== "Học sinh" && char.job !== "Sinh viên" && char.job !== "Thất nghiệp") {
    if (char.job === "Nghỉ hưu") {
      jobSalary = (char.cadreRecord && char.cadreRecord.pensionAmount) ? char.cadreRecord.pensionAmount : 0;
    } else {
      let isPolice = char.job.includes("Công an") || char.job.includes("Cảnh sát") || char.job.includes("Cơ động") || char.job.includes("An ninh");
      if (isPolice && char.militaryRank) {
        let salaries = { "Thiếu úy": 12000000, "Trung úy": 15000000, "Đại úy": 18000000, "Thiếu tá": 22000000, "Trung tá": 26000000, "Thượng tá": 32000000, "Đại tá": 40000000 };
        jobSalary = salaries[char.militaryRank] || 12000000;
      } else if (char.politicsLevel !== undefined && char.politicsLevel >= 1) {
        jobSalary = char.politicsLevel * 25000000;
      } else if (char.job.includes("CTO") || char.job.includes("Giám đốc")) {
        jobSalary = 150000000;
      } else if (char.job.includes("Senior") || char.job.includes("Quản lý")) {
        jobSalary = 100000000;
      } else if (char.job.includes("Junior") || char.job.includes("Chuyên viên")) {
        jobSalary = 60000000;
      } else if (char.job.includes("Shipper") || char.job.includes("Công nhân") || char.job.includes("Lao động tự do")) {
        jobSalary = 15000000;
      } else {
        jobSalary = char.salary || 12000000;
      }
    }
  }

  // Cộng lương điều hành / thù lao hội đồng quản trị của các công ty sở hữu (1% định giá/năm)
  if (char.companies && char.companies.length > 0) {
    char.companies.forEach(co => {
      let execSalary = Math.min(1000000000, Math.round((co.valuation * 0.01) / 12));
      jobSalary += execSalary;
    });
  }
  
  let socialSalary = 0;
  if (typeof getSocialMediaMonthlySalary === 'function') {
    socialSalary = getSocialMediaMonthlySalary();
  }
  
  let listSalary = 0;
  if (typeof getListCompanyExecutiveSalary === 'function') {
    listSalary = getListCompanyExecutiveSalary();
  }
  
  return jobSalary + socialSalary + listSalary;
}

function updateStockMarketPrices() {
  state.stockPreviousPrices = { ...state.stockPrices };
  for (let ticker in state.stockPrices) {
    let price = state.stockPrices[ticker];
    let changePercent = -0.12 + Math.random() * 0.25;
    
    if (Math.random() < 0.05) {
      changePercent = 0.20 + Math.random() * 0.20;
    } else if (Math.random() < 0.05) {
      changePercent = -0.20 - Math.random() * 0.15;
    }
    
    let newPrice = Math.max(1000, Math.round(price * (1 + changePercent)));
    state.stockPrices[ticker] = newPrice;
  }
}


/* ==========================================================================
   EXTENSION: MULTIPLE AFFILIATES, MCNS, AND CUSTOM ADS BOOSTS
   ========================================================================== */

function chooseSocialAffiliateProduct() {
  let key = selectedSocialPlatformKey;
  let p = state.character.socialMedia[key];
  let char = state.character;
  if (!p) return;
  
  let products = [
    { name: "Thời trang & Mỹ phẩm (Shopee)", commission: 50, prestige: 5, desc: "Hoa hồng 50đ/follower, cộng 5% Uy tín thương hiệu" },
    { name: "Đồ gia dụng & Điện tử (Lazada)", commission: 120, prestige: 2, desc: "Hoa hồng 120đ/follower, cộng 2% Uy tín thương hiệu" },
    { name: "Khóa học trực tuyến (Unica)", commission: 300, prestige: -10, desc: "Hoa hồng cực cao 300đ/follower, nhưng giảm -10% Uy tín do quảng cáo khóa học rác" },
    { name: "Đồ sưu tầm & Cổ vật (Sàn Cổ Vật)", commission: 500, prestige: 20, desc: "Hoa hồng khủng 500đ/follower, cộng 20% Uy tín thương hiệu. (Yêu cầu Uy tín nhân vật >70%)" }
  ];
  
  state.activeEvent = {
    title: "LỰA CHỌN SẢN PHẨM TIẾP THỊ LIÊN KẾT (AFFILIATE)",
    tag: "career",
    desc: "Hãy chọn ngành hàng/sản phẩm mà bạn muốn gắn link tiếp thị liên kết trên kênh \"" + p.name + "\":",
    options: products.map(prod => ({
      text: prod.name + " (" + prod.desc + ")",
      action: () => {
        if (prod.name.includes("Cổ vật") && state.character.stats.prestige < 70) {
          alert("Uy tín thương hiệu của bạn quá thấp để các nhãn hàng cổ vật cao cấp duyệt hợp đồng!");
          return;
        }
        p.hasAffiliate = true;
        p.affiliateProduct = prod.name;
        p.affiliateCommission = prod.commission;
        p.affiliatePrestigeMod = prod.prestige;
        char.stats.prestige = Math.min(100, Math.max(0, char.stats.prestige + prod.prestige));
        addLog("Đã gắn link affiliate ngành hàng \"" + prod.name + "\" cho kênh \"" + p.name + "\".", "POSITIVE");
        updateUI();
      }
    })).concat([{
      text: "Tắt kiếm tiền liên kết (Hủy gắn link)",
      action: () => {
        p.hasAffiliate = false;
        p.affiliateProduct = null;
        p.affiliateCommission = 0;
        addLog("Đã hủy gắn link tiếp thị liên kết cho kênh \"" + p.name + "\".");
        updateUI();
      }
    }])
  };
  
  closePopup('popup-social-management');
  renderEventCard();
}

function chooseSocialMCNNetwork() {
  let key = selectedSocialPlatformKey;
  let p = state.character.socialMedia[key];
  if (!p) return;
  
  let mcns = [
    { name: "Schannel MCN", cut: 0.15, followerBoost: 1.35, prestigeBoost: 10, desc: "Chia sẻ 15% doanh thu, tăng 35% lượt theo dõi tự nhiên, +10% Uy tín hàng năm" },
    { name: "Metub Network (YouTube Specialist)", cut: 0.12, followerBoost: 1.50, prestigeBoost: 2, desc: "Chia sẻ 12% doanh thu, tăng 50% lượt theo dõi/views, +2% Uy tín hàng năm" },
    { name: "Điền Quân Media (Showbiz & Livestream)", cut: 0.20, followerBoost: 1.25, prestigeBoost: 15, desc: "Chia sẻ 20% doanh thu, tăng 25% lượt theo dõi, nhận thêm +30% tiền donate khi Livestream" },
    { name: "VTVCab Network", cut: 0.10, followerBoost: 1.20, prestigeBoost: 25, desc: "Chia sẻ cực thấp 10% doanh thu, tăng 20% lượt theo dõi, nhận +25% Uy tín quốc gia hàng năm" }
  ];
  
  state.activeEvent = {
    title: "KÝ HỢP ĐỒNG GIA NHẬP MẠNG LƯỚI ĐA KÊNH (MCN)",
    tag: "career",
    desc: "Hãy chọn MCN đối tác chiến lược để ký hợp đồng bảo trợ truyền thông cho kênh \"" + p.name + "\":",
    options: mcns.map(m => ({
      text: m.name + " (" + m.desc + ")",
      action: () => {
        p.mcn = m.name;
        p.mcnCut = m.cut;
        p.mcnFollowerBoost = m.followerBoost;
        p.mcnPrestigeBoost = m.prestigeBoost;
        
        if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playSuccess === 'function') {
          AudioSynth.playSuccess();
        }
        addLog("Đã ký hợp đồng gia nhập MCN \"" + m.name + "\". Hưởng các quyền lợi tăng trưởng chuyên nghiệp!", "POSITIVE");
        updateUI();
      }
    }))
  };
  
  closePopup('popup-social-management');
  renderEventCard();
}

function customBoostSocialViews() {
  let char = state.character;
  let key = selectedSocialPlatformKey;
  let p = char.socialMedia[key];
  if (!p) return;
  
  let valInput = prompt("Nhập số tiền mặt bạn muốn chi để chạy Ads quảng cáo (Ví dụ: 10000000 đ):");
  if (valInput === null) return;
  
  let cost = parseInt(valInput.replace(/[^0-9]/g, ''));
  if (isNaN(cost) || cost < 1000000) {
    alert("Số tiền quảng cáo tối thiểu là 1.000.000 đ!");
    return;
  }
  
  if (char.cash < cost) {
    alert("Bạn không đủ tiền mặt! Số dư: " + formatNumber(char.cash) + " đ");
    return;
  }
  
  char.cash -= cost;
  
  let amount = cost * 2;
  p.views += amount;
  let newFlws = Math.round(amount / 50);
  p.followers += newFlws;
  if (typeof normalizeSocialStats === 'function') normalizeSocialStats(p);
  
  if (typeof AudioSynth !== 'undefined' && typeof AudioSynth.playSuccess === 'function') {
    AudioSynth.playSuccess();
  }
  addLog("Chi chiến dịch Ads tự chọn " + formatNumber(cost) + " đ: Nhận +" + formatNumber(amount) + " views, +" + formatNumber(newFlws) + " followers.", "POSITIVE");
  alert("BƠM VIEW THÀNH CÔNG!\n\nNhận được:\n+ " + formatNumber(amount) + " lượt xem\n+ " + formatNumber(newFlws) + " người theo dõi");
  openSocialManagement(key);
  renderSocialMediaPanel();
  updateUI();
}


/* ==========================================================================
   EXTENSION: HELPER TO UPDATE SOCIAL MEMBERS COUNT DYNAMICALLY
   ========================================================================== */

function normalizeSocialStats(p) {
  if (p.followers > 0) {
    let minViews = p.followers * 50;
    if (!p.views || p.views < minViews) {
      p.views = minViews;
    }
  }
  p.membershipPrice = p.membershipPrice || 0;
  if (p.membershipPrice > 0) {
    let memberRatio = 0.01;
    if (p.membershipPrice > 100000) memberRatio = 0.002;
    else if (p.membershipPrice > 50000) memberRatio = 0.005;
    
    p.membersCount = Math.round(p.followers * memberRatio);
  } else {
    p.membersCount = 0;
  }
}


/* ==========================================================================
   EXTENSION: SOCIAL MEDIA FOLLOWER-BASED MONTHLY SALARY
   ========================================================================== */

function getSocialMediaMonthlySalary() {
  let char = state.character;
  if (!char || !char.alive || !char.socialMedia) return 0;
  
  let totalSocialSalary = 0;
  const salaryPerFollower = {
    tiktok: 100,
    youtube: 200,
    facebook: 80,
    instagram: 120,
    threads: 50,
    x: 150,
    telegram: 180,
    zalo: 100
  };
  
  for (let key in char.socialMedia) {
    let p = char.socialMedia[key];
    if (p && p.created && p.followers > 0) {
      let baseRate = salaryPerFollower[key] || 100;
      let platformSalary = p.followers * baseRate;
      
      if (p.verified) platformSalary = Math.round(platformSalary * 1.3);
      if (p.mcn) platformSalary = Math.round(platformSalary * 1.2);
      
      totalSocialSalary += platformSalary;
    }
  }
  return totalSocialSalary;
}


/* ==========================================================================
   EXTENSION: REAL-TIME PORTFOLIO NET WORTH BREAKDOWN RENDERER
   ========================================================================== */

function renderNetWorthPortfolio() {
  let char = state.character;
  if (!char) return;
  
  let cashVal = char.cash || 0;
  let savingsVal = state.bank ? (state.bank.savings || 0) : 0;
  
  let reVal = 0;
  if (state.assets.realEstate) {
    reVal = state.assets.realEstate.reduce((acc, curr) => acc + (curr.currentPrice || curr.price || 0), 0);
  }
  
  let vehVal = 0;
  if (state.assets.vehicles) {
    vehVal = state.assets.vehicles.reduce((acc, curr) => acc + (curr.price || 0), 0);
  }
  
  let coVal = 0;
  if (char.companies) {
    char.companies.forEach(co => {
      coVal += Math.round(co.valuation * (co.ownershipPercent / 100));
    });
  }
  
  let stockVal = 0;
  if (state.assets.stocks) {
    for (let ticker in state.assets.stocks) {
      if (state.stockPrices && state.stockPrices[ticker]) {
        stockVal += state.assets.stocks[ticker].shares * state.stockPrices[ticker];
      }
    }
  }
  
  let goldVal = (state.assets.gold || 0) * (state.goldPrice || 82000000);
  
  let forexVal = ((state.assets.usd || 0) * 25400) + 
                 ((state.assets.eur || 0) * 27500) + 
                 ((state.assets.jpy || 0) * 160);
  
  let bondVal = 0;
  if (state.assets.bonds) {
    bondVal = state.assets.bonds.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }
  
  let netWorthVal = cashVal + savingsVal + reVal + vehVal + coVal + stockVal + goldVal + forexVal + bondVal;
  
  const setVal = (id, val) => {
    let el = document.getElementById(id);
    if (el) el.textContent = formatNumber(val) + " đ";
  };
  
  setVal('portfolio-cash', cashVal);
  setVal('portfolio-savings', savingsVal);
  setVal('portfolio-realestate', reVal);
  setVal('portfolio-vehicles', vehVal);
  setVal('portfolio-companies', coVal);
  setVal('portfolio-stocks', stockVal);
  setVal('portfolio-gold', goldVal);
  setVal('portfolio-forex', forexVal);
  setVal('portfolio-bonds', bondVal);
  setVal('portfolio-networth', netWorthVal);
}


/* ==========================================================================
   EXTENSION: LISTED STOCKS EXECUTIVE TITLES & SALARIES CONTROLLER
   ========================================================================== */

function getListCompanyExecutiveSalary() {
  let char = state.character;
  if (!char || !state.assets || !state.assets.stocks) return 0;
  
  let totalListSalary = 0;
  for (let ticker in state.assets.stocks) {
    let playerStock = state.assets.stocks[ticker];
    if (playerStock && playerStock.shares > 0) {
      let totalShares = OUTSTANDING_SHARES[ticker] || 50000;
      let ownershipPct = (playerStock.shares / totalShares) * 100;
      let currentPrice = state.stockPrices[ticker] || 50000;
      let companyValuation = totalShares * currentPrice;
      
      let rate = 0;
      if (ownershipPct >= 50) {
        rate = 0.05; // 5% per year
      } else if (ownershipPct >= 20) {
        rate = 0.02; // 2% per year
      } else if (ownershipPct >= 5) {
        rate = 0.005; // 0.5% per year
      }
      
      if (rate > 0) {
        let annualSalary = companyValuation * rate;
        totalListSalary += Math.round(annualSalary / 12);
      }
    }
  }
  return totalListSalary;
}

function getCharacterTitle() {
  let char = state.character;
  if (!char || !state.assets || !state.assets.stocks) return char.job;
  
  let titles = [];
  for (let ticker in state.assets.stocks) {
    let playerStock = state.assets.stocks[ticker];
    if (playerStock && playerStock.shares > 0) {
      let totalShares = OUTSTANDING_SHARES[ticker];
      if (totalShares > 0) {
        let pct = (playerStock.shares / totalShares) * 100;
        if (pct >= 50) {
          titles.push("🏛️ Chủ tịch HĐQT tập đoàn " + ticker + " (Sở hữu: " + pct.toFixed(2) + "%)");
        } else if (pct >= 20) {
          titles.push("👥 HĐQT tập đoàn " + ticker + " (Sở hữu: " + pct.toFixed(2) + "%)");
        } else if (pct >= 5) {
          titles.push("📈 Cổ đông lớn tập đoàn " + ticker + " (Sở hữu: " + pct.toFixed(2) + "%)");
        }
      }
    }
  }
  
  if (titles.length > 0) {
    return titles[0]; // Trả về chức vụ cao nhất
  }
  return char.job;
}
