const HOSTEL_DATA = {"hostel_info": {"name_en": "Economy Class Hostel", "name_zh_tw": "經濟艙青年旅館（桃園大園）", "name_vi": "Kinh Tế Thương Thanh Niên Lữ Quán", "currency": "TWD", "fixed_float_twd": 1000, "wifi_ssid": "ECH_Guest_2026", "wifi_pass": "ech888888", "door_pin": "1284#", "languages": ["zh-TW", "en", "ja", "ko", "vi"]}, "floors": [{"floor": 1, "name_vi": "Tầng 1 - Khoang Chính & Tiện Ích", "name_zh": "1樓 - 主艙區與公共設施", "name_en": "Floor 1 - Main Deck & Amenities", "rooms": [{"room_id": "101", "name": "101 Male/Mix Capsule Dorm", "type": "Dorm", "gender": "Mixed", "beds": ["P101-B01", "P101-B02", "P101-B03", "P101-B04", "P101-B05", "P101-B06", "P101-B07", "P101-B08", "P101-B09", "P101-B10", "P101-B11", "P101-B12"], "ota_price": 800, "walkin_price": 1300}, {"room_id": "102", "name": "102 Sun Shine Quad Room", "type": "Private", "gender": "Any", "beds": ["P102-D01", "P102-D02"], "ota_price": 1584, "walkin_price": 1800}, {"room_id": "103", "name": "103 Standard Quad Room", "type": "Private", "gender": "Any", "beds": ["P103-D01", "P103-D02"], "ota_price": 1500, "walkin_price": 1700}, {"room_id": "104", "name": "104 Standard Quad Room", "type": "Private", "gender": "Any", "beds": ["P104-D01", "P104-D02"], "ota_price": 1500, "walkin_price": 1700}]}, {"floor": 2, "name_vi": "Tầng 2 - Khoang Trung Tâm (Nữ & Phòng Riêng)", "name_zh": "2樓 - 中層艙區（女性艙與獨立房）", "name_en": "Floor 2 - Middle Deck (Female Dorm & Private)", "rooms": [{"room_id": "201", "name": "201 Female Capsule Dorm (14 Bunks)", "type": "Dorm", "gender": "Female Only", "beds": ["P201-B01", "P201-B02", "P201-B03", "P201-B04", "P201-B05", "P201-B06", "P201-B07", "P201-B08", "P201-B09", "P201-B10", "P201-B11", "P201-B12", "P201-B13", "P201-B14"], "ota_price": 800, "walkin_price": 1300}, {"room_id": "202", "name": "202 Deluxe Double (Shared Bath)", "type": "Private", "gender": "Any", "beds": ["P202-D01"], "ota_price": 1400, "walkin_price": 1600}, {"room_id": "203", "name": "203 Ensuite Suite (Private Bath)", "type": "Ensuite", "gender": "Any", "beds": ["P203-D01"], "ota_price": 1600, "walkin_price": 2300}, {"room_id": "204", "name": "204 Big J Life Family (1 Double + 1 Single)", "type": "Private", "gender": "Family", "beds": ["P204-D01", "P204-S01"], "ota_price": 1647, "walkin_price": 1900}, {"room_id": "205", "name": "205 White Space Double (Shared Bath)", "type": "Private", "gender": "Any", "beds": ["P205-D01"], "ota_price": 1334, "walkin_price": 1500}]}, {"floor": 3, "name_vi": "Tầng 3 - Khoang Thượng (Nam / Nữ / Mix)", "name_zh": "3樓 - 上層艙區（男艙 / 女艙 / 混合艙）", "name_en": "Floor 3 - Upper Deck (Male / Female / Mixed)", "rooms": [{"room_id": "301", "name": "301 Quad Room (2 Double Beds)", "type": "Private", "gender": "Any", "beds": ["P301-D01", "P301-D02"], "ota_price": 1584, "walkin_price": 1800}, {"room_id": "302", "name": "302 Quad Room (2 Double Beds)", "type": "Private", "gender": "Any", "beds": ["P302-D01", "P302-D02"], "ota_price": 1584, "walkin_price": 1800}, {"room_id": "303", "name": "303 Female Capsule Dorm (12 Bunks)", "type": "Dorm", "gender": "Female Only", "beds": ["P303-B01", "P303-B02", "P303-B03", "P303-B04", "P303-B05", "P303-B06", "P303-B07", "P303-B08", "P303-B09", "P303-B10", "P303-B11", "P303-B12"], "ota_price": 800, "walkin_price": 1300}, {"room_id": "304", "name": "304 Male Capsule Dorm (14 Bunks)", "type": "Dorm", "gender": "Male Only", "beds": ["P304-B01", "P304-B02", "P304-B03", "P304-B04", "P304-B05", "P304-B06", "P304-B07", "P304-B08", "P304-B09", "P304-B10", "P304-B11", "P304-B12", "P304-B13", "P304-B14"], "ota_price": 800, "walkin_price": 1300}, {"room_id": "305", "name": "305 Flexible Mixed Dorm (12 Bunks)", "type": "Dorm", "gender": "Mixed", "beds": ["P305-B01", "P305-B02", "P305-B03", "P305-B04", "P305-B05", "P305-B06", "P305-B07", "P305-B08", "P305-B09", "P305-B10", "P305-B11", "P305-B12"], "ota_price": 800, "walkin_price": 1300}, {"room_id": "306", "name": "306 Ensuite Double (Private Bath)", "type": "Ensuite", "gender": "Any", "beds": ["P306-D01"], "ota_price": 1600, "walkin_price": 2000}]}]};

