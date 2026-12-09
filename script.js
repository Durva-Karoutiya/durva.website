// 1. SALON SETTINGS
const SHOP_NAME = "THE NEXT LOOK - Professional Family Salon";
const SHOP_WHATSAPP = "918451003022";
const GOOGLE_MAPS_REVIEW_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("THE NEXT LOOK Professional Family Salon, Raut Chowk, Badlapur East");

// 2. SIMPLE DEMO MENU ITEMS
const menuItems = [
  { id: 1, name: "Hair Cut (Men)", desc: "Professional styling & wash", price: 250 },
  { id: 2, name: "Hair Cut (Girl / Women)", desc: "Basic 'U', 'V', or Straight-Cut", price: 300 },
  { id: 3, name: "Styling Beard", desc: "Precision beard trim & shape", price: 150 },
  { id: 4, name: "Eye Brow Threading", desc: "Clean shaping & finish", price: 50 },
  { id: 5, name: "Hair Spa (L'Oreal - Men)", desc: "Deep nourishing hair spa", price: 500 },
  { id: 6, name: "Glossy Blow Dry (Upto Neck)", desc: "Smooth & shiny salon finish", price: 250 },
  { id: 7, name: "D-Tan Clean-Up (Special For Men)", desc: "Instant tan removal & glow", price: 600 },
  { id: 8, name: "Fruit Facial", desc: "Refreshing natural fruit glow", price: 800 },
  { id: 9, name: "Express Manicure & Pedicure Combo", desc: "Complete hand & feet care", price: 600 },
  { id: 10, name: "Head / Foot Reflexology", desc: "Relaxing pressure-point massage", price: 500 },
  { id: 11, name: "Keratin Treatment (Upto Neck)", desc: "Frizz-free smooth hair treatment", price: 2500 }
];

// 3. SAMPLE REVIEWS
const reviews = [
  { name: "Sneha P.", rating: "⭐⭐⭐⭐⭐", text: "Best family salon in Badlapur! Very clean and professional staff." },
  { name: "Rahul K.", rating: "⭐⭐⭐⭐⭐", text: "Great haircut, beard styling, and super fast WhatsApp booking!" }
];

const cart = {};

function switchTab(tabId, btn) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
  btn.classList.add("active");
  document.getElementById("checkout-bar").style.display = (tabId === "menu") ? "flex" : "none";
}

