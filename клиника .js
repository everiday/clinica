// ===== СПРАВОЧНИКИ =====
const SPECIALTIES = [
  { id: "terapevt",   name: "Терапевт" },
  { id: "kardiolog",  name: "Кардиолог" },
  { id: "hirurg",     name: "Хирург" },
  { id: "nevrolog",   name: "Невролог" },
  { id: "oftalmolog", name: "Офтальмолог" },
  { id: "stomatolog", name: "Стоматолог" },
  { id: "pediatr",    name: "Педиатр" },
  { id: "dermatolog", name: "Дерматолог" },
];

const DOCTORS_DB = {
  smirnova: { name: "Смирнова Анна Петровна", specialty: "terapevt", room: "Каб. 12", photo: "👩‍⚕️", post: "Терапевт, врач высшей категории", exp: 14, education: "ПСПбГМУ им. Павлова", about: "Занимаюсь диагностикой и лечением заболеваний внутренних органов." },
  petrov: { name: "Петров Сергей Иванович", specialty: "terapevt", room: "Каб. 14", photo: "👨‍⚕️", post: "Терапевт, первая категория", exp: 9, education: "РНИМУ им. Пирогова", about: "Веду приём взрослых пациентов, наблюдаю хронических больных." },
  ivanova: { name: "Иванова Мария Сергеевна", specialty: "kardiolog", room: "Каб. 21", photo: "👩‍⚕️", post: "Кардиолог, к.м.н.", exp: 17, education: "Первый МГМУ им. Сеченова", about: "Лечу гипертонию, аритмии и ишемическую болезнь сердца." },
  orlov: { name: "Орлов Дмитрий Андреевич", specialty: "kardiolog", room: "Каб. 22", photo: "👨‍⚕️", post: "Кардиолог, врач высшей категории", exp: 11, education: "СЗГМУ им. Мечникова", about: "Реабилитация после инфарктов, контроль холестерина." },
  belov: { name: "Белов Игорь Викторович", specialty: "hirurg", room: "Каб. 5", photo: "👨‍⚕️", post: "Хирург, врач высшей категории", exp: 20, education: "ЯГМУ", about: "Амбулаторная хирургия: перевязки, удаление новообразований." },
  kuznetsova: { name: "Кузнецова Ольга Львовна", specialty: "nevrolog", room: "Каб. 8", photo: "👩‍⚕️", post: "Невролог, к.м.н.", exp: 15, education: "РНИМУ им. Пирогова", about: "Головные боли, мигрени, боли в спине, нарушения сна." },
  fedorova: { name: "Фёдорова Елена Юрьевна", specialty: "oftalmolog", room: "Каб. 17", photo: "👩‍⚕️", post: "Офтальмолог, первая категория", exp: 12, education: "ПСПбГМУ им. Павлова", about: "Проверка зрения, подбор очков и линз, наблюдение глаукомы." },
  gusev: { name: "Гусев Павел Олегович", specialty: "stomatolog", room: "Каб. 3", photo: "👨‍⚕️", post: "Стоматолог-терапевт", exp: 8, education: "ПГМУ", about: "Лечение кариеса и каналов, профессиональная гигиена." },
  makarova: { name: "Макарова Дарья Никитична", specialty: "stomatolog", room: "Каб. 4", photo: "👩‍⚕️", post: "Стоматолог-хирург", exp: 10, education: "МГМСУ", about: "Удаление зубов любой сложности, зубосохраняющие операции." },
  volkova: { name: "Волкова Наталья Ильинична", specialty: "pediatr", room: "Каб. 9", photo: "👩‍⚕️", post: "Педиатр, врач высшей категории", kidsOnly: true, exp: 22, education: "СЗГМУ им. Мечникова", about: "Наблюдение детей с рождения: прививки, развитие, инфекции." },
  sokolov: { name: "Соколов Артём Валерьевич", specialty: "dermatolog", room: "Каб. 11", photo: "👨‍⚕️", post: "Дерматолог-трихолог", exp: 13, education: "Первый МГМУ им. Сеченова", about: "Акне, дерматиты, выпадение волос, дерматоскопия." },
  zaytseva: { name: "Зайцева Марина Львовна", specialty: "pediatr", room: "Каб. 19", photo: "👩‍⚕️", post: "Детский врач, высшая категория", kidsOnly: true, exp: 16, education: "ЯГМУ", about: "Лечу только маленьких пациентов: диагностика, прививки, развитие." },
  mishutin: { name: "Мишутин Олег Данилович", specialty: "pediatr", room: "Каб. 20", photo: "👨‍⚕️", post: "Детский врач-невролог", kidsOnly: true, exp: 12, education: "Первый МГМУ им. Сеченова", about: "Наблюдение детей: сон, речь, моторика, детские инфекции." },
};

const WARDS = [
  { id: "therapy", name: "Терапевтическое",  emoji: "🛏️", feature: "Дневной контроль давления и температуры" },
  { id: "cardio",  name: "Кардиологическое", emoji: "❤️", feature: "Ежедневный мониторинг пульса и ЭКГ" },
  { id: "surgery", name: "Хирургическое",    emoji: "🩹", feature: "Перевязки и осмотр швов каждый день" },
  { id: "neuro",   name: "Неврологическое",  emoji: "🧠", feature: "Тесты сна и памяти, прогулки по распорядку" },
  { id: "kids",    name: "Детское отделение", emoji: "🧸", kids: true, feature: "Сказки, звёзды выздоровления и весёлые процедуры" },
];

const DEFAULT_TIMES = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];
const DAYS_AHEAD = 7;
const SALARY_PER_CLIENT = 1500;
const DEV_LOGIN = "devmaster";
const DEV_PASS  = "Dev-2026!";

const TEMPLATES = [
  { name: "Общее заключение", text: "ЗАКЛЮЧЕНИЕ\n\nПациент: {ФИО}\nЖалобы: \nОбъективно: \nДиагноз: \nРекомендации: \n\nВрач: ____________    Дата: ______" },
  { name: "Справка о нетрудоспособности", text: "СПРАВКА\n\nПациент: {ФИО}\nОсвобождён от работы/учёбы с ______ по ______\nДиагноз: \n\nВрач: ____________    Дата: ______" },
  { name: "Выписной эпикриз", text: "ВЫПИСНОЙ ЭПИКРИЗ\n\nПациент: {ФИО}\nДата поступления: \nДата выписки: \nПроведённое лечение: \nСостояние при выписке: \nРекомендации: \n\nВрач: ____________    Дата: ______" },
  { name: "Направление на анализы", text: "НАПРАВЛЕНИЕ\n\nПациент: {ФИО}\nНазначены анализы: ОАК, ОАМ, глюкоза, __________\n\nВрач: ____________    Дата: ______" },
];

const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== ХРАНИЛИЩЕ =====
function getUsers()        { return JSON.parse(localStorage.getItem("users") || "[]"); }
function saveUsers(users)  { localStorage.setItem("users", JSON.stringify(users)); }
function getCurrentUser() {
  const login = localStorage.getItem("session");
  if (!login) return null;
  return getUsers().find((u) => u.login === login) || null;
}
function getAppointments()      { return JSON.parse(localStorage.getItem("appointments") || "[]"); }
function saveAppointments(list) { localStorage.setItem("appointments", JSON.stringify(list)); }
function getReviews()           { return JSON.parse(localStorage.getItem("reviews") || "[]"); }
function saveReviews(list)      { localStorage.setItem("reviews", JSON.stringify(list)); }
function getSlots(docId, date)      { return JSON.parse(localStorage.getItem("slots_" + docId + "_" + date) || "[]"); }
function setSlots(docId, date, arr) { localStorage.setItem("slots_" + docId + "_" + date, JSON.stringify(arr)); }
function getCard(login) {
  return JSON.parse(localStorage.getItem("card_" + login) || '{"anamnesis":"","diagnoses":[]}');
}
function saveCard(login, card) {
  localStorage.setItem("card_" + login, JSON.stringify(card));
}
function getRelatives(login) {
  return JSON.parse(localStorage.getItem("relatives_" + login) || "[]");
}
function saveRelatives(login, list) {
  localStorage.setItem("relatives_" + login, JSON.stringify(list));
}
function getNews()      { return JSON.parse(localStorage.getItem("news") || "[]"); }
function saveNews(list) { localStorage.setItem("news", JSON.stringify(list)); }
function getReports()      { return JSON.parse(localStorage.getItem("reports") || "[]"); }
function saveReports(list) { localStorage.setItem("reports", JSON.stringify(list)); }
function getTickets()      { return JSON.parse(localStorage.getItem("tickets") || "[]"); }
function saveTickets(list) { localStorage.setItem("tickets", JSON.stringify(list)); }
function getReferrals()      { return JSON.parse(localStorage.getItem("referrals") || "[]"); }
function saveReferrals(list) { localStorage.setItem("referrals", JSON.stringify(list)); }
function getLabResults()      { return JSON.parse(localStorage.getItem("labresults") || "[]"); }
function saveLabResults(list) { localStorage.setItem("labresults", JSON.stringify(list)); }
function getPayouts()      { return JSON.parse(localStorage.getItem("payouts") || "{}"); }
function savePayouts(map)  { localStorage.setItem("payouts", JSON.stringify(map)); }
function getHospitalizations()      { return JSON.parse(localStorage.getItem("hospitals") || "[]"); }
function saveHospitalizations(list) { localStorage.setItem("hospitals", JSON.stringify(list)); }
function getWardChats()      { return JSON.parse(localStorage.getItem("wardchats") || "[]"); }
function saveWardChats(list) { localStorage.setItem("wardchats", JSON.stringify(list)); }

function getAudit()      { return JSON.parse(localStorage.getItem("auditlog") || "[]"); }
function logAction(text) {
  const user = getCurrentUser();
  const log = getAudit();
  log.push({
    time: new Date().toLocaleString("ru-RU"),
    who: user ? (user.fullname || user.login) : "гость",
    role: user ? user.role : "-",
    text: text,
  });
  localStorage.setItem("auditlog", JSON.stringify(log.slice(-500)));
}

function roleName(role) {
  return ({ user: "Пациент", staff: "Администратор", doctor: "Врач", lab: "Лаборатория",
    nurse: "Медсестра стационара", dev: "Разработчик" })[role] || role;
}
function wardById(id) { return WARDS.find((w) => w.id === id) || null; }
function wardBySpecialty(sp) {
  return ({ terapevt: "therapy", kardiolog: "cardio", hirurg: "surgery", nevrolog: "neuro", pediatr: "kids" })[sp] || null;
}
function genCode() { return String(Math.floor(1000 + Math.random() * 9000)); }

const TALES = [
  "Ёжик шёл по лесу и нашёл волшебный апельсин — силы вернулись, и он снова побежал по тропинке!",
  "Медвежонок Топтыжка выпил малиновый чай и улыбнулся: «Врач сказал — поправлюсь к пятнице!»",
  "Зайчонок Прыг считал до десяти, когда медсестра подарила ему звёздочку за храбрость.",
  "Бельчонок Женя раскрасил палату в цвета радуги — и выздоровел быстрее всех в отделении.",
  "Лисёнок Клёпа слушал колыбельную гномов и уснул — а наутро температура была уже нормальная.",
];
function tellTale() {
  alert("📚 Сказка дня: " + TALES[Math.floor(Math.random() * TALES.length)]);
}