let bedStates = JSON.parse(localStorage.getItem("ech_pms_beds") || "{}");
let ledgerLogs = JSON.parse(localStorage.getItem("ech_pms_ledger") || "[]");
let shiftLogs = JSON.parse(localStorage.getItem("ech_pms_shifts") || "[]");
let gasUrl = localStorage.getItem("ech_pms_gas_url") || "";
let currentFloorFilter = "all";
let editingBedId = null;

function init() {
  updateSyncBadge();
  renderMap();
  renderLedger();
  renderShiftHistory();
  document.getElementById("barcodeInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleBarcodeScan();
  });
}

function updateSyncBadge() {
  const badge = document.getElementById("syncStatusBadge");
  if (gasUrl) {
    badge.innerText = "☁️ Đã kết nối Google Sheets Live Sync";
    badge.style.background = "#dcfce7";
    badge.style.color = "#15803d";
  } else {
    badge.innerText = "💾 Chế độ Offline (Lưu trên trình duyệt)";
  }
}

function switchTab(tabId, btn) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
  btn.classList.add("active");
}

function filterFloor(floor, btn) {
  currentFloorFilter = floor;
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  renderMap();
}

function renderMap() {
  const container = document.getElementById("floorsContainer");
  container.innerHTML = "";
  let cVacant = 0, cOccupied = 0, cDirty = 0, cMaint = 0, cCash = 0;

  HOSTEL_DATA.floors.forEach(fl => {
    fl.rooms.forEach(rm => {
      rm.beds.forEach(bedId => {
        const st = bedStates[bedId] || { status: "vacant", guest: "Trống / 空", amount: 0 };
        if (st.status === "vacant") cVacant++;
        else if (st.status === "occupied") {
          cOccupied++;
          if (st.payment === "Cash") cCash += Number(st.amount || 0);
        }
        else if (st.status === "dirty") cDirty++;
        else if (st.status === "maint") cMaint++;
      });
    });

    if (currentFloorFilter !== "all" && fl.floor !== currentFloorFilter) return;

    const floorCard = document.createElement("div");
    floorCard.className = "floor-card";
    floorCard.innerHTML = `
      <div class="floor-header">
        <h2>✈️ ${fl.name_vi} <span style="font-weight:400;font-size:13px;color:#64748b;">(${fl.name_zh} / ${fl.name_en})</span></h2>
      </div>
      <div class="rooms-grid" id="floor-grid-${fl.floor}"></div>
    `;
    container.appendChild(floorCard);

    const grid = floorCard.querySelector(`#floor-grid-${fl.floor}`);
    fl.rooms.forEach(rm => {
      let badgeCls = "any";
      if (rm.gender.includes("Female")) badgeCls = "female";
      else if (rm.gender.includes("Male")) badgeCls = "male";
      else if (rm.gender.includes("Mixed")) badgeCls = "mixed";

      const roomBox = document.createElement("div");
      roomBox.className = "room-box";
      roomBox.innerHTML = `
        <div class="room-top">
          <h4>${rm.name}</h4>
          <span class="badge ${badgeCls}">${rm.gender}</span>
        </div>
        <div class="beds-grid" id="beds-${rm.room_id}"></div>
      `;
      grid.appendChild(roomBox);

      const bedsGrid = roomBox.querySelector(`#beds-${rm.room_id}`);
      rm.beds.forEach(bedId => {
        const st = bedStates[bedId] || { status: "vacant", guest: "Trống / 空" };
        let label = st.guest || "Trống / 空";
        if (st.status === "dirty") label = "🧹 Cần dọn / 待清";
        if (st.status === "maint") label = "🔧 Bảo trì / 維修";

        const cell = document.createElement("button");
        cell.className = `bed-cell ${st.status}`;
        cell.innerHTML = `<span class="bed-id">${bedId}</span><span class="bed-sub">${label}</span>`;
        cell.onclick = () => openBedModal(bedId, rm.name);
        bedsGrid.appendChild(cell);
      });
    });
  });

  document.getElementById("kpiVacant").innerText = cVacant;
  document.getElementById("kpiOccupied").innerText = cOccupied;
  document.getElementById("kpiDirty").innerText = cDirty;
  document.getElementById("kpiMaint").innerText = cMaint;
  document.getElementById("kpiCash").innerText = cCash.toLocaleString() + " TWD";
}