function renderMenu() {
  document.getElementById("menu-list").innerHTML = menuItems.map(item => `
    <div class="card">
      <div class="item-info">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <span class="price">₹${item.price}</span>
      </div>
      <div class="controls">
        <button class="btn" onclick="updateQty(${item.id}, -1)">-</button>
        <span class="qty" id="qty-${item.id}">0</span>
        <button class="btn" onclick="updateQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function updateQty(id, change) {
  cart[id] = Math.max(0, (cart[id] || 0) + change);
  const qtyEl = document.getElementById(`qty-${id}`);
  if (qtyEl) qtyEl.innerText = cart[id]; // menu card counter (may not exist in some flows)
  calculateTotal();
}

function calculateTotal() {
  let total = 0;
  menuItems.forEach(item => total += (cart[item.id] || 0) * item.price);
  document.getElementById("total-price").innerText = total;
  return total;
}

function getBookingFieldValue(id) {
  const el = document.getElementById(id);
  return el && el.value ? el.value.trim() : "";
}

function sendWhatsAppOrder() {
  // Single source of truth for the WhatsApp booking message:
  // appointment form fields + chosen services + total + payment status.
  const name = getBookingFieldValue("appt-name") || getBookingFieldValue("cust-name");
  const phone = getBookingFieldValue("appt-phone");
  const gender = getBookingFieldValue("appt-gender");
  const date = getBookingFieldValue("appt-date");
  const time = getBookingFieldValue("appt-time") || getBookingFieldValue("cust-time");

  if (!name || !phone || !gender || !date || !time) {
    return alert("Please fill Name, Contact, Gender, Preferred Date and Time.");
  }

  const total = calculateTotal(); // keeps #total-price in sync with the message
  const chosenItems = menuItems.filter(item => (cart[item.id] || 0) > 0);

  let message = `*✂️ New Booking - ${SHOP_NAME}*\n\n`;
  if (chosenItems.length) {
    chosenItems.forEach(item => {
      message += `• ${item.name} x ${cart[item.id]} = ₹${item.price * cart[item.id]}\n`;
    });
    message += `*Total: ₹${total}*\n\n`;
  }

  message += `*Name:* ${name}\n`;
  message += `*Contact:* ${phone}\n`;
  message += `*Gender:* ${gender}\n`;
  message += `*Preferred Date:* ${date}\n`;
  message += `*Preferred Time:* ${time}\n`;
  message += `*Payment Status:* ${getPaymentStatusLabel()}\n`;
  if (!chosenItems.length) message += `\n_Services: not selected yet_`;

  const waUrl = `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank");
  closeApptModal();
}

function sendBookingWhatsApp() {
  const name = document.getElementById("book-name").value.trim();
  const phone = document.getElementById("book-phone").value.trim();
  const date = document.getElementById("book-date").value;
  const time = document.getElementById("book-time").value;
  const service = document.getElementById("book-service").value;
  const note = document.getElementById("book-note").value.trim() || "None";

  if (!name || !phone || !date) {
    return alert("Please enter your Name, Mobile Number, and Date to book!");
  }

  let message = `*📅 New Slot Booking - ${SHOP_NAME}*\n\n`;
  message += `*Name:* ${name}\n`;
  message += `*Mobile:* ${phone}\n`;
  message += `*Date:* ${date}\n`;
  message += `*Time:* ${time}\n`;
  message += `*Service:* ${service}\n`;
  message += `*Special Note:* ${note}`;

  const waUrl = `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank");
}

function renderReviews() {
  document.getElementById("reviews-list").innerHTML = reviews.map(r => `
    <div class="review-item">
      <strong>${r.name}</strong> <span class="stars">${r.rating}</span>
      <p class="review-text">${r.text}</p>
    </div>
  `).join("");
}

function addReview() {
  const name = document.getElementById("rev-name").value.trim();
  const rating = document.getElementById("rev-rating").value;
  const text = document.getElementById("rev-text").value.trim();
  if (!name || !text) return alert("Please enter your name and review!");
  reviews.unshift({ name, rating, text });
  document.getElementById("rev-name").value = "";
  document.getElementById("rev-text").value = "";
  renderReviews();
}

function setupPage() {
  document.getElementById("google-review-link").href = GOOGLE_MAPS_REVIEW_URL;
  document.getElementById("book-date").valueAsDate = new Date();
  const currentUrl = window.location.href;
  document.getElementById("live-url-text").innerText = currentUrl;
  document.getElementById("qr-image").src =
    "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" +
    encodeURIComponent(currentUrl);
}
function togglePaymentBox() {
  const paymentChoice = document.getElementById("paymentOption").value;
  const upiBox = document.getElementById("upiPaymentBox");
  const upiBtn = document.getElementById("directUpiBtn");

  if (paymentChoice === "Payment Now") {
    upiBox.style.display = "block";

    // Optional: Grab your 'Estimated Total' amount if it has an ID (e.g., id="totalAmount")
    const totalEl = document.getElementById("totalAmount"); 
    if (totalEl) {
      const amount = totalEl.innerText.replace(/[^0-9]/g, ""); // Extracts numbers only
      if (amount && Number(amount) > 0) {
        // Replace '8451003022@ybl' with your actual salon UPI ID
        upiBtn.href = `upi://pay?pa=8451003022@ybl&pn=The%20Next%20Look&am=${amount}&cu=INR`;
      }
    }
  } else {
    upiBox.style.display = "none";
  }
}

// Inside your existing WhatsApp booking button function, include:
const paymentChoice = document.getElementById("paymentOption")?.value || "";
// Add `*Payment Mode:* ${paymentChoice}` to your WhatsApp text string


renderMenu();
renderReviews();
setupPage();

// ---- Bottom bar only: "Pay Now" pill dropdown ----
function getSelectedPaymentMethod() {
  const btn = document.getElementById("pay-now-btn");
  return btn ? btn.getAttribute("data-method") || "" : "";
}