function dateStr(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function ensureSchedule() {
  for (let day = 0; day <= DAYS_AHEAD; day++) {
    const date = dateStr(day);
    Object.keys(DOCTORS_DB).forEach((docId) => {
      const key = "slots_" + docId + "_" + date;
      if (!localStorage.getItem(key)) setSlots(docId, date, DEFAULT_TIMES.slice());
    });
  }
}

function ensureDevAccount() {
  const users = getUsers();
  if (!users.some((u) => u.role === "dev")) {
    users.push({
      id: Date.now(),
      login: DEV_LOGIN, pass: DEV_PASS,
      fullname: "Главный разработчик", role: "dev",
      doctorId: null, wardId: null, avatar: "👨‍💻",
      dob: "", work: "", attachedClinic: "", attachedAt: "", approved: true,
    });
    saveUsers(users);
  }
}

function specialtyById(id) {
  return SPECIALTIES.find((s) => s.id === id) || null;
}

function relAge(rel) {
  if (!rel || !rel.dob) return null;
  const born = new Date(rel.dob);
  const diff = Date.now() - born.getTime();
  return Math.floor(diff / (365.25 * 24 * 3600 * 1000));
}

function patientKids(login) {
  return getRelatives(login).filter((r) => {
    if (r.relation === "Ребёнок") return true;
    const age = relAge(r);
    return age !== null && age < 18;
  });
}

function downloadFile(filename, content, mime) {
  const blob = new Blob(["\ufeff" + content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

// ===== ЧАСЫ ПО МОСКОВСКОМУ ВРЕМЕНИ =====
function tickClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("ru-RU", {
    hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Moscow",
  });
  const date = now.toLocaleDateString("ru-RU", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Moscow",
  });
  const html =
    '<span class="cw-time">' + time + "</span>" +
    '<span class="cw-date">' + date + "</span>" +
    '<span class="cw-tz">Москва</span>';
  ["#auth-clock", "#app-clock"].forEach((sel) => {
    const el = $(sel);
    if (el) el.innerHTML = html;
  });
}

function newYearLine() {
  const now = new Date();
  const year = now.getFullYear();
  if (now.getMonth() === 0) return year + " год уже наступил!";
  if (now.getMonth() === 11) return "С наступающим Новым годом " + (year + 1) + "!";
  return null;
}

// ===== АВТОРИЗАЦИЯ =====
function fillDoctorSelect() {
  $("#reg-doctor-id").innerHTML = SPECIALTIES.map((sp) =>
    '<optgroup label="' + sp.name + '">' +
    Object.keys(DOCTORS_DB).filter((id) => DOCTORS_DB[id].specialty === sp.id).map((d) =>
      '<option value="' + d + '">' + DOCTORS_DB[d].name + " · " + DOCTORS_DB[d].room + "</option>"
    ).join("") + "</optgroup>"
  ).join("");
}

function fillWardSelect() {
  const html = WARDS.map((w) =>
    '<option value="' + w.id + '">' + w.emoji + " " + w.name + "</option>"
  ).join("");
  $("#reg-ward-id").innerHTML = html;
  $("#dv-ward-id").innerHTML = html;
}

function toggleAuthView(view) {
  const isLogin = view === "login";
  $("#login-form").classList.toggle("hidden", !isLogin);
  $("#register-form").classList.toggle("hidden", isLogin);
  document.querySelector('.tab-btn[data-view="login"]').classList.toggle("active", isLogin);
  document.querySelector('.tab-btn[data-view="register"]').classList.toggle("active", !isLogin);
}

$$(".tab-btn").forEach((btn) => btn.addEventListener("click", () => toggleAuthView(btn.dataset.view)));

$("#reg-role").addEventListener("change", () => {
  const role = $("#reg-role").value;
  $("#reg-doctor-wrap").classList.toggle("hidden", role !== "doctor");
  $("#reg-ward-wrap").classList.toggle("hidden", role !== "nurse");
  const hint = $("#reg-hint");
  if (hint) {
    hint.textContent = role === "user"
      ? "Пациент получает доступ сразу."
      : "Сотрудники регистрируются и ждут одобрения разработчика.";
  }
});

$("#register-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const err = $("#reg-error");
  err.style.color = "";
  const name  = $("#reg-fullname").value.trim();
  const login = $("#reg-login").value.trim();
  const pass  = $("#reg-pass").value;
  const role  = $("#reg-role").value;
  const users = getUsers();

  if (!name)  return (err.textContent = "Укажите ФИО.");
  if (!login) return (err.textContent = "Укажите логин.");
  if (pass.length < 6) return (err.textContent = "Пароль должен быть не короче 6 символов.");
  if (users.some((u) => u.login === login)) return (err.textContent = "Такой логин уже занят.");
  if (role === "dev") return (err.textContent = "Регистрация разработчика недоступна.");

  let doctorId = null;
  let wardId = null;
  if (role === "doctor") {
    doctorId = $("#reg-doctor-id").value;
    if (!doctorId) return (err.textContent = "Выберите, за каким врачом вы закреплены.");
    if (users.some((u) => u.role === "doctor" && u.doctorId === doctorId))
      return (err.textContent = "Аккаунт для этого врача уже создан.");
  }
  if (role === "nurse") {
    wardId = $("#reg-ward-id").value;
    if (!wardId) return (err.textContent = "Выберите ваше отделение.");
  }

  const isStaff = role !== "user";
  users.push({
    id: Date.now(),
    login: login, pass: pass, fullname: name, role: role,
    doctorId: doctorId, wardId: wardId,
    avatar: role === "doctor" ? DOCTORS_DB[doctorId].photo
          : role === "lab" ? "🧪"
          : role === "nurse" ? "💉" : "👤",
    dob: "", work: "", attachedClinic: "", attachedAt: "",
    approved: !isStaff,
  });
  saveUsers(users);

  $("#reg-fullname").value = "";
  $("#reg-login").value = "";
  $("#reg-pass").value = "";
  $("#reg-ward-id").value = "";

  if (isStaff) {
    logAction("Подана заявка на регистрацию сотрудника: " + name + " (" + roleName(role) + ")");
    err.style.color = "#1a8e5c";
    err.textContent = "Аккаунт создан. Вход откроется после одобрения разработчиком.";
    return;
  }

  logAction("Зарегистрирован пациент: " + name);
  err.textContent = "";
  enterApp(login);
});

$("#login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const err = $("#login-error");
  const user = getUsers().find(
    (u) => u.login === $("#login-input").value.trim() && u.pass === $("#login-pass").value
  );
  if (!user) return (err.textContent = "Неверный логин или пароль.");
  if (user.approved === false) return (err.textContent = "Аккаунт ожидает одобрения разработчика.");
  err.textContent = "";
  logAction("Вход в систему");
  enterApp(user.login);
});

// ===== ВХОД В ПРИЛОЖЕНИЕ =====
function enterApp(login) {
  localStorage.setItem("session", login);
  const user = getCurrentUser();
  if (!user) return;

  $("#header-name").textContent = user.fullname || login;
  $("#header-avatar").textContent = user.avatar || "👤";

  $("#nav-catalog").classList.toggle("hidden", user.role !== "user");
  $("#nav-account").classList.toggle("hidden", user.role !== "user");
  $("#nav-hospital").classList.toggle("hidden", user.role !== "user");
  $("#nav-admin").classList.toggle("hidden", user.role !== "staff");
  $("#nav-doctor").classList.toggle("hidden", user.role !== "doctor");
  $("#nav-reports").classList.toggle("hidden", user.role !== "doctor");
  $("#nav-ward").classList.toggle("hidden", user.role !== "nurse");
  $("#nav-support-admin").classList.toggle("hidden", user.role !== "staff");
  $("#nav-lab").classList.toggle("hidden", user.role !== "lab");
  $("#nav-dev").classList.toggle("hidden", user.role !== "dev");

  $("#auth-screen").classList.add("hidden");
  $("#app-screen").classList.remove("hidden");

  const nextView =
    user.role === "staff"  ? "admin"  :
    user.role === "doctor" ? "doctor" :
    user.role === "lab"    ? "lab"    :
    user.role === "nurse"  ? "ward"   :
    user.role === "dev"    ? "dev"    : "account";

  renderAppointments();
  renderAdmin();
  renderDoctorView();
  renderAccount();
  renderReports();
  renderLab();
  renderDev();
  renderHospital();
  renderWard();

  showWelcome(user, nextView);
}

function greetWord() {
  const h = new Date().getHours();
  if (h < 5)  return "Доброй ночи";
  if (h < 12) return "Доброе утро";
  if (h < 18) return "Добрый день";
  return "Добрый вечер";
}

function firstName(fullname) {
  const parts = (fullname || "").trim().split(/\s+/);
  return parts.length >= 2 ? parts[1] : parts[0] || "";
}

function showWelcome(user, nextView) {
  const el = $("#welcome-screen");
  const icon =
    user.role === "doctor" ? "🩺" :
    user.role === "staff"  ? "🛡️" :
    user.role === "lab"    ? "🧪" :
    user.role === "nurse"  ? "💉" :
    user.role === "dev"    ? "👨‍💻" : "👋";

  let title, sub;
  if (user.role === "doctor") {
    title = "Рабочее место врача";
    sub = DOCTORS_DB[user.doctorId] ? DOCTORS_DB[user.doctorId].name : (user.fullname || "");
  } else if (user.role === "staff") {
    title = "Рабочее место администратора";
    sub = user.fullname || user.login;
  } else if (user.role === "lab") {
    title = "Рабочее место лаборатории";
    sub = user.fullname || user.login;
  } else if (user.role === "nurse") {
    title = "Отделение стационара";
    sub = user.fullname || user.login;
  } else if (user.role === "dev") {
    title = "Панель разработчика";
    sub = "Полный доступ ко всем системам клиники";
  } else {
    title = greetWord() + ", " + firstName(user.fullname) + "!";
    const ny = newYearLine();
    sub = ny
      ? ny + " Клиника «Здоровье+» заботится о вас"
      : "Рады видеть вас в клинике «Здоровье+»";
  }

  $("#welcome-icon").textContent = icon;
  $("#welcome-title").textContent = title;
  $("#welcome-sub").textContent = sub;

  el.classList.remove("hidden");
  setTimeout(() => {
    el.classList.add("hidden");
    setTimeout(() => showView(nextView), 400);
  }, 2600);
}

$("#logout-btn").addEventListener("click", () => {
  logAction("Выход из системы");
  localStorage.removeItem("session");
  currentTicketId = null;
  $("#app-screen").classList.add("hidden");
  $("#auth-screen").classList.remove("hidden");
  toggleAuthView("login");
});

// ===== НАВИГАЦИЯ =====
function showView(name) {
  $$(".view").forEach((v) => v.classList.add("hidden"));
  const target = $("#view-" + name);
  if (target) target.classList.remove("hidden");
  $$(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === name));

  if (name === "admin") renderAdmin();
  if (name === "doctor") renderDoctorView();
  if (name === "account") renderAccount();
  if (name === "reports") renderReports();
  if (name === "lab") renderLab();
  if (name === "ward") renderWard();
  if (name === "hospital") renderHospital();
  if (name === "dev") renderDev();
  if (name === "support") renderChat();
  if (name === "support-admin") renderAdminTickets();
}

$$(".nav-btn").forEach((b) => b.addEventListener("click", () => showView(b.dataset.view)));

function closeModal(id) { $("#" + id).classList.add("hidden"); }

// ===== КАТАЛОГ ВРАЧЕЙ =====
let currentSpecFilter = "all";

function renderSpecFilter() {
  $("#spec-filter").innerHTML =
    '<button class="spec-chip' + (currentSpecFilter === "all" ? " active" : "") + '" onclick="setSpecFilter(\'all\')">Все врачи</button>' +
    '<button class="spec-chip' + (currentSpecFilter === "kidsdoc" ? " active" : "") + '" onclick="setSpecFilter(\'kidsdoc\')">👶 Детские врачи</button>' +
    SPECIALTIES.map((sp) =>
      '<button class="spec-chip' + (currentSpecFilter === sp.id ? " active" : "") + '" onclick="setSpecFilter(\'' + sp.id + '\')">' + sp.name + "</button>"
    ).join("");
}

function setSpecFilter(id) {
  currentSpecFilter = id;
  renderSpecFilter();
  renderDoctors();
}

function doctorRating(docId) {
  const list = getReviews().filter((r) => r.doctorId === docId);
  if (list.length === 0) return { avg: 0, count: 0 };
  const avg = list.reduce((sum, r) => sum + r.rating, 0) / list.length;
  return { avg: Math.round(avg * 10) / 10, count: list.length };
}

function starsText(avg) {
  const full = Math.round(avg);
  return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
}

function renderDoctors() {
  const ids = Object.keys(DOCTORS_DB).filter((id) =>
    currentSpecFilter === "all" ? true :
    currentSpecFilter === "kidsdoc" ? DOCTORS_DB[id].kidsOnly === true :
    DOCTORS_DB[id].specialty === currentSpecFilter
  );

  $("#doctors-grid").innerHTML = ids.map((id) => {
    const d = DOCTORS_DB[id];
    const r = doctorRating(id);
    const sp = specialtyById(d.specialty);
    const shortAbout = d.about.length > 70 ? d.about.slice(0, 70) + "…" : d.about;
    const kidBadge = d.kidsOnly ? '<span class="kids-tag">👶 только для детей</span>' : "";

    return '<div class="doc-card">' +
      '<div class="doc-photo">' + (d.photoSrc ? '<img src="' + d.photoSrc + '" alt="">' : d.photo) + "</div>" +
      "<h3>" + d.name + "</h3>" +
      '<p class="doc-post">' + sp.name + " · " + d.exp + " лет стажа</p>" +
      '<p class="doc-about">' + shortAbout + "</p>" + kidBadge +
      '<div class="stars">' + (r.count ? starsText(r.avg) + ' <span class="muted">' + r.avg + " (" + r.count + ")</span>" : '<span class="muted">Отзывов пока нет</span>') + "</div>" +
      '<div class="doc-btn-row">' +
        '<button class="btn btn-primary btn-small" onclick="openBooking(\'' + id + '\')">Записаться</button>' +
        '<button class="btn btn-outline btn-small" onclick="openDoctorModal(\'' + id + '\')">Отзывы</button>' +
      "</div>" +
      "</div>";
  }).join("");
}

// ===== КАРТОЧКА ВРАЧА С ОТЗЫВАМИ =====
let currentDocId = null;

function openDoctorModal(docId) {
  currentDocId = docId;
  const d = DOCTORS_DB[docId];
  const sp = specialtyById(d.specialty);

  $("#docm-photo").innerHTML = d.photoSrc ? '<img src="' + d.photoSrc + '" alt="">' : d.photo;
  $("#docm-name").textContent = d.name;
  $("#docm-post").textContent = d.post;
  $("#docm-meta").textContent = sp.name + " · " + d.room + " · стаж " + d.exp + " лет · " + d.education;
  $("#docm-about").textContent = d.about;

  renderDocReviews();
  $("#doc-modal").classList.remove("hidden");
}

function renderDocReviews() {
  const reviews = getReviews()
    .filter((r) => r.doctorId === currentDocId)
    .sort((a, b) => b.date.localeCompare(a.date));
  const r = doctorRating(currentDocId);

  $("#docm-stars").innerHTML = r.count
    ? starsText(r.avg) + ' <span class="muted">' + r.avg + " из 5 · " + r.count + " отзыв(ов)</span>"
    : '<span class="muted">Отзывов пока нет</span>';
  $("#docm-count").textContent = r.count ? "— " + r.count : "";

  $("#docm-reviews").innerHTML = reviews.length === 0
    ? '<p class="reviews-empty">Станьте первым, кто оставит отзыв об этом враче.</p>'
    : reviews.map((rev) =>
        '<div class="review-item">' +
          '<div class="review-head">' +
            '<span class="review-name">' + rev.authorName + "</span>" +
            '<span class="review-date">' + rev.date + "</span>" +
          "</div>" +
          '<div class="stars">' + starsText(rev.rating) + "</div>" +
          '<div class="review-text">' + rev.text + "</div>" +
        "</div>"
      ).join("");

  const user = getCurrentUser();
  $("#review-form").classList.toggle("hidden", !user || user.role !== "user");
}

$("#review-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const err = $("#review-error");
  const user = getCurrentUser();
  if (!user) return (err.textContent = "Войдите, чтобы оставить отзыв.");

  const text = $("#review-text").value.trim();
  if (text.length < 10) return (err.textContent = "Отзыв должен быть не короче 10 символов.");

  saveReviewRecord(currentDocId, user, parseInt($("#review-rating").value, 10), text);

  $("#review-text").value = "";
  err.textContent = "";
  renderDocReviews();
  renderDoctors();
});