function handleBarcodeScan() {
  const input = document.getElementById("barcodeInput");
  const code = input.value.trim().toUpperCase();
  if (!code) return;

  let matchedRoom = null;
  HOSTEL_DATA.floors.forEach(fl => {
    fl.rooms.forEach(rm => {
      if (rm.beds.includes(code)) matchedRoom = rm.name;
    });
  });

  if (matchedRoom) {
    openBedModal(code, matchedRoom);
    input.value = "";
  } else {
    alert("⚠️ Không tìm thấy mã giường: " + code + "\nVí dụ hợp lệ: P101-B01, P201-B14, P304-B08, P306-D01");
  }
}

function openBedModal(bedId, roomName) {
  editingBedId = bedId;
  const st = bedStates[bedId] || { status: "vacant", guest: "", channel: "Booking.com", payment: "OTA_Paid", amount: 0, luggage: "", note: "" };
  document.getElementById("modalBedTitle").innerText = "Mã Giường / 床號: " + bedId;
  document.getElementById("modalRoomSub").innerText = roomName;
  document.getElementById("modalStatus").value = st.status;
  document.getElementById("modalGuest").value = st.status === "vacant" ? "" : (st.guest || "");
  document.getElementById("modalChannel").value = st.channel || "Booking.com";
  document.getElementById("modalPayment").value = st.payment || "OTA_Paid";
  document.getElementById("modalAmount").value = st.amount || 0;
  document.getElementById("modalLuggage").value = st.luggage || "";
  document.getElementById("modalNote").value = st.note || "";
  toggleModalFields();
  document.getElementById("bedModal").classList.remove("hidden");
}

function toggleModalFields() {
  const status = document.getElementById("modalStatus").value;
  const guestFields = document.getElementById("guestFields");
  const smartHook = document.getElementById("smartHookBanner");
  if (status === "occupied") {
    guestFields.classList.remove("hidden");
    smartHook.classList.remove("hidden");
  } else {
    guestFields.classList.add("hidden");
    smartHook.classList.add("hidden");
  }
}

function closeBedModal() {
  document.getElementById("bedModal").classList.add("hidden");
}