function setPayNowMenu(open) {
  const menu = document.getElementById("pay-now-menu");
  const btn = document.getElementById("pay-now-btn");
  if (!menu || !btn) return;
  menu.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", open ? "true" : "false");
}

function closePayNowMenu() {
  setPayNowMenu(false);
  document.removeEventListener("click", handlePayNowOutsideClick);
}

function handlePayNowOutsideClick(event) {
  const wrap = document.querySelector(".pay-now-wrap");
  if (wrap && event.target instanceof Node && wrap.contains(event.target)) return;
  closePayNowMenu();
}

function togglePayNowMenu(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById("pay-now-menu");
  if (!menu) return;

  const willOpen = !menu.classList.contains("open");
  setPayNowMenu(willOpen);

  if (willOpen) {
    document.addEventListener("click", handlePayNowOutsideClick);
  } else {
    document.removeEventListener("click", handlePayNowOutsideClick);
  }
}

function selectPaymentMethod(method) {
  const btn = document.getElementById("pay-now-btn");
  const label = document.getElementById("pay-now-label");
  if (!btn || !label) return;

  btn.setAttribute("data-method", method);
  btn.classList.add("has-selection");
  btn.setAttribute("aria-label", "Pay Now - selected: " + method);
  btn.setAttribute("title", "Pay Now - selected: " + method);
  label.textContent = method === "QR Code" ? "QR" : method;

  closePayNowMenu();

  // Open the QR popup immediately so nothing below can prevent it from showing,
  // and so re-selecting "QR Code" always re-opens it.
  if (method === "QR Code") openQrModal();

  document.querySelectorAll("#pay-now-menu .pay-now-option").forEach(function (option) {
    const isSelected = option.getAttribute("data-method") === method;
    option.classList.toggle("selected", isSelected);
    option.setAttribute("aria-checked", isSelected ? "true" : "false");
  });
}

// ---- QR payment popup (opened from Pay Now > QR Code) ----
function getQrModal() {
  let modal = document.getElementById("qr-modal");
  if (modal) return modal;

  // Safety net: if a cached/older index.html does not contain the popup markup,
  // build it here so the popup still opens instead of silently doing nothing.
  modal = document.createElement("div");
  modal.id = "qr-modal";
  modal.className = "qr-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-hidden", "true");
  modal.style.display = "none";
  modal.innerHTML =
    '<div class="qr-modal-card">' +
      '<button type="button" class="qr-modal-close" aria-label="Close QR popup">&#10005;</button>' +
      '<h2 class="qr-modal-title">Scan &amp; Pay</h2>' +
      '<p class="qr-modal-sub">Scan with GPay / PhonePe / Paytm or any UPI app</p>' +
      '<img id="qr-modal-img" class="qr-modal-img" src="assets/images/payment-qr.jpeg" alt="Salon payment QR code" width="240" height="240" />' +
      '<p class="qr-modal-amount">Estimated Total: <strong id="qr-modal-total">&#8377;0</strong></p>' +
      '<a class="qr-modal-done qr-modal-download" href="assets/images/payment-qr.jpeg" download="payment-qr.jpeg">&#11015; Download QR Code</a>' +
    "</div>";

  modal.addEventListener("click", handleQrModalBackdropClick);
  const closeBtn = modal.querySelector(".qr-modal-close");
  if (closeBtn) closeBtn.addEventListener("click", closeQrModal);
  // The "Download" link needs no handler: it is a plain anchor with a download attribute,
  // so the popup stays open and the file is fetched without leaving the page.

  document.body.appendChild(modal);
  return modal;
}

