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

  let bg = FAMILY_BACKGROUNDS[Math.floor(Math.random() * FAMILY_BACKGROUNDS.length)];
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
  document.getElementById('profile-job').textContent = `${char.job} (${age} tuổi)`;
  document.getElementById('profile-gender').textContent = char.gender;
  document.getElementById('profile-hometown').textContent = char.province;
  document.getElementById('profile-education').textContent = char.education;
  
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
  let salaryIncome = 0;
  if (isPolice) {
    let salaries = { "Thiếu úy": 12000000 * 12, "Trung úy": 15000000 * 12, "Đại úy": 18000000 * 12, "Thiếu tá": 22000000 * 12, "Trung tá": 26000000 * 12, "Thượng tá": 32000000 * 12, "Đại tá": 40000000 * 12 };
    salaryIncome = salaries[char.militaryRank] || 120000000;
  } else if (char.politicsLevel !== undefined && char.politicsLevel >= 1) {
    salaryIncome = char.politicsLevel * 25000000 * 12;
  } else {
    if (char.job.includes("CTO") || char.job.includes("Lead")) salaryIncome = 150000000;
    else if (char.job.includes("Senior")) salaryIncome = 100000000;
    else if (char.job.includes("Junior")) salaryIncome = 60000000;
    else if (char.job.includes("Shipper") || char.job.includes("Công nhân")) salaryIncome = 30000000;
  }

  let rentalIncome = state.assets.realEstate.reduce((acc, curr) => acc + curr.rent, 0);
  let totalAnnualIncome = salaryIncome + rentalIncome;
  let baseTax = Math.round(totalAnnualIncome * 0.15);
  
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
    totalFollowers += media[key].followers;
  }
  
  let cardsHtml = Object.keys(media).map(key => {
    let p = media[key];
    let isVIP = p.followers > 100000 ? "⭐ VIP KOLS" : "Thành viên";
    return `
      <div style="background:rgba(255,255,255,0.02); padding:10px; border-radius:8px; border:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-weight:700; font-size:0.8rem; display:flex; align-items:center; gap:6px;">
            <span>${p.icon}</span>
            <span>${p.platform}</span>
          </div>
          <div style="font-size:0.7rem; color:var(--color-text-muted); margin-top:2px;">Người theo dõi: <strong style="color:#fff; font-size:0.75rem;">${formatNumber(p.followers)}</strong></div>
        </div>
        <span style="font-size:0.65rem; padding:3px 6px; border-radius:4px; background:rgba(255,255,255,0.05); border:1px solid var(--border-light); color:var(--color-text-muted);">${isVIP}</span>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:12px; width:100%;">
      <div class="panel-section-title" style="color:var(--color-relationships); font-size:0.95rem; font-weight:800; border-bottom:1px solid var(--border-light); padding-bottom:6px;">📱 Mạng Xã Hội Cá Nhân</div>
      <div style="background:rgba(6, 182, 212, 0.1); border:1px solid rgba(6, 182, 212, 0.2); padding:10px; border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:0.8rem; font-weight:700; color:var(--color-relationships);">Tổng Reach (Theo dõi):</span>
        <strong style="font-size:0.85rem; color:#fff;">${formatNumber(totalFollowers)} flws</strong>
      </div>
      <div style="display:flex; flex-direction:column; gap:6px;">
        ${cardsHtml}
      </div>
      
      <div style="font-size:0.7rem; color:var(--color-text-muted); text-align:center; padding:10px; line-height:1.3; border-top:1px dashed var(--border-light); margin-top:8px;">
        💡 Mẹo: Thực hiện đăng ảnh, video TikTok hoặc chạy quảng cáo trong Tab <strong>Hoạt động</strong> để tăng người theo dõi!
      </div>
    </div>
  `;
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