function saveReviewRecord(docId, user, rating, text) {
  const reviews = getReviews();
  reviews.push({
    doctorId: docId,
    authorLogin: user.login,
    authorName: user.fullname || user.login,
    rating: rating,
    text: text,
    date: dateStr(0),
  });
  saveReviews(reviews);
  logAction("Новый отзыв врачу: " + (DOCTORS_DB[docId] ? DOCTORS_DB[docId].name : docId) + " (" + rating + "★)");
}

// ===== ЗАПИСЬ К ВРАЧУ =====
function fillBookFor(kidsOnly) {
  const user = getCurrentUser();
  if (!user) return false;
  const kids = patientKids(user.login);
  if (kidsOnly) {
    if (kids.length === 0) {
      alert("К этому врачу можно записать только ребёнка. Добавьте ребёнка в картотеке семьи.");
      return false;
    }
    $("#book-for").innerHTML = kids.map((r) =>
      '<option value="' + r.id + '">' + r.name + " (ребёнок)</option>").join("");
  } else {
    $("#book-for").innerHTML =
      '<option value="__self">Себя</option>' +
      getRelatives(user.login).map((r) =>
        '<option value="' + r.id + '">' + r.name + " (" + r.relation + ")</option>").join("");
  }
  return true;
}

function openBooking(docId) {
  currentDocId = docId;
  const d = DOCTORS_DB[docId];
  if (d.kidsOnly && !fillBookFor(true)) return;

  $("#book-title").textContent = d.photo + " " + d.name;
  $("#book-room").textContent = d.post + " · " + d.room;

  if (!d.kidsOnly) fillBookFor(false);
  $("#book-date").min = dateStr(0);
  $("#book-date").max = dateStr(DAYS_AHEAD);
  $("#book-date").value = dateStr(0);

  renderBookSlots();
  $("#book-modal").classList.remove("hidden");
}

function renderBookSlots() {
  const date  = $("#book-date").value;
  const slots = getSlots(currentDocId, date);
  const booked = getAppointments().filter(
    (a) => a.doctorId === currentDocId && a.date === date && a.status === "active"
  ).map((a) => a.time);

  const box = $("#book-slots");
  if (slots.length === 0) {
    box.innerHTML = '<p class="section-sub">Талонов на эту дату нет — выберите другую дату.</p>';
    return;
  }
  box.innerHTML = slots.map((t) => {
    const isTaken = booked.includes(t);
    return '<button class="slot-chip' + (isTaken ? " taken" : "") + '" ' +
      (isTaken ? "disabled" : 'onclick="bookAppointment(\'' + currentDocId + '\',\'' + date + '\',\'' + t + '\')"') +
      ">" + t + "</button>";
  }).join("");
}

$("#book-date").addEventListener("change", renderBookSlots);

function bookAppointment(doctorId, date, time) {
  const user = getCurrentUser();
  if (!user) return;

  const forVal = $("#book-for").value;
  let whoName = user.fullname;
  let whoLabel = "self";
  if (forVal !== "__self") {
    const rel = getRelatives(user.login).find((r) => String(r.id) === forVal);
    if (rel) { whoName = rel.name; whoLabel = rel.name; }
  }

  const d = DOCTORS_DB[doctorId];
  const appts = getAppointments();
  const busy = appts.some(
    (a) => a.doctorId === doctorId && a.date === date && a.time === time && a.status === "active"
  );
  if (busy) { alert("Этот талон уже занят. Выберите другой."); renderBookSlots(); return; }

  appts.push({
    id: Date.now(),
    patientLogin: user.login,
    patientName: whoName,
    bookedFor: whoLabel,
    doctorId: doctorId,
    doctorName: d.name,
    specialty: specialtyById(d.specialty).name,
    date: date, time: time,
    status: "active",
    startedTs: null, finishedTs: null, durationMin: null,
    rated: false,
  });
  saveAppointments(appts);
  logAction("Запись к врачу: " + whoName + " → " + d.name + ", " + date + " " + time);
  closeModal("book-modal");
  renderAppointments();
  renderAccount();
}

// ===== ПРОФИЛЬ ПАЦИЕНТА =====
function renderAccount() {
  const user = getCurrentUser();
  if (!user || user.role !== "user") return;

  $("#acc-hello").textContent = greetWord() + ", " + firstName(user.fullname) + "!";
  $("#pa-avatar").textContent = user.avatar || "👤";
  $("#pa-name").textContent = user.fullname || user.login;
  $("#pa-info").textContent =
    "Дата рождения: " + (user.dob || "не указана") +
    " · " + (user.work || "место работы не указано");
  $("#pa-clinic").innerHTML = user.attachedClinic
    ? '<span class="badge-attached">Прикреплён: ' + user.attachedClinic + " (с " + (user.attachedAt || "—") + ")</span>"
    : '<span class="badge-none">Не прикреплён к клинике — обратитесь к администратору</span>';

  renderRelatives();
  renderAppointments();
  renderPatNews();
  renderPatResults();
}

function renderRelatives() {
  const user = getCurrentUser();
  if (!user) return;
  const rels = getRelatives(user.login);
  $("#rel-list").innerHTML = rels.length === 0
    ? '<li class="empty">Родственников пока нет — добавьте их ниже.</li>'
    : rels.map((r) =>
        "<li><span>" + r.name + " · " + r.relation + " · " + (r.dob || "дата не указана") + "</span>" +
        '<button class="btn btn-danger btn-tiny" onclick="deleteRelative(' + r.id + ')">Удалить</button></li>'
      ).join("");
}

function addRelative() {
  const user = getCurrentUser();
  if (!user) return;
  const name = $("#rel-name").value.trim();
  if (!name) return alert("Укажите ФИО родственника.");

  const rels = getRelatives(user.login);
  rels.push({ id: Date.now(), name: name, dob: $("#rel-dob").value, relation: $("#rel-relation").value });
  saveRelatives(user.login, rels);
  logAction("Добавлен родственник в картотеку: " + name);

  $("#rel-name").value = "";
  $("#rel-dob").value = "";
  renderRelatives();
}

function deleteRelative(id) {
  const user = getCurrentUser();
  if (!user) return;
  saveRelatives(user.login, getRelatives(user.login).filter((r) => r.id !== id));
  renderRelatives();
}

function renderPatNews() {
  const news = getNews().slice().sort((a, b) => b.date.localeCompare(a.date));
  $("#pat-news").innerHTML = news.length === 0
    ? '<p class="med-empty">Новостей пока нет.</p>'
    : news.slice(0, 5).map((n) =>
        '<div class="news-item">' +
          '<span class="news-title">' + n.title + '</span><span class="news-date">' + n.date + "</span>" +
          '<div class="news-body">' + n.text + "</div>" +
        "</div>"
      ).join("");
}

function renderPatResults() {
  const user = getCurrentUser();
  if (!user) return;
  const mine = getLabResults()
    .filter((r) => r.patientLogin === user.login)
    .slice().reverse();

  $("#pat-labresults").innerHTML = mine.length === 0
    ? '<p class="med-empty">Анализов пока нет — врач направит вас при необходимости.</p>'
    : mine.map((r) => {
        if (!r.isChild) {
          return '<div class="lab-result-card">' +
            '<span class="lab-title">' + r.test + '</span><span class="lab-date">' + r.date + '</span>' +
            '<span class="lab-ready-badge">готово</span>' +
            '<div style="margin-top:6px;">' + r.result + "</div>" +
            '<div class="lab-rec">💡 ' + r.rec + "</div>" +
          "</div>";
        }
        return '<div class="lab-result-card lab-locked">' +
          '<span class="lab-title">' + r.test + " — " + r.patientName + '</span><span class="lab-date">' + r.date + '</span>' +
          '<span class="lab-ready-badge">🔒 закрыто кодом</span>' +
          '<div class="med-dx-form" style="margin-top:8px;">' +
            '<input type="text" id="labcode-' + r.id + '" maxlength="4" placeholder="4-значный код">' +
            '<button class="btn btn-primary btn-small" onclick="openLabByCode(' + r.id + ')">Открыть</button>' +
          "</div>" +
          '<div id="labbody-' + r.id + '" class="hidden" style="margin-top:8px;">' +
            r.result + '<div class="lab-rec">💡 ' + r.rec + "</div>" +
          "</div>" +
        "</div>";
      }).join("");
}

function openLabByCode(id) {
  const r = getLabResults().find((x) => x.id === id);
  if (!r) return;
  const val = ($("#labcode-" + id).value || "").trim();
  if (r.code === val) {
    $("#labbody-" + id).classList.remove("hidden");
    logAction("Открыты результаты анализов ребёнка по коду");
  } else {
    alert("Код неверный. Он приходит в чат поддержки от лаборатории — проверьте сообщение.");
  }
}

// ===== ЗАПИСИ ПАЦИЕНТА =====
function renderAppointments() {
  const user = getCurrentUser();
  if (!user) return;
  const mine = getAppointments().filter(
    (a) => a.patientLogin === user.login && a.status === "active" && !a.startedTs
  );

  $("#appointments-list").innerHTML = mine.length === 0
    ? '<li class="empty">Активных записей нет — выберите врача в каталоге.</li>'
    : mine.map((a) =>
        "<li>" +
          "<span>" + a.date + " в " + a.time + " — " + a.doctorName +
          (a.bookedFor !== "self" ? " (для: " + a.bookedFor + ")" : "") + "</span>" +
          '<button class="btn btn-outline btn-small" onclick="cancelAppointment(' + a.id + ')">Отменить</button>' +
        "</li>"
      ).join("");

  checkPendingRating();
}

function cancelAppointment(id) {
  saveAppointments(getAppointments().map((a) =>
    a.id === id ? Object.assign(a, { status: "cancelled" }) : a
  ));
  logAction("Отменена запись #" + id);
  renderAppointments();
  renderAccount();
  renderAdmin();
}

// ===== УВЕДОМЛЕНИЕ «ОЦЕНИТЕ ВРАЧА» =====
let pendingApptId = null;

function checkPendingRating() {
  const user = getCurrentUser();
  if (!user || user.role !== "user") return;
  if (!$("#rate-modal").classList.contains("hidden")) return;

  const appt = getAppointments().find(
    (a) => a.patientLogin === user.login && a.status === "completed" && !a.rated
  );
  if (!appt) return;

  pendingApptId = appt.id;
  $("#rate-doctor-name").textContent = appt.doctorName;
  $("#rate-text").value = "";
  $("#rate-error").textContent = "";
  $("#rate-modal").classList.remove("hidden");
}

$("#rate-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  const appts = getAppointments();
  const appt = appts.find((a) => a.id === pendingApptId);
  if (!appt) { closeModal("rate-modal"); return; }

  const text = $("#rate-text").value.trim();
  if (text.length < 10) return ($("#rate-error").textContent = "Отзыв должен быть не короче 10 символов.");

  saveReviewRecord(appt.doctorId, user, parseInt($("#rate-rating").value, 10), text);

  appt.rated = true;
  saveAppointments(appts);

  pendingApptId = null;
  closeModal("rate-modal");
  renderDoctors();
  renderDoctorView();
  checkPendingRating();
});

// ===== РАБОЧЕЕ МЕСТО ВРАЧА =====
function getMyDoctorId() {
  const u = getCurrentUser();
  return (u && u.role === "doctor") ? u.doctorId : null;
}

function renderDoctorView() {
  const docId = getMyDoctorId();
  if (!docId) return;
  const d = DOCTORS_DB[docId];

  const todayStr = new Date().toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" });
  $("#doctor-header").textContent = d.photo + " " + d.name + " · " + d.room + " · сегодня " + todayStr;

  const mine = getAppointments().filter((a) => a.doctorId === docId);
  const completed = mine.filter((a) => a.status === "completed");
  const clients = new Set(mine.map((a) => a.patientLogin)).size;
  const accrued = completed.length * SALARY_PER_CLIENT;
  const paid = getPayouts()[docId] || 0;
  const r = doctorRating(docId);

  $("#dstat-clients").textContent = clients;
  $("#dstat-completed").textContent = completed.length;
  $("#dstat-salary").textContent = (accrued - paid).toLocaleString("ru-RU") + " ₽";
  $("#dstat-rating").textContent = r.count ? r.avg + " ★" : "—";
  $("#dstat-revcount").textContent = "отзывов: " + r.count;

  const today = dateStr(0);
  const list = mine
    .filter((a) => (a.status === "active" || a.status === "completed") && a.date >= today)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  $("#doctor-appts").innerHTML = list.length === 0
    ? '<li class="empty">Пациентов на ближайшие дни нет.</li>'
    : list.map((a) => {
        let actionHtml;
        if (!a.startedTs) {
          actionHtml =
            '<button class="btn btn-primary btn-small" onclick="startAppointment(' + a.id + ')">Начать приём</button>' +
            '<button class="btn btn-outline btn-small" onclick="openMedCard(\'' + a.patientLogin + '\')">Медкарта</button>';
        } else if (!a.finishedTs) {
          actionHtml =
            '<span class="timer-badge" data-id="' + a.id + '">00:00:00</span>' +
            '<button class="btn btn-outline btn-small" onclick="openMedCard(\'' + a.patientLogin + '\')">Медкарта</button>' +
            '<button class="btn btn-danger btn-small" onclick="finishAppointment(' + a.id + ')">Завершить приём</button>';
        } else {
          actionHtml =
            '<span class="appt-duration">Приём длился ' + a.durationMin + " мин</span>" +
            (a.rated ? '<span class="appt-duration">Отзыв получен ✓</span>' : '<span class="appt-duration">Ожидается отзыв</span>') +
            '<button class="btn btn-outline btn-small" onclick="openMedCard(\'' + a.patientLogin + '\')">Медкарта</button>';
        }
        return '<li class="appt-row">' +
          '<div class="appt-top"><span><b>' + a.date + " в " + a.time + "</b> — " + a.patientName + "</span></div>" +
          '<div class="appt-actions">' + actionHtml + "</div>" +
          "</li>";
      }).join("");

  tickTimers();
  renderDoctorWChats();
  renderDoctorPlans();
}