function saveBedModal() {
  if (!editingBedId) return;
  const status = document.getElementById("modalStatus").value;
  const guest = document.getElementById("modalGuest").value.trim() || (status === "occupied" ? "Khách Check-in" : "Trống / 空");
  const channel = document.getElementById("modalChannel").value;
  const payment = document.getElementById("modalPayment").value;
  const amount = Number(document.getElementById("modalAmount").value || 0);
  const luggage = document.getElementById("modalLuggage").value.trim();
  const note = document.getElementById("modalNote").value.trim();

  bedStates[editingBedId] = { status, guest, channel, payment, amount, luggage, note };
  localStorage.setItem("ech_pms_beds", JSON.stringify(bedStates));

  const logEntry = {
    time: new Date().toLocaleString("vi-VN"),
    action: status === "occupied" ? "Check-in" : (status === "vacant" ? "Check-out (Trống)" : status.toUpperCase()),
    bedId: editingBedId,
    guest: status === "occupied" ? guest : "-",
    channel: status === "occupied" ? channel : "-",
    payment: status === "occupied" ? payment : "-",
    amount: status === "occupied" ? amount : 0,
    luggage: luggage || "-",
    note: note || "-"
  };
  ledgerLogs.unshift(logEntry);
  localStorage.setItem("ech_pms_ledger", JSON.stringify(ledgerLogs));

  if (gasUrl) {
    fetch(gasUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(logEntry)
    }).catch(() => {});
  }

  closeBedModal();
  renderMap();
  renderLedger();
}

function renderLedger() {
  const tbody = document.getElementById("ledgerTableBody");
  tbody.innerHTML = "";
  if (ledgerLogs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:#64748b;">Chưa có giao dịch nào. Hãy bấm vào một giường trên Sơ Đồ Máy Bay để Check-in!</td></tr>`;
    return;
  }
  ledgerLogs.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.time}</td>
      <td><strong>${item.action}</strong></td>
      <td><code>${item.bedId}</code></td>
      <td>${item.guest}</td>
      <td>${item.channel}</td>
      <td>${item.payment}</td>
      <td><strong>${Number(item.amount).toLocaleString()}</strong></td>
      <td>${item.luggage}</td>
      <td>${item.note}</td>
    `;
    tbody.appendChild(tr);
  });
}

function exportLedgerCSV() {
  let csv = "Thoi_Gian,Thao_Tac,Ma_Giuong,Ten_Khach,Kenh_Dat,Thanh_Toan,Thuc_Thu_TWD,The_Hanh_Ly,Ghi_Chu\n";
  ledgerLogs.forEach(r => {
    csv += `"${r.time}","${r.action}","${r.bedId}","${r.guest}","${r.channel}","${r.payment}",${r.amount},"${r.luggage}","${r.note}"\n`;
  });
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Economy_Class_Hostel_Report.csv";
  link.click();
}

function calcShiftTotal() {
  const r = Number(document.getElementById("shiftRoomCash").value || 0);
  const d = Number(document.getElementById("shiftDrinkCash").value || 0);
  document.getElementById("shiftTotalDisplay").innerText = (r + d).toLocaleString() + " TWD";
}

function submitShiftHandover() {
  const staff = document.getElementById("shiftStaff").value.trim();
  if (!staff) { alert("Vui lòng nhập tên nhân viên giao ca!"); return; }
  const shift = document.getElementById("shiftName").value;
  const r = Number(document.getElementById("shiftRoomCash").value || 0);
  const d = Number(document.getElementById("shiftDrinkCash").value || 0);
  const total = r + d;

  const entry = {
    time: new Date().toLocaleString("vi-VN"),
    shift,
    staff,
    float: 1000,
    roomCash: r,
    drinkCash: d,
    total
  };
  shiftLogs.unshift(entry);
  localStorage.setItem("ech_pms_shifts", JSON.stringify(shiftLogs));
  renderShiftHistory();
  alert(`✅ ĐÃ CHỐT CA THÀNH CÔNG!\nNhân viên: ${staff}\nGiữ quỹ lẻ tại quầy: 1.000 TWD\nTổng tiền niêm phong thả két Drop-Box: ${total.toLocaleString()} TWD`);
}

function renderShiftHistory() {
  const list = document.getElementById("shiftHistoryList");
  list.innerHTML = "";
  if (shiftLogs.length === 0) {
    list.innerHTML = `<p class="muted">Chưa có biên bản bàn giao ca nào.</p>`;
    return;
  }
  shiftLogs.forEach(s => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `
      <strong>${s.shift}</strong> — NV: <strong>${s.staff}</strong> (${s.time})<br>
      Quỹ lẻ: 1.000 TWD | Tiền phòng: ${s.roomCash.toLocaleString()} TWD | Tiền nước: ${s.drinkCash.toLocaleString()} TWD<br>
      <span style="color:#15803d;font-weight:700;">🔒 ĐÃ THẢ KÉT DROP-BOX: ${s.total.toLocaleString()} TWD</span>
    `;
    list.appendChild(div);
  });
}

function runBlindAudit() {
  const raw = document.getElementById("auditActualInput").value.trim().toUpperCase();
  const actualBeds = raw ? raw.split(",").map(s => s.trim()).filter(Boolean) : [];
  const systemOccupied = Object.keys(bedStates).filter(k => bedStates[k].status === "occupied");

  const unrecordedBeds = actualBeds.filter(b => !systemOccupied.includes(b));
  const box = document.getElementById("auditResultBox");
  box.classList.remove("hidden", "ok", "alert");

  if (unrecordedBeds.length > 0) {
    box.classList.add("alert");
    box.innerHTML = `🚨 <strong>CẢNH BÁO ĐỎ (PHÁT HIỆN BÁN PHÒNG LẬU / CHƯA NHẬP HỆ THỐNG):</strong><br>
    Các giường thực tế có khách ngủ nhưng trên sơ đồ đang TRỐNG: <strong>${unrecordedBeds.join(", ")}</strong><br>
    👉 Hành động: Kiểm tra ngay camera hành lang và đối chiếu ca trực!`;
  } else {
    box.classList.add("ok");
    box.innerHTML = `✅ <strong>AN TOÀN 100%:</strong> Toàn bộ giường thực tế buồng phòng kiểm tra (${actualBeds.length} giường) đều khớp hoàn toàn với hệ thống thu tiền.`;
  }
}

function copyGuestWelcomeMsg() {
  const msg = `🎉 CHECK-IN THÀNH CÔNG / 入住登記成功 / CHECK-IN COMPLETED!
