"use strict";
const $ = s => document.querySelector(s);
const CFG = window.MM_CONFIG || {};
const CLOUD = Boolean(CFG.supabaseUrl && CFG.supabaseKey && window.supabase);
const sb = CLOUD ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey) : null;

/* ---------- Tillar (uz / ru) ---------- */
const MONTHS = {
    uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
    ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
};
const CRU = { "Oziq-ovqat": "Продукты", "Transport": "Транспорт", "Kommunal": "Коммунальные", "Ko'ngilochar": "Развлечения",
    "Boshqa": "Другое", "Maosh": "Зарплата", "Qo'shimcha daromad": "Доп. доход" };
const L = {
    uz: {
        title_login: "Tizimga kirish", sub_login: "Davom etish uchun ma'lumotlaringizni kiriting",
        title_reg: "Ro'yxatdan o'tish", sub_reg: "Yangi hisob yarating (parol kamida 6 belgi)",
        login: "Foydalanuvchi nomi", password: "Parol", btn_login: "Kirish", btn_reg: "Hisob yaratish",
        no_acc: "Akkauntingiz yo'qmi?", has_acc: "Akkauntingiz bormi?", go_reg: "Ro'yxatdan o'tish", go_login: "Kirish",
        demo: "Sinov hisobi:", hello: "Salom,", tagline: "Daromad va xarajatlaringiz bir joyda.",
        add: "Qo'shish", logout: "Chiqish", theme: "Mavzuni o'zgartirish", lang_label: "Tilni o'zgartirish",
        summary: "Umumiy ko'rsatkichlar", balance: "Jami balans", Daromad: "Daromad", Xarajat: "Xarajat", currency: "so'm",
        search_ph: "Izoh yoki kategoriya bo'yicha qidirish", search: "Qidirish", all_types: "Barcha turlar",
        type: "Turi", by_month: "Oy bo'yicha", csv: "CSV yuklab olish", ops: "Operatsiyalar", count: "{n} ta",
        th_desc: "Izoh", th_cat: "Kategoriya", th_date: "Sana va vaqt", th_sum: "Summa (so'm)",
        empty: "Operatsiya topilmadi. «Qo'shish» tugmasi orqali birinchisini kiriting.",
        bars: "Xarajatlar kategoriyasi bo'yicha", no_exp: "Xarajat yo'q.",
        m_add: "Operatsiya qo'shish", m_edit: "Operatsiyani tahrirlash", desc: "Izoh", desc_ph: "Masalan, oziq-ovqat",
        cat: "Kategoriya", date: "Sana va vaqt", amount: "Summa (so'm)", cancel: "Bekor qilish", save: "Saqlash",
        close: "Yopish", edit: "Tahrirlash", del: "O'chirish", confirm_del: "«{n}» operatsiyasi o'chirilsinmi?",
        t_added: "Qo'shildi", t_updated: "Yangilandi", t_deleted: "O'chirildi", t_invalid: "Izoh va to'g'ri summani kiriting",
        e_empty: "Login va parolni kiriting.", e_login: "Login 3–20 ta lotin harf, raqam yoki _ . - belgilaridan iborat bo'lsin.",
        e_pw: "Parol kamida 6 ta belgidan iborat bo'lsin.", e_taken: "Bu login band.", e_wrong: "Login yoki parol noto'g'ri.",
        e_net: "Server bilan aloqa xatosi. Qayta urinib ko'ring.", e_confirm: "Supabase'da «Confirm email» o'chirilishi kerak."
    },
    ru: {
        title_login: "Вход в систему", sub_login: "Введите свои данные, чтобы продолжить",
        title_reg: "Регистрация", sub_reg: "Создайте аккаунт (пароль от 6 символов)",
        login: "Имя пользователя", password: "Пароль", btn_login: "Войти", btn_reg: "Создать аккаунт",
        no_acc: "Нет аккаунта?", has_acc: "Уже есть аккаунт?", go_reg: "Зарегистрироваться", go_login: "Войти",
        demo: "Тестовый аккаунт:", hello: "Здравствуйте,", tagline: "Ваши доходы и расходы в одном месте.",
        add: "Добавить", logout: "Выйти", theme: "Сменить тему", lang_label: "Сменить язык",
        summary: "Общие показатели", balance: "Общий баланс", Daromad: "Доход", Xarajat: "Расход", currency: "сум",
        search_ph: "Поиск по описанию или категории", search: "Поиск", all_types: "Все типы",
        type: "Тип", by_month: "По месяцу", csv: "Скачать CSV", ops: "Операции", count: "{n} шт.",
        th_desc: "Описание", th_cat: "Категория", th_date: "Дата и время", th_sum: "Сумма (сум)",
        empty: "Операций не найдено. Добавьте первую кнопкой «Добавить».",
        bars: "Расходы по категориям", no_exp: "Расходов нет.",
        m_add: "Добавить операцию", m_edit: "Редактировать операцию", desc: "Описание", desc_ph: "Например, продукты",
        cat: "Категория", date: "Дата и время", amount: "Сумма (сум)", cancel: "Отмена", save: "Сохранить",
        close: "Закрыть", edit: "Редактировать", del: "Удалить", confirm_del: "Удалить операцию «{n}»?",
        t_added: "Добавлено", t_updated: "Обновлено", t_deleted: "Удалено", t_invalid: "Введите описание и корректную сумму",
        e_empty: "Введите логин и пароль.", e_login: "Логин: 3–20 латинских букв, цифр или символов _ . -",
        e_pw: "Пароль должен быть не короче 6 символов.", e_taken: "Этот логин занят.", e_wrong: "Неверный логин или пароль.",
        e_net: "Ошибка связи с сервером. Попробуйте ещё раз.", e_confirm: "В Supabase нужно отключить «Confirm email»."
    }
};
let lang = localStorage.getItem("mm_lang") === "ru" ? "ru" : "uz";
const t = (k, n) => (L[lang][k] ?? k).replace("{n}", n);
const catName = c => (lang === "ru" && CRU[c]) || c;
const KATEGORIYA = {
    Xarajat: ["Oziq-ovqat", "Transport", "Kommunal", "Ko'ngilochar", "Boshqa"],
    Daromad: ["Maosh", "Qo'shimcha daromad", "Boshqa"]
};