function fmtElapsed(ms) {
  const total = Math.floor(ms / 1000);
  const h = String(Math.floor(total / 3600)).padStart(2, "0");
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return h + ":" + m + ":" + s;
}

function tickTimers() {
  const appts = getAppointments();
  $$(".timer-badge").forEach((el) => {
    const a = appts.find((x) => x.id === parseInt(el.dataset.id, 10));
    if (a && a.startedTs && !a.finishedTs) {
      el.textContent = fmtElapsed(Date.now() - a.startedTs);
    }
  });
}

setInterval(tickTimers, 1000);

function startAppointment(id) {
  const appts = getAppointments();
  const a = appts.find((x) => x.id === id);
  if (!a) return;
  a.startedTs = Date.now();
  a.finishedTs = null;
  saveAppointments(appts);
  logAction("Начат приём: " + a.patientName);
  renderDoctorView();
  renderAppointments();
}

function finishAppointment(id) {
  const appts = getAppointments();
  const a = appts.find((x) => x.id === id);
  if (!a || !a.startedTs) return;
  a.finishedTs = Date.now();
  a.durationMin = Math.round(((a.finishedTs - a.startedTs) / 60000) * 10) / 10;
  a.status = "completed";
  a.rated = false;
  saveAppointments(appts);
  logAction("Завершён приём: " + a.patientName + " (" + a.durationMin + " мин)");
  renderDoctorView();
  renderAdmin();
}

function downloadDocReport() {
  const docId = getMyDoctorId();
  if (!docId) return;
  const d = DOCTORS_DB[docId];
  const mine = getAppointments().filter((a) => a.doctorId === docId);
  const completed = mine.filter((a) => a.status === "completed");
  const r = doctorRating(docId);

  const html =
    "<h2>Отчёт о работе врача</h2>" +
    "<p>Врач: " + d.name + "</p>" +
    "<p>Дата отчёта: " + dateStr(0) + "</p>" +
    "<p>Всего записей: " + mine.length + "</p>" +
    "<p>Завершено приёмов: " + completed.length + "</p>" +
    "<p>Начислено: " + (completed.length * SALARY_PER_CLIENT) + " ₽</p>" +
    "<p>Рейтинг: " + (r.count ? r.avg + " из 5 (" + r.count + " отзывов)" : "нет отзывов") + "</p>";

  downloadFile("otchet_vracha.doc",
    '<html><head><meta charset="utf-8"></head><body>' + html + "</body></html>",
    "application/msword");
}

function downloadXlsReport() {
  const docId = getMyDoctorId();
  if (!docId) return;
  const rows = getAppointments()
    .filter((a) => a.doctorId === docId)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .map((a) => [a.date, a.time, a.patientName, a.status === "completed" ? "Завершён" : a.status === "active" ? "Активна" : "Отменена", a.durationMin || ""].join(";"));

  const csv = "sep=;\nДата;Время;Пациент;Статус;Длительность (мин)\n" + rows.join("\n");
  downloadFile("priemy.csv", csv, "application/vnd.ms-excel");
}

// ===== ОТЧЁТЫ ВРАЧА =====
function saveReport() {
  const docId = getMyDoctorId();
  if (!docId) return;
  const period = $("#rep-period").value.trim();
  const text = $("#rep-text").value.trim();
  if (!period || !text) return alert("Заполните период и текст отчёта.");

  const reports = getReports();
  reports.push({
    id: Date.now(),
    doctorId: docId,
    doctorName: DOCTORS_DB[docId].name,
    period: period,
    text: text,
    date: dateStr(0),
  });
  saveReports(reports);
  logAction("Сохранён отчёт врача: " + DOCTORS_DB[docId].name + " — " + period);

  $("#rep-period").value = "";
  $("#rep-text").value = "";
  renderReports();
}

function renderReports() {
  const docId = getMyDoctorId();
  if (!docId) return;
  const mine = getReports().filter((r) => r.doctorId === docId).slice().reverse();

  $("#rep-list").innerHTML = mine.length === 0
    ? '<p class="med-empty">Отчётов пока нет — создайте первый выше.</p>'
    : mine.map((r) =>
        '<div class="report-item">' +
          '<div class="rep-head">' +
            '<span class="rep-period">' + r.period + '</span><span class="news-date">' + r.date + "</span>" +
          "</div>" + r.text +
        "</div>"
      ).join("");
}

// ===== МЕДКАРТА =====
let currentMedPatient = null;
let medReadOnly = false;

function openMedCard(patientLogin, readOnly) {
  currentMedPatient = patientLogin;
  medReadOnly = !!readOnly;

  const user = getUsers().find((u) => u.login === patientLogin);
  const card = getCard(patientLogin);

  if (user) {
    $("#med-avatar").textContent = user.avatar || "👤";
    $("#med-name").textContent = user.fullname || user.login;
    $("#med-info").textContent =
      "Дата рождения: " + (user.dob || "не указана") +
      " · Место работы/учёбы: " + (user.work || "не указано");
  }

  $("#med-anamnesis").value = card.anamnesis || "";
  $("#med-anamnesis").disabled = medReadOnly;
  $("#med-saved").textContent = "";
  $("#med-edit-tools").classList.toggle("hidden", medReadOnly);
  $("#med-dx-form").classList.toggle("hidden", medReadOnly);
  $("#med-tpl-block").classList.toggle("hidden", medReadOnly);
  $("#ref-block").classList.toggle("hidden", medReadOnly);
  $("#admit-block").classList.toggle("hidden", medReadOnly);
  if (!medReadOnly) fillAdmitWho();

  renderMedDiagnoses();
  $("#med-modal").classList.remove("hidden");
}

function openMyMedCard() {
  const user = getCurrentUser();
  if (user) openMedCard(user.login, true);
}

function renderMedDiagnoses() {
  const card = getCard(currentMedPatient);
  const box = $("#med-diagnoses");
  box.innerHTML = card.diagnoses.length === 0
    ? '<p class="med-empty">Диагнозов пока нет.</p>'
    : card.diagnoses.slice().reverse().map((dx) =>
        '<div class="med-dx-item">' +
          '<span class="dx-title">' + dx.title + '</span><span class="dx-date">' + dx.date + "</span>" +
          (dx.desc ? '<div class="dx-desc">' + dx.desc + "</div>" : "") +
        "</div>"
      ).join("");
}

function saveAnamnesis() {
  if (!currentMedPatient || medReadOnly) return;
  const card = getCard(currentMedPatient);
  card.anamnesis = $("#med-anamnesis").value;
  saveCard(currentMedPatient, card);
  logAction("Обновлён анамнез пациента: " + $("#med-name").textContent);
  $("#med-saved").textContent = "Сохранено ✓";
  setTimeout(() => { $("#med-saved").textContent = ""; }, 2000);
}

function addDiagnosis() {
  if (!currentMedPatient || medReadOnly) return;
  const title = $("#dx-title").value.trim();
  if (!title) return alert("Укажите диагноз.");

  const card = getCard(currentMedPatient);
  card.diagnoses.push({ id: Date.now(), date: dateStr(0), title: title, desc: $("#dx-desc").value.trim() });
  saveCard(currentMedPatient, card);
  logAction("Добавлен диагноз: " + title + " (" + $("#med-name").textContent + ")");

  $("#dx-title").value = "";
  $("#dx-desc").value = "";
  renderMedDiagnoses();
}

function fillTemplates() {
  $("#tpl-select").innerHTML = TEMPLATES.map((t, i) =>
    '<option value="' + i + '">' + t.name + "</option>"
  ).join("");
}

function showTpl() {
  const t = TEMPLATES[parseInt($("#tpl-select").value, 10)];
  const user = getUsers().find((u) => u.login === currentMedPatient);
  const who = user ? (user.fullname || "") : "";
  $("#tpl-text").value = t.text.replace("{ФИО}", who || "________");
}

function insertTplAnamnesis() {
  if (medReadOnly) return;
  const box = $("#med-anamnesis");
  box.value = (box.value ? box.value + "\n\n" : "") + $("#tpl-text").value;
  saveAnamnesis();
}

function addTplAsDx() {
  if (medReadOnly || !currentMedPatient) return;
  const t = TEMPLATES[parseInt($("#tpl-select").value, 10)];
  const card = getCard(currentMedPatient);
  card.diagnoses.push({ id: Date.now(), date: dateStr(0), title: t.name, desc: $("#tpl-text").value });
  saveCard(currentMedPatient, card);
  renderMedDiagnoses();
}

function downloadTplDoc() {
  const t = TEMPLATES[parseInt($("#tpl-select").value, 10)];
  const body = "<pre style='font-family:Times New Roman; font-size:14pt; white-space:pre-wrap;'>" +
    $("#tpl-text").value.replace(/</g, "&lt;") + "</pre>";
  downloadFile(t.name.replace(/\s+/g, "_") + ".doc",
    '<html><head><meta charset="utf-8"></head><body>' + body + "</body></html>",
    "application/msword");
}

// ===== НАПРАВЛЕНИЯ И ГОСПИТАЛИЗАЦИЯ =====
function fillAdmitWho() {
  const patientLogin = currentMedPatient;
  if (!patientLogin) return;
  const user = getUsers().find((u) => u.login === patientLogin);
  let html = '<option value="__self">' + ((user && user.fullname) || "Пациент") + "</option>";
  if (user) {
    patientKids(patientLogin).forEach((k) => {
      html += '<option value="rel_' + k.id + '">' + k.name + " (ребёнок)</option>";
    });
  }
  $("#admit-who").innerHTML = html;
  $("#ref-who").innerHTML = html;
  $("#admit-ward").innerHTML = WARDS.map((w) =>
    '<option value="' + w.id + '">' + w.emoji + " " + w.name + "</option>"
  ).join("");
  $("#admit-discharge").min = dateStr(0);
  $("#admit-discharge").value = dateStr(3);
}

function makeReferral() {
  if (!currentMedPatient || medReadOnly) return;
  const docId = getMyDoctorId();
  if (!docId) return;

  const whoVal = $("#ref-who").value;
  let ownerLogin = currentMedPatient;
  let patientName = $("#med-name").textContent || "Пациент";
  let relId = null;
  let isChild = false;
  if (whoVal !== "__self") {
    const rel = getRelatives(currentMedPatient).find((r) => "rel_" + r.id === whoVal);
    if (!rel) return;
    patientName = rel.name;
    relId = rel.id;
    isChild = true;
  }

  const referrals = getReferrals();
  referrals.push({
    id: Date.now(),
    patientLogin: ownerLogin,
    patientName: patientName,
    relId: relId,
    isChild: isChild,
    doctorId: docId,
    doctorName: DOCTORS_DB[docId].name,
    test: $("#ref-test").value,
    date: dateStr(0),
    done: false,
  });
  saveReferrals(referrals);
  logAction("Направление на анализы: " + patientName + " — " + $("#ref-test").value);

  $("#ref-ok").textContent = "Направление создано ✓";
  setTimeout(() => { $("#ref-ok").textContent = ""; }, 2500);
}

$("#med-modal").addEventListener("click", (e) => {
  if (e.target === $("#med-modal")) closeModal("med-modal");
});

function admitPatient() {
  if (!currentMedPatient || medReadOnly) return;
  const docId = getMyDoctorId();
  if (!docId) return;

  const whoVal = $("#admit-who").value;
  const wardId = $("#admit-ward").value;
  const discharge = $("#admit-discharge").value;
  if (!whoVal || !wardId) return ($("#admit-ok").textContent = "Выберите, кого и куда кладём.");
  if (!discharge) return ($("#admit-ok").textContent = "Укажите примерную дату выписки.");

  const user = getUsers().find((u) => u.login === currentMedPatient);
  let patientName = (user && user.fullname) || currentMedPatient;
  let relId = null;
  let isChild = false;
  if (whoVal !== "__self") {
    const rel = getRelatives(currentMedPatient).find((r) => "rel_" + r.id === whoVal);
    if (!rel) return;
    patientName = rel.name;
    relId = rel.id;
    isChild = true;
  }

  const list = getHospitalizations();
  list.push({
    id: Date.now(),
    ownerLogin: currentMedPatient,
    patientName: patientName,
    relId: relId,
    isChild: isChild,
    wardId: wardId,
    doctorId: docId,
    doctorName: DOCTORS_DB[docId].name,
    admitted: dateStr(0),
    discharge: discharge,
    status: "active",
    notes: [],
    plan: [],
  });
  saveHospitalizations(list);
  logAction("Госпитализация: " + patientName + " → " + wardById(wardId).name + ", лечащий врач " + DOCTORS_DB[docId].name);

  $("#admit-ok").textContent = "Пациент в отделении ✓";
  setTimeout(() => { $("#admit-ok").textContent = ""; }, 2500);
  renderHospital();
}