🏨 Economy Class Hostel (經濟艙青年旅館)
📶 Wi-Fi: ${HOSTEL_DATA.hostel_info.wifi_ssid} | Pass: ${HOSTEL_DATA.hostel_info.wifi_pass}
🔐 Night Door PIN / 夜間大門密碼: ${HOSTEL_DATA.hostel_info.door_pin}
⚠️ Vui lòng chỉ thanh toán khi nhận được xác nhận từ hệ thống. / 請在收到系統確認訊息後再付款。`;
  navigator.clipboard.writeText(msg);
  alert("📋 Đã copy tin nhắn chào mừng 3 ngôn ngữ vào bộ nhớ tạm!");
}

function openSettingsModal() {
  document.getElementById("gasWebhookUrl").value = gasUrl;
  document.getElementById("settingsModal").classList.remove("hidden");
}

function closeSettingsModal() {
  document.getElementById("settingsModal").classList.add("hidden");
}

function saveSettings() {
  gasUrl = document.getElementById("gasWebhookUrl").value.trim();
  localStorage.setItem("ech_pms_gas_url", gasUrl);
  updateSyncBadge();
  closeSettingsModal();
  alert("✅ Đã lưu cấu hình đồng bộ!");
}

function clearAllDemoData() {
  if (confirm("Bạn có chắc muốn xóa toàn bộ dữ liệu demo trên trình duyệt để bắt đầu vận hành thực tế?")) {
    bedStates = {};
    ledgerLogs = [];
    shiftLogs = [];
    localStorage.removeItem("ech_pms_beds");
    localStorage.removeItem("ech_pms_ledger");
    localStorage.removeItem("ech_pms_shifts");
    renderMap();
    renderLedger();
    renderShiftHistory();
  }
}

init();
