/* ==========================================
   GAME STATE & TRANSACTION MANAGER
   ========================================== */
let state = {
  activeTab: 'assets',
  customGender: 'Nam',
  activeTaiXiuSide: null,
  recentEventsQueue: [], // Kích thước tối đa 5 để chống trùng lặp sự kiện
  evadedTaxAccumulated: 0, 
  taxMode: 'full',
  
  nationalStats: {
    gdpGrowth: 6.5,       // % tăng trưởng GDP hàng năm
    inflation: 3.2,       // % lạm phát hàng năm
    interestRate: 6.0,     // % lãi suất gửi tiết kiệm cơ bản (%/năm)
    loanInterestRate: 9.5, // % lãi suất vay ngân hàng cơ bản (%/năm)
    goldPrice: 85000000,   // giá vàng SJC đ/lượng
    usdPrice: 25450,       // tỷ giá USD/VND
    vnIndex: 1250,         // chỉ số VN-Index chứng khoán
    unemployment: 2.5      // % thất nghiệp quốc gia
  },
  
  character: {
    name: "",
    gender: "Nam",
    province: "",
    citizenID: "",
    dna: { iq: 100, eq: 100, height: 170, weight: 60, appearance: 50, health: 50 },
    age: 0,
    alive: true,
    jail: false,
    cash: 0,
    job: "Trẻ sơ sinh",
    companies: [], 
    education: "Chưa đi học",
    educationStatus: {
      level: "Chưa đi học",
      schoolName: "Chưa đi học",
      major: "",
      yearCurrent: 0,
      yearTotal: 0,
      gpa: 4.0,
      gpa10: 8.0,
      creditsCompleted: 0,
      creditsTotal: 0,
      debts: [],
      warnings: 0,
      doubleDegree: null,
      concurrentCert: null,
      isDeferred: false,
      deferYearsLeft: 0,
      isScholarship: false,
      scholarshipType: "",
      dormStatus: "none",
      internshipStatus: "none",
      internshipRating: "",
      thesisStatus: "none",
      thesisAdvisor: "",
      thesisTopic: ""
    },
    aspirations: [],
    highSchoolExamScores: null,
    familyBg: null,
    skills: {}, // Kỹ năng: { skillId: level 0-100 }
    certs: [], // Chứng chỉ đã đạt: ['ielts7', 'awsCert', ...]
    achievements: [], // Thành tựu đã mở khóa: ['ach_millionaire', ...]
    socialMedia: {
      tiktok:    { created: false, name: "Kênh TikTok", followers: 0, views: 0, repScore: 100, verified: false, mcn: null, membershipPrice: 0, membersCount: 0, editorHired: false, cameramanHired: false, icon: '🎵', platform: 'TikTok' },
      youtube:   { created: false, name: "Kênh YouTube", followers: 0, views: 0, repScore: 100, verified: false, mcn: null, membershipPrice: 0, membersCount: 0, editorHired: false, cameramanHired: false, icon: '▶️', platform: 'YouTube' },
      facebook:  { created: false, name: "Trang Facebook", followers: 0, views: 0, repScore: 100, verified: false, mcn: null, membershipPrice: 0, membersCount: 0, editorHired: false, cameramanHired: false, icon: '👍', platform: 'Facebook' },
      instagram: { created: false, name: "Trang Instagram", followers: 0, views: 0, repScore: 100, verified: false, mcn: null, membershipPrice: 0, membersCount: 0, editorHired: false, cameramanHired: false, icon: '📸', platform: 'Instagram' },
      threads:   { created: false, name: "Trang Threads", followers: 0, views: 0, repScore: 100, verified: false, mcn: null, membershipPrice: 0, membersCount: 0, editorHired: false, cameramanHired: false, icon: '🧵', platform: 'Threads' },
      x:         { created: false, name: "Kênh X (Twitter)", followers: 0, views: 0, repScore: 100, verified: false, mcn: null, membershipPrice: 0, membersCount: 0, editorHired: false, cameramanHired: false, icon: '𝕏', platform: 'X (Twitter)' },
      telegram:  { created: false, name: "Telegram Channel", followers: 0, views: 0, repScore: 100, verified: false, mcn: null, membershipPrice: 0, membersCount: 0, editorHired: false, cameramanHired: false, icon: '📢', platform: 'Telegram' },
      zalo:      { created: false, name: "Zalo OA", followers: 0, views: 0, repScore: 100, verified: false, mcn: null, membershipPrice: 0, membersCount: 0, editorHired: false, cameramanHired: false, icon: '💬', platform: 'Zalo OA' }
    },
    activeBookings: [],
    fixedIncome: [],
    // Biến theo dõi thành tựu
    everJailed: false,
    everDisciplined: false,
    wonLottery: false,
    totalDonated: 0,
    overseasTrips: 0,
    insurances: [], // BHXH, BHYT, BHTN...
    pets: [],       // Danh sách thú cưng: { name, type, age, health }
    creditScore: 600, // Điểm tín dụng từ 0 - 1000
    timeline: [], // Dòng lịch sử cuộc đời
    will: {
      beneficiary: "none", // 'spouse', 'children', 'parents', 'charity', 'none'
      splitShares: 0,
      splitRealEstate: 0,
      splitCash: 0,
      splitGold: 0
    },
    nationalities: ["Việt Nam"], // Quốc tịch
    lifeGoals: [], // Mục tiêu cuộc đời ngẫu nhiên
    cv: {
      education: [], // Lịch sử học vấn: { school, yearStart, yearEnd, major, gpa }
      jobs: [],      // Lịch sử việc làm: { company, title, yearStart, yearEnd, salary }
      assetsHistory: [] // Lịch sử tài sản: { name, type, yearAcquired, price }
    },
    steam: {
      games: [],    // Game sở hữu trên Steam ảo
      playTime: 0   // Số giờ chơi tích lũy
    },
    bankAccounts: {
      savings: [],      // Tài khoản tiết kiệm: { id, bank, amount, currency, rate, termMonths, monthsLeft, autoRollover, interestMethod }
      creditLimit: 0,   // Hạn mức thẻ tín dụng
      creditBalance: 0, // Dư nợ thẻ tín dụng hiện hữu
      cardType: null,   // Loại thẻ tín dụng
      beautifulAccount: null, // Tài khoản số đẹp
      vip: {} // VIP tiers per bank: { bankName: 'Standard' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Private Banking' }
    },
    cadreRecord: {
      partyMember: false,
      partyAge: 0,
      partyTitle: "Quần chúng ưu tú",
      careerSector: "Private",
      bhxhMonths: 0,
      isRetired: false,
      pensionAmount: 0,
      greaseEarned: 0,
      insuranceStatus: { bhxh: true, lifeInsurance: false, vehicleInsurance: false },
      politicalTheory: "Chưa đào tạo", 
      stateManagement: "Chưa đào tạo", 
      foreignLanguage: "A2",           
      itCertificate: "Cơ bản",         
      disciplineHistory: [],           
      rewardsHistory: [],              
      confidenceVotes: {               
        high: 0,
        normal: 0,
        low: 0
      }
    },
    stats: {
      happiness: 50,
      health: 50,
      intellect: 50,
      appearance: 50,
      prestige: 50,
      integrity: 80,
      relationships: 50
    },
    logs: [],
    loans: [] // Khoản nợ hiện hữu: { id, type, amount, paymentYears, annualPayment, rate }
  },

  stockPrices: {
    VCB: 92000, BID: 48000, CTG: 34000, TCB: 22000, MBB: 19000, VPB: 18000, ACB: 26000, STB: 28000,
    VIC: 42000, VHM: 38000, VRE: 21000, HPG: 28000, FPT: 125000, VNM: 66000, MSN: 74000, MWG: 58000,
    GAS: 78000, PLX: 36000, SAB: 56000, BVH: 40000, SSI: 35000, VND: 20000, DGC: 110000, KDH: 32000,
    NLG: 36000, REE: 62000, GMD: 78000, VJC: 102000, PNJ: 95000, VIB: 21000
  },

  stockPreviousPrices: {
    VCB: 92000, BID: 48000, CTG: 34000, TCB: 22000, MBB: 19000, VPB: 18000, ACB: 26000, STB: 28000,
    VIC: 42000, VHM: 38000, VRE: 21000, HPG: 28000, FPT: 125000, VNM: 66000, MSN: 74000, MWG: 58000,
    GAS: 78000, PLX: 36000, SAB: 56000, BVH: 40000, SSI: 35000, VND: 20000, DGC: 110000, KDH: 32000,
    NLG: 36000, REE: 62000, GMD: 78000, VJC: 102000, PNJ: 95000, VIB: 21000
  },

  assets: {
    realEstate: [],
    vehicles: [], 
    luxuryItems: [], 
    gold: 0,        
    goldAvgPrice: 82000000, 
    usd: 0,         
    usdAvgPrice: 24800,   
    eur: 0,         
    jpy: 0,         
    bonds: [],      
    funds: [],      
    ultraRich: [],  
    collectibles: [], 
    stocks: {
      VCB: { shares: 0, avgBuyPrice: 0 }, BID: { shares: 0, avgBuyPrice: 0 }, CTG: { shares: 0, avgBuyPrice: 0 },
      TCB: { shares: 0, avgBuyPrice: 0 }, MBB: { shares: 0, avgBuyPrice: 0 }, VPB: { shares: 0, avgBuyPrice: 0 },
      ACB: { shares: 0, avgBuyPrice: 0 }, STB: { shares: 0, avgBuyPrice: 0 }, VIC: { shares: 0, avgBuyPrice: 0 },
      VHM: { shares: 0, avgBuyPrice: 0 }, VRE: { shares: 0, avgBuyPrice: 0 }, HPG: { shares: 0, avgBuyPrice: 0 },
      FPT: { shares: 0, avgBuyPrice: 0 }, VNM: { shares: 0, avgBuyPrice: 0 }, MSN: { shares: 0, avgBuyPrice: 0 },
      MWG: { shares: 0, avgBuyPrice: 0 }, GAS: { shares: 0, avgBuyPrice: 0 }, PLX: { shares: 0, avgBuyPrice: 0 },
      SAB: { shares: 0, avgBuyPrice: 0 }, BVH: { shares: 0, avgBuyPrice: 0 }, SSI: { shares: 0, avgBuyPrice: 0 },
      VND: { shares: 0, avgBuyPrice: 0 }, DGC: { shares: 0, avgBuyPrice: 0 }, KDH: { shares: 0, avgBuyPrice: 0 },
      NLG: { shares: 0, avgBuyPrice: 0 }, REE: { shares: 0, avgBuyPrice: 0 }, GMD: { shares: 0, avgBuyPrice: 0 },
      VJC: { shares: 0, avgBuyPrice: 0 }, PNJ: { shares: 0, avgBuyPrice: 0 }, VIB: { shares: 0, avgBuyPrice: 0 }
    }
  },

  family: {
    father: null,
    mother: null,
    spouse: null,
    siblings: [],
    children: [],
    relationshipHistory: [],
    extended: {
      paternalGrandfather: null,
      paternalGrandmother: null,
      maternalGrandfather: null,
      maternalGrandmother: null,
      uncles: [],
      aunts: [],
      cousins: []
    }
  },

  rivals: [],
  activeEvent: null
};