function renderHospital() {
  const user = getCurrentUser();
  if (!user || user.role !== "user") return;

  const all = getHospitalizations();
  const mine = all.filter((h) => h.ownerLogin === user.login && h.status === "active");

  $("#hosp-depts").innerHTML = WARDS.map((w) => {
    const here = mine.filter((h) => h.wardId === w.id);
    const badge = here.length
      ? '<span class="hosp-stay-badge">' + here.map((x) => x.patientName).join(", ") + " · выписка ~" + here[0].discharge + "</span>"
      : "";
    const docs = Object.keys(DOCTORS_DB)
      .filter((id) => wardBySpecialty(DOCTORS_DB[id].specialty) === w.id)
      .map((id) => DOCTORS_DB[id].name).join(", ");
    return '<div class="doc-card ward-card">' +
      '<span class="ward-emoji">' + w.emoji + "</span>" +
      "<h3>" + w.name + "</h3>" +
      (docs ? '<p class="docm-meta">Врачи отделения: ' + docs + "</p>" : "") +
      (w.kids ? '<p class="doc-post">Волшебное отделение для маленьких пациентов</p>' : '<p class="doc-post">Круглосуточное наблюдение</p>') +
      '<p class="docm-meta">🧩 ' + (w.feature || "наблюдение") + "</p>" +
      badge +
      "</div>";
  }).join("");

  const own = mine.filter((h) => !h.isChild);
  $("#hosp-mine-zone").innerHTML = own.length === 0 ? "" :
    '<div class="account-box" style="margin-top:20px;"><h3>🛏️ Вы сейчас в стационаре</h3>' +
    own.map((h) => renderHospCard(h, false)).join("") + "</div>";

  const kidsHosp = mine.filter((h) => h.isChild);
  const hasKids = patientKids(user.login).length > 0;
  $("#hosp-kids-zone").innerHTML = !hasKids ? "" :
    '<div class="kids-zone">' +
      "<h2>🧸 Волшебный стационар</h2>" +
      '<p class="section-sub">Отделение, где для детей лечат как в добром мультфильме. Данные видят только родители.</p>' +
      '<div class="kids-animals">🐻 🦄 🐰 🐼 🐧</div>' +
      (kidsHosp.length === 0
        ? '<p class="section-sub">Пока никто из детей не лежит в отделении.</p>'
        : kidsHosp.map((h) => renderHospCard(h, true)).join("")) +
    "</div>";
}

function renderHospCard(h, kids) {
  const w = wardById(h.wardId) || { name: "?", emoji: "" };
  const notes = (h.notes || []).slice().reverse();
  const stars = (h.notes || []).filter((n) => n.treatment === "Звезда выздоровления").length;
  const plan = h.plan || [];
  const doneSteps = plan.filter((p) => p.done).length;

  const inner =
    '<span class="' + (kids ? "kc-emoji" : "ward-emoji") + '">' + w.emoji + "</span> " +
    '<span class="' + (kids ? "kc-title" : "") + '"><b>' + h.patientName + "</b></span>" +
    (kids ? '<span class="kids-tag">данные видят только родители</span>' : "") +
    (kids ? '<span class="kids-tag">⭐ звёзд: ' + stars + "</span>" : "") +
    "<p class='docm-meta'>Отделение: " + w.name +
    " · лечащий врач: <b>" + h.doctorName + "</b>" +
    " · поступил: " + h.admitted +
    " · примерная выписка: <b>" + h.discharge + "</b></p>" +
    "<p class='docm-meta'>🧩 Возможности отделения: " + (w.feature || "наблюдение") + "</p>" +
    '<button class="btn btn-outline btn-small" onclick="openWardChat(' + h.id + ')">💬 Чат с врачом отделения</button>' +
    (kids ? '<button class="btn btn-outline btn-small" style="margin-left:6px;" onclick="tellTale()">📚 Сказка дня</button>' : "") +
    (plan.length > 0
      ? "<h4 style='margin:10px 0 4px;'>📋 План лечения — этап " + doneSteps + " из " + plan.length + "</h4>" +
        '<div class="plan-bar"><div class="plan-bar-fill" style="width:' + Math.round(doneSteps / plan.length * 100) + '%"></div></div>' +
        plan.map((p) => '<div class="plan-step"><span>' + (p.done ? "✅" : "⬜") + " " + p.text + ' <span class="muted">(' + p.date + ")</span></span></div>").join("")
      : "") +
    "<h4 style='margin:10px 0 4px;'>Дневник лечения</h4>" +
    (notes.length === 0
      ? "<p class='med-empty'>Записей пока нет — медсестра отделения ведёт дневник.</p>"
      : notes.map((n) =>
          '<div class="hosp-note-item">' +
            '<div class="hn-head">' + n.date + " · " + n.byName + "</div>" +
            (n.treatment ? "<div>💊 Лечение: " + n.treatment + "</div>" : "") +
            (n.analyses ? "<div>🧪 Анализы: " + n.analyses + "</div>" : "") +
            (n.results ? "<div>📈 Результат: " + n.results + "</div>" : "") +
          "</div>"
        ).join(""));

  return kids ? '<div class="kids-card">' + inner + "</div>"
              : '<div class="account-box" style="margin-bottom:14px;">' + inner + "</div>";
}

// ===== МЕДСЕСТРА ОТДЕЛЕНИЯ =====
let currentHospId = null;

function wardQuickLabel(wardId) {
  return ({ therapy: "Замер давления", cardio: "Замер пульса", surgery: "Перевязка", neuro: "Тест сна", kids: "Звезда выздоровления" })[wardId] || "Заметка";
}
function wardQuickEmoji(wardId) {
  return ({ therapy: "🩺", cardio: "❤️", surgery: "🩹", neuro: "😴", kids: "⭐" })[wardId] || "📝";
}

function renderWard() {
  const user = getCurrentUser();
  if (!user || user.role !== "nurse") return;
  const w = wardById(user.wardId) || { name: "Отделение", emoji: "" };

  $("#ward-title").textContent = w.emoji + " " + w.name;
  $("#ward-sub").textContent = (user.fullname || user.login) + " · медсестра отделения · 🧩 " + (w.feature || "");

  const all = getHospitalizations();
  const list = all.filter((h) => h.wardId === user.wardId && h.status === "active");
  const notesCount = all
    .filter((h) => h.wardId === user.wardId)
    .reduce((s, h) => s + (h.notes || []).length, 0);
  const kidsCount = list.filter((h) => h.isChild).length;

  $("#wstat-count").textContent = list.length;
  $("#wstat-notes").textContent = notesCount;
  $("#wstat-kids").textContent = kidsCount;

  $("#ward-patients").innerHTML = list.length === 0
    ? '<p class="med-empty">В отделении сейчас никого нет.</p>'
    : list.map((h) =>
        '<div class="report-item">' +
          '<div class="rep-head">' +
            '<span class="rep-author">' + (h.isChild ? "🧸 " : "🛏️ ") + h.patientName + '</span>' +
            '<span class="rep-period">лечит: ' + h.doctorName + '</span>' +
            '<span class="news-date">выписка ~' + h.discharge + "</span>" +
          "</div>" +
          '<div class="appt-actions" style="margin-top:8px;">' +
            '<button class="btn btn-outline btn-small" onclick="quickNote(' + h.id + ',\'' + wardQuickLabel(h.wardId) + '\')">' + wardQuickEmoji(h.wardId) + " " + wardQuickLabel(h.wardId) + "</button>" +
            '<button class="btn btn-primary btn-small" onclick="openHospNote(' + h.id + ')">Записать в дневник</button>' +
            '<button class="btn btn-outline btn-small" onclick="dischargePatient(' + h.id + ')">Выписать</button>' +
          "</div>" +
        "</div>"
      ).join("");
}

function quickNote(hospId, note) {
  const all = getHospitalizations();
  const h = all.find((x) => x.id === hospId);
  if (!h) return;
  const user = getCurrentUser();
  h.notes = h.notes || [];
  h.notes.push({
    date: dateStr(0),
    byName: user.fullname || user.login,
    treatment: note,
    analyses: "",
    results: note === "Звезда выздоровления" ? "Ребёнок получил звёздочку за храбрость! ⭐" : "",
  });
  saveHospitalizations(all);
  logAction(note + " — " + h.patientName);
  renderWard();
  renderHospital();
}

function openHospNote(id) {
  currentHospId = id;
  const h = getHospitalizations().find((x) => x.id === id);
  if (!h) return;
  $("#hospm-info").textContent = "Пациент: " + h.patientName + " · " + wardById(h.wardId).name;
  $("#hospm-treatment").value = "";
  $("#hospm-analyses").value = "";
  $("#hospm-result").value = "";
  $("#hospm-error").textContent = "";
  $("#hosp-modal").classList.remove("hidden");
}

function saveHospNote() {
  const hosp = getHospitalizations().find((x) => x.id === currentHospId);
  if (!hosp) return;
  const user = getCurrentUser();

  const treatment = $("#hospm-treatment").value.trim();
  const analyses = $("#hospm-analyses").value.trim();
  const results = $("#hospm-result").value.trim();
  if (!treatment && !analyses && !results) {
    return ($("#hospm-error").textContent = "Заполните хотя бы одно поле.");
  }

  hosp.notes = hosp.notes || [];
  hosp.notes.push({
    date: dateStr(0),
    byName: user.fullname || user.login,
    treatment: treatment,
    analyses: analyses,
    results: results,
  });
  saveHospitalizations(getHospitalizations().map((x) => x.id === hosp.id ? hosp : x));
  logAction("Запись в дневник стационара: " + hosp.patientName);

  closeModal("hosp-modal");
  renderWard();
}

function dischargePatient(id) {
  const hosp = getHospitalizations().find((x) => x.id === id);
  if (!hosp) return;
  if (!confirm("Выписать «" + hosp.patientName + "» из отделения?")) return;
  saveHospitalizations(getHospitalizations().map((x) => x.id === id ? Object.assign(x, { status: "discharged" }) : x));
  logAction("Выписка из стационара: " + hosp.patientName);
  renderWard();
  renderHospital();
}

$("#hosp-modal").addEventListener("click", (e) => {
  if (e.target === $("#hosp-modal")) closeModal("hosp-modal");
});

// ===== ЛАБОРАТОРИЯ =====
let currentRefId = null;

function renderLab() {
  const user = getCurrentUser();
  if (!user || user.role !== "lab") return;

  $("#lab-header").textContent = "🧪 " + (user.fullname || user.login) + " · лаборатория клиники «Здоровье+» · сегодня " +
    new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long" });

  const referrals = getReferrals();
  const pending = referrals.filter((r) => !r.done);
  const today = dateStr(0);

  $("#lstat-pending").textContent = pending.length;
  $("#lstat-done").textContent = getLabResults().length;
  $("#lstat-today").textContent = referrals.filter((r) => r.date === today).length;

  $("#lab-pending").innerHTML = pending.length === 0
    ? '<li class="empty">Направлений в ожидании нет.</li>'
    : pending.map((r) =>
        '<li class="lab-pending-item">' +
          "<span><b>" + r.patientName + "</b>" + (r.isChild ? " 🧸 (ребёнок — код будет выдан)" : "") + " — " + r.test +
          " · направление от " + r.doctorName + " (" + r.date + ")</span>" +
          '<span class="ready-dot">● ожидает</span>' +
          '<button class="btn btn-primary btn-small" onclick="openLabResult(' + r.id + ')">Заполнить результат</button>' +
        "</li>"
      ).join("");

  const results = getLabResults().slice().reverse();
  $("#lab-done").innerHTML = results.length === 0
    ? '<p class="med-empty">Готовых отчётов пока нет.</p>'
    : results.map((res) =>
        '<div class="report-item">' +
          '<div class="rep-head">' +
            '<span class="rep-author">' + res.patientName + '</span>' +
            '<span class="rep-period">' + res.test + '</span>' +
            '<span class="news-date">' + res.date + "</span>" +
          "</div>" + res.result +
          (res.code ? '<div class="lab-rec">🔒 Выдан код доступа: ' + res.code + " — отправлен родителю в чат.</div>" : "") +
        "</div>"
      ).join("");
}

function openLabResult(id) {
  currentRefId = id;
  const ref = getReferrals().find((r) => r.id === id);
  if (!ref) return;

  $("#labm-info").textContent = "Пациент: " + ref.patientName +
    (ref.isChild ? " (ребёнок — доступ по коду, код отправится родителю автоматически)" : "") +
    " · направление от " + ref.doctorName;
  $("#labm-test").value = ref.test;
  $("#labm-result").value = "";
  $("#labm-rec").value = "";
  $("#labm-error").textContent = "";
  $("#lab-modal").classList.remove("hidden");
}

function saveLabResult() {
  const ref = getReferrals().find((r) => r.id === currentRefId);
  if (!ref) return;

  const result = $("#labm-result").value.trim();
  const rec = $("#labm-rec").value.trim();
  if (!result) return ($("#labm-error").textContent = "Заполните результаты анализов.");

  const isChild = !!ref.isChild;
  const code = isChild ? genCode() : null;

  const list = getLabResults();
  list.push({
    id: Date.now(),
    patientLogin: ref.patientLogin,
    patientName: ref.patientName,
    isChild: isChild,
    code: code,
    test: ref.test,
    result: result,
    rec: rec || "Особых рекомендаций нет.",
    date: dateStr(0),
  });
  saveLabResults(list);
  logAction("Отправлены результаты анализа: " + ref.patientName + " — " + ref.test + (isChild ? " (код доступа выдан)" : ""));

  if (isChild) {
    const tickets = getTickets();
    let tk = tickets.find((x) => x.authorLogin === ref.patientLogin);
    if (!tk) {
      const parent = getUsers().find((u) => u.login === ref.patientLogin);
      tk = {
        id: Date.now(),
        authorLogin: ref.patientLogin,
        authorName: (parent && parent.fullname) || ref.patientLogin,
        takenByAdmin: false,
        messages: [],
      };
      tickets.push(tk);
    }
    tk.messages.push({
      who: "lab",
      text: "Результаты анализов «" + ref.test + "» для " + ref.patientName + " готовы. Код доступа: " + code + ". Введите его в профиле, в карточке «Мои анализы».",
      time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
    });
    saveTickets(tickets);
  }

  saveReferrals(getReferrals().map((r) => r.id === currentRefId ? Object.assign(r, { done: true }) : r));

  closeModal("lab-modal");
  renderLab();
}

$("#lab-modal").addEventListener("click", (e) => {
  if (e.target === $("#lab-modal")) closeModal("lab-modal");
});

