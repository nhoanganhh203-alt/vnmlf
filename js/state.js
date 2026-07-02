/* ==========================================
   GAME STATE & TRANSACTION MANAGER
   ========================================== */
let state = {
  activeTab: 'assets',
  customGender: 'Nam',
  activeTaiXiuSide: null,
  recentEventsQueue: [], // Kích thước tối đa 5 để chống trùng lặp sự kiện
  evadedTaxAccumulated: 0, 
  isTaxEvading: false,
  
  character: {
    name: "",
    gender: "Nam",
    province: "",
    age: 0,
    alive: true,
    jail: false,
    cash: 0,
    job: "Trẻ sơ sinh",
    companies: [], // Danh sách các công ty Startup đang sở hữu
    education: "Chưa đi học",
    familyBg: null,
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
    VIC: 60000,
    VCB: 90000,
    HPG: 30000,
    FPT: 110000,
    VNM: 70000,
    VJC: 100000
  },

  stockPreviousPrices: {
    VIC: 60000,
    VCB: 90000,
    HPG: 30000,
    FPT: 110000,
    VNM: 70000,
    VJC: 100000
  },

  assets: {
    realEstate: [],
    vehicles: [], // Danh sách xe cộ sở hữu
    stocks: {
      VIC: { shares: 0, avgBuyPrice: 0 },
      VCB: { shares: 0, avgBuyPrice: 0 },
      HPG: { shares: 0, avgBuyPrice: 0 },
      FPT: { shares: 0, avgBuyPrice: 0 },
      VNM: { shares: 0, avgBuyPrice: 0 },
      VJC: { shares: 0, avgBuyPrice: 0 }
    }
  },

  family: {
    father: null,
    mother: null,
    spouse: null,
    children: []
  },

  rivals: [],
  activeEvent: null
};

// Định dạng tiền tệ VND
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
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