function openQrModal() {
  const modal = getQrModal();
  if (!modal) return;

  // Show the overlay first, so nothing after this can stop it appearing.
  modal.classList.add("open");
  modal.style.display = "flex";
  modal.style.position = "fixed";
  modal.style.inset = "0";
  modal.style.zIndex = "9999";
  modal.style.background = "rgba(17, 24, 39, 0.72)";
  modal.style.alignItems = "center";
  modal.style.justifyContent = "center";
  modal.style.overflowY = "auto";
  modal.setAttribute("aria-hidden", "false");
  document.addEventListener("keydown", handleQrModalKeydown);

  const totalEl = document.getElementById("total-price");
  const modalTotalEl = document.getElementById("qr-modal-total");
  if (totalEl && modalTotalEl) {
    const total = String(totalEl.innerText || "0").replace(/[^0-9]/g, "") || "0";
    modalTotalEl.textContent = "₹" + total;
  }

  setQrModalImage(); // dynamic UPI QR for the live amount (local image as fallback)
}

function closeQrModal() {
  const modal = document.getElementById("qr-modal");
  if (!modal) return;

  modal.classList.remove("open");
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", handleQrModalKeydown);
}

function handleQrModalKeydown(event) {
  if (event.key === "Escape") closeQrModal();
}

function handleQrModalBackdropClick(event) {
  const modal = document.getElementById("qr-modal");
  if (modal && event.target === modal) closeQrModal();
}

// ---- QR popup image: dynamic UPI QR for the live amount, with the local image as fallback ----
function buildUpiPaymentUrl(amount) {
  return "upi://pay?pa=8451003022@ybl&pn=The%20Next%20Look&am=" + amount + "&cu=INR";
}

function getLiveAmount() {
  const totalEl = document.getElementById("total-price");
  if (!totalEl) return 0;

  const raw = String(totalEl.innerText || totalEl.textContent || "");
  const amount = parseFloat(raw.replace(/[^0-9.]/g, "")); // strip ₹, commas, spaces
  return isFinite(amount) && amount > 0 ? amount : 0;
}

function getActiveQrSrc() {
  const img = document.getElementById("qr-modal-img");
  const src = img ? (img.currentSrc || img.src || img.getAttribute("src") || "") : "";
  return src || "assets/images/payment-qr.jpeg";
}

function syncQrDownloadLink(src) {
  const link = document.querySelector("#qr-modal .qr-modal-download");
  if (!link) return;

  const fileName = /\.png(\?|$)/i.test(src) || src.indexOf("qrserver.com") !== -1
    ? "payment-qr.png"
    : "payment-qr.jpeg";

  link.setAttribute("href", src);
  link.setAttribute("download", fileName);
}

function setQrModalImage() {
  const img = document.getElementById("qr-modal-img");
  if (!img) return;

  const fallbackSrc = "assets/images/payment-qr.jpeg";
  const amount = getLiveAmount();
  const nextSrc = amount > 0
    ? "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" +
      encodeURIComponent(buildUpiPaymentUrl(amount))
    : fallbackSrc;

  // If the generated QR cannot load (offline / blocked), drop back to the local image once.
  img.setAttribute("data-fallback", "0");
  img.onerror = function () {
    if (img.getAttribute("data-fallback") === "1") return;
    img.setAttribute("data-fallback", "1");
    img.onerror = null;
    img.src = fallbackSrc;
    syncQrDownloadLink(fallbackSrc);
  };

  img.src = nextSrc;
  syncQrDownloadLink(nextSrc);
}

// ---- QR download: fetch the ACTIVE image as a Blob (with native <a download> fallback) ----
function handleQrDownloadClick(event) {
  const target = event.target;
  const link = target && target.closest ? target.closest(".qr-modal-download") : null;
  if (!link) return;

  // Second pass of our own fallback click: let the anchor's native download run untouched.
  if (link.getAttribute("data-native-download") === "1") {
    link.removeAttribute("data-native-download");
    return;
  }

  // Download whichever image the popup is currently showing (dynamic UPI QR or local fallback).
  const href = getActiveQrSrc();
  const fileName = link.getAttribute("download") || "payment-qr.jpeg";
  link.setAttribute("href", href); // keep the native fallback pointing at the same file

  // No fetch/Blob support (older browsers): the plain href + download attribute still works.
  if (typeof fetch !== "function" || typeof Blob !== "function" ||
      typeof URL === "undefined" || typeof URL.createObjectURL !== "function") {
    return;
  }

  event.preventDefault(); // we hand the file to the browser ourselves

  fetch(href)
    .then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.blob();
    })
    .then(function (blob) {
      const objectUrl = URL.createObjectURL(blob);
      const tempLink = document.createElement("a");
      tempLink.href = objectUrl;
      tempLink.download = fileName;
      tempLink.style.display = "none";
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
      setTimeout(function () { URL.revokeObjectURL(objectUrl); }, 1000);
    })
    .catch(function () {
      // Clean fallback (e.g. file://, blocked request, network error): use the native anchor.
      link.setAttribute("data-native-download", "1");
      link.click();
      link.removeAttribute("data-native-download");
    });
}