// ===== АДМИНИСТРАТОР =====
function renderAdmin() {
  const user = getCurrentUser();
  if (!user || user.role !== "staff") return;

  const select = $("#admin-doctor");
  if (select.options.length === 0) {
    select.innerHTML = SPECIALTIES.map((sp) =>
      '<optgroup label="' + sp.name + '">' +
      Object.keys(DOCTORS_DB).filter((id) => DOCTORS_DB[id].specialty === sp.id).map((d) =>
        '<option value="' + d + '">' + DOCTORS_DB[d].name + " · " + DOCTORS_DB[d].room + "</option>"
      ).join("") + "</optgroup>"
    ).join("");
  }
  $("#admin-date").min = dateStr(0);
  $("#admin-date").max = dateStr(DAYS_AHEAD);
  if (!$("#admin-date").value) $("#admin-date").value = dateStr(0);

  const appts = getAppointments();
  const patients = getUsers().filter((u) => u.role === "user");
  const attached = patients.filter((u) => u.attachedClinic).length;
  const completedTotal = appts.filter((a) => a.status === "completed").length;

  $("#astat-patients").textContent = patients.length;
  $("#astat-appointments").textContent = appts.length;
  $("#astat-attached").textContent = attached;
  $("#astat-revenue").textContent = (completedTotal * SALARY_PER_CLIENT).toLocaleString("ru-RU") + " ₽";

  renderAdminSlots();
  renderAdminAppointments();
  renderAdminNews();
  renderAttachSection();
  renderAdminReports();
  renderSalaries();
}

function renderAdminSlots() {
  const docId = $("#admin-doctor").value;
  const date  = $("#admin-date").value;
  if (!docId || !date) return;
  const slots = getSlots(docId, date);
  const appts = getAppointments();

  const box = $("#admin-slots");
  if (slots.length === 0) {
    box.innerHTML = '<li class="empty">Талонов нет. Добавьте время ниже.</li>';
    return;
  }
  box.innerHTML = slots.map((t) => {
    const booked = appts.find(
      (a) => a.doctorId === docId && a.date === date && a.time === t && a.status === "active"
    );
    return "<li>" +
      '<input type="time" value="' + t + '" id="slot-in-' + t.replace(":", "") + '">' +
      '<button class="btn btn-outline btn-tiny" onclick="saveSlotTime(\'' + docId + '\',\'' + date + '\',\'' + t + '\')">Сохранить</button>' +
      '<button class="btn btn-danger btn-tiny" onclick="deleteSlot(\'' + docId + '\',\'' + date + '\',\'' + t + '\')">Удалить</button>' +
      (booked ? '<span class="booked-info" style="color:var(--danger);font-weight:600;">Занято: ' + booked.patientName + "</span>" : '<span class="booked-info" style="color:#1a8e5c;">Свободно</span>') +
      "</li>";
  }).join("");
}

function addSlot() {
  const docId = $("#admin-doctor").value;
  const date  = $("#admin-date").value;
  const time  = $("#new-slot-time").value;
  if (!time) return alert("Укажите время талона.");

  const slots = getSlots(docId, date);
  if (slots.includes(time)) return alert("Такой талон уже есть.");
  slots.push(time);
  slots.sort();
  setSlots(docId, date, slots);
  logAction("Добавлен талон: " + DOCTORS_DB[docId].name + ", " + date + " " + time);
  renderAdminSlots();
}

function saveSlotTime(docId, date, oldTime) {
  const input = $("#slot-in-" + oldTime.replace(":", ""));
  const newTime = input.value;
  if (!newTime || newTime === oldTime) return;

  const slots = getSlots(docId, date);
  if (slots.includes(newTime)) return alert("Талон на это время уже существует.");

  const appts = getAppointments();
  const booked = appts.find(
    (a) => a.doctorId === docId && a.date === date && a.time === oldTime && a.status === "active"
  );
  if (booked) booked.time = newTime;
  saveAppointments(appts);

  slots[slots.indexOf(oldTime)] = newTime;
  slots.sort();
  setSlots(docId, date, slots);
  renderAdminSlots();
  renderAdminAppointments();
}

function deleteSlot(docId, date, time) {
  const busy = getAppointments().some(
    (a) => a.doctorId === docId && a.date === date && a.time === time && a.status === "active"
  );
  if (busy) return alert("Талон занят пациентом. Сначала отмените его запись ниже.");

  setSlots(docId, date, getSlots(docId, date).filter((t) => t !== time));
  renderAdminSlots();
}

function renderAdminAppointments() {
  const appts = getAppointments().slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const box = $("#admin-appointments");

  if (appts.length === 0) {
    box.innerHTML = '<p class="section-sub">Записей пока нет.</p>';
    return;
  }
  box.innerHTML = '<table class="admin-table">' +
    "<tr><th>Пациент</th><th>Врач</th><th>Дата</th><th>Время</th><th>Статус</th><th>Действия</th></tr>" +
    appts.map((a) => {
      const statusName = a.status === "active" ? "Активна" : a.status === "completed" ? "Завершена" : "Отменена";
      return "<tr>" +
        "<td>" + a.patientName + "</td>" +
        "<td>" + a.doctorName + " (" + a.specialty + ")</td>" +
        "<td>" + a.date + "</td>" +
        "<td>" + a.time + "</td>" +
        '<td class="status-' + a.status + '">' + statusName + "</td>" +
        "<td>" +
          (a.status === "active"
            ? '<button class="btn btn-outline btn-tiny" onclick="openReschedule(' + a.id + ')">Перенести</button> ' +
              '<button class="btn btn-danger btn-tiny" onclick="cancelAppointment(' + a.id + ')">Отменить</button>'
            : "—") +
        "</td>" +
      "</tr>";
    }).join("") +
    "</table>";
}

function addNews() {
  const title = $("#news-title").value.trim();
  const text = $("#news-text").value.trim();
  if (!title || !text) return alert("Заполните заголовок и текст новости.");

  const news = getNews();
  news.push({ id: Date.now(), title: title, text: text, date: dateStr(0) });
  saveNews(news);
  logAction("Опубликована новость: " + title);

  $("#news-title").value = "";
  $("#news-text").value = "";
  renderAdminNews();
  renderPatNews();
}

function renderAdminNews() {
  const news = getNews().slice().reverse();
  $("#admin-news-list").innerHTML = news.length === 0
    ? '<p class="med-empty">Новостей пока нет.</p>'
    : news.map((n) =>
        '<div class="news-item">' +
          '<span class="news-title">' + n.title + '</span><span class="news-date">' + n.date + "</span>" +
          '<div class="news-body">' + n.text + "</div>" +
          '<button class="btn btn-danger btn-tiny" style="margin-top:6px;" onclick="deleteNews(' + n.id + ')">Удалить</button>' +
        "</div>"
      ).join("");
}

function deleteNews(id) {
  saveNews(getNews().filter((n) => n.id !== id));
  logAction("Удалена новость #" + id);
  renderAdminNews();
  renderPatNews();
}

function renderAttachSection() {
  const patients = getUsers().filter((u) => u.role === "user");
  const sel = $("#attach-patient");
  const current = sel.value;
  sel.innerHTML = patients.map((p) =>
    '<option value="' + p.login + '">' + (p.fullname || p.login) + "</option>"
  ).join("");
  if (current && patients.some((p) => p.login === current)) sel.value = current;

  $("#attach-list").innerHTML = patients.length === 0
    ? '<p class="med-empty">Пациентов пока нет.</p>'
    : patients.map((p) =>
        '<div class="attach-row">' +
          "<span>" + (p.fullname || p.login) + " — " +
          (p.attachedClinic
            ? '<span class="badge-attached">' + p.attachedClinic + " (с " + (p.attachedAt || "—") + ")</span>"
            : '<span class="badge-none">не прикреплён</span>') +
          "</span>" +
        "</div>"
      ).join("");
}

function attachPatient(attach) {
  const login = $("#attach-patient").value;
  if (!login) return;
  const users = getUsers();
  const p = users.find((u) => u.login === login);
  if (!p) return;

  if (attach) {
    p.attachedClinic = $("#attach-clinic").value.trim() || "Клиника «Здоровье+»";
    p.attachedAt = dateStr(0);
    logAction("Пациент прикреплён к клинике: " + (p.fullname || login));
  } else {
    p.attachedClinic = "";
    p.attachedAt = "";
    logAction("Пациент откреплён от клиники: " + (p.fullname || login));
  }
  saveUsers(users);
  renderAttachSection();
  renderAccount();
}

function renderAdminReports() {
  const reports = getReports().slice().reverse();
  $("#admin-reports").innerHTML = reports.length === 0
    ? '<p class="med-empty">Отчётов пока нет.</p>'
    : reports.map((r) =>
        '<div class="report-item">' +
          '<div class="rep-head">' +
            '<span class="rep-author">' + r.doctorName + '</span>' +
            '<span class="rep-period">' + r.period + '</span>' +
            '<span class="news-date">' + r.date + "</span>" +
          "</div>" + r.text +
        "</div>"
      ).join("");
}

function renderSalaries() {
  const appts = getAppointments();
  const rows = Object.keys(DOCTORS_DB).map((id) => {
    const completed = appts.filter((a) => a.doctorId === id && a.status === "completed").length;
    return { name: DOCTORS_DB[id].name, completed: completed, sum: completed * SALARY_PER_CLIENT };
  });

  $("#admin-salaries").innerHTML = '<table class="admin-table">' +
    "<tr><th>Врач</th><th>Завершено приёмов</th><th>Начислено</th></tr>" +
    rows.map((r) =>
      "<tr><td>" + r.name + "</td><td>" + r.completed + "</td><td>" +
      r.sum.toLocaleString("ru-RU") + " ₽</td></tr>"
    ).join("") +
    "</table>";
}

// ===== ПЕРЕНОС ЗАПИСИ =====
let rescheduleId = null;

function openReschedule(id) {
  const appt = getAppointments().find((a) => a.id === id);
  if (!appt) return;
  rescheduleId = id;

  $("#res-info").textContent = appt.patientName + " → " + appt.doctorName + ", сейчас: " + appt.date + " в " + appt.time;
  $("#res-date").min = dateStr(0);
  $("#res-date").max = dateStr(DAYS_AHEAD);
  $("#res-date").value = appt.date;

  fillResTimes(appt.date, appt.time);
  $("#res-modal").classList.remove("hidden");
}

function fillResTimes(date, exceptTime) {
  const appt = getAppointments().find((a) => a.id === rescheduleId);
  if (!appt) return;
  const slots = getSlots(appt.doctorId, date);
  const taken = getAppointments().filter(
    (a) => a.doctorId === appt.doctorId && a.date === date && a.status === "active" && a.id !== appt.id
  ).map((a) => a.time);

  $("#res-time").innerHTML = slots
    .filter((t) => !taken.includes(t))
    .map((t) => '<option value="' + t + '"' + (t === exceptTime ? " selected" : "") + ">" + t + "</option>")
    .join("");
}

$("#res-date").addEventListener("change", () => fillResTimes($("#res-date").value, null));

function saveReschedule() {
  const appts = getAppointments();
  const appt = appts.find((a) => a.id === rescheduleId);
  if (!appt) return;

  const newDate = $("#res-date").value;
  const newTime = $("#res-time").value;
  if (!newDate || !newTime) return;

  const busy = appts.some(
    (a) => a.id !== appt.id && a.doctorId === appt.doctorId &&
           a.date === newDate && a.time === newTime && a.status === "active"
  );
  if (busy) return alert("Это время уже занято.");

  const slots = getSlots(appt.doctorId, appt.date);
  const idx = slots.indexOf(appt.time);
  if (appt.date === newDate && idx !== -1) {
    slots[idx] = newTime;
    slots.sort();
    setSlots(appt.doctorId, appt.date, slots);
  }

  appt.date = newDate;
  appt.time = newTime;
  saveAppointments(appts);
  logAction("Перенесена запись: " + appt.patientName + " → " + appt.doctorName + ", " + newDate + " " + newTime);

  closeModal("res-modal");
  renderAdminSlots();
  renderAdminAppointments();
  renderAppointments();
}

// ===== ПРОФИЛЬ =====
function openProfileModal() {
  const user = getCurrentUser();
  if (!user) return;
  $("#preview-avatar").textContent = user.avatar || "👤";
  $("#preview-name").textContent = user.fullname || user.login;
  $("#preview-dob").textContent = user.dob || "Не указана";
  $("#preview-work").textContent = user.work || "Не указано";
  $("#preview-clinic").textContent = user.attachedClinic || "Не прикреплён";
  $("#profile-modal").classList.remove("hidden");
}

function openProfileEdit() {
  const user = getCurrentUser();
  if (!user) return;
  $("#profile-avatar").value = user.avatar || "👤";
  $("#profile-name").value = user.fullname || "";
  $("#profile-dob").value = user.dob || "";
  $("#profile-work").value = user.work || "";
  closeModal("profile-modal");
  showView("profile");
}

$("#profile-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const users = getUsers();
  const user = users.find((u) => u.login === localStorage.getItem("session"));
  if (!user) return;
  user.avatar = $("#profile-avatar").value.trim() || "👤";
  user.dob = $("#profile-dob").value;
  user.work = $("#profile-work").value;
  saveUsers(users);
  $("#header-avatar").textContent = user.avatar;
  showView(user.role === "staff" ? "admin" :
           user.role === "doctor" ? "doctor" :
           user.role === "lab" ? "lab" :
           user.role === "nurse" ? "ward" :
           user.role === "dev" ? "dev" : "account");
});

$("#profile-modal").addEventListener("click", (e) => {
  if (e.target === $("#profile-modal")) closeModal("profile-modal");
});
$("#book-modal").addEventListener("click", (e) => {
  if (e.target === $("#book-modal")) closeModal("book-modal");
});
$("#res-modal").addEventListener("click", (e) => {
  if (e.target === $("#res-modal")) closeModal("res-modal");
});
$("#doc-modal").addEventListener("click", (e) => {
  if (e.target === $("#doc-modal")) closeModal("doc-modal");
});
$("#wchat-modal").addEventListener("click", (e) => {
  if (e.target === $("#wchat-modal")) closeModal("wchat-modal");
});

