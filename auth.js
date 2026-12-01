// Sign up / Log in page.
// NOTE: there is no server yet, so accounts are saved in this browser only (localStorage).
// When you add a real backend, replace saveUser / findUser / the "submit" handlers with API calls.
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  if (!loginForm || !signupForm) return;

  const tabLogin = document.getElementById("tabLogin");
  const tabSignup = document.getElementById("tabSignup");

  // ---------- Tabs ----------
  function showTab(name) {
    const isLogin = name === "login";
    loginForm.hidden = !isLogin;
    signupForm.hidden = isLogin;
    tabLogin.classList.toggle("active", isLogin);
    tabSignup.classList.toggle("active", !isLogin);
    tabLogin.setAttribute("aria-selected", isLogin ? "true" : "false");
    tabSignup.setAttribute("aria-selected", isLogin ? "false" : "true");
  }
  tabLogin.addEventListener("click", function () { showTab("login"); });
  tabSignup.addEventListener("click", function () { showTab("signup"); });
  document.querySelectorAll("[data-goto]").forEach(function (b) {
    b.addEventListener("click", function () { showTab(b.dataset.goto); });
  });
  if (location.hash === "#signup") showTab("signup");

  // ---------- Interests (same categories as the catalog) ----------
  const interestChips = document.getElementById("interestChips");
  const categories = typeof BOOKS !== "undefined"
    ? Array.from(new Set(BOOKS.map(function (b) { return b.category; }))).sort()
    : [];
  categories.forEach(function (name) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = name;
    const text = document.createElement("span");
    text.textContent = name;
    label.appendChild(input);
    label.appendChild(text);
    interestChips.appendChild(label);
  });

  // ---------- Storage helpers ----------
  function readUsers() {
    try { return JSON.parse(localStorage.getItem("libraryUsers") || "[]"); } catch (e) { return []; }
  }
  function writeUsers(users) { localStorage.setItem("libraryUsers", JSON.stringify(users)); }

  // Passwords are hashed (SHA-256) when the browser allows it. This is still a front-end demo, not real security.
  async function hashPassword(text) {
    if (window.crypto && crypto.subtle) {
      const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.from(new Uint8Array(bytes)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    }
    return text;
  }

  // ---------- Form helpers ----------
  function setError(input, message) {
    const box = input.closest(".field");
    box.querySelector(".error").textContent = message || "";
    input.classList.toggle("invalid", !!message);
  }
  function clearErrors(form) {
    form.querySelectorAll(".field").forEach(function (f) {
      f.querySelector(".error").textContent = "";
      f.querySelectorAll(".invalid").forEach(function (i) { i.classList.remove("invalid"); });
    });
  }
  // Remove a field's error message as soon as the user edits it.
  [loginForm, signupForm].forEach(function (form) {
    form.addEventListener("input", function (event) {
      const field = event.target.closest(".field");
      if (!field) return;
      field.querySelector(".error").textContent = "";
      event.target.classList.remove("invalid");
    });
  });

  function digitsOnly(value) { return value.replace(/\D/g, ""); }
  // Accept Arabic-Indic digits too.
  function normalizeDigits(value) {
    return value.replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); });
  }

  // ---------- Photo (resized to a small square so it fits in localStorage) ----------
  const photoInput = document.getElementById("photoInput");
  const photoPreview = document.getElementById("photoPreview");
  let photoData = "";

  photoInput.addEventListener("change", function () {
    const file = photoInput.files[0];
    const errorBox = photoInput.closest(".field").querySelector(".error");
    errorBox.textContent = "";
    photoData = "";
    photoPreview.style.backgroundImage = "";
    photoPreview.classList.remove("has-photo");
    if (!file) return;

    if (!file.type.startsWith("image/")) { errorBox.textContent = "Please choose an image file."; return; }
    if (file.size > 8 * 1024 * 1024) { errorBox.textContent = "Image is too large (max 8 MB)."; return; }

    const reader = new FileReader();
    reader.onload = function () {
      const img = new Image();
      img.onload = function () {
        const size = 240;
        const canvas = document.createElement("canvas");
        canvas.width = size; canvas.height = size;
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2, sy = (img.height - side) / 2;
        canvas.getContext("2d").drawImage(img, sx, sy, side, side, 0, 0, size, size);
        photoData = canvas.toDataURL("image/jpeg", 0.85);
        photoPreview.style.backgroundImage = "url(" + photoData + ")";
        photoPreview.classList.add("has-photo");
      };
      img.onerror = function () { errorBox.textContent = "Could not read this image."; };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  // ---------- Sign up ----------
  signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearErrors(signupForm);
    const msg = document.getElementById("signupMsg");
    msg.textContent = ""; msg.className = "form-msg";

    const name = document.getElementById("suName");
    const age = document.getElementById("suAge");
    const phone = document.getElementById("suPhone");
    const address = document.getElementById("suAddress");
    const nid = document.getElementById("suNid");
    const pass = document.getElementById("suPass");

    const phoneValue = digitsOnly(normalizeDigits(phone.value));
    const nidValue = digitsOnly(normalizeDigits(nid.value));
    const ageValue = parseInt(normalizeDigits(age.value), 10);
    let ok = true;

    if (name.value.trim().length < 3) { setError(name, "Enter your full name."); ok = false; }
    if (!(ageValue >= 5 && ageValue <= 120)) { setError(age, "Enter a valid age (5–120)."); ok = false; }
    if (!/^01[0125]\d{8}$/.test(phoneValue)) { setError(phone, "Enter an Egyptian mobile number (11 digits)."); ok = false; }
    if (address.value.trim().length < 5) { setError(address, "Enter your address."); ok = false; }
    if (!/^\d{14}$/.test(nidValue)) { setError(nid, "National ID must be exactly 14 digits."); ok = false; }
    if (pass.value.length < 6) { setError(pass, "Password must be at least 6 characters."); ok = false; }

    const interests = Array.from(interestChips.querySelectorAll("input:checked")).map(function (i) { return i.value; });
    if (interests.length === 0) {
      interestChips.closest(".field").querySelector(".error").textContent = "Pick at least one interest.";
      ok = false;
    }
    if (!ok) return;

    const users = readUsers();
    if (users.some(function (u) { return u.phone === phoneValue || u.nationalId === nidValue; })) {
      msg.textContent = "An account with this phone number or National ID already exists.";
      msg.classList.add("bad");
      return;
    }

    const user = {
      name: name.value.trim(),
      age: ageValue,
      phone: phoneValue,
      address: address.value.trim(),
      nationalId: nidValue,
      interests: interests,
      photo: photoData,
      passwordHash: await hashPassword(pass.value)
    };

    try {
      users.push(user);
      writeUsers(users);
    } catch (e) {
      msg.textContent = "Could not save the account (browser storage is full or blocked).";
      msg.classList.add("bad");
      return;
    }

    msg.textContent = "Account created! You can log in now.";
    msg.classList.add("ok");
    signupForm.reset();
    photoData = "";
    photoPreview.style.backgroundImage = "";
    photoPreview.classList.remove("has-photo");
    document.getElementById("loginId").value = phoneValue;
    setTimeout(function () { showTab("login"); document.getElementById("loginPass").focus(); }, 900);
  });

  // ---------- Log in ----------
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearErrors(loginForm);
    const msg = document.getElementById("loginMsg");
    msg.textContent = ""; msg.className = "form-msg";

    const idInput = document.getElementById("loginId");
    const passInput = document.getElementById("loginPass");
    const id = digitsOnly(normalizeDigits(idInput.value));
    let ok = true;

    if (!id) { setError(idInput, "Enter your phone number or National ID."); ok = false; }
    if (!passInput.value) { setError(passInput, "Enter your password."); ok = false; }
    if (!ok) return;

    const hash = await hashPassword(passInput.value);
    const user = readUsers().find(function (u) {
      return (u.phone === id || u.nationalId === id) && u.passwordHash === hash;
    });

    if (!user) {
      msg.textContent = "Wrong phone / National ID or password.";
      msg.classList.add("bad");
      return;
    }

    // Remember who is logged in (no password stored here).
    localStorage.setItem("libraryCurrentUser", JSON.stringify({
      name: user.name, phone: user.phone, photo: user.photo, interests: user.interests
    }));
    msg.textContent = "Welcome back, " + user.name + "!";
    msg.classList.add("ok");
    setTimeout(function () { location.href = "index.html"; }, 800);
  });
});
