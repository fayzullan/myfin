"use strict";
const $ = s => document.querySelector(s);
const OYLAR = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const KATEGORIYA = {
    Xarajat: ["Oziq-ovqat", "Transport", "Kommunal", "Ko'ngilochar", "Boshqa"],
    Daromad: ["Maosh", "Qo'shimcha daromad", "Boshqa"]
};
const fmt = n => new Intl.NumberFormat("ru-RU").format(n);
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const sanaMatni = iso => { const [y, m, d] = iso.split("-"); return `${+d} ${OYLAR[m - 1]}${+y !== new Date().getFullYear() ? " " + y : ""}`; };
const bugun = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };

let user = null, items = [], mode = "login";

/* ---------- Mavzu ---------- */
function setTheme(light) {
    document.body.classList.toggle("light-mode", light);
    document.querySelectorAll("[data-theme]").forEach(b => b.textContent = light ? "☀️" : "🌙");
    localStorage.setItem("mm_theme", light ? "light" : "dark");
}
document.querySelectorAll("[data-theme]").forEach(b => b.onclick = () => setTheme(!document.body.classList.contains("light-mode")));
setTheme(localStorage.getItem("mm_theme") === "light");

/* ---------- Xabarnoma ---------- */
let toastTimer;
function toast(text) {
    const t = $("#toast"); t.textContent = text; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Avtorizatsiya (frontend demo: parol SHA-256 + salt bilan saqlanadi) ---------- */
async function hash(pw, salt) {
    if (!crypto.subtle) return btoa(unescape(encodeURIComponent(salt + pw)));
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + pw));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
const newSalt = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

async function seedDemo() {
    if (read("mm_users", null)) return;
    const salt = newSalt();
    write("mm_users", { admin: { salt, hash: await hash("1234", salt) } });
    write("mm_data_admin", [
        { id: 1, izoh: "Korzinka", turi: "Xarajat", kategoriya: "Oziq-ovqat", sana: "2026-11-19", summa: 245000 },
        { id: 2, izoh: "Yandex Go", turi: "Xarajat", kategoriya: "Transport", sana: "2026-11-19", summa: 28000 },
        { id: 3, izoh: "Oylik maosh", turi: "Daromad", kategoriya: "Maosh", sana: "2026-11-18", summa: 8500000 },
        { id: 4, izoh: "Internet to'lovi", turi: "Xarajat", kategoriya: "Kommunal", sana: "2026-11-18", summa: 120000 }
    ]);
}

function setMode(m) {
    mode = m; const reg = m === "register";
    $("#authTitle").textContent = reg ? "Ro'yxatdan o'tish" : "Tizimga kirish";
    $("#authSub").textContent = reg ? "Yangi hisob yarating (parol kamida 6 belgi)" : "Davom etish uchun ma'lumotlaringizni kiriting";
    $("#authSubmit").textContent = reg ? "Hisob yaratish" : "Kirish";
    $("#switchText").textContent = reg ? "Akkauntingiz bormi?" : "Akkauntingiz yo'qmi?";
    $("#authSwitch").textContent = reg ? "Kirish" : "Ro'yxatdan o'tish";
    $("#password").autocomplete = reg ? "new-password" : "current-password";
    $("#demoHint").hidden = reg; $("#authError").textContent = "";
}
$("#authSwitch").onclick = () => setMode(mode === "login" ? "register" : "login");

$("#authForm").onsubmit = async e => {
    e.preventDefault();
    const name = $("#login").value.trim().toLowerCase(), pw = $("#password").value;
    const fail = msg => { $("#authError").textContent = msg; };
    const users = read("mm_users", {});
    if (!name || !pw) return fail("Login va parolni kiriting.");
    if (mode === "register") {
        if (!/^[a-z0-9_.-]{3,20}$/.test(name)) return fail("Login 3–20 ta lotin harf, raqam yoki _ . - belgilaridan iborat bo'lsin.");
        if (pw.length < 6) return fail("Parol kamida 6 ta belgidan iborat bo'lsin.");
        if (users[name]) return fail("Bu login band.");
        const salt = newSalt();
        users[name] = { salt, hash: await hash(pw, salt) };
        write("mm_users", users);
    } else {
        const u = users[name];
        if (!u || u.hash !== await hash(pw, u.salt)) return fail("Login yoki parol noto'g'ri.");
    }
    sessionStorage.setItem("mm_user", name);
    enter(name);
};

function enter(name) {
    user = name; items = read("mm_data_" + name, []);
    $("#auth").hidden = true; $("#app").hidden = false;
    $("#userName").textContent = name; $("#authForm").reset(); setMode("login");
    render();
}
$("#logoutBtn").onclick = () => {
    sessionStorage.removeItem("mm_user"); user = null; items = [];
    $("#app").hidden = true; $("#auth").hidden = false; $("#login").focus();
};

