/**
 * Шахматный лендинг: доска строится из конфига, фигура → data-section.
 */

const PIECES = [
    { square: "a1", id: "wr1", section: "hero", glyph: "♜", label: "Ладья, раздел «Главная»" },
    { square: "b1", id: "wn1", section: "about", glyph: "♞", label: "Конь, раздел «О проекте»" },
    { square: "c1", id: "wb1", section: "services", glyph: "♝", label: "Слон, раздел «Услуги»" },
    { square: "d1", id: "wq", section: "portfolio", glyph: "♛", label: "Ферзь, раздел «Портфолио»" },
    { square: "e1", id: "wk", section: "contacts", glyph: "♚", label: "Король, раздел «Контакты»" },
    { square: "f1", id: "wb2", section: "testimonials", glyph: "♝", label: "Слон, раздел «Отзывы»" },
    { square: "g1", id: "wn2", section: "blog", glyph: "♞", label: "Конь, раздел «Блог»" },
    { square: "h1", id: "wr2", section: "faq", glyph: "♜", label: "Ладья, раздел «FAQ»" },
    { square: "a2", id: "wp1", section: "hero", glyph: "♟", label: "Пешка, раздел «Главная»" },
    { square: "b2", id: "wp2", section: "about", glyph: "♟", label: "Пешка, раздел «О проекте»" },
    { square: "c2", id: "wp3", section: "services", glyph: "♟", label: "Пешка, раздел «Услуги»" },
    { square: "d2", id: "wp4", section: "portfolio", glyph: "♟", label: "Пешка, раздел «Портфолио»" },
    { square: "e2", id: "wp5", section: "contacts", glyph: "♟", label: "Пешка, раздел «Контакты»" },
    { square: "f2", id: "wp6", section: "testimonials", glyph: "♟", label: "Пешка, раздел «Отзывы»" },
    { square: "g2", id: "wp7", section: "blog", glyph: "♟", label: "Пешка, раздел «Блог»" },
    { square: "h2", id: "wp8", section: "faq", glyph: "♟", label: "Пешка, раздел «FAQ»" },
];

const FILES = "abcdefgh";

let currentSectionId = null;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function timing(shortMs, longMs) {
    return reducedMotion() ? shortMs : longMs;
}

function buildBoard() {
    const grid = document.getElementById("boardGrid");
    if (!grid) return;

    const bySquare = Object.fromEntries(PIECES.map((p) => [p.square, p]));

    for (let rank = 8; rank >= 1; rank--) {
        for (let fi = 0; fi < 8; fi++) {
            const squareName = FILES[fi] + rank;
            const sq = document.createElement("div");
            sq.className = "square";
            sq.dataset.square = squareName;

            const piece = bySquare[squareName];
            if (piece) {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "piece";
                btn.dataset.piece = piece.id;
                btn.dataset.section = piece.section;
                btn.setAttribute("aria-label", piece.label);
                btn.textContent = piece.glyph;
                btn.addEventListener("click", onPieceActivate);
                sq.appendChild(btn);
            }

            grid.appendChild(sq);
        }
    }
}

function onPieceActivate(e) {
    const piece = e.currentTarget;
    const sectionId = piece.dataset.section;
    if (!sectionId || piece.classList.contains("is-busy")) return;

    piece.classList.add("is-busy");
    runCapture(piece, sectionId);
}

function runCapture(piece, sectionId) {
    piece.classList.add("captured");
    spawnParticles(piece);
    updateMoveIndicator(piece, sectionId);

    const wait = timing(100, 760);
    window.setTimeout(() => {
        openReading(sectionId);
        piece.style.visibility = "hidden";
        piece.classList.remove("captured");
        piece.classList.remove("is-busy");
    }, wait);
}

function spawnParticles(piece) {
    const rect = piece.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const count = reducedMotion() ? 4 : 12;

    for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        el.className = "particle";
        const angle = (Math.PI * 2 * i) / count;
        const dist = 36 + Math.random() * 40;
        el.style.left = `${cx}px`;
        el.style.top = `${cy}px`;
        el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
        el.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
        document.body.appendChild(el);
        window.setTimeout(() => el.remove(), timing(100, 950));
    }
}

function updateMoveIndicator(piece, sectionId) {
    const el = document.getElementById("moveIndicator");
    if (!el) return;
    const label = sectionTitle(sectionId);
    el.innerHTML = `<span class="move-text">Открываем: <strong>${label}</strong></span>`;
}

function sectionTitle(sectionId) {
    const sec = document.getElementById(sectionId);
    return sec?.dataset.sectionLabel || sec?.querySelector("h2")?.textContent?.trim() || sectionId;
}

function openReading(sectionId) {
    const app = document.getElementById("app");
    const overlay = document.getElementById("readOverlay");
    const panelTitle = document.getElementById("panelTitle");
    const sections = document.querySelectorAll(".content-section");

    sections.forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.add("active");
        if (panelTitle) panelTitle.textContent = target.dataset.sectionLabel || sectionTitle(sectionId);
    }

    currentSectionId = sectionId;
    app?.setAttribute("data-phase", "reading");
    overlay?.removeAttribute("hidden");

    const back = document.getElementById("backToBoard");
    window.setTimeout(() => back?.focus(), timing(10, 50));
}

function closeReading() {
    const app = document.getElementById("app");
    const overlay = document.getElementById("readOverlay");
    const indicator = document.getElementById("moveIndicator");

    app?.setAttribute("data-phase", "board");
    overlay?.setAttribute("hidden", "");

    document.querySelectorAll(".content-section").forEach((s) => s.classList.remove("active"));

    document.querySelectorAll(".piece").forEach((p) => {
        p.style.visibility = "";
        p.style.display = "";
    });

    if (indicator) {
        indicator.innerHTML = `<span class="move-text">Сделайте ход фигурой</span>`;
    }

    currentSectionId = null;
}

function initBackButton() {
    document.getElementById("backToBoard")?.addEventListener("click", closeReading);
}

function initOverlayBackdrop() {
    const overlay = document.getElementById("readOverlay");
    overlay?.addEventListener("click", (e) => {
        if (e.target === overlay) closeReading();
    });
}

function initEscape() {
    document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        const overlay = document.getElementById("readOverlay");
        if (overlay && !overlay.hasAttribute("hidden")) {
            e.preventDefault();
            closeReading();
        }
    });
}

function initForm() {
    const form = document.getElementById("contactForm");
    form?.addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const prev = btn?.textContent;
        if (btn) {
            btn.textContent = "Отправлено (демо)";
            btn.disabled = true;
        }
        window.setTimeout(() => {
            if (btn) {
                btn.textContent = prev || "Отправить";
                btn.disabled = false;
            }
        }, 2200);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    buildBoard();
    initBackButton();
    initOverlayBackdrop();
    initEscape();
    initForm();
});