// ===== ПАНЕЛЬ РАЗРАБОТЧИКА =====
$("#dv-role").addEventListener("change", () => {
  const role = $("#dv-role").value;
  $("#dv-doctor-id").classList.toggle("hidden", role !== "doctor");
  $("#dv-ward-id").classList.toggle("hidden", role !== "nurse");
});

function renderDev() {
  const user = getCurrentUser();
  if (!user || user.role !== "dev") return;

  const users = getUsers();
  const staff = users.filter((u) => u.role !== "user" && u.role !== "dev");
  const pending = users.filter((u) => u.approved === false);
  const log = getAudit();
  const activeHosp = getHospitalizations().filter((h) => h.status === "active");

  $("#dvstat-users").textContent = users.length;
  $("#dvstat-staff").textContent = staff.length;
  $("#dvstat-pending").textContent = pending.length;
  $("#dvstat-actions").textContent = log.length;
  $("#dvstat-hosp").textContent = activeHosp.length;
  $("#dvstat-labres").textContent = getLabResults().length;

  renderDevPending();
  renderDevAccounts();
  renderDevWallet();
  renderDevReports();
  renderDevHosp();
  renderDevLab();
  renderDevTickets();
  renderDevLog();
}

function renderDevPending() {
  const pending = getUsers().filter((u) => u.approved === false);
  const box = $("#dev-pending");
  box.innerHTML = pending.length === 0
    ? '<p class="med-empty">Заявок нет — все сотрудники одобрены.</p>'
    : pending.map((p) =>
        '<div class="attach-row">' +
          '<span><b>' + (p.fullname || p.login) + '</b> · ' + roleName(p.role) +
          (p.doctorId && DOCTORS_DB[p.doctorId] ? " · " + DOCTORS_DB[p.doctorId].name : "") +
          (p.wardId && wardById(p.wardId) ? " · " + wardById(p.wardId).name : "") +
          '</span>' +
          '<span class="dev-badge-pending">ожидает</span>' +
          '<span class="appt-actions">' +
            '<button class="btn btn-primary btn-tiny" onclick="devApprove(\'' + p.login + '\')">Одобрить</button>' +
            '<button class="btn btn-danger btn-tiny" onclick="devReject(\'' + p.login + '\')">Отклонить</button>' +
          '</span>' +
        '</div>'
      ).join("");
}

function devApprove(login) {
  const users = getUsers();
  const p = users.find((u) => u.login === login);
  if (!p) return;
  p.approved = true;
  saveUsers(users);
  logAction("Одобрен сотрудник: " + (p.fullname || login) + " (" + roleName(p.role) + ")");
  renderDev();
}

function devReject(login) {
  const users = getUsers();
  const p = users.find((u) => u.login === login);
  if (!p) return;
  saveUsers(users.filter((u) => u.login !== login));
  logAction("Отклонена и удалена заявка: " + (p.fullname || login));
  renderDev();
}

function renderDevAccounts() {
  const users = getUsers();
  $("#dev-accounts").innerHTML = '<table class="admin-table">' +
    "<tr><th>ФИО</th><th>Логин</th><th>Роль</th><th>Статус</th><th>Действия</th></tr>" +
    users.map((u) =>
      "<tr>" +
        "<td>" + (u.fullname || "—") + "</td>" +
        "<td>" + u.login + "</td>" +
        "<td>" + roleName(u.role) + "</td>" +
        "<td>" + (u.approved === false
          ? '<span class="dev-badge-pending">заявка</span>'
          : '<span class="dev-badge-ok">активен</span>') + "</td>" +
        "<td>" +
          '<button class="btn btn-outline btn-tiny" onclick="devResetPass(\'' + u.login + '\')">Пароль</button> ' +
          (u.role !== "dev"
            ? '<button class="btn btn-danger btn-tiny" onclick="devDeleteAccount(\'' + u.login + '\')">Удалить</button>'
            : '<span class="muted">защищён</span>') +
        "</td>" +
      "</tr>"
    ).join("") + "</table>";
}

function devCreateAccount() {
  const name  = $("#dv-name").value.trim();
  const login = $("#dv-login").value.trim();
  const pass  = $("#dv-pass").value.trim();
  const role  = $("#dv-role").value;
  const ok = $("#dv-created");

  if (!name) return (ok.textContent = "Укажите ФИО.");
  if (login.length < 3) return (ok.textContent = "Логин — минимум 3 символа.");
  if (pass.length < 6) return (ok.textContent = "Пароль — минимум 6 символов.");

  const users = getUsers();
  if (users.some((u) => u.login === login)) return (ok.textContent = "Логин уже занят.");

  let doctorId = null;
  let wardId = null;
  if (role === "doctor") {
    doctorId = $("#dv-doctor-id").value;
    if (!doctorId) return (ok.textContent = "Выберите врача из списка.");
    if (users.some((u) => u.role === "doctor" && u.doctorId === doctorId))
      return (ok.textContent = "У этого врача уже есть аккаунт.");
  }
  if (role === "nurse") {
    wardId = $("#dv-ward-id").value;
    if (!wardId) return (ok.textContent = "Выберите отделение.");
  }

  users.push({
    id: Date.now(),
    login: login, pass: pass, fullname: name, role: role,
    doctorId: doctorId, wardId: wardId,
    avatar: role === "doctor" ? DOCTORS_DB[doctorId].photo
          : role === "lab" ? "🧪"
          : role === "nurse" ? "💉"
          : role === "staff" ? "🛡️" : "👤",
    dob: "", work: "", attachedClinic: "", attachedAt: "",
    approved: true,
  });
  saveUsers(users);
  logAction("Разработчик создал аккаунт: " + name + " (" + roleName(role) + "), логин: " + login);

  $("#dv-name").value = "";
  $("#dv-login").value = "";
  $("#dv-pass").value = "";
  ok.textContent = "Аккаунт создан ✓";
  setTimeout(() => { ok.textContent = ""; }, 2500);
  renderDev();
}

function devResetPass(login) {
  const newPass = prompt("Новый пароль для «" + login + "» (минимум 6 символов):");
  if (!newPass || newPass.length < 6) return alert("Пароль не изменён — нужно минимум 6 символов.");
  const users = getUsers();
  const u = users.find((x) => x.login === login);
  if (!u) return;
  u.pass = newPass;
  saveUsers(users);
  logAction("Разработчик сменил пароль аккаунта: " + login);
  renderDevAccounts();
}

function devDeleteAccount(login) {
  const users = getUsers();
  const u = users.find((x) => x.login === login);
  if (!u) return;
  if (!confirm("Удалить аккаунт «" + (u.fullname || login) + "»? Действие необратимо.")) return;
  saveUsers(users.filter((x) => x.login !== login));
  logAction("Разработчик удалил аккаунт: " + (u.fullname || login));
  renderDev();
}

function staffAccrual(u) {
  if (u.role === "doctor") {
    const done = getAppointments().filter(
      (a) => a.doctorId === u.doctorId && a.status === "completed"
    ).length;
    return done * SALARY_PER_CLIENT;
  }
  if (u.role === "staff") return 60000;
  if (u.role === "lab")   return 45000;
  if (u.role === "nurse") return 40000;
  return 0;
}

function renderDevWallet() {
  const payouts = getPayouts();
  const staff = getUsers().filter(
    (u) => u.role === "doctor" || u.role === "staff" || u.role === "lab" || u.role === "nurse"
  );

  $("#dev-wallet").innerHTML = staff.length === 0
    ? '<p class="med-empty">Сотрудников пока нет.</p>'
    : '<table class="admin-table">' +
      "<tr><th>Сотрудник</th><th>Роль</th><th>Начислено</th><th>Выплачено</th><th>Баланс</th><th></th></tr>" +
      staff.map((u) => {
        const accrued = staffAccrual(u);
        const paid = payouts[u.login] || 0;
        const balance = accrued - paid;
        return "<tr>" +
          "<td>" + (u.fullname || u.login) + "</td>" +
          "<td>" + roleName(u.role) + "</td>" +
          "<td>" + accrued.toLocaleString("ru-RU") + " ₽</td>" +
          "<td>" + paid.toLocaleString("ru-RU") + " ₽</td>" +
          "<td><b>" + balance.toLocaleString("ru-RU") + " ₽</b></td>" +
          "<td>" + (balance > 0
            ? '<button class="btn btn-primary btn-tiny" onclick="devPay(\'' + u.login + '\')">Выплатить</button>'
            : '<span class="dev-badge-ok">выплачено</span>') + "</td>" +
        "</tr>";
      }).join("") + "</table>";
}

function devPay(login) {
  const payouts = getPayouts();
  const u = getUsers().find((x) => x.login === login);
  if (!u) return;
  const balance = staffAccrual(u) - (payouts[login] || 0);
  if (balance <= 0) return;
  if (!confirm("Выплатить " + balance.toLocaleString("ru-RU") + " ₽ сотруднику «" + (u.fullname || login) + "»?")) return;
  payouts[login] = (payouts[login] || 0) + balance;
  savePayouts(payouts);
  logAction("Выплачена зарплата: " + (u.fullname || login) + " — " + balance.toLocaleString("ru-RU") + " ₽");
  renderDevWallet();
  renderDoctorView();
}

function renderDevReports() {
  const reports = getReports().slice().reverse();
  $("#dev-reports").innerHTML = reports.length === 0
    ? '<p class="med-empty">Отчётов пока нет.</p>'
    : reports.map((r) =>
        '<div class="report-item">' +
          '<div class="rep-head">' +
            '<span class="rep-author">' + r.doctorName + '</span>' +
            '<span class="rep-period">' + r.period + '</span>' +
            '<span class="news-date">' + r.date + "</span>" +
          "</div>" + r.text +
        "</div>"
      ).join("");
}

function renderDevHosp() {
  const all = getHospitalizations();
  const active = all.filter((h) => h.status === "active");
  const discharged = all.length - active.length;

  $("#dev-hosp").innerHTML = all.length === 0
    ? '<p class="med-empty">Госпитализаций пока нет.</p>'
    : '<p class="section-sub">Активных: ' + active.length + " · выписано за всё время: " + discharged + "</p>" +
      all.slice().reverse().map((h) =>
        '<div class="report-item">' +
          '<div class="rep-head">' +
            '<span class="rep-author">' + (h.isChild ? "🧸 " : "🛏️ ") + h.patientName + '</span>' +
            '<span class="rep-period">' + (wardById(h.wardId) || { name: "?" }).name + '</span>' +
            '<span class="news-date">' + (h.status === "active" ? "в отделении" : "выписан") + "</span>" +
          "</div>" +
          "<p class='docm-meta'>Врач: " + h.doctorName +
          " · поступил: " + h.admitted +
          " · выписка ~" + h.discharge +
          " · записей в дневнике: " + (h.notes || []).length + "</p>" +
          (h.status === "active"
            ? '<button class="btn btn-danger btn-tiny" onclick="devDischarge(' + h.id + ')">Выписать принудительно</button>'
            : "") +
        "</div>"
      ).join("");
}

function devDischarge(id) {
  if (!confirm("Выписать пациента из отделения?")) return;
  saveHospitalizations(getHospitalizations().map((x) => x.id === id ? Object.assign(x, { status: "discharged" }) : x));
  logAction("Разработчик выписал пациента из стационара");
  renderDev();
  renderHospital();
  renderWard();
}

function renderDevLab() {
  const refs = getReferrals().slice().reverse();
  const results = getLabResults().slice().reverse();
  const pending = getReferrals().filter((r) => !r.done).length;

  $("#dev-lab").innerHTML =
    '<p class="section-sub">Направлений в ожидании: ' + pending + " · всего направлений: " + refs.length + "</p>" +
    (refs.length === 0
      ? '<p class="med-empty">Направлений пока нет.</p>'
      : refs.slice(0, 15).map((r) =>
          '<div class="dev-log-item">' +
            '<span class="log-time">' + r.date + "</span>" +
            '<span class="log-who">' + r.patientName + (r.isChild ? " 🧸" : "") + "</span>" +
            "<span>" + r.test + " · врач: " + r.doctorName + " · " +
            (r.done ? "результат готов" : "ожидает заполнения") + "</span>" +
          "</div>"
        ).join("")) +
    (results.length === 0
      ? ""
      : "<h4 style='margin:12px 0 6px;'>Последние результаты</h4>" +
        results.slice(0, 10).map((res) =>
          '<div class="dev-log-item">' +
            '<span class="log-time">' + res.date + "</span>" +
            '<span class="log-who">' + res.patientName + "</span>" +
            "<span>" + res.test + (res.code ? " · код выдан" : "") + "</span>" +
          "</div>"
        ).join(""));
}

function renderDevTickets() {
  const tickets = getTickets().slice().reverse();
  $("#dev-tickets").innerHTML = tickets.length === 0
    ? '<p class="med-empty">Обращений пока нет.</p>'
    : tickets.map((t) => {
        const last = t.messages[t.messages.length - 1];
        const preview = last ? last.text.slice(0, 60) : "(пусто)";
        return '<div class="dev-log-item">' +
          '<span class="log-time">' + t.authorName + "</span>" +
          '<span class="log-who">' + (t.takenByAdmin ? "оператор отвечает" : "отвечает ИИ") + "</span>" +
          "<span>" + preview + "</span>" +
        "</div>";
      }).join("");
}

function renderDevLog() {
  const log = getAudit().slice().reverse();
  $("#dev-log").innerHTML = log.length === 0
    ? '<p class="med-empty">Событий пока нет.</p>'
    : log.slice(0, 100).map((e) =>
        '<div class="dev-log-item">' +
          '<span class="log-time">' + e.time + "</span>" +
          '<span class="log-who">' + e.who + "</span>" +
          "<span>" + e.text + "</span>" +
        "</div>"
      ).join("");
}