/* ---------- Yordamchilar ---------- */
const fmt = n => new Intl.NumberFormat("ru-RU").format(n);
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const nowLocal = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); };
function sanaMatni(s) {   // "2026-11-19T18:40" -> "19 noyabr, 18:40"
    const [y, m, d] = s.slice(0, 10).split("-");
    const vaqt = s.length > 10 ? `, ${s.slice(11, 16)}` : "";
    return `${+d} ${MONTHS[lang][m - 1]}${+y !== new Date().getFullYear() ? " " + y : ""}${vaqt}`;
}
let toastTimer;
function toast(text) {
    const el = $("#toast"); el.textContent = text; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

let user = null, items = [], mode = "login";

/* ---------- Mavzu va til ---------- */
function setTheme(light) {
    document.body.classList.toggle("light-mode", light);
    document.querySelectorAll("[data-theme]").forEach(b => b.textContent = light ? "☀️" : "🌙");
    localStorage.setItem("mm_theme", light ? "light" : "dark");
}
document.querySelectorAll("[data-theme]").forEach(b => b.onclick = () => setTheme(!document.body.classList.contains("light-mode")));
setTheme(localStorage.getItem("mm_theme") === "light");

function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
    document.querySelectorAll("[data-ph]").forEach(e => e.placeholder = t(e.dataset.ph));
    document.querySelectorAll("[data-aria]").forEach(e => { e.ariaLabel = e.title = t(e.dataset.aria); });
    document.querySelectorAll("[data-lang]").forEach(b => b.textContent = lang === "uz" ? "RU" : "UZ");
    setMode(mode);
    fillCats($("#cat").value);
    $("#modalTitle").textContent = t($("#txId").value ? "m_edit" : "m_add");
    if (user) render();
}
document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => {
    lang = lang === "uz" ? "ru" : "uz"; localStorage.setItem("mm_lang", lang); applyLang();
});

/* ---------- Avtorizatsiya ---------- */
async function hash(pw, salt) {
    if (!crypto.subtle) return btoa(unescape(encodeURIComponent(salt + pw)));
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + pw));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
const newSalt = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const emailOf = name => `${name}@${CFG.emailDomain || "moliyam.app"}`;

async function seedDemo() {   // faqat lokal rejimda
    if (read("mm_users", null)) return;
    const salt = newSalt();
    write("mm_users", { admin: { salt, hash: await hash("1234", salt) } });
    write("mm_data_admin", [
        { id: 1, izoh: "Korzinka", turi: "Xarajat", kategoriya: "Oziq-ovqat", sana: "2026-11-19T18:40", summa: 245000 },
        { id: 2, izoh: "Yandex Go", turi: "Xarajat", kategoriya: "Transport", sana: "2026-11-19T09:15", summa: 28000 },
        { id: 3, izoh: "Oylik maosh", turi: "Daromad", kategoriya: "Maosh", sana: "2026-11-18T12:00", summa: 8500000 },
        { id: 4, izoh: "Internet to'lovi", turi: "Xarajat", kategoriya: "Kommunal", sana: "2026-11-18T10:30", summa: 120000 }
    ]);
}