// Định dạng tiền tệ VND
function formatNumber(num) {
  if (num === null || num === undefined) return "0";
  let parsed = parseFloat(num);
  if (isNaN(parsed) || !isFinite(parsed)) return "0";
  let rounded = Math.round(parsed);
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Khấu trừ nợ nần cưỡng chế khi âm tiền mặt
function processForeclosure() {
  let char = state.character;
  alert("TÀI KHOẢN ÂM TIỀN MẶT!\nNgân hàng bắt đầu cưỡng chế thanh lý tài sản thế chấp để xiết nợ.");
  
  // 1. Thanh lý toàn bộ cổ phiếu
  for (let ticker in state.assets.stocks) {
    let s = state.assets.stocks[ticker];
    if (s.shares > 0) {
      let payout = Math.round(s.shares * state.stockPrices[ticker] * 0.9); // Thanh lý gấp trừ 10%
      char.cash += payout;
      s.shares = 0;
      s.avgBuyPrice = 0;
      if (typeof addLog === 'function') {
        addLog(`Ngân hàng thanh lý cưỡng bức cổ phiếu ${ticker}: +${formatNumber(payout)} đ.`, 'NEGATIVE');
      }
    }
  }

  // 2. Thanh lý phương tiện xe cộ nếu vẫn âm
  while (char.cash < 0 && state.assets.vehicles && state.assets.vehicles.length > 0) {
    let v = state.assets.vehicles.pop();
    let payout = Math.round(v.price * 0.6); // Xe bán tháo mất 40% giá trị
    char.cash += payout;
    
    // Giảm bớt uy tín/ngoại hình khi bán xe cộ
    char.stats.prestige = Math.max(5, char.stats.prestige - v.prestigeMod);
    char.stats.appearance = Math.max(5, char.stats.appearance - v.appearanceMod);
    
    if (typeof addLog === 'function') {
      addLog(`Ngân hàng cưỡng chế phát mại xe máy/ô tô ${v.name}: +${formatNumber(payout)} đ.`, 'NEGATIVE');
    }
  }

  // 3. Thanh lý bất động sản nếu vẫn âm
  while (char.cash < 0 && state.assets.realEstate.length > 0) {
    let prop = state.assets.realEstate.pop();
    let payout = Math.round(prop.currentPrice * 0.7); // Thanh lý gấp mất 30% giá trị
    char.cash += payout;
    if (typeof addLog === 'function') {
      addLog(`Ngân hàng cưỡng chế bán tháo bất động sản ${prop.name}: +${formatNumber(payout)} đ.`, 'NEGATIVE');
    }
  }

  // 4. Giải thể các công ty con nếu vẫn âm
  while (char.cash < 0 && char.companies && char.companies.length > 0) {
    let co = char.companies.pop();
    char.cash += 50000000; // Thanh lý tài sản công ty nhỏ lẻ thu hồi 50M
    if (typeof addLog === 'function') {
      addLog(`Công ty con ${co.name} bị giải thể cưỡng bức để thanh lý nợ: +50.000.000 đ.`, 'NEGATIVE');
    }
  }

  // 5. Nếu vẫn nợ âm thì Game Over
  if (char.cash < 0) {
    if (typeof triggerDeath === 'function') {
      triggerDeath("Vỡ nợ phá sản không có khả năng chi trả các khoản vay ngân hàng.");
    }
  }
}
