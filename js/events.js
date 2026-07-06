/* ==========================================
   EVENT CARD ENGINE & NARRATION POOLS
   ========================================== */

function checkRecentQueue(title) {
  return state.recentEventsQueue.includes(title);
}

function addToRecentQueue(title) {
  state.recentEventsQueue.push(title);
  if (state.recentEventsQueue.length > 5) {
    state.recentEventsQueue.shift();
  }
}

// Oe oe chào đời
function triggerBirthEvent() {
  state.activeEvent = {
    title: "OE OE CHÀO ĐỜI!",
    tag: "general",
    desc: `${state.character.familyBg.desc} Bạn sinh ra ở mảnh đất ${state.character.province}. Họ tên: ${state.character.name}.`,
    options: [
      {
        text: "Bắt đầu hành trình cuộc sống mới!",
        action: () => {
          addLog(`Chào đời tại ${state.character.province}. Gia cảnh gốc: ${state.character.familyBg.name}.`, 'ACHIEVEMENT');
        }
      }
    ]
  };
  renderEventCard();
}

// Kiểm tra đụng độ đối thủ
function checkRivalsTrigger() {
  let char = state.character;
  let isOfficial = char.job.includes("Cảnh sát") || char.job.includes("Chánh án") || char.job.includes("Phó Thủ trưởng") || char.job.includes("Bí thư");
  let isBusinessOwner = char.companies && char.companies.length > 0 && char.companies.some(co => co.valuation > 500000000);
  
  if ((isOfficial || isBusinessOwner) && state.rivals.length === 0 && char.age >= 28 && Math.random() < 0.30) {
    let rivalName = generateName('Nam');
    state.rivals.push({
      name: rivalName,
      type: isOfficial ? 'chính trường' : 'thương trường',
      active: true
    });
    
    addLog(`Cảnh báo! Bạn đã đụng độ đối thủ đấu đá ${isOfficial ? 'chính trường' : 'thương trường'} khét tiếng tên là ${rivalName}.`, 'NEGATIVE');
  }
}

// Xung đột với kẻ thù
function triggerRivalConflictEvent() {
  if (state.rivals.length === 0) return false;
  let rival = state.rivals[0];
  if (!rival.active) return false;

  let char = state.character;
  let co = (char.companies && char.companies.length > 0) ? char.companies[0] : null;

  if (rival.type === 'thương trường' && co) {
    state.activeEvent = {
      title: `ĐỐI THỦ ${rival.name} CHƠI XẤU HẠ BỆ STARTUP`,
      tag: "danger",
      desc: `Đối thủ ${rival.name} tung tin đồn thất thiệt tố cáo ứng dụng của công ty bạn thu thập thông tin người dùng bán cho nước ngoài trái phép. Khách hàng bắt đầu hoang mang.`,
      options: [
        {
          text: "Chi tiền làm truyền thông và thuê luật sư khởi kiện đối thủ (-100 Triệu)",
          action: () => {
            if (char.cash < 100000000) {
              co.users = Math.round(co.users * 0.5);
              co.valuation = Math.round(co.valuation * 0.5);
              addLog("Hụt hơi tài chính! Bạn không đủ tiền xử lý khủng hoảng truyền thông. Đối thủ đè bẹp người dùng giảm 50%.", 'NEGATIVE');
              return;
            }
            char.cash -= 100000000;
            co.users = Math.round(co.users * 0.9);
            char.stats.prestige = Math.min(100, char.stats.prestige + 10);
            addLog("Khủng hoảng được dập tắt nhanh chóng nhờ pháp lý làm việc chuyên nghiệp.");
          }
        },
        {
          text: "Chấp nhận chịu trận, im lặng đợi bão đi qua",
          action: () => {
            co.users = Math.round(co.users * 0.6);
            co.valuation = Math.round(co.valuation * 0.6);
            char.stats.prestige = Math.max(5, char.stats.prestige - 20);
            addLog("Uy tín và người dùng Startup sụt giảm nghiêm trọng.", 'NEGATIVE');
          }
        }
      ]
    };
    return true;
  } else if (rival.type === 'chính trường') {
    state.activeEvent = {
      title: `ĐỐI THỦ CHÍNH TRƯỜNG ${rival.name} TỐ CÁO NẶNG`,
      tag: "danger",
      desc: `Đối thủ ${rival.name} gửi thư nặc danh kèm hồ sơ sai phạm lên Ủy ban Kiểm tra, cáo buộc bạn nhận quà biếu hối lộ trái phép.`,
      options: [
        {
          text: "Bỏ tiền túi mua chuộc trung gian hòa giải êm đẹp (-150 Triệu)",
          action: () => {
            if (char.cash < 150000000) {
              if (char.stats.integrity < 50) {
                triggerArrest("Bị phanh phui tài liệu sai phạm nghiêm trọng không thể che giấu.");
              } else {
                char.stats.prestige = Math.max(5, char.stats.prestige - 20);
                addLog("Hồ sơ bị kiểm tra gắt gao, bạn bị giáng chức vì không đủ tiền dập phốt.");
              }
              return;
            }
            char.cash -= 150000000;
            char.stats.integrity = Math.max(5, char.stats.integrity - 10);
            addLog("Hồ sơ được giải quyết chìm xuống kín kẽ.");
          }
        },
        {
          text: "Cài thám tử điều tra bê bối tham nhũng của đối thủ để phản công (-80 Triệu, Trí tuệ >75%)",
          action: () => {
            if (char.cash < 80000000) {
              addLog("Thiếu ngân sách thuê người điều tra.");
              return;
            }
            char.cash -= 80000000;
            if (char.stats.intellect > 75 && Math.random() < 0.60) {
              rival.active = false;
              state.rivals = [];
              char.stats.prestige = Math.min(100, char.stats.prestige + 25);
              addLog("Tuyệt vời! Bạn thu thập đủ bằng chứng sai phạm của đối thủ đưa ra ánh sáng pháp luật. Đối thủ bị bắt tạm giam.", 'ACHIEVEMENT');
            } else {
              char.stats.integrity = Math.max(5, char.stats.integrity - 20);
              char.stats.prestige = Math.max(5, char.stats.prestige - 15);
              addLog("Kế hoạch thất bại, đối thủ phát hiện hành động của bạn và đâm đơn kiện ngược nặng hơn.", 'NEGATIVE');
            }
          }
        }
      ]
    };
    return true;
  }
  return false;
}