function setMode(m) {
    mode = m; const reg = m === "register";
    $("#authTitle").textContent = t(reg ? "title_reg" : "title_login");
    $("#authSub").textContent = t(reg ? "sub_reg" : "sub_login");
    $("#authSubmit").textContent = t(reg ? "btn_reg" : "btn_login");
    $("#switchText").textContent = t(reg ? "has_acc" : "no_acc");
    $("#authSwitch").textContent = t(reg ? "go_login" : "go_reg");
    $("#password").autocomplete = reg ? "new-password" : "current-password";
    $("#demoHint").hidden = reg || CLOUD;
    $("#authError").textContent = "";
}
$("#authSwitch").onclick = () => setMode(mode === "login" ? "register" : "login");

async function authenticate(name, pw) {   // xato kaliti qaytaradi, muvaffaqiyatda null
    const reg = mode === "register";
    if (reg && !/^[a-z0-9_.-]{3,20}$/.test(name)) return "e_login";
    if (reg && pw.length < 6) return "e_pw";
    if (CLOUD) {
        const creds = { email: emailOf(name), password: pw };
        if (reg) {
            const { data, error } = await sb.auth.signUp(creds);
            if (error) return /registered|exists/i.test(error.message) ? "e_taken" : error.message;
            return data.session ? null : "e_confirm";
        }
        const { error } = await sb.auth.signInWithPassword(creds);
        return error ? (/invalid/i.test(error.message) ? "e_wrong" : error.message) : null;
    }
    const users = read("mm_users", {});
    if (reg) {
        if (users[name]) return "e_taken";
        const salt = newSalt(); users[name] = { salt, hash: await hash(pw, salt) }; write("mm_users", users);
    } else {
        const u = users[name];
        if (!u || u.hash !== await hash(pw, u.salt)) return "e_wrong";
    }
    sessionStorage.setItem("mm_user", name);
    return null;
}

$("#authForm").onsubmit = async e => {
    e.preventDefault();
    const name = $("#login").value.trim().toLowerCase(), pw = $("#password").value, btn = $("#authSubmit");
    if (!name || !pw) { $("#authError").textContent = t("e_empty"); return; }
    btn.disabled = true;
    try {
        const err = await authenticate(name, pw);
        if (err) { $("#authError").textContent = L[lang][err] ? t(err) : err; return; }
        await enter(name);
    } catch { $("#authError").textContent = t("e_net"); }
    finally { btn.disabled = false; }
};

async function enter(name) {
    user = name; items = [];
    try {
        if (CLOUD) {
            const { data, error } = await sb.from("transactions").select("*").order("sana", { ascending: false });
            if (error) throw error; items = data;
        } else items = read("mm_data_" + name, []);
    } catch { toast(t("e_net")); }
    $("#auth").hidden = true; $("#app").hidden = false;
    $("#userName").textContent = name; $("#authForm").reset(); setMode("login");
    render();
}
$("#logoutBtn").onclick = async () => {
    if (CLOUD) await sb.auth.signOut(); else sessionStorage.removeItem("mm_user");
    user = null; items = [];
    $("#app").hidden = true; $("#auth").hidden = false; $("#login").focus();
};

/* ---------- Operatsiyalar ---------- */
const saveLocal = () => { if (!CLOUD) write("mm_data_" + user, items); };

function visible() {
    const q = $("#q").value.trim().toLowerCase(), tp = $("#fType").value, m = $("#fMonth").value;
    return items
        .filter(x => (!tp || x.turi === tp) && (!m || x.sana.startsWith(m)) &&
            (!q || `${x.izoh} ${x.kategoriya} ${catName(x.kategoriya)}`.toLowerCase().includes(q)))
        .sort((a, b) => b.sana.localeCompare(a.sana) || b.id - a.id);
}

