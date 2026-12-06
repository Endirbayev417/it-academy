/* Shared Supabase authentication for login.html and registration.html. */
(() => {
  "use strict";

  const page = document.body.dataset.page;
  const isRegistration = page === "registration";
  const config = window.MIA_SUPABASE_CONFIG;
  const form = document.getElementById("authForm");
  const notice = document.getElementById("notice");
  const submitBtn = document.getElementById("submitBtn");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmInput = document.getElementById("passwordConfirm");
  const langSelect = document.getElementById("langSelect");
  const themeToggle = document.getElementById("themeToggle");
  const pwBar = document.getElementById("pwBar");
  const pwHint = document.getElementById("pwHint");

  let settings = {};
  try {
    settings = JSON.parse(localStorage.getItem("mia-set") || "{}");
  } catch (e) {}

  function saveSettings() {
    try {
      localStorage.setItem("mia-set", JSON.stringify(settings));
    } catch (e) {}
  }

  let language = ["kaa", "ru", "uz", "en"].includes(settings.lang) ? settings.lang : "kaa";

  const words = {
    kaa: {
      loginTitle: "Akkauntqa kiriw",
      loginDescription: "Oqıw progressińdi saqlaw ushın kiriń.",
      registrationTitle: "Jańa akkaunt jaratıw",
      registrationDescription: "MY IT ACADEMY platformasında dizimnen ótiń.",
      email: "Email mánzili",
      password: "Parol (keminde 8 belgi)",
      confirm: "Paroldı tastıyıqlaw",
      login: "Kiriw",
      register: "Dizimnen ótiw",
      noAccount: "Akkauntıńız joq pa?",
      haveAccount: "Akkauntıńız bar ma?",
      registerLink: "Dizimnen ótiw",
      loginLink: "Kiriw",
      invalidEmail: "Email mánzilin durıs kirgiziń.",
      shortPassword: "Parol keminde 8 belgiden ibarat bolıwı kerek.",
      mismatch: "Parollar sáykes emes.",
      missingConfig: "Supabase sazlawı tabılmadı. supabase-config.js faylın tekseriń.",
      noLibrary: "Supabase kitapxanası júklenbedi. Internet baylanısın tekseriń.",
      loginBusy: "Kirilip atır...",
      registerBusy: "Akkaunt jaratılıp atır...",
      loginError: "Kiriw ámelge aspadı: ",
      registerError: "Dizimnen ótiw ámelge aspadı: ",
      loginSuccess: "Sátli kiriw. Sayt ashılıp atır...",
      verify: "Akkaunt jaratıldı. Emailińizge tastıyıqlaw siltemesi jiberildi. Emaildi tastıyıqlap, saytqa kiriń.",
      registered: "Akkaunt jaratıldı. Sayt ashılıp atır...",
      pwWeak: "Ázzi parol (keminde 8 belgi kerek)",
      pwMed: "Orta parol (san yamasa belgi qosıń)",
      pwStrong: "Kúshli parol"
    },
    ru: {
      loginTitle: "Вход в аккаунт",
      loginDescription: "Войдите, чтобы сохранить свой учебный прогресс.",
      registrationTitle: "Создать аккаунт",
      registrationDescription: "Зарегистрируйтесь в MY IT ACADEMY.",
      email: "Электронная почта",
      password: "Пароль (минимум 8 символов)",
      confirm: "Повторите пароль",
      login: "Войти",
      register: "Зарегистрироваться",
      noAccount: "Нет аккаунта?",
      haveAccount: "Уже есть аккаунт?",
      registerLink: "Создать аккаунт",
      loginLink: "Войти",
      invalidEmail: "Укажи корректный адрес электронной почты.",
      shortPassword: "Пароль должен содержать не менее 8 символов.",
      mismatch: "Пароли не совпадают.",
      missingConfig: "Не найдены настройки Supabase. Проверь файл supabase-config.js.",
      noLibrary: "Не загрузилась библиотека Supabase. Проверь подключение к интернету.",
      loginBusy: "Входим...",
      registerBusy: "Создаём аккаунт...",
      loginError: "Не удалось войти: ",
      registerError: "Не удалось зарегистрироваться: ",
      loginSuccess: "Вход выполнен. Открываем сайт...",
      verify: "Аккаунт создан. На почту отправлена ссылка для подтверждения. Подтверди email, затем войди на сайт.",
      registered: "Аккаунт создан. Открываем сайт...",
      pwWeak: "Слабый пароль (нужно минимум 8 символов)",
      pwMed: "Средний пароль (добавьте цифры или символы)",
      pwStrong: "Надёжный пароль"
    },
    uz: {
      loginTitle: "Akkauntga kirish",
      loginDescription: "O‘quv jarayoningizni saqlash uchun tizimga kiring.",
      registrationTitle: "Akkaunt yaratish",
      registrationDescription: "MY IT ACADEMY platformasida ro‘yxatdan o‘ting.",
      email: "Elektron pochta",
      password: "Parol (kamida 8 ta belgi)",
      confirm: "Parolni takrorlang",
      login: "Kirish",
      register: "Ro‘yxatdan o‘tish",
      noAccount: "Akkauntingiz yo‘qmi?",
      haveAccount: "Akkauntingiz bormi?",
      registerLink: "Ro‘yxatdan o‘tish",
      loginLink: "Kirish",
      invalidEmail: "To‘g‘ri email manzilini kiriting.",
      shortPassword: "Parol kamida 8 ta belgidan iborat bo‘lishi kerak.",
      mismatch: "Parollar mos kelmayapti.",
      missingConfig: "Supabase sozlamalari topilmadi. supabase-config.js faylini tekshiring.",
      noLibrary: "Supabase kutubxonasi yuklanmadi. Internet aloqasini tekshiring.",
      loginBusy: "Kirilmoqda...",
      registerBusy: "Akkaunt yaratilmoqda...",
      loginError: "Kirish amalga oshmadi: ",
      registerError: "Ro‘yxatdan o‘tish amalga oshmadi: ",
      loginSuccess: "Kirish muvaffaqiyatli. Sayt ochilmoqda...",
      verify: "Akkaunt yaratildi. Emailingizga tasdiqlash havolasi yuborildi. Emailni tasdiqlang, keyin saytga kiring.",
      registered: "Akkaunt yaratildi. Sayt ochilmoqda...",
      pwWeak: "Kuchsiz parol (kamida 8 ta belgi kerak)",
      pwMed: "O‘rtacha parol (raqam yoki belgi qo‘shing)",
      pwStrong: "Kuchli parol"
    },
    en: {
      loginTitle: "Sign in",
      loginDescription: "Sign in to save your learning progress.",
      registrationTitle: "Create an account",
      registrationDescription: "Register for the MY IT ACADEMY platform.",
      email: "Email address",
      password: "Password (at least 8 characters)",
      confirm: "Confirm password",
      login: "Sign in",
      register: "Create account",
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
      registerLink: "Register",
      loginLink: "Sign in",
      invalidEmail: "Please enter a valid email address.",
      shortPassword: "Password must contain at least 8 characters.",
      mismatch: "Passwords do not match.",
      missingConfig: "Supabase configuration was not found. Check supabase-config.js.",
      noLibrary: "The Supabase library did not load. Check your internet connection.",
      loginBusy: "Signing in...",
      registerBusy: "Creating account...",
      loginError: "Could not sign in: ",
      registerError: "Could not register: ",
      loginSuccess: "Signed in. Opening the website...",
      verify: "Your account was created. A confirmation link was sent to your email. Confirm it, then sign in.",
      registered: "Your account was created. Opening the website...",
      pwWeak: "Weak password (at least 8 characters required)",
      pwMed: "Medium password (add numbers or symbols)",
      pwStrong: "Strong password"
    }
  };

  function applyLanguage(lang) {
    language = words[lang] ? lang : "kaa";
    const t = words[language];
    const confirmLabel = document.getElementById("confirmLabel");
    const switchLink = document.getElementById("switchLink");

    document.documentElement.lang = language;
    document.title = `MY IT ACADEMY — ${isRegistration ? t.register : t.login}`;
    document.getElementById("pageTitle").textContent = isRegistration ? t.registrationTitle : t.loginTitle;
    document.getElementById("pageDescription").textContent = isRegistration ? t.registrationDescription : t.loginDescription;
    document.getElementById("emailLabel").textContent = t.email;
    document.getElementById("passwordLabel").textContent = t.password;
    submitBtn.textContent = isRegistration ? t.register : t.login;
    document.getElementById("switchBefore").textContent = isRegistration ? t.haveAccount : t.noAccount;
    switchLink.textContent = isRegistration ? t.loginLink : t.registerLink;
    switchLink.href = isRegistration ? "./login.html" : "./registration.html";
    if (isRegistration && confirmLabel) {
      confirmLabel.textContent = t.confirm;
    }
    if (langSelect) langSelect.value = language;
    updateStrength();
  }

  function syncThemeButton() {
    if (!themeToggle) return;
    const current = document.documentElement.dataset.theme || "dark";
    themeToggle.textContent = current === "light" ? "🌙" : "☀️";
  }

  function updateStrength() {
    if (!isRegistration || !pwBar || !pwHint || !passwordInput) return;
    const val = passwordInput.value || "";
    const t = words[language];
    if (!val) {
      pwBar.style.width = "0%";
      pwHint.textContent = "";
      return;
    }
    let score = 0;
    if (val.length >= 8) score++;
    if (val.length >= 12) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    if (val.length < 8 || score <= 2) {
      pwBar.style.width = "33%";
      pwBar.style.background = "var(--r)";
      pwHint.textContent = t.pwWeak;
    } else if (score <= 3) {
      pwBar.style.width = "66%";
      pwBar.style.background = "var(--y)";
      pwHint.textContent = t.pwMed;
    } else {
      pwBar.style.width = "100%";
      pwBar.style.background = "var(--g)";
      pwHint.textContent = t.pwStrong;
    }
  }

  if (langSelect) {
    langSelect.addEventListener("change", () => {
      settings.lang = langSelect.value;
      saveSettings();
      applyLanguage(settings.lang);
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme || "dark";
      const next = current === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      settings.theme = next;
      saveSettings();
      syncThemeButton();
    });
  }

  document.querySelectorAll(".pw-eye").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const show = target.type === "password";
      target.type = show ? "text" : "password";
      btn.textContent = show ? "🙈" : "👁";
    });
  });

  if (passwordInput && isRegistration) {
    passwordInput.addEventListener("input", updateStrength);
  }

  applyLanguage(language);
  syncThemeButton();

  function showMessage(message, type = "info") {
    if (!notice) return;
    notice.textContent = message;
    notice.className = `notice show ${type}`;
  }

  function setBusy(busy) {
    const t = words[language];
    submitBtn.disabled = busy;
    submitBtn.textContent = busy
      ? (isRegistration ? t.registerBusy : t.loginBusy)
      : (isRegistration ? t.register : t.login);
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  async function start() {
    const t = words[language];
    if (!config || !config.url || !config.publishableKey) {
      showMessage(t.missingConfig, "error");
      submitBtn.disabled = true;
      return;
    }
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      showMessage(t.noLibrary, "error");
      submitBtn.disabled = true;
      return;
    }

    let client;
    try {
      client = window.supabase.createClient(config.url, config.publishableKey);
      const { data, error } = await client.auth.getSession();
      if (!error && data.session) {
        window.location.replace("./index.html");
        return;
      }
    } catch (e) {
      showMessage(`${t.missingConfig} ${e?.message || ""}`.trim(), "error");
      submitBtn.disabled = true;
      return;
    }

    if (!form) return;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const curT = words[language];
      if (notice) notice.className = "notice";

      const email = emailInput ? emailInput.value.trim() : "";
      const password = passwordInput ? passwordInput.value : "";

      if (!validEmail(email)) {
        showMessage(curT.invalidEmail, "error");
        emailInput?.focus();
        return;
      }
      if (isRegistration && password.length < 8) {
        showMessage(curT.shortPassword, "error");
        passwordInput?.focus();
        return;
      }
      if (isRegistration && confirmInput && password !== confirmInput.value) {
        showMessage(curT.mismatch, "error");
        confirmInput.focus();
        return;
      }

      setBusy(true);
      try {
        if (isRegistration) {
          const redirectUrl = new URL("index.html", window.location.href).href;
          const result = await client.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: redirectUrl }
          });
          if (result.error) {
            showMessage(curT.registerError + result.error.message, "error");
          } else if (result.data.session) {
            showMessage(curT.registered, "success");
            window.setTimeout(() => window.location.replace("./index.html"), 700);
          } else {
            showMessage(curT.verify, "success");
          }
        } else {
          const result = await client.auth.signInWithPassword({ email, password });
          if (result.error) {
            showMessage(curT.loginError + result.error.message, "error");
          } else {
            showMessage(curT.loginSuccess, "success");
            window.setTimeout(() => window.location.replace("./index.html"), 500);
          }
        }
      } catch (error) {
        showMessage((isRegistration ? curT.registerError : curT.loginError) + (error?.message || String(error)), "error");
      } finally {
        setBusy(false);
      }
    });
  }

  start();
})();