// ===== ПОДДЕРЖКА =====
const AI_ANSWERS = [
  { keys: ["час", "работ", "график"],  text: "Мы работаем ежедневно с 8:00 до 20:00. Регистратура — круглосуточно." },
  { keys: ["запис", "приём", "прием"], text: "Записаться можно в каталоге врачей: выберите врача и свободный зелёный талон. Детских врачей можно записать только на ребёнка." },
  { keys: ["отмен", "перенос"],        text: "Отменить запись можно в разделе «Мой профиль». Перенос делает администратор." },
  { keys: ["цена", "стоим", "платн"],  text: "Базовый приём — 1200 ₽, узкие специалисты — от 1800 ₽." },
  { keys: ["прикреп", "клиник"],       text: "Прикрепление к клинике оформляет администратор — оставьте запрос здесь, оператор подтвердит." },
  { keys: ["карт", "анамнез", "диагноз"], text: "Ваша медкарта доступна в профиле — кнопка «Моя медкарта». Записи в неё вносит врач." },
  { keys: ["анализ", "лаборат", "результат"], text: "Результаты анализов появляются в профиле. Результаты ребёнка открываются по 4-значному коду — лаборатория пришлёт его в этот чат." },
  { keys: ["код"],                     text: "Код доступа к анализам ребёнка присылает лаборатория в этот чат. Введите его в профиле в карточке «Мои анализы»." },
  { keys: ["стационар", "отделен", "леж", "госпитал"], text: "Положить в отделение может только лечащий врач через медкарту. О ходе лечения читайте в разделе «Стационар»." },
  { keys: ["пароль", "войти", "аккаунт"], text: "Если не получается войти, опишите проблему — оператор поможет восстановить доступ." },
];

function aiReply(text) {
  const lower = text.toLowerCase();
  const found = AI_ANSWERS.find((a) => a.keys.some((k) => lower.includes(k)));
  return found ? found.text
    : "Я ИИ-помощник клиники. Точный ответ на этот вопрос знает оператор — он подключится к диалогу в ближайшее время.";
}

let currentTicketId = null;

function newTicket() {
  const user = getCurrentUser();
  if (!user) return null;
  const tickets = getTickets();
  const t = {
    id: Date.now(),
    authorLogin: user.login,
    authorName: user.fullname || user.login,
    takenByAdmin: false,
    messages: [],
  };
  tickets.push(t);
  saveTickets(tickets);
  return t;
}

function renderChat() {
  const user = getCurrentUser();
  if (!user) return;
  const box = $("#chat-messages");
  if (!box) return;

  const tickets = getTickets().filter((t) => t.authorLogin === user.login);
  let t = tickets.find((x) => x.id === currentTicketId) || tickets[tickets.length - 1];
  if (t) currentTicketId = t.id;

  box.innerHTML = !t
    ? '<div class="msg bot">Здравствуйте! Напишите ваш вопрос — я подскажу, а если нужно, подключу оператора.</div>'
    : t.messages.map((m) => {
        const label = m.who === "user" ? "" :
          m.who === "ai" ? "ИИ-помощник" :
          m.who === "lab" ? "Лаборатория клиники (ответ не предусмотрен — обращение примет оператор)" :
          "Оператор клиники";
        return '<div class="msg ' + m.who + '">' +
          (label ? '<span class="msg-author">' + label + "</span>" : "") +
          m.text + "</div>";
      }).join("");
  box.scrollTop = box.scrollHeight;
}

function startNewTicket() {
  currentTicketId = null;
  renderChat();
}

$("#chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) return;
  const text = $("#chat-input").value.trim();
  if (!text) return;
  $("#chat-input").value = "";

  const tickets = getTickets();
  let t = tickets.find((x) => x.id === currentTicketId);
  if (!t) {
    const created = newTicket();
    if (!created) return;
    const fresh = getTickets();
    t = fresh[fresh.length - 1];
    currentTicketId = t.id;
    t.takenByAdmin = false;
  }

  t.messages.push({
    who: "user", text: text,
    time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
  });

  if (!t.takenByAdmin) {
    t.messages.push({ who: "ai", text: aiReply(text), time: "" });
  }
  saveTickets(tickets);

  renderChat();
});

function renderAdminTickets() {
  const user = getCurrentUser();
  if (!user || user.role !== "staff") return;
  const list = $("#admin-tickets");
  if (!list) return;

  const tickets = getTickets().slice().reverse();
  list.innerHTML = tickets.length === 0
    ? '<p class="med-empty" style="padding:10px;">Обращений пока нет.</p>'
    : tickets.map((t) => {
        const last = t.messages[t.messages.length - 1];
        const preview = last ? last.text.slice(0, 40) : "";
        const status = t.takenByAdmin
          ? '<span class="t-status t-admin">● в работе</span>'
          : '<span class="t-status t-open">● не обработано</span>';
        return '<div class="ticket-item' + (currentTicketId === t.id ? " active" : "") + '" onclick="openAdminTicket(' + t.id + ')">' +
          '<div class="t-name">' + t.authorName + "</div>" +
          '<div class="t-preview">' + preview + "</div>" +
          status + "</div>";
      }).join("");
}

function openAdminTicket(id) {
  currentTicketId = id;
  $("#admin-chat-empty").classList.add("hidden");
  $("#admin-chat-box").classList.remove("hidden");

  const tickets = getTickets();
  const t = tickets.find((x) => x.id === id);
  if (!t) return;

  $("#admin-chat-header").textContent = t.authorName + (t.takenByAdmin ? " · вы отвечаете" : " · ещё отвечает ИИ");

  renderAdminTicketChat();

  if (!t.takenByAdmin) {
    t.takenByAdmin = true;
    t.messages.push({ who: "admin", text: "Здравствуйте! На связи оператор клиники. Чем могу помочь?", time: "" });
    saveTickets(tickets);
    $("#admin-chat-header").textContent = t.authorName + " · вы отвечаете";
    renderAdminTicketChat();
  }
  renderAdminTickets();
}

function renderAdminTicketChat() {
  const t = getTickets().find((x) => x.id === currentTicketId);
  if (!t) return;
  const box = $("#admin-chat-messages");
  box.innerHTML = t.messages.map((m) => {
    const label = m.who === "user" ? "Клиент" : m.who === "ai" ? "ИИ-помощник" : m.who === "lab" ? "Лаборатория" : "Вы (оператор)";
    return '<div class="msg ' + m.who + '">' +
      '<span class="msg-author">' + label + "</span>" + m.text + "</div>";
  }).join("");
  box.scrollTop = box.scrollHeight;
}

$("#admin-chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentTicketId) return;
  const text = $("#admin-chat-input").value.trim();
  if (!text) return;
  $("#admin-chat-input").value = "";

  const tickets = getTickets();
  const t = tickets.find((x) => x.id === currentTicketId);
  if (!t) return;

  t.takenByAdmin = true;
  t.messages.push({
    who: "admin", text: text,
    time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
  });
  saveTickets(tickets);

  renderAdminTicketChat();
  renderAdminTickets();
});

setInterval(() => {
  const user = getCurrentUser();
  if (user && user.role === "user") {
    const viewVisible = !$("#view-support").classList.contains("hidden");
    if (viewVisible) renderChat();
  }
}, 3000);

// ===== ЧАТ СТАЦИОНАРА =====
let currentWChatHosp = null;

function openWardChat(hospId) {
  currentWChatHosp = hospId;
  const h = getHospitalizations().find((x) => x.id === hospId);
  if (!h) return;
  $("#wchat-info").textContent = h.patientName + " · " + wardById(h.wardId).name + " · врач " + h.doctorName;
  renderWChat();
  $("#wchat-modal").classList.remove("hidden");
}

function renderWChat() {
  const user = getCurrentUser();
  if (!user) return;
  const all = getWardChats();
  const c = all.find((x) => x.id === currentWChatHosp);
  const msgs = c ? c.messages : [];
  const box = $("#wchat-messages");
  if (!box) return;
  box.innerHTML = msgs.length === 0
    ? '<div class="msg bot">Здравствуйте! Здесь можно писать врачу отделения о самочувствии.</div>'
    : msgs.map((m) => {
        const label = m.who === "user" ? "Пациент/родитель" : "Врач отделения";
        return '<div class="msg ' + m.who + '">' +
          '<span class="msg-author">' + label + "</span>" + m.text + "</div>";
      }).join("");
  box.scrollTop = box.scrollHeight;
}

$("#wchat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user || !currentWChatHosp) return;
  if (user.role !== "user" && user.role !== "doctor") return;
  const text = $("#wchat-input").value.trim();
  if (!text) return;
  $("#wchat-input").value = "";

  const all = getWardChats();
  let c = all.find((x) => x.id === currentWChatHosp);
  if (!c) { c = { id: currentWChatHosp, messages: [] }; all.push(c); }
  c.messages.push({
    who: user.role === "doctor" ? "doc" : "user",
    text: text,
    time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
  });
  saveWardChats(all);
  logAction("Сообщение в чате стационара");
  renderWChat();
});

setInterval(() => {
  const user = getCurrentUser();
  if (!user) return;
  const modalOpen = !$("#wchat-modal").classList.contains("hidden");
  if (modalOpen && (user.role === "user" || user.role === "doctor")) renderWChat();
}, 3000);

// ===== ПЛАН ЛЕЧЕНИЯ =====
function addPlanStep(hospId) {
  const input = $("#plan-in-" + hospId);
  const text = input.value.trim();
  if (!text) return alert("Опишите этап лечения.");
  const all = getHospitalizations();
  const h = all.find((x) => x.id === hospId);
  if (!h) return;
  h.plan = h.plan || [];
  h.plan.push({ id: Date.now(), text: text, date: dateStr(0), done: false });
  saveHospitalizations(all);
  logAction("Добавлен этап плана лечения: " + text);
  input.value = "";
  renderDoctorPlans();
  renderHospital();
}

function togglePlanStep(hospId, stepId) {
  const all = getHospitalizations();
  const h = all.find((x) => x.id === hospId);
  if (!h) return;
  h.plan = (h.plan || []).map((p) => p.id === stepId ? Object.assign(p, { done: !p.done }) : p);
  saveHospitalizations(all);
  logAction("Отмечен этап плана лечения: " + h.patientName);
  renderDoctorPlans();
  renderHospital();
}

function renderDoctorPlans() {
  const docId = getMyDoctorId();
  if (!docId) return;
  const box = $("#doctor-plans");
  if (!box) return;
  const hosp = getHospitalizations().filter((h) => h.doctorId === docId && h.status === "active");
  box.innerHTML = hosp.length === 0
    ? '<p class="med-empty">Госпитализированных пациентов нет.</p>'
    : hosp.map((h) => {
        const plan = h.plan || [];
        const done = plan.filter((p) => p.done).length;
        return '<div class="report-item">' +
          '<div class="rep-head">' +
            '<span class="rep-author">' + (h.isChild ? "🧸 " : "🛏️ ") + h.patientName + '</span>' +
            '<span class="rep-period">Этап ' + done + " из " + plan.length + '</span>' +
          "</div>" +
          (plan.length === 0
            ? '<p class="med-empty">План пока не составлен — добавьте первый этап.</p>'
            : plan.map((p) =>
                '<div class="plan-step">' +
                  '<span>' + (p.done ? "✅" : "⬜") + " " + p.text + ' <span class="muted">(' + p.date + ")</span></span>" +
                  '<button class="btn btn-outline btn-tiny" onclick="togglePlanStep(' + h.id + "," + p.id + ')">' +
                    (p.done ? "Вернуть" : "Этап пройден") + "</button>" +
                "</div>").join("")) +
          '<div class="med-dx-form">' +
            '<input type="text" id="plan-in-' + h.id + '" placeholder="Новый этап лечения (например: капельница 5 дней)">' +
            '<button class="btn btn-primary btn-small" onclick="addPlanStep(' + h.id + ')">Добавить этап</button>' +
          "</div>" +
        "</div>";
      }).join("");
}

// ===== ЧАТЫ ВРАЧА В СТАЦИОНАРЕ =====
function renderDoctorWChats() {
  const docId = getMyDoctorId();
  if (!docId) return;
  const box = $("#doctor-wchats");
  if (!box) return;
  const hosp = getHospitalizations().filter((h) => h.doctorId === docId && h.status === "active");
  const chats = getWardChats();
  box.innerHTML = hosp.length === 0
    ? '<p class="med-empty">Госпитализированных пациентов нет.</p>'
    : hosp.map((h) => {
        const c = chats.find((x) => x.id === h.id);
        const last = c && c.messages.length ? c.messages[c.messages.length - 1] : null;
        return '<div class="dev-log-item" style="cursor:pointer;" onclick="openWardChat(' + h.id + ')">' +
          '<span class="log-who">' + h.patientName + "</span>" +
          "<span>" + (last ? last.text.slice(0, 60) : "Сообщений нет — напишите первым") + "</span>" +
        "</div>";
      }).join("");
}

// ===== НОВОГОДНИЙ РЕЖИМ =====
function initWinterMode() {
  const garland = document.createElement("div");
  garland.className = "garland";
  const bulbCount = Math.max(20, Math.floor(window.innerWidth / 55));
  for (let i = 0; i < bulbCount; i++) {
    const b = document.createElement("div");
    b.className = "bulb";
    garland.appendChild(b);
  }
  document.body.appendChild(garland);

  const FLAKES = ["❄", "❅", "❆", "❄", "✻"];
  const count = 45;
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.textContent = FLAKES[Math.floor(Math.random() * FLAKES.length)];
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = (10 + Math.random() * 18) + "px";
    flake.style.opacity = (0.4 + Math.random() * 0.6).toFixed(2);
    flake.style.animationDuration = (7 + Math.random() * 14) + "s";
    flake.style.animationDelay = "-" + (Math.random() * 20) + "s";
    document.body.appendChild(flake);
  }
}

// ===== ЗАПУСК =====
initWinterMode();
ensureSchedule();
ensureDevAccount();
fillDoctorSelect();
fillWardSelect();
$("#dv-doctor-id").innerHTML = $("#reg-doctor-id").innerHTML;
fillTemplates();
renderSpecFilter();
renderDoctors();
tickClock();
setInterval(tickClock, 1000);
if (localStorage.getItem("session")) enterApp(localStorage.getItem("session"));