function render() {
    const list = visible(), body = $("#txList");
    body.replaceChildren();
    let inc = 0, exp = 0; const cats = {};
    for (const x of list) {
        const isInc = x.turi === "Daromad";
        if (isInc) inc += x.summa; else { exp += x.summa; cats[x.kategoriya] = (cats[x.kategoriya] || 0) + x.summa; }
        const tr = body.insertRow();
        tr.insertCell().textContent = x.izoh;
        tr.insertCell().textContent = catName(x.kategoriya);
        tr.insertCell().textContent = sanaMatni(x.sana);
        const sum = tr.insertCell();
        sum.className = "right " + (isInc ? "green" : "red");
        sum.textContent = (isInc ? "+" : "−") + fmt(x.summa);
        const act = tr.insertCell(); act.className = "act";
        for (const [icon, key, fn] of [["✎", "edit", () => openModal(x)], ["✕", "del", () => remove(x)]]) {
            const b = document.createElement("button");
            b.textContent = icon; b.title = b.ariaLabel = `${t(key)}: ${x.izoh}`; b.onclick = fn; act.append(b);
        }
    }
    const bal = inc - exp, bEl = $("#totalBalance"), cur = t("currency");
    bEl.textContent = `${bal < 0 ? "−" : ""}${fmt(Math.abs(bal))} ${cur}`;
    bEl.className = bal < 0 ? "red" : "green";
    $("#totalIncome").textContent = `${fmt(inc)} ${cur}`;
    $("#totalExpense").textContent = `${fmt(exp)} ${cur}`;
    $("#countLabel").textContent = t("count", list.length);
    $("#empty").hidden = list.length > 0;

    const bars = $("#bars"); bars.replaceChildren();
    const sorted = Object.entries(cats).sort((a, b) => b[1] - a[1]);
    if (!sorted.length) { const li = document.createElement("li"); li.className = "muted"; li.textContent = t("no_exp"); bars.append(li); }
    for (const [name, val] of sorted) {
        const pct = Math.round(val / exp * 100), li = document.createElement("li");
        li.innerHTML = '<div class="row"><span></span><span class="muted"></span></div><div class="track"><div class="fill"></div></div>';
        li.querySelector("span").textContent = catName(name);
        li.querySelector(".muted").textContent = `${fmt(val)} (${pct}%)`;
        li.querySelector(".fill").style.width = pct + "%";
        bars.append(li);
    }
}

async function remove(x) {
    if (!confirm(t("confirm_del", x.izoh))) return;
    try {
        if (CLOUD) { const { error } = await sb.from("transactions").delete().eq("id", x.id); if (error) throw error; }
        items = items.filter(i => i.id !== x.id); saveLocal(); render(); toast(t("t_deleted"));
    } catch { toast(t("e_net")); }
}

/* ---------- Modal ---------- */
const modal = $("#modal");
function fillCats(selected) {
    const sel = $("#cat"); sel.replaceChildren();
    for (const c of KATEGORIYA[$("#type").value]) sel.add(new Option(catName(c), c));
    if (selected && KATEGORIYA[$("#type").value].includes(selected)) sel.value = selected;
}
function openModal(x) {
    $("#txForm").reset();
    $("#txId").value = x ? x.id : "";
    $("#modalTitle").textContent = t(x ? "m_edit" : "m_add");
    $("#type").value = x ? x.turi : "Xarajat"; fillCats(x && x.kategoriya);
    $("#desc").value = x ? x.izoh : "";
    $("#date").value = x ? (x.sana.length > 10 ? x.sana.slice(0, 16) : x.sana + "T00:00") : nowLocal();
    $("#amount").value = x ? x.summa : "";
    modal.showModal(); $("#desc").focus();
}
$("#type").onchange = () => fillCats();
$("#addBtn").onclick = () => openModal();
$("#closeBtn").onclick = $("#cancelBtn").onclick = () => modal.close();
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

$("#txForm").onsubmit = async e => {
    e.preventDefault();
    const id = +$("#txId").value, summa = Math.round(Number($("#amount").value)), izoh = $("#desc").value.trim();
    if (!izoh || !(summa > 0) || !$("#date").value) return toast(t("t_invalid"));
    const fields = { izoh, turi: $("#type").value, kategoriya: $("#cat").value, sana: $("#date").value, summa };
    try {
        if (id) {
            if (CLOUD) { const { error } = await sb.from("transactions").update(fields).eq("id", id); if (error) throw error; }
            items = items.map(i => i.id === id ? { ...fields, id } : i);
        } else {
            let newId = Date.now();
            if (CLOUD) {
                const { data, error } = await sb.from("transactions").insert(fields).select().single();
                if (error) throw error; newId = data.id;
            }
            items = [{ ...fields, id: newId }, ...items];
        }
        saveLocal(); modal.close(); render(); toast(t(id ? "t_updated" : "t_added"));
    } catch { toast(t("e_net")); }
};

/* ---------- Filtr va eksport ---------- */
["#q", "#fType", "#fMonth"].forEach(s => $(s).addEventListener("input", render));
$("#exportBtn").onclick = () => {
    const rows = [[t("th_desc"), t("type"), t("th_cat"), t("th_date"), t("th_sum")],
        ...visible().map(x => [x.izoh, t(x.turi), catName(x.kategoriya), x.sana.replace("T", " "), x.summa])];
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = "operatsiyalar.csv"; a.click(); URL.revokeObjectURL(a.href);
};

/* ---------- Ishga tushirish ---------- */
(async () => {
    applyLang();
    if (CLOUD) {
        const { data } = await sb.auth.getSession();
        if (data.session) enter(data.session.user.email.split("@")[0]);
    } else {
        await seedDemo();
        const s = sessionStorage.getItem("mm_user");
        if (s && read("mm_users", {})[s]) enter(s);
    }
})();