/* ---------- Ma'lumotlar ---------- */
const save = () => write("mm_data_" + user, items);

function visible() {
    const q = $("#q").value.trim().toLowerCase(), t = $("#fType").value, m = $("#fMonth").value;
    return items
        .filter(x => (!t || x.turi === t) && (!m || x.sana.startsWith(m)) &&
            (!q || (x.izoh + " " + x.kategoriya).toLowerCase().includes(q)))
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
        tr.insertCell().textContent = x.kategoriya;
        tr.insertCell().textContent = sanaMatni(x.sana);
        const sum = tr.insertCell();
        sum.className = "right " + (isInc ? "green" : "red");
        sum.textContent = (isInc ? "+" : "−") + fmt(x.summa);
        const act = tr.insertCell(); act.className = "act";
        for (const [icon, label, fn] of [["✎", "Tahrirlash", () => openModal(x)], ["✕", "O'chirish", () => remove(x)]]) {
            const b = document.createElement("button");
            b.textContent = icon; b.title = b.ariaLabel = `${label}: ${x.izoh}`; b.onclick = fn; act.append(b);
        }
    }
    const bal = inc - exp, bEl = $("#totalBalance");
    bEl.textContent = `${bal < 0 ? "−" : ""}${fmt(Math.abs(bal))} so'm`;
    bEl.className = bal < 0 ? "red" : "green";
    $("#totalIncome").textContent = `${fmt(inc)} so'm`;
    $("#totalExpense").textContent = `${fmt(exp)} so'm`;
    $("#countLabel").textContent = `${list.length} ta`;
    $("#empty").hidden = list.length > 0;

    const bars = $("#bars"); bars.replaceChildren();
    const sorted = Object.entries(cats).sort((a, b) => b[1] - a[1]);
    if (!sorted.length) { const li = document.createElement("li"); li.className = "muted"; li.textContent = "Xarajat yo'q."; bars.append(li); }
    for (const [name, val] of sorted) {
        const pct = Math.round(val / exp * 100), li = document.createElement("li");
        li.innerHTML = '<div class="row"><span></span><span class="muted"></span></div><div class="track"><div class="fill"></div></div>';
        li.querySelector("span").textContent = name;
        li.querySelector(".muted").textContent = `${fmt(val)} (${pct}%)`;
        li.querySelector(".fill").style.width = pct + "%";
        bars.append(li);
    }
}

function remove(x) {
    if (!confirm(`«${x.izoh}» operatsiyasi o'chirilsinmi?`)) return;
    items = items.filter(i => i.id !== x.id); save(); render(); toast("O'chirildi");
}

/* ---------- Modal ---------- */
const modal = $("#modal");
function fillCats(selected) {
    const sel = $("#cat"); sel.replaceChildren();
    for (const c of KATEGORIYA[$("#type").value]) sel.add(new Option(c, c));
    if (selected) sel.value = selected;
}
function openModal(x) {
    $("#txForm").reset();
    $("#modalTitle").textContent = x ? "Operatsiyani tahrirlash" : "Operatsiya qo'shish";
    $("#txId").value = x ? x.id : "";
    $("#type").value = x ? x.turi : "Xarajat"; fillCats(x && x.kategoriya);
    $("#desc").value = x ? x.izoh : "";
    $("#date").value = x ? x.sana : bugun();
    $("#amount").value = x ? x.summa : "";
    modal.showModal(); $("#desc").focus();
}
$("#type").onchange = () => fillCats();
$("#addBtn").onclick = () => openModal();
$("#closeBtn").onclick = $("#cancelBtn").onclick = () => modal.close();
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

$("#txForm").onsubmit = e => {
    e.preventDefault();
    const id = +$("#txId").value, summa = Math.round(Number($("#amount").value)), izoh = $("#desc").value.trim();
    if (!izoh || !(summa > 0)) return toast("Izoh va to'g'ri summani kiriting");
    const rec = { id: id || Date.now(), izoh, turi: $("#type").value, kategoriya: $("#cat").value, sana: $("#date").value, summa };
    items = id ? items.map(i => i.id === id ? rec : i) : [rec, ...items];
    save(); modal.close(); render(); toast(id ? "Yangilandi" : "Qo'shildi");
};

/* ---------- Filtr va eksport ---------- */
["#q", "#fType", "#fMonth"].forEach(s => $(s).addEventListener("input", render));
$("#exportBtn").onclick = () => {
    const rows = [["Izoh", "Turi", "Kategoriya", "Sana", "Summa"], ...visible().map(x => [x.izoh, x.turi, x.kategoriya, x.sana, x.summa])];
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = "operatsiyalar.csv"; a.click(); URL.revokeObjectURL(a.href);
};

/* ---------- Ishga tushirish ---------- */
seedDemo().then(() => { const s = sessionStorage.getItem("mm_user"); if (s && read("mm_users", {})[s]) enter(s); });