// Xử lý sự kiện hàng năm
function triggerAnnualEvent() {
  let char = state.character;
  let age = char.age;

  if (state.activeEvent) {
    renderEventCard();
    return;
  }

  let isMilestoneAge = [0, 6, 12, 16, 18].includes(age);

  // HỘP LỰA CHỌN SỰ KIỆN ANH CHỊ EM (SIBLINGS) NGẪU NHIÊN NẾU CÓ
  if (!isMilestoneAge && state.family.siblings && state.family.siblings.length > 0 && Math.random() < 0.22 && age >= 8) {
    let sib = state.family.siblings[Math.floor(Math.random() * state.family.siblings.length)];
    if (sib.alive) {
      let roll = Math.random();
      if (roll < 0.33) {
        state.activeEvent = {
          title: `ANH CHỊ EM GIA ĐÌNH XIN HỖ TRỢ`,
          tag: "family",
          desc: `${sib.role} của bạn là ${sib.name} muốn hỏi vay bạn số tiền 30.000.000 đ để giải quyết công việc gấp.`,
          options: [
            {
              text: "Vui vẻ cho vay tiền mặt liền (-30 Triệu, +20 Tình cảm)",
              action: () => {
                if (char.cash < 30000000) {
                  addLog("Bạn muốn giúp đỡ nhưng tài khoản không đủ tiền mặt.");
                  return;
                }
                char.cash -= 30000000;
                sib.relation = Math.min(100, sib.relation + 20);
                addLog(`Bạn cho ${sib.role} ${sib.name} vay 30.000.000 đ đùm bọc gia đình.`, 'POSITIVE');
              }
            },
            {
              text: "Từ chối khéo léo lấy lý do đang kẹt tiền (-10 Tình cảm)",
              action: () => {
                sib.relation = Math.max(5, sib.relation - 10);
                addLog(`Bạn từ chối cho ${sib.name} vay tiền. Quan hệ anh em giảm đi.`);
              }
            }
          ]
        };
        renderEventCard();
        return;
      } else if (roll < 0.66) {
        state.activeEvent = {
          title: `QUÀ TẶNG TỪ ANH CHỊ EM`,
          tag: "family",
          desc: `${sib.role} ${sib.name} thấy bạn đang chăm chỉ học tập làm việc nên tặng bạn một món quà khích lệ tinh thần.`,
          options: [
            {
              text: "Nhận quà cảm ơn (+15 Tình cảm, +5 Hạnh phúc)",
              action: () => {
                char.stats.happiness = Math.min(100, char.stats.happiness + 5);
                sib.relation = Math.min(100, sib.relation + 15);
                addLog(`${sib.role} ${sib.name} đã tặng bạn một món quà gia đình ý nghĩa.`, 'POSITIVE');
              }
            }
          ]
        };
        renderEventCard();
        return;
      }
    }
  }

  // HỘP LỰA CHỌN SỰ KIỆN XE CỘ (VEHICLES) NGẪU NHIÊN NẾU CÓ XE
  if (!isMilestoneAge && state.assets.vehicles && state.assets.vehicles.length > 0 && Math.random() < 0.18 && age >= 16) {
    let car = state.assets.vehicles[Math.floor(Math.random() * state.assets.vehicles.length)];
    let roll = Math.random();
    
    if (roll < 0.5) {
      state.activeEvent = {
        title: `PHƯƠNG TIỆN BỊ HỎNG HÓC GIỮA ĐƯỜNG`,
        tag: "danger",
        desc: `Phương tiện ${car.name} của bạn đột ngột bị chết máy, ngập nước hỏng xilanh giữa đường mùa mưa ngập lụt.`,
        options: [
          {
            text: "Đưa vào hãng sửa chữa thay linh kiện chính hãng (-10 Triệu)",
            action: () => {
              if (char.cash < 10000000) {
                char.cash = 0;
                addLog("Cháy túi! Không đủ tiền sửa xe chính hãng đành kéo về bãi đỗ đắp chiếu.");
                return;
              }
              char.cash -= 10000000;
              addLog(`Đóng phí sửa chữa thay linh kiện cho chiếc ${car.name} hoạt động mượt mà trở lại.`);
            }
          },
          {
            text: "Tự sửa chữa hoặc đưa vào tiệm sửa cỏ lề đường (-2 Triệu, 50% chạy ngon)",
            action: () => {
              if (char.cash < 2000000) { addLog("Cháy túi!"); return; }
              char.cash -= 2000000;
              if (Math.random() < 0.5) {
                addLog("Xe đã nổ máy hoạt động bình thường.");
              } else {
                char.stats.happiness = Math.max(5, char.stats.happiness - 10);
                addLog("Xe sửa chắp vá đi được vài mét lại chết máy tiếp, bạn tức phát điên.", 'NEGATIVE');
              }
            }
          }
        ]
      };
      renderEventCard();
      return;
    } else {
      state.activeEvent = {
        title: `CSGT PHẠT NGUỘI VI PHẠM TỐC ĐỘ`,
        tag: "danger",
        desc: `Bạn chạy chiếc ${car.name} bị camera phạt nguội ghi nhận lỗi đi quá tốc độ quy định tại Hầm Thủ Thiêm / Cầu Nhật Tân.`,
        options: [
          {
            text: "Nộp phạt trực tuyến kho bạc nhà nước theo quy định (-3 Triệu)",
            action: () => {
              if (char.cash < 3000000) {
                char.cash = 0;
                addLog("Không đủ tiền mặt nộp phạt nguội xe cộ.");
                return;
              }
              char.cash -= 3000000;
              char.stats.integrity = Math.min(100, char.stats.integrity + 10);
              addLog(`Đã nộp phạt nguội 3 triệu đồng cho xe ${car.name}.`);
            }
          }
        ]
      };
      renderEventCard();
      return;
    }
  }

  // SỰ KIỆN NĂM PHỔ THÔNG
  if (age >= 1 && age <= 5) {
    let childhood = [
      {
        title: "TẬP BÒ TRONG NHÀ",
        tag: "general",
        desc: "Bạn đang cố bò qua bục cửa phòng khách để lấy bình sữa vừa đổ trên nền gạch.",
        options: [
          {
            text: "Nỗ lực hết mình bò nhanh qua (+10 Sức khỏe)",
            action: () => {
              char.stats.health = Math.min(100, char.stats.health + 10);
              addLog("Tập bò thành công, tự mình bò đến lấy được bình sữa ngon lành.");
            }
          },
          {
            text: "Nằm một chỗ khóc oe oe bắt bố bế (+10 Quan hệ)",
            action: () => {
              char.stats.relationships = Math.min(100, char.stats.relationships + 10);
              addLog("Bố mỉm cười chạy lại nhấc bổng bạn lên.");
            }
          }
        ]
      },
      {
        title: "HỌC BẢNG CHỮ CÁI",
        tag: "general",
        desc: "Mẹ mua cho bạn bảng chữ cái tiếng Việt có giọng đọc điện tử phát âm.",
        options: [
          {
            text: "Chăm chú bấm nút nghe phát âm chữ (+15 Trí tuệ)",
            action: () => {
              char.stats.intellect = Math.min(100, char.stats.intellect + 15);
              addLog("Bạn nhanh chóng học thuộc bảng chữ cái trước cả tuổi đi mẫu giáo.");
            }
          },
          {
            text: "Cầm bảng chữ cái ném vỡ đồ chơi (+10 Hạnh phúc)",
            action: () => {
              char.stats.happiness = Math.min(100, char.stats.happiness + 10);
              addLog("Đồ chơi phát tiếng rè rè rồi sập nguồn hẳn.");
            }
          }
        ]
      }
    ];
    state.activeEvent = childhood[Math.floor(Math.random() * childhood.length)];
    document.getElementById('current-stage').textContent = "Trẻ nhỏ";
  } else if (age >= 6 && age <= 17) {
    document.getElementById('current-stage').textContent = "Học sinh";
    
    // Tự động gán lớp học và cấp học theo độ tuổi chuẩn của Việt Nam
    if (age >= 6 && age <= 10) {
      char.education = "Học sinh tiểu học";
      char.job = `Học sinh lớp ${age - 5} (Tiểu học)`;
    } else if (age === 11) {
      char.education = "Học sinh tiểu học";
      char.job = "Học sinh tốt nghiệp Tiểu học";
    } else if (age >= 12 && age <= 15) {
      char.education = "Học sinh THCS";
      char.job = `Học sinh lớp ${age - 6} (THCS)`;
    } else if (age >= 16 && age <= 17) {
      // Giữ phân loại Trường Chuyên / Công lập thường nhưng đổi lớp
      let classLevel = age === 16 ? 10 : 11;
      let schoolType = char.education && char.education.includes("THPT") ? char.education : "Học sinh THPT";
      char.job = `Học sinh lớp ${classLevel} (${schoolType})`;
    }

    if (age === 6) {
      state.activeEvent = {
        title: "LỄ KHAI GIẢNG TIỂU HỌC LỚP 1",
        tag: "general",
        desc: "Tiếng trống trường giòn giã vang lên, ngày đầu tiên đi học lớp 1.",
        options: [
          {
            text: "Ngoan ngoãn đi vào chỗ ngồi lớp học (+10 Quan hệ)",
            action: () => {
              char.education = "Học sinh tiểu học";
              char.job = "Học sinh lớp 1 (Tiểu học)";
              addLog("Bạn được xếp ngồi bàn đầu cùng bạn bè mới ngoan ngoãn.");
            }
          },
          {
            text: "Leo trèo nghịch ngợm giật cờ hoa (-10 Uy tín, +10 Hạnh phúc)",
            action: () => {
              char.education = "Học sinh tiểu học";
              char.job = "Học sinh lớp 1 (Tiểu học)";
              char.stats.prestige = Math.max(5, char.stats.prestige - 10);
              addLog("Giáo viên nhắc nhở ghi vào sổ đầu bài hành vi nghịch phá đầu năm.");
            }
          }
        ]
      };
    } else if (age === 12) {
      state.activeEvent = {
        title: "KHAI GIẢNG TRUNG HỌC CƠ SỞ (THCS) LỚP 6",
        tag: "general",
        desc: "Bạn chính thức bước vào môi trường cấp 2 THCS với nhiều thầy cô bộ môn mới.",
        options: [
          {
            text: "Lao vào học tập, làm lớp trưởng gương mẫu (+10 Uy tín, +10 Trí tuệ)",
            action: () => {
              char.education = "Học sinh THCS";
              char.job = "Học sinh lớp 6 (THCS)";
              char.stats.prestige = Math.min(100, char.stats.prestige + 10);
              char.stats.intellect = Math.min(100, char.stats.intellect + 10);
              addLog("Bạn được tín nhiệm bầu làm lớp trưởng lớp 6.", 'POSITIVE');
            }
          },
          {
            text: "Rủ bạn bè đá bóng sân trường sau giờ học (+15 Sức khỏe)",
            action: () => {
              char.education = "Học sinh THCS";
              char.job = "Học sinh lớp 6 (THCS)";
              char.stats.health = Math.min(100, char.stats.health + 15);
              addLog("Những trận bóng nhựa gay cấn cùng đám bạn mới.");
            }
          }
        ]
      };
    } else if (age === 16) {
      state.activeEvent = {
        title: "KỲ THI TUYỂN SINH VÀO LỚP 10 THPT",
        tag: "general",
        desc: "Kỳ thi tốt nghiệp chuyển cấp lớp 10 đầy cạnh tranh khốc liệt để vào trường cấp 3.",
        options: [
          {
            text: "Đăng ký thi Trường Chuyên cấp Tỉnh (Yêu cầu Trí tuệ >65%)",
            action: () => {
              let schools = getHighSchoolsForProvince(char.province);
              if (char.stats.intellect > 65) {
                let chuyenSchool = schools.find(s => s.type === 'chuyen') || { name: `THPT Chuyên ${char.province}` };
                char.education = chuyenSchool.name;
                char.job = `Học sinh lớp 10 (${chuyenSchool.name})`;
                char.stats.prestige = Math.min(100, char.stats.prestige + 25);
                addLog(`Xuất sắc đỗ vào trường ${chuyenSchool.name} danh giá tỉnh nhà!`, 'ACHIEVEMENT');
              } else {
                let publicSchool = schools.find(s => s.type === 'public') || { name: `THPT Công lập ${char.province}` };
                char.education = publicSchool.name;
                char.job = `Học sinh lớp 10 (${publicSchool.name})`;
                addLog(`Thi trượt trường chuyên, chuyển sang học trường ${publicSchool.name}.`);
              }
            }
          },
          {
            text: "Học trường tư gần nhà cho nhẹ nhàng (+15 Hạnh phúc)",
            action: () => {
              let schools = getHighSchoolsForProvince(char.province);
              let regularSchool = schools.find(s => s.type === 'private') || { name: `THPT Tư thục ${char.province}` };
              char.education = regularSchool.name;
              char.job = `Học sinh lớp 10 (${regularSchool.name})`;
              char.stats.happiness = Math.min(100, char.stats.happiness + 15);
              addLog(`Học trường ${regularSchool.name} để có thời gian học thêm nhẹ nhàng.`);
            }
          }
        ]
      };
    } else {
      let schoolE = [
        {
          title: "ĐI NET CỎ TRỐN HỌC BỊ PHÁT HIỆN",
          tag: "active",
          desc: "Nhóm bạn xấu rủ bạn trốn học thêm lý thuyết để ra quán game bắn Đột Kích.",
          options: [
            {
              text: "Tham gia cùng đội game net cỏ (+10 Hạnh phúc, -15 Liêm chính)",
              action: () => {
                char.stats.integrity = Math.max(5, char.stats.integrity - 15);
                addLog("Vui vẻ xả stress nhưng tối về bị bố phát hiện phạt đòn đau đớn.");
              }
            },
            {
              text: "Từ chối để tự học tại thư viện (+15 Trí tuệ)",
              action: () => {
                char.stats.intellect = Math.min(100, char.stats.intellect + 15);
                addLog("Học bài đầy đủ, được điểm 10 kiểm tra miệng hôm sau.");
              }
            }
          ]
        }
      ];
      state.activeEvent = schoolE[Math.floor(Math.random() * schoolE.length)];
    }
  } else if (age === 18) {
    document.getElementById('current-stage').textContent = "Thanh niên";
    state.activeEvent = {
      title: "TUYỂN SINH ĐẠI HỌC VÀ ĐỊNH HƯỚNG",
      tag: "general",
      desc: "Kỳ thi tốt nghiệp trung học phổ thông quốc gia đã đến. Điểm số của bạn quyết định tương lai.",
      options: [
        {
          text: "Xét tuyển CNTT Bách Khoa HUST (Yêu cầu Trí tuệ >75%)",
          action: () => {
            if (char.stats.intellect > 75) {
              char.education = "Đại học Bách Khoa HUST";
              char.job = "Sinh viên CNTT";
              char.stats.prestige = Math.min(100, char.stats.prestige + 25);
              addLog("Thi đỗ khoa CNTT Đại học Bách Khoa Hà Nội lẫy lừng!", 'ACHIEVEMENT');
            } else {
              char.education = "Học nghề tự do";
              char.job = "Shipper tự do";
              addLog("Không đủ điểm đỗ HUST, chuyển sang chạy xe giao hàng sớm kiếm tiền.");
            }
          }
        },
        {
          text: "Ứng tuyển Đại học Công nghệ UET (Yêu cầu Trí tuệ >70%)",
          action: () => {
            if (char.stats.intellect > 70) {
              char.education = "Đại học Công nghệ UET";
              char.job = "Sinh viên Khoa học Máy tính";
              char.stats.prestige = Math.min(100, char.stats.prestige + 20);
              addLog("Chào đón tân sinh viên khoa KHMT Đại học Công nghệ UET!", 'ACHIEVEMENT');
            } else {
              char.education = "Học nghề tự do";
              char.job = "Công nhân lắp ráp";
              addLog("Thi trượt UET, bạn nộp hồ sơ xin làm công nhân may.");
            }
          }
        },
        {
          text: "Nộp hồ sơ Học viện An ninh nhân dân (Liêm chính >75% hoặc Gia thế chính trị)",
          action: () => {
            let isPolitical = char.familyBg && (char.familyBg.name.includes("chính trị") || char.familyBg.name.includes("Công an") || char.familyBg.name.includes("Quân đội"));
            let pass = char.stats.integrity > 75 || isPolitical;
            if (pass) {
              char.education = "Học viện An ninh";
              char.job = "Cơ động tập sự";
              char.stats.prestige = Math.min(100, char.stats.prestige + 30);
              addLog("Chúc mừng đỗ vào Học viện An ninh nhân dân vẻ vang!", 'ACHIEVEMENT');
            } else {
              char.education = "Lao động tự do";
              char.job = "Nhân viên phục vụ";
              addLog("Không đủ tiêu chí tuyển sinh an ninh, bạn đi làm bồi bàn kiếm sống.");
            }
          }
        }
      ]
    };
  } else if (age >= 19 && age <= 22) {
    document.getElementById('current-stage').textContent = "Đời sinh viên / Lập nghiệp";
    if (char.job.includes("Sinh viên")) {
      state.activeEvent = {
        title: "CƠ HỘI THỰC TẬP TỐT",
        tag: "career",
        desc: "Doanh nghiệp FPT Software thông báo tuyển dụng thực tập sinh có lương hỗ trợ.",
        options: [
          {
            text: "Tham gia ứng tuyển phỏng vấn (+15 Trí tuệ)",
            action: () => {
              char.job = "Intern Developer FPT";
              addLog("Nhận vị trí Intern tại FPT Software, chính thức làm quen với dự án.");
            }
          },
          {
            text: "Từ chối để tự làm freelance tự do (+10 Triệu)",
            action: () => {
              char.cash += 10000000;
              addLog("Nhận các dự án thiết kế giao diện dạo kiếm thêm thu nhập phụ giúp.");
            }
          }
        ]
      };
    } else {
      state.activeEvent = {
        title: "TĂNG CA DƯỚI XƯỞNG MAY",
        tag: "active",
        desc: "Quản đốc xưởng may kêu gọi tăng ca ban đêm để kịp tiến độ xuất xưởng lô hàng đi Mỹ.",
        options: [
          {
            text: "Đồng ý tăng ca cật lực (+6 Triệu, -10 Sức khỏe)",
            action: () => {
              char.cash += 6000000;
              char.stats.health = Math.max(5, char.stats.health - 10);
              addLog("Bạn tăng ca thâu đêm mỏi nhừ vai mắt để có thêm thu nhập.");
            }
          },
          {
            text: "Từ chối để dành thời gian đi chơi đá bóng xả stress (+15 Hạnh phúc)",
            action: () => {
              char.stats.happiness = Math.min(100, char.stats.happiness + 15);
              addLog("Buổi chiều sút bóng sảng khoái tinh thần cùng bạn bè.");
            }
          }
        ]
      };
    }
  } else if (age >= 23 && age <= 59) {
    document.getElementById('current-stage').textContent = "Sự nghiệp phát triển";
    
    // Career advancement logic
    if (char.job === "Intern Developer FPT") {
      char.job = "Fresher Developer FPT";
      addLog("Chính thức trở thành Fresher Developer FPT lương 12 triệu/tháng.");
    } else if (char.job === "Fresher Developer FPT" && age >= 25) {
      char.job = "Junior Developer FPT";
      char.cash += 50000000;
      addLog("Thăng chức lên Junior Developer FPT.");
    } else if (char.job === "Junior Developer FPT" && age >= 29) {
      char.job = "Senior Software Engineer";
      char.cash += 120000000;
      addLog("Trở thành Senior Software Engineer của tập đoàn.", 'ACHIEVEMENT');
    } else if (char.job === "Senior Software Engineer" && age >= 35) {
      char.job = "Tech Lead & CTO";
      char.cash += 300000000;
      addLog("Đại diện bổ nhiệm chức vụ CTO của tập đoàn công nghệ!", 'ACHIEVEMENT');
    }

    // Kiểm tra kỷ luật Cán bộ
    let isOfficial = char.job.includes("Cảnh sát") || char.job.includes("CQCSĐT") || char.job.includes("Chánh án") || char.job.includes("Bí thư");
    if (!isMilestoneAge && isOfficial && char.stats.integrity < 35 && Math.random() < 0.35) {
      state.activeEvent = {
        title: "ĐOÀN THANH TRA ỦY BAN KIỂM TRA TRUNG ƯƠNG RÀ SOÁT",
        tag: "danger",
        desc: "Ủy ban Kiểm tra tiến hành thanh tra đột xuất tài sản không minh bạch của các cán bộ. Sai phạm tham nhũng cũ có nguy cơ lộ tẩy.",
        options: [
          {
            text: "Chạy tiền xóa dấu vết hồ sơ mật (-200 Triệu, 60% thoát án)",
            action: () => {
              if (char.cash < 200000000) {
                triggerArrest("Bị phanh phui tài sản chênh lệch lớn vì không đủ tiền lo chạy án.");
                return;
              }
              char.cash -= 200000000;
              if (Math.random() < 0.60) {
                char.stats.prestige = Math.max(5, char.stats.prestige - 20);
                addLog("Hồ sơ tạm thời chìm xuống, tuy nhiên bạn bị hạ uy tín trầm trọng.");
              } else {
                triggerArrest("Hối lộ che giấu bất thành, bị cơ quan khởi tố bắt giam khẩn cấp.");
              }
            }
          },
          {
            text: "Khai báo thành khẩn nhận kỷ luật khiển trách công khai",
            action: () => {
              char.stats.integrity = Math.min(100, char.stats.integrity + 30);
              triggerArrest("Tự thú thành khẩn, tòa tuyên án 8 năm tù giam cải tạo.");
            }
          }
        ]
      };
      renderEventCard();
      return;
    }

    // Tuyển trạch Big Tech
    let isSeniorDev = char.job.includes("Senior") || char.job.includes("CTO");
    if (!isMilestoneAge && char.stats.intellect > 92 && isSeniorDev && Math.random() < 0.25) {
      state.activeEvent = {
        title: "HEADHUNTER BIG TECH FACEBOOK SĂN ĐÓN",
        tag: "career",
        desc: "Hồ sơ của bạn gây tiếng vang lớn. Meta (Facebook) gửi thư tuyển dụng vị trí Staff Engineer làm việc tại London, hỗ trợ visa toàn phần lương $10,000/tháng.",
        options: [
          {
            text: "Ký hợp đồng xuất ngoại sang London làm việc (+600 Triệu đ/năm, +35 Uy tín)",
            action: () => {
              char.job = "Staff Engineer Meta UK";
              char.cash += 600000000;
              char.stats.prestige = Math.min(100, char.stats.prestige + 35);
              char.stats.relationships = Math.max(10, char.stats.relationships - 20);
              addLog("Vươn tầm thế giới! Bạn chuyển sang làm việc tại trụ sở Meta London.", 'ACHIEVEMENT');
            }
          },
          {
            text: "Từ chối để tiếp tục cống hiến cho quê nhà (+20 Liêm chính, +15 Quan hệ)",
            action: () => {
              char.stats.integrity = Math.min(100, char.stats.integrity + 20);
              char.stats.relationships = Math.min(100, char.stats.relationships + 15);
              addLog("Chọn ở lại cống hiến cho đất nước. Tập đoàn tăng lương cất nhắc bạn.");
            }
          }
        ]
      };
      renderEventCard();
      return;
    }

    // Sự kiện sinh hoạt bình thường
    let workEvents = [
      {
        title: "BỊ PHẠT PHONG BÌ SAI PHẠM GIAO THÔNG",
        tag: "danger",
        desc: "Bạn điều khiển xe máy đi ngược chiều tại ngã tư và bị công an giao thông tuýt còi lập biên bản phạt.",
        options: [
          {
            text: "Nộp phạt biên bản theo luật 500k (-500.000đ, +10 Liêm chính)",
            action: () => {
              char.cash = Math.max(0, char.cash - 500000);
              char.stats.integrity = Math.min(100, char.stats.integrity + 10);
              addLog("Đóng phạt biên bản nhà nước đầy đủ, bảo lưu chỉ số Liêm chính.");
            }
          },
          {
            text: "Đút lót phong bì nhanh 200k để đi luôn (-200k, -15 Liêm chính)",
            action: () => {
              char.cash = Math.max(0, char.cash - 200000);
              char.stats.integrity = Math.max(5, char.stats.integrity - 15);
              addLog("Bạn đưa tiền hối lộ kẹp dưới giấy đăng ký để xin đi nhanh chóng.", 'NEGATIVE');
            }
          }
        ]
      },
      {
        title: "BIẾN ĐỘNG SUY THOÁI TOÀN CẦU",
        tag: "general",
        desc: "Lạm phát tăng vọt đẩy lãi suất vay ngân hàng lên cao kỷ lục, thị trường tài sản biến động dữ dội.",
        options: [
          {
            text: "Tăng tiết kiệm tiền mặt phòng vệ rủi ro (+10 Hạnh phúc)",
            action: () => {
              char.stats.happiness = Math.min(100, char.stats.happiness + 10);
              addLog("Cắt giảm chi phí không thiết yếu để bảo toàn vốn lưu động gia đình.");
            }
          },
          {
            text: "Vẫn giữ nguyên kế hoạch chi tiêu",
            action: () => {
              addLog("Chấp nhận bão giá ảnh hưởng nhẹ tới sinh hoạt.");
            }
          }
        ]
      }
    ];
    state.activeEvent = workEvents[Math.floor(Math.random() * workEvents.length)];
  } else {
    document.getElementById('current-stage').textContent = "Tuổi già xế chiều";
    let retiredEvents = [
      {
        title: "CƠN ĐAU TIM ĐỘT NGỘT TUỔI GIÀ",
        tag: "danger",
        desc: "Bạn đột ngột cảm thấy nhói ngực trái dữ dội khi đang dạo bộ công viên tập thể dục.",
        options: [
          {
            text: "Đi cấp cứu đặt stent tim VIP (-150 Triệu, +25 Sức khỏe)",
            action: () => {
              if (char.cash < 150000000) {
                char.stats.health = Math.max(5, char.stats.health - 40);
                addLog("Không đủ tiền đặt stent, cơ thể chuyển biến suy nhược cực kỳ yếu.", 'NEGATIVE');
                return;
              }
              char.cash -= 150000000;
              char.stats.health = Math.min(100, char.stats.health + 25);
              addLog("Phẫu thuật đặt stent tim thành công cứu sống bạn kịp thời.", 'POSITIVE');
            }
          },
          {
            text: "Chấp nhận uống thuốc điều trị nội khoa kéo dài (-30 Triệu)",
            action: () => {
              if (char.cash < 30000000) {
                char.stats.health = Math.max(5, char.stats.health - 30);
                return;
              }
              char.cash -= 30000000;
              char.stats.health = Math.min(100, char.stats.health + 10);
              addLog("Uống thuốc cầm cự duy trì nhịp tim ổn định.");
            }
          }
        ]
      }
    ];
    state.activeEvent = retiredEvents[Math.floor(Math.random() * retiredEvents.length)];
  }

  renderEventCard();
}