document.addEventListener("click", handleQrDownloadClick);

// ---- Appointment details popup (opened from the "Your Details" pill in the bottom bar) ----
function openApptModal() {
  const modal = document.getElementById("appt-modal");
  if (!modal) return;

  const dateEl = document.getElementById("appt-date");
  if (dateEl && !dateEl.value) dateEl.valueAsDate = new Date();

  renderApptServices();
  renderApptPaymentStatus();

  modal.classList.add("open");
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
  document.addEventListener("keydown", handleApptModalKeydown);
}

// "Paid" when a QR/online method is chosen, otherwise COD (salon default)
function getPaymentStatusLabel() {
  const method = getSelectedPaymentMethod();
  if (!method || method === "COD") return "COD";
  return "Paid";
}

function renderApptServices() {
  const list = document.getElementById("appt-services");
  if (!list) return;

  const total = calculateTotal(); // single source for the amount (also updates #total-price)
  const chosenItems = menuItems.filter(item => (cart[item.id] || 0) > 0);

  if (!chosenItems.length) {
    list.innerHTML = '<p class="appt-services-empty">No services selected yet — use “+ Add Service”.</p>';
  } else {
    list.innerHTML = chosenItems.map(item => `
      <div class="appt-service-row">
        <span class="appt-service-name">${item.name}</span>
        <span class="appt-service-qty">x${cart[item.id]}</span>
        <span class="appt-service-price">₹${item.price * cart[item.id]}</span>
        <span class="appt-service-actions">
          <button type="button" class="appt-service-btn" aria-label="Decrease ${item.name}" title="Decrease quantity" onclick="changeApptServiceQty(${item.id}, -1)">−</button>
          <button type="button" class="appt-service-btn appt-service-btn--remove" aria-label="Remove ${item.name}" title="Remove service" onclick="removeApptService(${item.id})">×</button>
        </span>
      </div>
    `).join("");
  }

  const totalEl = document.getElementById("appt-total");
  if (totalEl) totalEl.innerText = total;
}

// Decrease one unit from the modal; quantity reaching 0 removes the row automatically
function changeApptServiceQty(id, delta) {
  updateQty(id, delta); // keeps cart + menu card counter + #total-price in sync
  renderApptServices(); // refreshes rows + #appt-total
}

// Remove the service entirely (no confirmation, per requested behaviour)
function removeApptService(id) {
  updateQty(id, -(cart[id] || 0)); // qty -> 0, never negative
  renderApptServices();
}

function renderApptPaymentStatus() {
  const el = document.getElementById("appt-payment-status");
  if (!el) return;

  const status = getPaymentStatusLabel();
  el.innerText = status;
  el.classList.toggle("appt-status-paid", status !== "COD");
}

function handleAddApptService() {
  closeApptModal();
  const menuTabBtn = document.querySelector(".tab-btn");
  if (menuTabBtn) switchTab("menu", menuTabBtn);
}

function closeApptModal() {
  const modal = document.getElementById("appt-modal");
  if (!modal) return;

  modal.classList.remove("open");
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", handleApptModalKeydown);
}

function handleApptModalKeydown(event) {
  if (event.key === "Escape") closeApptModal();
}

function handleApptModalBackdropClick(event) {
  const modal = document.getElementById("appt-modal");
  if (modal && event.target === modal) closeApptModal();
}

function sendAppointmentWhatsApp() {
  // Kept for backwards compatibility: older cached markup may still call this.
  return sendWhatsAppOrder();
}