(function () {
  "use strict";

  const STORAGE_KEY = "l3_t1_exam_hub_v1";

  const defaultState = {
    theme: "light",
    sidebarCollapsed: false,
    selectedDay: null,
    dayTasksDone: {},       // { "2026-12-24:0": true }
    roadmapMastered: {},    // { "cc-r1": true }
    notesRead: {},          // { "cloud-computing-note-1": true }
    walkthroughDone: {},    // { "cc-w1": true }
    mcqAnswers: {},         // { "cc-q1": { selected: 0, correct: true } }
    writtenDrafts: {},      // { "cc-wr1": "my draft" }
    writtenGrades: {},      // { "cc-wr1": "full" | "partial" | "missed" }
    flashcardStatus: {},    // { "cc-f1": "again" | "good" | "mastered" }
    mockHistory: {},        // { "cloud-computing": [{ date, score, totalMarks, mcqCorrect, mcqTotal }] }
    localFinalEstimates: {}, // LOCAL ONLY: { "machine-learning": 43 }
    localCourseCredits: {},  // LOCAL ONLY: { "machine-learning": 3 }
    localOldCredits: null,   // LOCAL ONLY: completed credits before Term 1
    localOldCGPA: null,      // LOCAL ONLY: cumulative GPA before Term 1
    customGpa: {
      oldCredits: 0,
      oldCgpa: 0,
      degreeCredits: 134,
      maxGpa: 4.0,
      minFinalPass: 15,
      scale: null, // null => default HUE 4.0 scale
      courses: [
        { id: "sample-1", name: "Course 1", credits: 3, cw: 0, cwMax: 50, final: 0, finalMax: 50 },
        { id: "sample-2", name: "Course 2", credits: 3, cw: 0, cwMax: 50, final: 0, finalMax: 50 },
        { id: "sample-3", name: "Course 3", credits: 3, cw: 0, cwMax: 50, final: 0, finalMax: 50 }
      ]
    }
  };

  let progress = loadProgress();
  let currentRoute = "dashboard";
  let currentTab = "roadmap";

  const ui = {
    selectedDay: null,
    roadmapDiff: "all",
    roadmapLec: "all",
    roadmapQuery: "",
    libSubTab: "lectures",
    libSelectedId: null,
    libSplitPdf: false,
    libActivePdfHref: null,
    libActivePdfName: null,
    walkDiff: "all",
    walkLec: "all",
    walkRevealed: {},
    mcqOrigin: "all",
    mcqDiff: "all",
    mcqLec: "all",
    mcqMissedOnly: false,
    mcqQuizMode: false,
    mcqQuizIds: [],
    mcqQuizSelected: {},
    mcqQuizSubmitted: false,
    writtenDiff: "all",
    writtenType: "all",
    writtenLec: "all",
    writtenRevealed: {},
    flashDiff: "all",
    flashLec: "all",
    flashReviewOnly: false,
    flashIndex: 0,
    flashFlipped: false,
    flashDeckOrder: null,
    mockActive: null,
    archiveLevel: "level-2",
    archiveCourseId: null,
    archiveTab: "lectures",
    archiveNoteId: null
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn("Could not persist progress:", e);
    }
  }

  function getCoursesList() {
    const order = (window.EXAM_SCHEDULE && window.EXAM_SCHEDULE.courseOrder) || Object.keys(window.COURSE_DATA || {});
    return order.map(id => (window.COURSE_DATA || {})[id]).filter(Boolean);
  }

  function getCourse(id) {
    return (window.COURSE_DATA || {})[id] || null;
  }

  function getLibrary(id) {
    return (window.COURSE_LIBRARY || {})[id] || null;
  }

  function isHostedWeb() {
    const h = window.location.hostname || "";
    return /^https?:$/i.test(window.location.protocol) && h !== "localhost" && h !== "127.0.0.1" && h !== "";
  }

  function fileOpenHref(localHref, pagesHref) {
    if (isHostedWeb() && pagesHref) return pagesHref;
    return localHref || pagesHref || "#";
  }

  function filePreviewHref(localHref, pagesHref) {
    if (isHostedWeb() && pagesHref) return pagesHref;
    return localHref || pagesHref || null;
  }

  function obsidianUrl(vaultPath) {
    if (!vaultPath) return "#";
    return `obsidian://open?vault=${encodeURIComponent("Teeko's Mind")}&file=${encodeURIComponent(vaultPath)}`;
  }

  /* ==================== OBSIDIAN MARKDOWN RENDERER ==================== */
  function formatMarkdownInline(text) {
    if (!text) return "";
    const tokens = [];
    const stash = html => {
      const idx = tokens.length;
      tokens.push(html);
      return `\u0000T${idx}\u0000`;
    };

    let s = text;
    // 1. Protect inline code `...`
    s = s.replace(/`([^`\n]+)`/g, (_, code) => stash(`<code>${escHtml(code)}</code>`));
    // 2. Protect escaped currency \$
    s = s.replace(/\\\$/g, () => stash('<span class="katex-ignore">$</span>'));
    // 3. Protect display $$...$$ and inline $...$ math so _ and * inside math stay untouched
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, m => stash(escHtml(m)));
    s = s.replace(/\$([^$\n]+?)\$/g, m => stash(escHtml(m)));
    // 4. Protect [[wikilinks]]
    s = s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, alias) => {
      const cleanTarget = target.trim();
      const label = (alias || cleanTarget).trim();
      const isPdf = /\.pdf$/i.test(cleanTarget);
      return stash(`<button type="button" class="wiki-link ${isPdf ? "pdf-link" : ""}" data-wiki="${escHtml(cleanTarget)}">${escHtml(label)}</button>`);
    });

    // Escape remaining raw HTML
    s = escHtml(s);

    // 5. Standard markdown inline styles
    s = s.replace(/\*\*\*([^*\n]+)\*\*\*/g, "<strong><em>$1</em></strong>");
    s = s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^\w])\*([^*\n]+)\*(?!\w)/g, "$1<em>$2</em>");
    s = s.replace(/&lt;br\s*\/?&gt;/gi, "<br>");

    // Restore stashed tokens
    return s.replace(/\u0000T(\d+)\u0000/g, (_, idx) => tokens[Number(idx)] || "");
  }

  function renderObsidianMarkdown(md) {
    if (!md) return "";
    const lines = md
      .replace(/\r\n/g, "\n")
      .replace(/^(\s*)[-*+]\s+>\s*\[!/gm, "$1> [!")
      .split("\n");
    const isTableSep = l => /^\s*\|?\s*:?-{1,}:?\s*(\|\s*:?-{1,}:?\s*)+\|?\s*$/.test(l);
    const isTableRow = l => /^\s*\|.+\|\s*$/.test(l);
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Blank line
      if (!line.trim()) { i++; continue; }

      // Fenced code block
      const fence = line.match(/^```(\w*)/);
      if (fence) {
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // skip closing ```
        out.push(`<pre><code>${escHtml(codeLines.join("\n"))}</code></pre>`);
        continue;
      }

      // Multi-line or single-line display math $$ ... $$
      if (line.trim().startsWith("$$")) {
        const trimmed = line.trim();
        if (trimmed.length > 4 && trimmed.endsWith("$$")) {
          out.push(`<div class="math-block">${escHtml(trimmed)}</div>`);
          i++;
          continue;
        }
        const mathLines = [line];
        i++;
        while (i < lines.length) {
          mathLines.push(lines[i]);
          if (lines[i].trim().endsWith("$$")) { i++; break; }
          i++;
        }
        out.push(`<div class="math-block">${escHtml(mathLines.join("\n"))}</div>`);
        continue;
      }

      // Headings
      const h = line.match(/^(#{1,4})\s+(.+)$/);
      if (h) {
        const level = Math.min(5, h[1].length + 1);
        out.push(`<h${level}>${formatMarkdownInline(h[2].trim())}</h${level}>`);
        i++;
        continue;
      }

      // Horizontal rule
      if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
        out.push("<hr>");
        i++;
        continue;
      }

      // Obsidian Callouts & Blockquotes
      if (/^\s*>/.test(line)) {
        const calloutHead = line.match(/^\s*>\s*\[!([a-zA-Z0-9_-]+)\]([+-])?\s*(.*)$/);
        if (calloutHead) {
          const type = calloutHead[1].toLowerCase();
          const fold = calloutHead[2] || "";
          const title = (calloutHead[3] || type).trim();
          const bodyLines = [];
          i++;
          while (i < lines.length && /^\s*>/.test(lines[i])) {
            bodyLines.push(lines[i].replace(/^\s*>\s?/, ""));
            i++;
          }
          const innerHtml = renderObsidianMarkdown(bodyLines.join("\n"));
          if (fold === "-" || fold === "+") {
            out.push(`<details class="obs-callout ${escHtml(type)}" ${fold === "+" ? "open" : ""}><summary>${formatMarkdownInline(title)}</summary><div class="obs-callout-body">${innerHtml}</div></details>`);
          } else {
            out.push(`<div class="obs-callout ${escHtml(type)}"><div class="obs-callout-title">${formatMarkdownInline(title)}</div><div>${innerHtml}</div></div>`);
          }
          continue;
        } else {
          const qLines = [];
          while (i < lines.length && /^\s*>/.test(lines[i])) {
            qLines.push(lines[i].replace(/^\s*>\s?/, ""));
            i++;
          }
          out.push(`<blockquote>${renderObsidianMarkdown(qLines.join("\n"))}</blockquote>`);
          continue;
        }
      }

      // GFM Table
      if (i + 1 < lines.length && isTableRow(line) && isTableSep(lines[i + 1])) {
        const splitCells = row => row.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, "|"));
        const headers = splitCells(line);
        const bodyRows = [];
        i += 2;
        while (i < lines.length && isTableRow(lines[i])) {
          bodyRows.push(splitCells(lines[i]));
          i++;
        }
        out.push(`
          <div class="table-wrap">
            <table class="comp-table">
              <thead><tr>${headers.map(c => `<th>${formatMarkdownInline(c)}</th>`).join("")}</tr></thead>
              <tbody>${bodyRows.map(r => `<tr>${r.map(c => `<td>${formatMarkdownInline(c)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        `);
        continue;
      }

      // Unordered or Ordered list block
      const listMatch = line.match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/);
      if (listMatch) {
        const isOrdered = /^\d+\./.test(listMatch[2]);
        const startNum = isOrdered ? parseInt(listMatch[2], 10) : 1;
        const tag = isOrdered ? "ol" : "ul";
        const items = [];
        while (i < lines.length) {
          const lm = lines[i].match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/);
          if (lm) {
            const subIndent = lm[1].length;
            items.push({ indent: subIndent, text: lm[3] });
            i++;
          } else if (
            lines[i].trim() &&
            /^\s{2,}/.test(lines[i]) &&
            !/^\s*>/.test(lines[i]) &&
            !isTableRow(lines[i]) &&
            items.length
          ) {
            items[items.length - 1].text += "<br>" + lines[i].trim();
            i++;
          } else {
            break;
          }
        }
        const openTag = isOrdered && startNum !== 1 ? `<ol start="${startNum}">` : `<${tag}>`;
        out.push(`${openTag}${items.map(it => `<li${it.indent >= 2 ? ' style="margin-left:18px"' : ""}>${formatMarkdownInline(it.text)}</li>`).join("")}</${tag}>`);
        continue;
      }

      // Standard paragraph
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].startsWith("```") &&
        !lines[i].trim().startsWith("$$") &&
        !/^#{1,4}\s+/.test(lines[i]) &&
        !/^\s*>/.test(lines[i]) &&
        !/^\s*([-*_])\1{2,}\s*$/.test(lines[i]) &&
        !(i + 1 < lines.length && isTableRow(lines[i]) && isTableSep(lines[i + 1])) &&
        !/^\s*([-*+]|\d+\.)\s+/.test(lines[i])
      ) {
        pLines.push(lines[i].trim());
        i++;
      }
      if (pLines.length) {
        out.push(`<p>${formatMarkdownInline(pLines.join(" "))}</p>`);
      }
    }

    return out.join("\n");
  }

  function resolveWikiLink(target, currentCourseId) {
    const clean = target.replace(/#.*$/, "").trim();
    const lower = clean.toLowerCase();
    const libs = Object.values(window.COURSE_LIBRARY || {});
    // Prefer searching current course first
    libs.sort((a, b) => (a.courseId === currentCourseId ? -1 : b.courseId === currentCourseId ? 1 : 0));

    // 1. File links (.pdf, .pptx, .ipynb, .csv) — also check implicit ".pdf" fallback
    const isFileExt = /\.(pdf|pptx|ipynb|csv)$/i.test(clean);
    for (const lib of libs) {
      const hit = (lib.pdfs || []).find(p =>
        p.name.toLowerCase() === lower || (!isFileExt && p.name.toLowerCase() === `${lower}.pdf`)
      );
      if (hit) {
        if (hit.ext === "pdf" && lib.courseId === currentCourseId && currentTab === "library" && (ui.libSubTab === "lectures" || ui.libSubTab === "cheatsheets" || ui.libSubTab === "sections")) {
          ui.libSplitPdf = true;
          ui.libActivePdfHref = hit.href;
          ui.libActivePdfName = hit.name;
          renderCourseView(getCourse(currentCourseId));
          showToast(`Opened ${hit.name} in split PDF pane`);
        } else {
          navigate(lib.courseId, "library", {
            libSubTab: "pdfs",
            libActivePdfHref: hit.ext === "pdf" ? hit.href : null,
            libActivePdfName: hit.ext === "pdf" ? hit.name : null,
            libSplitPdf: false
          });
          if (hit.ext !== "pdf") showToast(`Located ${hit.name} in Source Files`);
        }
        return;
      }
    }

    // 2. Lecture Note / Cheatsheet / Section Note / Extra Note / Course Profile / Course Main
    for (const lib of libs) {
      const lec = (lib.lectureNotes || []).find(n => n.noteName.toLowerCase() === lower);
      if (lec) {
        navigate(lib.courseId, "library", { libSubTab: "lectures", libSelectedId: lec.id });
        return;
      }
      const cs = (lib.cheatsheets || []).find(n => n.noteName.toLowerCase() === lower);
      if (cs) {
        navigate(lib.courseId, "library", { libSubTab: "cheatsheets", libSelectedId: cs.id });
        return;
      }
      const ex = (lib.extraNotes || []).find(n => n.noteName.toLowerCase() === lower);
      if (ex) {
        navigate(lib.courseId, "library", { libSubTab: "lectures", libSelectedId: ex.id });
        return;
      }
      const sec = (lib.sectionNotes || []).find(n => n.noteName.toLowerCase() === lower);
      if (sec) {
        navigate(lib.courseId, "library", { libSubTab: "sections", libSelectedId: sec.id });
        return;
      }
      if (lower === "course_profile" && lib.courseId === currentCourseId) {
        navigate(lib.courseId, "library", { libSubTab: "profile" });
        return;
      }
      if (/main$/i.test(clean) && (lower.includes(lib.folder.toLowerCase().split(" ")[0]) || lower.includes(lib.courseId.split("-")[0]))) {
        navigate(lib.courseId, "library", { libSubTab: "profile" });
        return;
      }
    }
    showToast(`Linked note not in Exam Hub: ${clean}`);
  }

  function escHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    if (!str) return "";
    let safe = escHtml(str);
    safe = safe.replace(/\\\$/g, '<span class="katex-ignore">$</span>');
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
    safe = safe.replace(/\n/g, "<br>");
    return safe;
  }

  function safeSnippet(str, maxLen = 120) {
    if (!str || str.length <= maxLen) return str || "";
    let cut = str.slice(0, maxLen);
    const unescaped = cut.replace(/\\\$/g, "").replace(/\$\$/g, "");
    if (((unescaped.match(/\$/g) || []).length % 2) === 1) {
      const lastDollar = cut.lastIndexOf("$");
      if (lastDollar > 20) cut = cut.slice(0, lastDollar).trimEnd();
    }
    return cut + "…";
  }

  function fitWideEquations(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll(".katex-display").forEach(box => {
      const inner = box.querySelector(".katex");
      if (!inner) return;
      inner.style.fontSize = "";
      const avail = box.clientWidth - 4;
      if (avail > 80 && inner.scrollWidth > avail) {
        const ratio = avail / inner.scrollWidth;
        inner.style.fontSize = `${Math.max(0.58, ratio * 0.97).toFixed(3)}em`;
      }
    });
  }

  function renderMath(rootEl) {
    if (!rootEl || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(rootEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
        ignoredClasses: ["katex-ignore"],
        throwOnError: false,
        strict: false
      });
      requestAnimationFrame(() => fitWideEquations(rootEl));
    } catch (e) {
      console.warn("KaTeX render warning:", e);
    }
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._timer);
    t._timer = setTimeout(() => { t.hidden = true; }, 2400);
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function daysBetween(isoA, isoB) {
    const a = new Date(isoA + "T00:00:00");
    const b = new Date(isoB + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }

  function shortDate(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function svgRing(pct, color, sublabel = "ready") {
    const r = 46;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return `
      <div class="ring-wrap" style="--ring-color:${escHtml(color)}">
        <svg class="ring-svg" width="112" height="112" viewBox="0 0 112 112" aria-hidden="true">
          <circle class="ring-track" cx="56" cy="56" r="${r}"></circle>
          <circle class="ring-progress" cx="56" cy="56" r="${r}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
        </svg>
        <div class="ring-center">
          <div class="ring-pct">${pct}%</div>
          <div class="ring-sub">${escHtml(sublabel)}</div>
        </div>
      </div>
    `;
  }

  function computeCourseStats(course) {
    const rTotal = (course.roadmap || []).length;
    const rDone = (course.roadmap || []).filter(r => progress.roadmapMastered[r.id]).length;

    const wTotal = (course.walkthroughs || []).length;
    const wDone = (course.walkthroughs || []).filter(w => progress.walkthroughDone[w.id]).length;

    const qTotal = (course.mcqs || []).length;
    const qAttempted = (course.mcqs || []).filter(q => progress.mcqAnswers[q.id]).length;
    const qCorrect = (course.mcqs || []).filter(q => progress.mcqAnswers[q.id] && progress.mcqAnswers[q.id].correct).length;

    const wrTotal = (course.written || []).length;
    const wrFull = (course.written || []).filter(w => progress.writtenGrades[w.id] === "full").length;
    const wrAttempted = (course.written || []).filter(w => progress.writtenGrades[w.id]).length;

    const fTotal = (course.flashcards || []).length;
    const fMastered = (course.flashcards || []).filter(f => progress.flashcardStatus[f.id] === "mastered").length;

    const totalUnits = rTotal + wTotal + qTotal + wrTotal + fTotal;
    const doneUnits = rDone + wDone + qCorrect + wrFull + fMastered;
    const overallPct = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;

    const history = progress.mockHistory[course.id] || [];
    const bestMock = history.length ? history.reduce((best, h) => (h.score > best.score ? h : best), history[0]) : null;

    return {
      rTotal, rDone,
      wTotal, wDone,
      qTotal, qAttempted, qCorrect,
      wrTotal, wrFull, wrAttempted,
      fTotal, fMastered,
      totalUnits, doneUnits, overallPct,
      bestMock
    };
  }

  /* ==================== SIDEBAR & THEME ==================== */
  function applySidebarCollapsed() {
    document.body.classList.toggle("sidebar-collapsed", !!progress.sidebarCollapsed);
    setTimeout(() => {
      const vc = document.getElementById("viewContainer");
      if (vc) fitWideEquations(vc);
    }, 220);
  }

  function toggleSidebarCollapsed() {
    progress.sidebarCollapsed = !progress.sidebarCollapsed;
    saveProgress();
    applySidebarCollapsed();
  }

  function applyTheme() {
    const dark = progress.theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    document.getElementById("themeIcon").textContent = dark ? "☀" : "☾";
    document.getElementById("themeLabel").textContent = dark ? "Daylight paper" : "Night study mode";
  }

  function renderSidebar() {
    const nav = document.getElementById("courseNav");
    const courses = getCoursesList();
    nav.innerHTML = courses.map(c => {
      const s = computeCourseStats(c);
      const isActive = currentRoute === c.id;
      return `
        <button class="nav-item ${isActive ? "active" : ""}" data-route="${escHtml(c.id)}" type="button">
          <span class="nav-course-stripe" style="background:${escHtml(c.accent)}"></span>
          <span class="nav-course-meta">
            <span class="nav-course-top">
              <span class="nav-course-name">${escHtml(c.name)}</span>
              <span class="nav-course-date">${shortDate(c.examDate)}</span>
            </span>
            <span class="nav-mini-row">
              <span class="nav-mini-bar">
                <span class="nav-mini-fill" style="width:${s.overallPct}%; background:${escHtml(c.accent)}"></span>
              </span>
              <span class="nav-mini-pct">${s.overallPct}%</span>
            </span>
          </span>
        </button>
      `;
    }).join("");

    document.querySelectorAll(".sidebar .nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.route === currentRoute);
      btn.onclick = () => {
        navigate(btn.dataset.route);
        closeMobileMenu();
      };
    });
  }

  function navigate(route, tab, opts) {
    if (ui.mockActive && ui.mockActive.intervalId) {
      clearInterval(ui.mockActive.intervalId);
      ui.mockActive.running = false;
    }
    const courseChanged = route !== currentRoute;
    currentRoute = route;
    if (tab) currentTab = tab;
    else if (route !== "dashboard" && !["roadmap", "library", "walkthroughs", "mcqs", "written", "flashcards", "mock"].includes(currentTab)) {
      currentTab = "roadmap";
    }
    if (courseChanged) {
      ui.roadmapLec = "all";
      ui.walkLec = "all";
      ui.mcqLec = "all";
      ui.mcqQuizMode = false;
      ui.writtenLec = "all";
      ui.flashLec = "all";
      ui.flashIndex = 0;
      ui.flashFlipped = false;
      ui.flashDeckOrder = null;
      ui.libSubTab = "lectures";
      ui.libSelectedId = null;
      ui.libSplitPdf = false;
      ui.libActivePdfHref = null;
      ui.libActivePdfName = null;
    }
    if (opts) {
      if (opts.libSubTab !== undefined) ui.libSubTab = opts.libSubTab;
      if (opts.libSelectedId !== undefined) ui.libSelectedId = opts.libSelectedId;
      if (opts.libSplitPdf !== undefined) ui.libSplitPdf = opts.libSplitPdf;
      if (opts.libActivePdfHref !== undefined) ui.libActivePdfHref = opts.libActivePdfHref;
      if (opts.libActivePdfName !== undefined) ui.libActivePdfName = opts.libActivePdfName;
    }

    renderSidebar();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ==================== DASHBOARD VIEW ==================== */
  function renderDashboard() {
    const container = document.getElementById("viewContainer");
    container.classList.remove("wide-split");
    const sched = window.EXAM_SCHEDULE;
    const courses = getCoursesList();
    const today = todayIso();

    let selectedIso = ui.selectedDay;
    if (!selectedIso) {
      const matchToday = sched.days.find(d => d.date === today);
      selectedIso = matchToday ? matchToday.date : sched.days[0].date;
    }
    const dayObj = sched.days.find(d => d.date === selectedIso) || sched.days[0];
    const isViewingToday = dayObj.date === today;
    const focusCourse = getCourse(dayObj.focusCourseId);

    const nextExam = sched.exams.find(e => e.date >= today) || sched.exams[0];
    const nextCourse = getCourse(nextExam.courseId);
    const daysToNext = daysBetween(today, nextExam.date);

    const heroHeading = daysToNext > 0
      ? `${daysToNext} day${daysToNext === 1 ? "" : "s"} until ${nextExam.label}`
      : daysToNext === 0
      ? `Exam day: ${nextExam.label}`
      : `Term 1 Finals Study Atelier`;

    const totals = courses.reduce((acc, c) => {
      const s = computeCourseStats(c);
      acc.rDone += s.rDone; acc.rTotal += s.rTotal;
      acc.wDone += s.wDone; acc.wTotal += s.wTotal;
      acc.qCorrect += s.qCorrect; acc.qAttempted += s.qAttempted; acc.qTotal += s.qTotal;
      acc.wrFull += s.wrFull; acc.wrTotal += s.wrTotal;
      acc.fMastered += s.fMastered; acc.fTotal += s.fTotal;
      acc.doneUnits += s.doneUnits; acc.totalUnits += s.totalUnits;
      return acc;
    }, { rDone: 0, rTotal: 0, wDone: 0, wTotal: 0, qCorrect: 0, qAttempted: 0, qTotal: 0, wrFull: 0, wrTotal: 0, fMastered: 0, fTotal: 0, doneUnits: 0, totalUnits: 0 });

    const overallPct = totals.totalUnits ? Math.round((totals.doneUnits / totals.totalUnits) * 100) : 0;

    const ribbonHtml = sched.days.map(d => {
      const c = getCourse(d.focusCourseId);
      const color = c ? c.accent : "#1e3a8a";
      const isSelected = d.date === dayObj.date;
      const isToday = d.date === today;
      const doneCount = d.tasks.filter((_, idx) => progress.dayTasksDone[`${d.date}:${idx}`]).length;
      const pct = d.tasks.length ? Math.round((doneCount / d.tasks.length) * 100) : 0;
      return `
        <button class="ribbon-day ${isSelected ? "selected" : ""} ${d.isExamDay ? "exam-day" : ""}"
                style="--day-color:${escHtml(color)}"
                data-day="${d.date}" type="button">
          <span class="ribbon-day-top">
            <span>${shortDate(d.date)}</span>
            ${isToday ? `<span class="ribbon-today-dot" title="Today"></span>` : `<span>${doneCount}/${d.tasks.length}</span>`}
          </span>
          <span class="ribbon-course-pill">
            <span class="ribbon-swatch"></span>
            <span>${escHtml(c ? c.code : "")}</span>
          </span>
          <span class="ribbon-sub">${d.isExamDay ? "Final Exam" : escHtml(c ? c.name : "")}</span>
          <span class="ribbon-check-bar"><span class="ribbon-check-fill" style="width:${pct}%"></span></span>
        </button>
      `;
    }).join("");

    const dayTasksHtml = dayObj.tasks.map((task, idx) => {
      const key = `${dayObj.date}:${idx}`;
      const checked = !!progress.dayTasksDone[key];
      return `
        <li class="${checked ? "done" : ""}">
          <label>
            <input type="checkbox" data-daytask="${escHtml(key)}" ${checked ? "checked" : ""} />
            <span>${escHtml(task)}</span>
          </label>
        </li>
      `;
    }).join("");

    const matrixRows = courses.map(c => {
      const s = computeCourseStats(c);
      const dLeft = daysBetween(today, c.examDate);
      const leftText = dLeft > 0 ? `in ${dLeft}d` : dLeft === 0 ? "Today" : "Done";
      const mcqAcc = s.qAttempted ? `${Math.round((s.qCorrect / s.qAttempted) * 100)}% (${s.qCorrect}/${s.qAttempted})` : `0/${s.qTotal}`;
      const mockText = s.bestMock ? `${s.bestMock.score}/${s.bestMock.totalMarks}` : "—";
      return `
        <tr>
          <td>
            <div class="course-cell">
              <span class="course-cell-bar" style="background:${escHtml(c.accent)}"></span>
              <div>
                <div class="course-cell-name">${escHtml(c.name)}</div>
                <div class="course-cell-format">${escHtml(c.examFormat)}</div>
              </div>
            </div>
          </td>
          <td class="mono-num" data-label="Exam"><strong>${shortDate(c.examDate)}</strong><br><span class="muted-note" style="font-size:11px">${leftText}</span></td>
          <td class="mono-num" data-label="Roadmap">${s.rDone}/${s.rTotal}</td>
          <td class="mono-num" data-label="Proofs / Num">${s.wDone}/${s.wTotal}</td>
          <td class="mono-num" data-label="MCQ Acc">${mcqAcc}</td>
          <td class="mono-num" data-label="Written">${s.wrFull}/${s.wrTotal}</td>
          <td class="mono-num" data-label="Cards">${s.fMastered}/${s.fTotal}</td>
          <td class="mono-num" data-label="Mock">${mockText}</td>
          <td data-label="Overall">
            <div class="progress-inline">
              <div class="progress-track"><div class="progress-fill" style="width:${s.overallPct}%;background:${escHtml(c.accent)}"></div></div>
              <span class="mono-num">${s.overallPct}%</span>
            </div>
          </td>
          <td>
            <button class="btn sm" data-open-course="${escHtml(c.id)}" type="button">Open</button>
          </td>
        </tr>
      `;
    }).join("");

    function renderPrivateGradesSection() {
      const cfg = ensureCustomGpa();
      const hasLocalPrivate = Boolean(window.LOCAL_GRADES && window.LOCAL_GRADES.courses);
      const scale = (Array.isArray(cfg.scale) && cfg.scale.length)
        ? [...cfg.scale].sort((a, b) => b.min - a.min)
        : DEFAULT_GPA_SCALE;
      const maxGpa = Number(cfg.maxGpa) > 0 ? Number(cfg.maxGpa) : 4.0;
      const minFinalPass = Number(cfg.minFinalPass) >= 0 ? Number(cfg.minFinalPass) : 15;
      const oldCredits = Math.max(0, Number(cfg.oldCredits) || 0);
      const oldCGPA = Math.max(0, Math.min(maxGpa, Number(cfg.oldCgpa) || 0));
      const degreeTotal = Math.max(1, Number(cfg.degreeCredits) || 134);

      const hasAnyData = cfg.courses.some(c => (Number(c.cw) || 0) > 0 || (Number(c.final) || 0) > 0) || oldCredits > 0 || oldCGPA > 0;

      if (!hasAnyData) {
        return `
          <section class="section-block">
            <div class="section-head">
              <h3 class="section-title">GPA Snapshot &amp; What-If Simulator</h3>
              <span class="bank-summary">Synced with GPA Calculator · Private by default (no personal grades hardcoded)</span>
            </div>
            <div class="panel" style="padding:16px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
              <p class="muted-note" style="margin:0;max-width:560px">Your GPA data is kept private and blank by default so this site is safe to push to GitHub. Click <strong>Load My GPA</strong> (local only) or open the full calculator to enter your own courses.</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${hasLocalPrivate ? `<button id="dashLoadMyGpaBtn" class="btn primary" type="button">Load My GPA</button>` : ""}
                <button id="dashOpenGpaCalcBtn" class="btn" type="button">Open GPA Calculator</button>
              </div>
            </div>
          </section>
        `;
      }

      const resolveBand = (pct, finalScore, finalMax) => {
        if (minFinalPass > 0 && finalMax >= minFinalPass && finalScore < minFinalPass) {
          return { letter: `F (<${minFinalPass})`, pts: 0.0, cls: "hard" };
        }
        for (const b of scale) {
          if (pct >= Number(b.min)) return { letter: b.letter, pts: Number(b.pts), cls: b.cls || "medium" };
        }
        return { letter: "F", pts: 0.0, cls: "hard" };
      };
      const standingFor = gpa => {
        const r = gpa / maxGpa;
        if (r >= 0.875) return "Excellent";
        if (r >= 0.75) return "Very Good";
        if (r >= 0.625) return "Good";
        if (r >= 0.5) return "Pass";
        if (r >= 0.25) return "Weak";
        return "Very Weak";
      };
      const needText = (cw, cwMax, finalMax, targetPct, isPass = false) => {
        const totMax = cwMax + finalMax;
        if (totMax <= 0) return "—";
        const raw = Math.ceil((targetPct / 100) * totMax - cw);
        const n = isPass ? Math.max(minFinalPass, raw) : raw;
        if (n > finalMax) return "—";
        if (n <= 0) return "Done";
        return `${n}`;
      };

      let termQualityPts = 0, termCredits = 0, cwSum = 0, cwMaxSum = 0;
      const rows = cfg.courses.map((gc, idx) => {
        const cr = Math.max(0, Number(gc.credits) || 0);
        const cwMax = Math.max(0, Number(gc.cwMax) || 50);
        const finalMax = Math.max(0, Number(gc.finalMax) || 50);
        const cw = Math.max(0, Math.min(cwMax, Number(gc.cw) || 0));
        const estFinal = Math.max(0, Math.min(finalMax, Number(gc.final) || 0));
        const total = cw + estFinal;
        const totMax = cwMax + finalMax;
        const pct = totMax > 0 ? (total / totMax) * 100 : 0;
        const band = resolveBand(pct, estFinal, finalMax);
        termQualityPts += band.pts * cr;
        termCredits += cr;
        cwSum += cw;
        cwMaxSum += cwMax;
        const matchCourse = getCourse(gc.id);
        const accent = matchCourse ? matchCourse.accent : "#1e3a8a";
        return `
          <tr>
            <td>
              <div class="course-cell">
                <span class="course-cell-bar" style="background:${escHtml(accent)}"></span>
                <div>
                  <div class="course-cell-name">${escHtml(gc.name || `Course ${idx + 1}`)}</div>
                </div>
              </div>
            </td>
            <td class="mono-num">
              <input type="number" min="0" max="12" step="0.5" value="${cr}" data-dash-gpa="credits" data-dash-idx="${idx}" class="filter-select" style="width:54px;padding:4px 5px;text-align:center" aria-label="Credit hours for ${escHtml(gc.name)}" /> cr
            </td>
            <td class="mono-num">
              <input type="number" min="0" max="${cwMax}" step="0.5" value="${cw}" data-dash-gpa="cw" data-dash-idx="${idx}" class="filter-select" style="width:62px;padding:4px 6px;text-align:center" aria-label="Coursework score for ${escHtml(gc.name)}" /> / ${cwMax}
            </td>
            <td class="mono-num">
              <input type="number" min="0" max="${finalMax}" step="0.5" value="${estFinal}" data-dash-gpa="final" data-dash-idx="${idx}" class="filter-select" style="width:62px;padding:4px 6px;text-align:center" aria-label="Final score for ${escHtml(gc.name)}" /> / ${finalMax}
            </td>
            <td class="mono-num"><strong>${total}</strong> / ${totMax}</td>
            <td><span class="badge ${band.cls}">${escHtml(band.letter)} (${band.pts.toFixed(2)})</span></td>
            <td class="mono-num" title="Final score needed: 50% (Pass) / 80% / 92%">${needText(cw, cwMax, finalMax, 50, true)} / ${needText(cw, cwMax, finalMax, 80)} / ${needText(cw, cwMax, finalMax, 92)}</td>
          </tr>
        `;
      }).join("");

      const estTermGpa = termCredits ? termQualityPts / termCredits : 0;
      const totalCredits = oldCredits + termCredits;
      const newCGPA = totalCredits ? ((oldCredits * oldCGPA) + termQualityPts) / totalCredits : oldCGPA;
      const delta = newCGPA - oldCGPA;
      const deltaStr = `${delta >= 0 ? "+" : ""}${delta.toFixed(3)}`;
      const deltaCls = delta > 0.0005 ? "easy" : delta < -0.0005 ? "hard" : "mono";
      const cwAvg = cfg.courses.length ? (cwSum / cfg.courses.length).toFixed(1) : "—";

      return `
        <section class="section-block">
          <div class="section-head">
            <h3 class="section-title">GPA Snapshot &amp; What-If Simulator</h3>
            <span class="bank-summary">Synced with GPA Calculator · Coursework: <strong>${cwSum}/${cwMaxSum} (${cwAvg} avg)</strong> · After term: <strong>${totalCredits}/${degreeTotal} cr</strong></span>
          </div>
          <div class="panel" style="padding:14px 18px;margin-bottom:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;font-size:13px">
              <label>Completed credits:
                <input type="number" min="0" max="300" step="1" value="${oldCredits}" id="oldCreditsInput" class="filter-select" style="width:68px;padding:4px 6px;text-align:center;margin-left:5px" />
              </label>
              <label>Current CGPA:
                <input type="number" min="0" max="${maxGpa}" step="0.01" value="${oldCGPA.toFixed(2)}" id="oldCgpaInput" class="filter-select" style="width:72px;padding:4px 6px;text-align:center;margin-left:5px" />
              </label>
              <span class="muted-note" style="margin:0">Term credits: <strong class="mono-num">${termCredits}</strong></span>
            </div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
              <span class="badge mono">SGPA: <strong>${estTermGpa.toFixed(3)}</strong></span>
              <span class="badge ${deltaCls}" style="font-size:13px;padding:5px 11px">CGPA: <strong>${newCGPA.toFixed(2)}</strong> · ${standingFor(newCGPA)} (${deltaStr})</span>
              <button id="dashOpenGpaCalcBtn" class="util-btn small" type="button">Customize</button>
              <button id="dashClearGpaBtn" class="util-btn small danger" type="button">Hide / Reset</button>
            </div>
          </div>
          <div class="ledger-shell">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Credits</th>
                    <th>Coursework</th>
                    <th>Final (What-If)</th>
                    <th>Total</th>
                    <th>Grade</th>
                    <th>Need (Pass / 80% / 92%)</th>
                  </tr>
                </thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
          </div>
          <p class="muted-note" style="margin-top:8px;font-size:12px">Synced directly with the <strong>GPA Calculator</strong> page. Stored only in your browser (never pushed to GitHub). Click <strong>Customize</strong> to add/remove courses or edit the grading scale.</p>
        </section>
      `;
    }

    container.innerHTML = `
      <section class="hero-stage" style="--hero-accent:${escHtml(nextCourse ? nextCourse.accent : "#1e3a8a")}">
        <div>
          <h2 class="hero-headline">${escHtml(heroHeading)}</h2>
          <p class="hero-copy">Your six Term 1 exams span Dec 27 through Jan 17. Every topic, proof walkthrough, MCQ, written rubric, and mock paper here is built strictly from your lecture PDFs, sections, labs, and question banks.</p>
          <div class="hero-actions">
            <button class="btn primary" data-open-course="${escHtml(nextExam.courseId)}" data-open-tab="library" type="button">Read ${escHtml(nextExam.label)} Notes &amp; PDFs</button>
            <button class="btn" data-open-course="${escHtml(nextExam.courseId)}" data-open-tab="roadmap" type="button">Study Roadmap</button>
            <button class="btn" data-open-course="${escHtml(nextExam.courseId)}" data-open-tab="mcqs" type="button">Practice MCQs</button>
            <button class="btn" data-open-course="${escHtml(nextExam.courseId)}" data-open-tab="mock" type="button">Timed Mock Exam</button>
          </div>
        </div>
        <div class="hero-ring-panel">
          ${svgRing(overallPct, nextCourse ? nextCourse.accent : "#1e3a8a", "term ready")}
          <div class="hero-ring-caption">
            <strong>${totals.doneUnits} / ${totals.totalUnits}</strong> study units mastered across all 6 courses
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h3 class="section-title">25-Day Exam Journey</h3>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="section-note">Dec 24, 2026 – Jan 17, 2027 (click any day to check off its study sprint)</span>
            ${!isViewingToday && sched.days.some(d => d.date === today) ? `<button id="jumpTodayBtn" class="btn sm" type="button">Jump to Today</button>` : ""}
          </div>
        </div>
        <div class="ribbon-shell">
          <div class="ribbon-track">${ribbonHtml}</div>
          <div class="day-inspector">
            <div>
              <div class="day-inspector-head">
                <span class="badge ${dayObj.isExamDay ? "brass" : "mono"}">${shortDate(dayObj.date)}${dayObj.date === today ? " (Today)" : ""}</span>
                <h4 class="day-phase-title">${escHtml(dayObj.phase)}</h4>
              </div>
              <ul class="task-checklist">${dayTasksHtml}</ul>
            </div>
            ${focusCourse ? `
              <div class="day-quick-stack">
                <button class="btn primary sm" data-open-course="${escHtml(focusCourse.id)}" data-open-tab="library" type="button">${escHtml(focusCourse.code)} Notes &amp; PDFs</button>
                <button class="btn sm" data-open-course="${escHtml(focusCourse.id)}" data-open-tab="roadmap" type="button">Exam Roadmap</button>
                <button class="btn sm" data-open-course="${escHtml(focusCourse.id)}" data-open-tab="walkthroughs" type="button">${focusCourse.hasProofs ? "Proofs & Numericals" : "Worked Examples"}</button>
                <button class="btn sm" data-open-course="${escHtml(focusCourse.id)}" data-open-tab="mcqs" type="button">MCQ Practice</button>
              </div>
            ` : ""}
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h3 class="section-title">Course Readiness Ledger</h3>
          <span class="bank-summary">Bank: ${totals.rTotal} topics, ${totals.wTotal} walkthroughs, ${totals.qTotal} MCQs, ${totals.wrTotal} written, ${totals.fTotal} flashcards</span>
        </div>
        <div class="ledger-shell">
          <div class="table-wrap">
            <table class="data-table ledger-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Exam Date</th>
                  <th>Roadmap</th>
                  <th>Proofs / Num</th>
                  <th>MCQ Acc</th>
                  <th>Written</th>
                  <th>Cards</th>
                  <th>Mock</th>
                  <th>Overall</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>${matrixRows}</tbody>
            </table>
          </div>
        </div>
      </section>

      ${renderPrivateGradesSection()}
    `;

    const dashLoadBtn = document.getElementById("dashLoadMyGpaBtn");
    if (dashLoadBtn && window.LOCAL_GRADES && window.LOCAL_GRADES.courses) {
      dashLoadBtn.onclick = () => {
        const g = window.LOCAL_GRADES;
        const cfg = ensureCustomGpa();
        cfg.oldCredits = Number(g.defaultOldCredits) || 0;
        cfg.oldCgpa = Number(g.currentCumulativeGPA) || 0;
        cfg.degreeCredits = Number(g.totalDegreeCredits) || 134;
        cfg.courses = getCoursesList().filter(c => g.courses[c.id]).map(c => {
          const gc = g.courses[c.id];
          return {
            id: c.id,
            name: c.name,
            credits: gc.credits || g.defaultCourseCredits || 3,
            cw: gc.coursework || 0,
            cwMax: 50,
            final: gc.defaultFinalEstimate || 0,
            finalMax: 50
          };
        });
        saveProgress();
        renderDashboard();
        showToast("Loaded your private GPA (synced with GPA Calculator)");
      };
    }

    const dashOpenBtn = document.getElementById("dashOpenGpaCalcBtn");
    if (dashOpenBtn) {
      dashOpenBtn.onclick = () => navigate("gpa");
    }

    const dashClearBtn = document.getElementById("dashClearGpaBtn");
    if (dashClearBtn) {
      dashClearBtn.onclick = () => {
        if (!confirm("Hide and reset your GPA data back to blank defaults?")) return;
        progress.customGpa = structuredClone(defaultState.customGpa);
        saveProgress();
        renderDashboard();
        showToast("GPA data cleared back to blank");
      };
    }

    container.querySelectorAll("[data-dash-gpa]").forEach(inp => {
      inp.onchange = () => {
        const cfg = ensureCustomGpa();
        const c = cfg.courses[Number(inp.dataset.dashIdx)];
        if (!c) return;
        const f = inp.dataset.dashGpa;
        let v = Math.max(0, Number(inp.value) || 0);
        if (f === "cw") v = Math.min(Number(c.cwMax) || 50, v);
        if (f === "final") v = Math.min(Number(c.finalMax) || 50, v);
        if (f === "credits") v = Math.min(12, v);
        c[f] = v;
        saveProgress();
        renderDashboard();
      };
    });

    const oldCrInp = document.getElementById("oldCreditsInput");
    if (oldCrInp) {
      oldCrInp.onchange = () => {
        const cfg = ensureCustomGpa();
        cfg.oldCredits = Math.max(0, Number(oldCrInp.value) || 0);
        saveProgress();
        renderDashboard();
      };
    }

    const oldGpaInp = document.getElementById("oldCgpaInput");
    if (oldGpaInp) {
      oldGpaInp.onchange = () => {
        const cfg = ensureCustomGpa();
        const maxGpa = Number(cfg.maxGpa) > 0 ? Number(cfg.maxGpa) : 4.0;
        cfg.oldCgpa = Math.max(0, Math.min(maxGpa, Number(oldGpaInp.value) || 0));
        saveProgress();
        renderDashboard();
      };
    }

    container.querySelectorAll("[data-day]").forEach(btn => {
      btn.onclick = () => {
        ui.selectedDay = btn.dataset.day;
        renderDashboard();
      };
    });

    const jumpToday = document.getElementById("jumpTodayBtn");
    if (jumpToday) {
      jumpToday.onclick = () => {
        ui.selectedDay = today;
        renderDashboard();
      };
    }

    container.querySelectorAll("[data-daytask]").forEach(cb => {
      cb.onchange = () => {
        progress.dayTasksDone[cb.dataset.daytask] = cb.checked;
        saveProgress();
        renderDashboard();
      };
    });

    container.querySelectorAll("[data-open-course]").forEach(btn => {
      btn.onclick = () => navigate(btn.dataset.openCourse, btn.dataset.openTab || "roadmap");
    });
  }

  /* ==================== COURSE WORKSPACE SHELL ==================== */
  function renderCourseView(course) {
    const container = document.getElementById("viewContainer");
    const today = todayIso();
    const dLeft = daysBetween(today, course.examDate);
    const stats = computeCourseStats(course);
    const lib = getLibrary(course.id);
    const libTotalDocs = lib ? (lib.lectureNotes.length + lib.cheatsheets.length + (lib.sectionNotes || []).length + lib.extraNotes.length + lib.pdfs.length) : 0;
    const notesReadCount = lib ? lib.lectureNotes.concat(lib.sectionNotes || []).filter(n => progress.notesRead[n.id]).length : 0;

    container.classList.toggle("wide-split", currentTab === "library" && ui.libSplitPdf && (ui.libSubTab === "lectures" || ui.libSubTab === "cheatsheets" || ui.libSubTab === "sections"));

    const tabs = [
      { id: "roadmap", label: "Roadmap", count: (course.roadmap || []).length },
      { id: "library", label: "Notes & PDFs", count: libTotalDocs },
      { id: "walkthroughs", label: course.hasProofs ? "Proofs & Numericals" : "Worked Examples", count: (course.walkthroughs || []).length },
      { id: "mcqs", label: "MCQ Practice", count: (course.mcqs || []).length },
      { id: "written", label: "Written & Proofs", count: (course.written || []).length },
      { id: "flashcards", label: "Flashcards", count: (course.flashcards || []).length },
      { id: "mock", label: "Mock Exam", count: course.mockExam ? `${course.mockExam.durationMinutes}m` : "—" }
    ];

    container.style.setProperty("--course-accent", course.accent);
    container.innerHTML = `
      <header class="course-masthead">
        <div>
          <h2 class="course-masthead-title">${escHtml(course.name)}</h2>
          <p class="course-masthead-overview">${escHtml(course.overview)}</p>
          <div class="meta-badges">
            <span class="badge brass">Exam ${shortDate(course.examDate)} (${dLeft > 0 ? `in ${dLeft}d` : dLeft === 0 ? "today" : "done"})</span>
            <span class="badge">${escHtml(course.examFormat)}</span>
            <span class="badge mono">${(course.lectures || []).length} units · ${lib ? lib.pdfs.length : 0} source files</span>
          </div>
        </div>
        <div class="course-ring-box">
          ${svgRing(stats.overallPct, course.accent, "mastered")}
          <div class="course-ring-stats">
            <div><strong class="mono-num">${stats.rDone}/${stats.rTotal}</strong> roadmap</div>
            <div><strong class="mono-num">${notesReadCount}/${lib ? (lib.lectureNotes.length + (lib.sectionNotes || []).length) : 0}</strong> notes read</div>
            <div><strong class="mono-num">${stats.qCorrect}/${stats.qTotal}</strong> MCQs right</div>
            <div><strong class="mono-num">${stats.fMastered}/${stats.fTotal}</strong> flashcards</div>
          </div>
        </div>
      </header>

      <div class="tab-bar" role="tablist">
        ${tabs.map(t => `
          <button class="tab-btn ${currentTab === t.id ? "active" : ""}" role="tab" aria-selected="${currentTab === t.id}" data-tab="${t.id}" type="button">
            <span>${escHtml(t.label)}</span>
            <span class="tab-count">${escHtml(t.count)}</span>
          </button>
        `).join("")}
      </div>

      <div id="tabContent"></div>
    `;

    container.querySelectorAll(".tab-btn").forEach(btn => {
      btn.onclick = () => {
        if (ui.mockActive && ui.mockActive.intervalId) {
          clearInterval(ui.mockActive.intervalId);
          ui.mockActive.running = false;
        }
        currentTab = btn.dataset.tab;
        renderCourseView(course);
      };
    });

    const tabEl = document.getElementById("tabContent");
    if (currentTab === "roadmap") renderRoadmapTab(course, tabEl);
    else if (currentTab === "library") renderLibraryTab(course, tabEl);
    else if (currentTab === "walkthroughs") renderWalkthroughsTab(course, tabEl);
    else if (currentTab === "mcqs") renderMcqsTab(course, tabEl);
    else if (currentTab === "written") renderWrittenTab(course, tabEl);
    else if (currentTab === "flashcards") renderFlashcardsTab(course, tabEl);
    else if (currentTab === "mock") renderMockTab(course, tabEl);

    renderMath(tabEl);
  }

  /* ==================== TAB: NOTES, CHEATSHEETS & PDF LIBRARY ==================== */
  function renderLibraryTab(course, root) {
    const lib = getLibrary(course.id);
    if (!lib) {
      root.innerHTML = `<div class="panel"><p class="muted-note">Library bundle not loaded for this course. Run <code>node build-library.js</code> to generate it.</p></div>`;
      return;
    }

    const sub = ui.libSubTab || "lectures";
    const secNotes = lib.sectionNotes || [];
    const subTabsHtml = `
      <div class="lib-subtabs">
        <button class="lib-subtab ${sub === "lectures" ? "active" : ""}" data-libsub="lectures" type="button">Lecture Notes <span class="tab-count">${lib.lectureNotes.length + lib.extraNotes.length}</span></button>
        ${secNotes.length ? `<button class="lib-subtab ${sub === "sections" ? "active" : ""}" data-libsub="sections" type="button">Sections &amp; Labs <span class="tab-count">${secNotes.length}</span></button>` : ""}
        <button class="lib-subtab ${sub === "cheatsheets" ? "active" : ""}" data-libsub="cheatsheets" type="button">Cheatsheets <span class="tab-count">${lib.cheatsheets.length}</span></button>
        <button class="lib-subtab ${sub === "pdfs" ? "active" : ""}" data-libsub="pdfs" type="button">Source Files &amp; PDFs <span class="tab-count">${lib.pdfs.length}</span></button>
        ${lib.profile ? `<button class="lib-subtab ${sub === "profile" ? "active" : ""}" data-libsub="profile" type="button">Course Profile</button>` : ""}
      </div>
    `;

    let bodyHtml = "";

    if (sub === "lectures" || sub === "cheatsheets" || sub === "sections") {
      const list = sub === "lectures"
        ? lib.lectureNotes.concat(lib.extraNotes)
        : sub === "sections"
        ? secNotes
        : lib.cheatsheets;

      const isCombined = sub === "cheatsheets" && ui.libSelectedId === "__all_cheatsheets__";
      let activeDoc = isCombined ? null : list.find(d => d.id === ui.libSelectedId) || list[0] || null;
      if (activeDoc) ui.libSelectedId = activeDoc.id;

      const pdfObj = ui.libActivePdfHref
        ? lib.pdfs.find(p => p.href === ui.libActivePdfHref)
        : (activeDoc && activeDoc.pdfHref ? lib.pdfs.find(p => p.href === activeDoc.pdfHref) : lib.pdfs[0]);
      const rawPdfHref = ui.libActivePdfHref || (activeDoc && activeDoc.pdfHref) || (lib.pdfs[0] && lib.pdfs[0].href) || null;
      const pagesUrl = (pdfObj && pdfObj.pagesHref) || (activeDoc && activeDoc.pdfPagesHref) || null;
      const pdfOpenUrl = fileOpenHref(rawPdfHref, pagesUrl);
      const pdfPreviewUrl = filePreviewHref(rawPdfHref, pagesUrl);
      const pdfName = ui.libActivePdfName || (activeDoc && activeDoc.pdfName) || (lib.pdfs[0] && lib.pdfs[0].name) || "Source PDF";

      const pillsHtml = `
        <div class="lecture-strip">
          ${sub === "cheatsheets" ? `
            <button class="lecture-pill ${isCombined ? "active" : ""}" data-libdoc="__all_cheatsheets__" type="button">
              <strong>ALL</strong> Full Course Cheatsheet
            </button>
          ` : ""}
          ${list.map(d => {
            const read = !!progress.notesRead[d.id];
            const isActive = !isCombined && activeDoc && activeDoc.id === d.id;
            return `
              <button class="lecture-pill ${isActive ? "active" : ""}" data-libdoc="${escHtml(d.id)}" type="button">
                <strong>${escHtml(d.title)}</strong>${read ? " ✓" : ""}
              </button>
            `;
          }).join("")}
        </div>
      `;

      let sheetHtml = "";
      if (isCombined) {
        const combinedMd = lib.cheatsheets.map(cs => `
          <div class="combined-cs-divider">${escHtml(cs.noteName)}${cs.pdfName ? ` · Source: ${escHtml(cs.pdfName)}` : ""}</div>
          ${renderObsidianMarkdown(cs.markdown)}
        `).join("\n");

        sheetHtml = `
          <article class="doc-sheet">
            <div class="doc-toolbar">
              <div class="doc-toolbar-title">
                <strong>${escHtml(course.name)} — Full Combined Cheatsheet (${lib.cheatsheets.length} Lectures)</strong>
                <span class="muted-note" style="margin:0">Every key term, formula, algorithm, and exam trap across the whole course</span>
              </div>
              <div class="doc-toolbar-actions">
                <button id="printDocBtn" class="btn sm" type="button">Print / Save PDF</button>
              </div>
            </div>
            <div class="doc-body">${combinedMd}</div>
          </article>
        `;
      } else if (activeDoc) {
        const isRead = !!progress.notesRead[activeDoc.id];
        const renderedDoc = renderObsidianMarkdown(activeDoc.markdown);
        sheetHtml = `
          <article class="doc-sheet">
            <div class="doc-toolbar">
              <div class="doc-toolbar-title">
                <strong>${escHtml(activeDoc.noteName)}</strong>
                <span class="muted-note" style="margin:0">${activeDoc.pdfName ? `Source PDF: ${escHtml(activeDoc.pdfName)}` : "Obsidian Study Note"}</span>
              </div>
              <div class="doc-toolbar-actions">
                ${activeDoc.pdfHref ? `
                  <button id="toggleSplitPdfBtn" class="btn sm ${ui.libSplitPdf ? "primary" : ""}" type="button">
                    ${ui.libSplitPdf ? "Close Split PDF" : "Split View with PDF"}
                  </button>
                  <a class="btn sm" href="${escHtml(fileOpenHref(activeDoc.pdfHref, activeDoc.pdfPagesHref))}" target="_blank" rel="noopener" style="text-decoration:none">Open PDF ↗</a>
                ` : ""}
                <a class="btn sm" href="${escHtml(obsidianUrl(activeDoc.vaultPath))}" style="text-decoration:none">Obsidian</a>
                <button class="btn sm ${isRead ? "success" : ""}" data-mark-read="${escHtml(activeDoc.id)}" type="button">
                  ${isRead ? "Read ✓" : "Mark read"}
                </button>
              </div>
            </div>
            <div id="docTocBar" class="doc-toc-bar" hidden></div>
            <div id="docBodyEl" class="doc-body">${renderedDoc}</div>
          </article>
        `;
      }

      const splitPaneHtml = (ui.libSplitPdf && !isCombined && pdfPreviewUrl) ? `
        <aside class="pdf-pane">
          <div class="pdf-pane-bar">
            <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escHtml(pdfName)}</strong>
            <div style="display:flex;gap:6px;flex-shrink:0">
              <a class="btn sm" href="${escHtml(pdfOpenUrl)}" target="_blank" rel="noopener" style="text-decoration:none">Full Tab ↗</a>
              <button id="closeSplitPdfBtn" class="btn sm" type="button">✕</button>
            </div>
          </div>
          <iframe class="pdf-frame" src="${escHtml(pdfPreviewUrl)}" allow="autoplay" title="${escHtml(pdfName)}"></iframe>
        </aside>
      ` : "";

      bodyHtml = `
        ${pillsHtml}
        <div class="lib-split-layout ${ui.libSplitPdf && !isCombined && pdfPreviewUrl ? "split-open" : ""}">
          ${sheetHtml}
          ${splitPaneHtml}
        </div>
      `;
    } else if (sub === "pdfs") {
      // Group PDFs by category
      const groups = {};
      lib.pdfs.forEach(p => {
        groups[p.category] = groups[p.category] || [];
        groups[p.category].push(p);
      });
      const previewObj = ui.libActivePdfHref ? lib.pdfs.find(p => p.href === ui.libActivePdfHref) : null;
      const previewHref = previewObj ? filePreviewHref(previewObj.href, previewObj.pagesHref) : null;
      const previewOpenHref = previewObj ? fileOpenHref(previewObj.href, previewObj.pagesHref) : "#";
      const previewName = ui.libActivePdfName;

      bodyHtml = `
        ${Object.entries(groups).map(([cat, items]) => `
          <div style="margin-bottom:20px">
            <div class="section-head" style="margin-bottom:10px">
              <h4 class="section-title" style="font-size:18px">${escHtml(cat)}</h4>
              <span class="mono-num">${items.length} file${items.length === 1 ? "" : "s"}</span>
            </div>
            <div class="pdf-grid">
              ${items.map(p => {
                const openUrl = fileOpenHref(p.href, p.pagesHref);
                const canPreview = p.ext === "pdf";
                return `
                <div class="pdf-card ${ui.libActivePdfHref === p.href ? "active-pdf" : ""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                    <span class="badge ${p.ext === "pdf" ? "brass" : "mono"}">${escHtml(p.ext.toUpperCase())}</span>
                    <span class="mono-num">${p.sizeKB >= 1024 ? `${(p.sizeKB / 1024).toFixed(1)} MB` : `${p.sizeKB} KB`}</span>
                  </div>
                  <div class="pdf-card-name">${escHtml(p.name)}</div>
                  <div class="pdf-card-actions">
                    ${canPreview ? `<button class="btn primary sm" data-preview-pdf="${escHtml(p.href)}" data-preview-name="${escHtml(p.name)}" type="button">Preview Here</button>` : ""}
                    <a class="btn sm" href="${escHtml(openUrl)}" target="_blank" rel="noopener" style="text-decoration:none">Open File ↗</a>
                  </div>
                </div>
              `;}).join("")}
            </div>
          </div>
        `).join("")}

        ${previewHref ? `
          <div class="pdf-pane inline-preview">
            <div class="pdf-pane-bar">
              <strong>Previewing: ${escHtml(previewName || "PDF")}</strong>
              <div style="display:flex;gap:6px">
                <a class="btn sm" href="${escHtml(previewOpenHref)}" target="_blank" rel="noopener" style="text-decoration:none">Open in New Tab ↗</a>
                <button id="closePdfPreviewBtn" class="btn sm" type="button">Close Preview</button>
              </div>
            </div>
            <iframe class="pdf-frame" src="${escHtml(previewHref)}" title="${escHtml(previewName || "PDF")}"></iframe>
          </div>
        ` : `<div class="panel"><p class="muted-note">Click <strong>Preview Here</strong> on any PDF above to inspect original slides, sheets, or question banks right inside Exam Hub, or click <strong>Open File ↗</strong> for a full browser tab.</p></div>`}
      `;
    } else if (sub === "profile" && lib.profile) {
      bodyHtml = `
        <article class="doc-sheet">
          <div class="doc-toolbar">
            <div class="doc-toolbar-title">
              <strong>${escHtml(lib.profile.title)}</strong>
              <span class="muted-note" style="margin:0">Syllabus map, notation/tools, practice banks, and flagged slide errata</span>
            </div>
            <div class="doc-toolbar-actions">
              <a class="btn sm" href="${escHtml(obsidianUrl(lib.profile.vaultPath))}" style="text-decoration:none">Open in Obsidian</a>
            </div>
          </div>
          <div class="doc-body">${renderObsidianMarkdown(lib.profile.markdown)}</div>
        </article>
      `;
    }

    root.innerHTML = subTabsHtml + bodyHtml;

    // Bind events
    root.querySelectorAll("[data-libsub]").forEach(btn => {
      btn.onclick = () => {
        ui.libSubTab = btn.dataset.libsub;
        ui.libSelectedId = null;
        ui.libActivePdfHref = null;
        ui.libActivePdfName = null;
        if (ui.libSubTab !== "lectures" && ui.libSubTab !== "cheatsheets" && ui.libSubTab !== "sections") ui.libSplitPdf = false;
        renderCourseView(course);
      };
    });

    root.querySelectorAll("[data-libdoc]").forEach(btn => {
      btn.onclick = () => {
        ui.libSelectedId = btn.dataset.libdoc;
        ui.libActivePdfHref = null;
        ui.libActivePdfName = null;
        renderCourseView(course);
      };
    });

    const splitBtn = document.getElementById("toggleSplitPdfBtn");
    if (splitBtn) {
      splitBtn.onclick = () => {
        ui.libSplitPdf = !ui.libSplitPdf;
        renderCourseView(course);
      };
    }

    const closeSplitBtn = document.getElementById("closeSplitPdfBtn");
    if (closeSplitBtn) {
      closeSplitBtn.onclick = () => {
        ui.libSplitPdf = false;
        renderCourseView(course);
      };
    }

    const printBtn = document.getElementById("printDocBtn");
    if (printBtn) {
      printBtn.onclick = () => window.print();
    }

    root.querySelectorAll("[data-mark-read]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.markRead;
        progress.notesRead[id] = !progress.notesRead[id];
        saveProgress();
        renderCourseView(course);
      };
    });

    root.querySelectorAll("[data-preview-pdf]").forEach(btn => {
      btn.onclick = () => {
        ui.libActivePdfHref = btn.dataset.previewPdf;
        ui.libActivePdfName = btn.dataset.previewName;
        renderLibraryTab(course, root);
        const frame = root.querySelector(".pdf-pane");
        if (frame) frame.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });

    const closePrevBtn = document.getElementById("closePdfPreviewBtn");
    if (closePrevBtn) {
      closePrevBtn.onclick = () => {
        ui.libActivePdfHref = null;
        ui.libActivePdfName = null;
        renderLibraryTab(course, root);
      };
    }

    root.querySelectorAll("[data-wiki]").forEach(btn => {
      btn.onclick = () => resolveWikiLink(btn.dataset.wiki, course.id);
    });

    // Populate quick section-jump TOC pills from rendered h2/h3 headings
    const tocBar = document.getElementById("docTocBar");
    const docBody = document.getElementById("docBodyEl");
    if (tocBar && docBody) {
      const headings = Array.from(docBody.querySelectorAll("h2"));
      if (headings.length >= 2) {
        tocBar.hidden = false;
        tocBar.innerHTML = headings.map((h, idx) => {
          const id = `doc-sec-${idx}`;
          h.id = id;
          const rawLabel = h.textContent.trim().replace(/\s*\([^)]*\)\s*$/, "");
          const label = rawLabel.length > 42 ? rawLabel.slice(0, 42).replace(/\s+\S*$/, "") + "…" : rawLabel;
          return `<button type="button" class="doc-toc-link" data-jump-sec="${id}">${escHtml(label)}</button>`;
        }).join("");
        tocBar.querySelectorAll("[data-jump-sec]").forEach(b => {
          b.onclick = () => {
            const target = document.getElementById(b.dataset.jumpSec);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          };
        });
      }
    }
  }

  function lectureNameMap(course) {
    const map = {};
    (course.lectures || []).forEach(l => { map[l.id] = l; });
    return map;
  }

  /* ==================== TAB 1: ROADMAP ==================== */
  function renderRoadmapTab(course, root) {
    const lMap = lectureNameMap(course);
    const diffOrder = { easy: 0, medium: 1, hard: 2 };
    const items = (course.roadmap || [])
      .slice()
      .sort((a, b) => (diffOrder[a.difficulty] ?? 9) - (diffOrder[b.difficulty] ?? 9))
      .filter(item => {
        if (ui.roadmapDiff !== "all" && item.difficulty !== ui.roadmapDiff) return false;
        if (ui.roadmapLec !== "all" && item.lectureId !== ui.roadmapLec) return false;
        if (ui.roadmapQuery.trim()) {
          const q = ui.roadmapQuery.toLowerCase();
          const blob = `${item.title} ${(item.keyPoints || []).join(" ")} ${item.examTrap || ""} ${item.memoryHook || ""}`.toLowerCase();
          if (!blob.includes(q)) return false;
        }
        return true;
      });

    const lecturePills = `
      <div class="lecture-strip">
        <button class="lecture-pill ${ui.roadmapLec === "all" ? "active" : ""}" data-rlec="all" type="button">All Units (${(course.lectures || []).length})</button>
        ${(course.lectures || []).map(l => `
          <button class="lecture-pill ${ui.roadmapLec === l.id ? "active" : ""}" data-rlec="${escHtml(l.id)}" type="button">
            <strong>${escHtml(l.id.toUpperCase())}</strong> ${escHtml(l.title)}
          </button>
        `).join("")}
      </div>
    `;

    const selectedLecObj = ui.roadmapLec !== "all" ? lMap[ui.roadmapLec] : null;
    const lecSummaryBanner = selectedLecObj ? `
      <div class="panel" style="padding:16px 20px;margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">
          <strong style="font-family:var(--font-serif);font-size:18px;font-weight:500">${escHtml(selectedLecObj.title)}</strong>
          <span class="badge mono">${escHtml(selectedLecObj.source)}</span>
        </div>
        <p class="muted-note" style="margin-top:6px;line-height:1.6">${formatRichText(selectedLecObj.summary)}</p>
      </div>
    ` : "";

    const listHtml = items.length ? `
      <div class="roadmap-folio">
        ${items.map(item => {
          const mastered = !!progress.roadmapMastered[item.id];
          const lec = lMap[item.lectureId];
          const tableHtml = item.comparisonTable && item.comparisonTable.headers ? `
            <div class="table-wrap">
              <table class="comp-table">
                <thead><tr>${item.comparisonTable.headers.map(h => `<th>${formatRichText(h)}</th>`).join("")}</tr></thead>
                <tbody>${(item.comparisonTable.rows || []).map(r => `<tr>${r.map(cell => `<td>${formatRichText(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            </div>
          ` : "";
          return `
            <article class="roadmap-item ${escHtml(item.difficulty)} ${mastered ? "mastered" : ""}">
              <div class="item-top">
                <div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:7px">
                    <span class="badge ${escHtml(item.difficulty)}">${escHtml(item.difficulty)}</span>
                    <span class="badge">${escHtml(item.type || "theory")}</span>
                    ${lec ? `<span class="badge mono">${escHtml(lec.source)}</span>` : ""}
                    ${item.frequency ? `<span class="badge">${escHtml(item.frequency)}</span>` : ""}
                  </div>
                  <h3 class="item-title">${formatRichText(item.title)}</h3>
                </div>
                <button class="btn sm ${mastered ? "success" : ""}" data-master-roadmap="${escHtml(item.id)}" type="button">
                  ${mastered ? "Mastered ✓" : "Mark mastered"}
                </button>
              </div>
              <ul class="key-points prose-serif">
                ${(item.keyPoints || []).map(pt => `<li>${formatRichText(pt)}</li>`).join("")}
              </ul>
              ${tableHtml}
              <div class="callout-row">
                ${item.examTrap ? `<div class="callout trap"><strong>Exam trap</strong>${formatRichText(item.examTrap)}</div>` : ""}
                ${item.memoryHook ? `<div class="callout hook"><strong>Memory hook</strong>${formatRichText(item.memoryHook)}</div>` : ""}
              </div>
            </article>
          `;
        }).join("")}
      </div>
    ` : `<div class="panel"><p class="muted-note">No roadmap topics match this filter. Clear filters to see all topics.</p></div>`;

    root.innerHTML = `
      ${lecturePills}
      ${lecSummaryBanner}
      <div class="filter-bar">
        <select id="rDiffSel" class="filter-select" aria-label="Filter by difficulty">
          <option value="all" ${ui.roadmapDiff === "all" ? "selected" : ""}>All levels (Easy to Hard)</option>
          <option value="easy" ${ui.roadmapDiff === "easy" ? "selected" : ""}>Easy (Foundations)</option>
          <option value="medium" ${ui.roadmapDiff === "medium" ? "selected" : ""}>Medium (Applied)</option>
          <option value="hard" ${ui.roadmapDiff === "hard" ? "selected" : ""}>Hard (Proofs & Deep Analysis)</option>
        </select>
        <input id="rQueryIn" class="filter-input" type="text" placeholder="Filter topics, formulas, traps..." value="${escHtml(ui.roadmapQuery)}" />
        <span class="mono-num">${items.length} topics</span>
      </div>
      ${listHtml}
    `;

    root.querySelectorAll("[data-rlec]").forEach(b => {
      b.onclick = () => { ui.roadmapLec = b.dataset.rlec; renderRoadmapTab(course, root); renderMath(root); };
    });
    document.getElementById("rDiffSel").onchange = e => { ui.roadmapDiff = e.target.value; renderRoadmapTab(course, root); renderMath(root); };
    document.getElementById("rQueryIn").oninput = e => { ui.roadmapQuery = e.target.value; renderRoadmapTab(course, root); renderMath(root); };
    root.querySelectorAll("[data-master-roadmap]").forEach(b => {
      b.onclick = () => {
        const id = b.dataset.masterRoadmap;
        progress.roadmapMastered[id] = !progress.roadmapMastered[id];
        saveProgress();
        renderSidebar();
        renderCourseView(course);
      };
    });
  }

  /* ==================== TAB 2: PROOFS & NUMERICALS ==================== */
  function renderWalkthroughsTab(course, root) {
    const items = (course.walkthroughs || []).filter(w => {
      if (ui.walkDiff !== "all" && w.difficulty !== ui.walkDiff) return false;
      if (ui.walkLec !== "all" && w.lectureId !== ui.walkLec) return false;
      return true;
    });

    const cardsHtml = items.length ? items.map(w => {
      const steps = w.steps || [];
      const revealed = ui.walkRevealed[w.id] ?? steps.length;
      const practiced = !!progress.walkthroughDone[w.id];

      const stepsHtml = steps.map((st, idx) => {
        if (idx < revealed) {
          return `
            <div class="step-item">
              <span class="step-node">${idx + 1}</span>
              <div class="step-label">${escHtml(st.label)}</div>
              <div class="prose-serif">${formatRichText(st.content)}</div>
            </div>
          `;
        }
        return `
          <div class="step-item hidden-step">
            <span class="step-node">${idx + 1}</span>
            <span>${escHtml(st.label)} — hidden for active recall</span>
            <button class="btn sm" data-reveal-one="${escHtml(w.id)}" data-target-count="${idx + 1}" type="button">Reveal step</button>
          </div>
        `;
      }).join("");

      return `
        <article class="walkthrough-card">
          <div class="item-top">
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:7px">
                <span class="badge ${escHtml(w.difficulty)}">${escHtml(w.difficulty)}</span>
                <span class="badge">${escHtml(w.kind || "walkthrough")}</span>
                ${w.source ? `<span class="badge mono">${escHtml(w.source)}</span>` : ""}
              </div>
              <h3 class="item-title">${formatRichText(w.title)}</h3>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${revealed > 0
                ? `<button class="btn sm" data-hide-steps="${escHtml(w.id)}" type="button">Hide steps (Test yourself)</button>`
                : `<button class="btn primary sm" data-reveal-next="${escHtml(w.id)}" type="button">Reveal Step 1</button>`}
              ${revealed > 0 && revealed < steps.length
                ? `<button class="btn primary sm" data-reveal-next="${escHtml(w.id)}" type="button">Next step (${revealed}/${steps.length})</button>`
                : ""}
              ${revealed < steps.length
                ? `<button class="btn sm" data-reveal-all="${escHtml(w.id)}" type="button">Show all</button>`
                : ""}
              <button class="btn sm ${practiced ? "success" : ""}" data-mark-walk="${escHtml(w.id)}" type="button">
                ${practiced ? "Practiced ✓" : "Mark practiced"}
              </button>
            </div>
          </div>

          <div class="statement-box prose-serif">
            <div class="statement-label">Theorem / Problem Statement</div>
            ${formatRichText(w.statement)}
          </div>

          ${(w.prerequisites && w.prerequisites.length) ? `
            <div class="muted-note" style="margin-bottom:8px">
              <strong>Prerequisites:</strong> ${w.prerequisites.map(p => formatRichText(p)).join("; ")}
            </div>
          ` : ""}

          <div class="proof-spine">${stepsHtml}</div>

          ${revealed >= steps.length ? `
            <div class="final-answer-box prose-serif">
              <strong style="font-family:var(--font-sans);font-size:12.5px;display:block;margin-bottom:4px">Final result</strong>
              ${formatRichText(w.finalAnswer)}
            </div>
            <div class="callout-row">
              ${(w.commonMistakes && w.commonMistakes.length) ? `
                <div class="callout trap">
                  <strong>Common mistakes</strong>
                  <ul style="margin:4px 0 0;padding-left:18px">${w.commonMistakes.map(m => `<li>${formatRichText(m)}</li>`).join("")}</ul>
                </div>
              ` : ""}
              ${w.markingTip ? `<div class="callout hook"><strong>Examiner marking tip</strong>${formatRichText(w.markingTip)}</div>` : ""}
            </div>
          ` : ""}
        </article>
      `;
    }).join("") : `<div class="panel"><p class="muted-note">No walkthroughs match the current filter.</p></div>`;

    root.innerHTML = `
      <div class="filter-bar">
        <select id="wLecSel" class="filter-select" aria-label="Filter by lecture">
          <option value="all">All Lectures</option>
          ${(course.lectures || []).map(l => `<option value="${escHtml(l.id)}" ${ui.walkLec === l.id ? "selected" : ""}>${escHtml(l.id.toUpperCase())} — ${escHtml(l.title)}</option>`).join("")}
        </select>
        <select id="wDiffSel" class="filter-select" aria-label="Filter by difficulty">
          <option value="all" ${ui.walkDiff === "all" ? "selected" : ""}>All Difficulties</option>
          <option value="easy" ${ui.walkDiff === "easy" ? "selected" : ""}>Easy</option>
          <option value="medium" ${ui.walkDiff === "medium" ? "selected" : ""}>Medium</option>
          <option value="hard" ${ui.walkDiff === "hard" ? "selected" : ""}>Hard</option>
        </select>
        <button id="hideAllWalkBtn" class="btn sm" type="button">Hide all steps</button>
        <button id="showAllWalkBtn" class="btn sm" type="button">Expand all steps</button>
        <span class="mono-num" style="margin-left:auto">${items.length} walkthroughs</span>
      </div>
      ${cardsHtml}
    `;

    document.getElementById("wLecSel").onchange = e => { ui.walkLec = e.target.value; renderWalkthroughsTab(course, root); renderMath(root); };
    document.getElementById("wDiffSel").onchange = e => { ui.walkDiff = e.target.value; renderWalkthroughsTab(course, root); renderMath(root); };
    document.getElementById("hideAllWalkBtn").onclick = () => {
      items.forEach(w => { ui.walkRevealed[w.id] = 0; });
      renderWalkthroughsTab(course, root); renderMath(root);
    };
    document.getElementById("showAllWalkBtn").onclick = () => {
      items.forEach(w => { ui.walkRevealed[w.id] = (w.steps || []).length; });
      renderWalkthroughsTab(course, root); renderMath(root);
    };
    root.querySelectorAll("[data-hide-steps]").forEach(b => {
      b.onclick = () => { ui.walkRevealed[b.dataset.hideSteps] = 0; renderWalkthroughsTab(course, root); renderMath(root); };
    });
    root.querySelectorAll("[data-reveal-next]").forEach(b => {
      b.onclick = () => {
        const id = b.dataset.revealNext;
        const w = (course.walkthroughs || []).find(x => x.id === id);
        const cur = ui.walkRevealed[id] ?? 0;
        ui.walkRevealed[id] = Math.min((w.steps || []).length, cur + 1);
        renderWalkthroughsTab(course, root); renderMath(root);
      };
    });
    root.querySelectorAll("[data-reveal-one]").forEach(b => {
      b.onclick = () => {
        ui.walkRevealed[b.dataset.revealOne] = Number(b.dataset.targetCount);
        renderWalkthroughsTab(course, root); renderMath(root);
      };
    });
    root.querySelectorAll("[data-reveal-all]").forEach(b => {
      b.onclick = () => {
        const id = b.dataset.revealAll;
        const w = (course.walkthroughs || []).find(x => x.id === id);
        ui.walkRevealed[id] = (w.steps || []).length;
        renderWalkthroughsTab(course, root); renderMath(root);
      };
    });
    root.querySelectorAll("[data-mark-walk]").forEach(b => {
      b.onclick = () => {
        const id = b.dataset.markWalk;
        progress.walkthroughDone[id] = !progress.walkthroughDone[id];
        saveProgress();
        renderSidebar();
        renderCourseView(course);
      };
    });
  }

  /* ==================== TAB 3: MCQ PRACTICE ==================== */
  function renderMcqsTab(course, root) {
    const allMcqs = course.mcqs || [];
    const filtered = allMcqs.filter(q => {
      if (ui.mcqOrigin !== "all" && q.origin !== ui.mcqOrigin) return false;
      if (ui.mcqDiff !== "all" && q.difficulty !== ui.mcqDiff) return false;
      if (ui.mcqLec !== "all" && q.lectureId !== ui.mcqLec) return false;
      if (ui.mcqMissedOnly) {
        const rec = progress.mcqAnswers[q.id];
        if (!rec || rec.correct) return false;
      }
      return true;
    });

    const answered = allMcqs.filter(q => progress.mcqAnswers[q.id]);
    const correct = answered.filter(q => progress.mcqAnswers[q.id].correct);
    const missedCount = answered.length - correct.length;
    const correctPct = allMcqs.length ? Math.round((correct.length / allMcqs.length) * 100) : 0;

    const listToRender = ui.mcqQuizMode
      ? ui.mcqQuizIds.map(id => allMcqs.find(q => q.id === id)).filter(Boolean)
      : filtered;

    const letters = ["A", "B", "C", "D", "E", "F"];

    const quizBanner = ui.mcqQuizMode ? `
      <div class="panel" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <strong>Shuffled Quiz Sprint (${listToRender.length} questions)</strong>
          <p class="muted-note" style="margin:2px 0 0">${ui.mcqQuizSubmitted
            ? `Score: ${listToRender.filter(q => ui.mcqQuizSelected[q.id] === q.answerIndex).length} / ${listToRender.length}`
            : `Answered ${Object.keys(ui.mcqQuizSelected).length} of ${listToRender.length}`}</p>
        </div>
        <div style="display:flex;gap:8px">
          ${!ui.mcqQuizSubmitted ? `<button id="submitQuizBtn" class="btn primary" type="button">Grade quiz</button>` : ""}
          <button id="exitQuizBtn" class="btn" type="button">Exit quiz mode</button>
        </div>
      </div>
    ` : "";

    const cardsHtml = listToRender.length ? listToRender.map((q, idx) => {
      const saved = ui.mcqQuizMode ? null : progress.mcqAnswers[q.id];
      const quizPick = ui.mcqQuizMode ? ui.mcqQuizSelected[q.id] : null;
      const isGraded = ui.mcqQuizMode ? ui.mcqQuizSubmitted : !!saved;
      const chosenIndex = ui.mcqQuizMode ? quizPick : (saved ? saved.selected : null);

      const optsHtml = (q.options || []).map((opt, oi) => {
        let cls = "mcq-option";
        if (isGraded) {
          if (oi === q.answerIndex) cls += " correct";
          else if (oi === chosenIndex && oi !== q.answerIndex) cls += " wrong";
        } else if (oi === chosenIndex) {
          cls += " selected";
        }
        return `
          <button class="${cls}" data-qid="${escHtml(q.id)}" data-oi="${oi}" type="button" ${isGraded && !ui.mcqQuizMode ? "disabled" : ""}>
            <span class="opt-letter">${letters[oi] || oi + 1}</span>
            <span>${formatRichText(opt)}</span>
          </button>
        `;
      }).join("");

      return `
        <article class="mcq-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <span class="badge mono">#${idx + 1}</span>
              <span class="badge ${escHtml(q.difficulty)}">${escHtml(q.difficulty)}</span>
              <span class="badge ${q.origin === "past" ? "past" : "predicted"}">${q.origin === "past" ? "Sheet / Bank" : "Exam-Style"}</span>
              ${q.source ? `<span class="badge mono">${escHtml(q.source)}</span>` : ""}
            </div>
            ${(!ui.mcqQuizMode && saved) ? `<button class="btn sm" data-clear-q="${escHtml(q.id)}" type="button">Retry</button>` : ""}
          </div>
          <div class="mcq-question">${formatRichText(q.question)}</div>
          <div class="mcq-options">${optsHtml}</div>
          ${isGraded ? `
            <div class="mcq-explanation">
              <strong>${chosenIndex === q.answerIndex ? "Correct" : `Correct answer: ${letters[q.answerIndex]}`}</strong> — ${formatRichText(q.explanation)}
            </div>
          ` : ""}
        </article>
      `;
    }).join("") : `<div class="panel"><p class="muted-note">No MCQs match this filter. ${ui.mcqMissedOnly ? "You have zero missed questions right now." : ""}</p></div>`;

    root.innerHTML = `
      <div class="filter-bar">
        <select id="qOriginSel" class="filter-select" aria-label="Filter by source">
          <option value="all" ${ui.mcqOrigin === "all" ? "selected" : ""}>All sources (${allMcqs.length})</option>
          <option value="past" ${ui.mcqOrigin === "past" ? "selected" : ""}>Real Sheets / Banks (${allMcqs.filter(q => q.origin === "past").length})</option>
          <option value="predicted" ${ui.mcqOrigin === "predicted" ? "selected" : ""}>Predicted from Lectures (${allMcqs.filter(q => q.origin === "predicted").length})</option>
        </select>
        <select id="qDiffSel" class="filter-select" aria-label="Filter by difficulty">
          <option value="all" ${ui.mcqDiff === "all" ? "selected" : ""}>All levels</option>
          <option value="easy" ${ui.mcqDiff === "easy" ? "selected" : ""}>Easy</option>
          <option value="medium" ${ui.mcqDiff === "medium" ? "selected" : ""}>Medium</option>
          <option value="hard" ${ui.mcqDiff === "hard" ? "selected" : ""}>Hard</option>
        </select>
        <select id="qLecSel" class="filter-select" aria-label="Filter by lecture">
          <option value="all">All Lectures</option>
          ${(course.lectures || []).map(l => `<option value="${escHtml(l.id)}" ${ui.mcqLec === l.id ? "selected" : ""}>${escHtml(l.id.toUpperCase())}</option>`).join("")}
        </select>
        <button id="toggleMissedBtn" class="btn sm ${ui.mcqMissedOnly ? "primary" : ""}" type="button">Missed only (${missedCount})</button>
        <button id="startSprintBtn" class="btn primary sm" type="button">15-Q Shuffled Sprint</button>
        <span class="mono-num" style="margin-left:auto">${answered.length ? `${Math.round((correct.length / answered.length) * 100)}% (${correct.length}/${answered.length})` : "0 attempted"}</span>
      </div>
      <div class="accuracy-strip" title="${correct.length} of ${allMcqs.length} MCQs answered correctly">
        <div class="accuracy-strip-fill" style="width:${correctPct}%"></div>
      </div>
      ${quizBanner}
      ${cardsHtml}
    `;

    document.getElementById("qOriginSel").onchange = e => { ui.mcqOrigin = e.target.value; ui.mcqQuizMode = false; renderMcqsTab(course, root); renderMath(root); };
    document.getElementById("qDiffSel").onchange = e => { ui.mcqDiff = e.target.value; ui.mcqQuizMode = false; renderMcqsTab(course, root); renderMath(root); };
    document.getElementById("qLecSel").onchange = e => { ui.mcqLec = e.target.value; ui.mcqQuizMode = false; renderMcqsTab(course, root); renderMath(root); };
    document.getElementById("toggleMissedBtn").onclick = () => { ui.mcqMissedOnly = !ui.mcqMissedOnly; ui.mcqQuizMode = false; renderMcqsTab(course, root); renderMath(root); };
    document.getElementById("startSprintBtn").onclick = () => {
      const pool = filtered.length ? filtered : allMcqs;
      const shuffled = pool.slice().sort(() => Math.random() - 0.5).slice(0, 15);
      ui.mcqQuizMode = true;
      ui.mcqQuizIds = shuffled.map(q => q.id);
      ui.mcqQuizSelected = {};
      ui.mcqQuizSubmitted = false;
      renderMcqsTab(course, root);
      renderMath(root);
    };

    const submitQuizBtn = document.getElementById("submitQuizBtn");
    if (submitQuizBtn) {
      submitQuizBtn.onclick = () => {
        ui.mcqQuizSubmitted = true;
        listToRender.forEach(q => {
          if (ui.mcqQuizSelected[q.id] !== undefined) {
            const sel = ui.mcqQuizSelected[q.id];
            progress.mcqAnswers[q.id] = { selected: sel, correct: sel === q.answerIndex };
          }
        });
        saveProgress();
        renderSidebar();
        renderCourseView(course);
      };
    }
    const exitQuizBtn = document.getElementById("exitQuizBtn");
    if (exitQuizBtn) {
      exitQuizBtn.onclick = () => { ui.mcqQuizMode = false; renderMcqsTab(course, root); renderMath(root); };
    }

    root.querySelectorAll(".mcq-option").forEach(btn => {
      btn.onclick = () => {
        const qid = btn.dataset.qid;
        const oi = Number(btn.dataset.oi);
        const q = allMcqs.find(x => x.id === qid);
        if (!q) return;
        if (ui.mcqQuizMode) {
          if (ui.mcqQuizSubmitted) return;
          ui.mcqQuizSelected[qid] = oi;
          renderMcqsTab(course, root);
          renderMath(root);
        } else {
          progress.mcqAnswers[qid] = { selected: oi, correct: oi === q.answerIndex };
          saveProgress();
          renderSidebar();
          renderMcqsTab(course, root);
          renderMath(root);
        }
      };
    });

    root.querySelectorAll("[data-clear-q]").forEach(btn => {
      btn.onclick = () => {
        delete progress.mcqAnswers[btn.dataset.clearQ];
        saveProgress();
        renderSidebar();
        renderMcqsTab(course, root);
        renderMath(root);
      };
    });
  }

  /* ==================== TAB 4: WRITTEN & PROOFS DRILL ==================== */
  function renderWrittenTab(course, root) {
    const allWr = course.written || [];
    const types = Array.from(new Set(allWr.map(w => w.type).filter(Boolean)));
    const filtered = allWr.filter(w => {
      if (ui.writtenDiff !== "all" && w.difficulty !== ui.writtenDiff) return false;
      if (ui.writtenType !== "all" && w.type !== ui.writtenType) return false;
      if (ui.writtenLec !== "all" && w.lectureId !== ui.writtenLec) return false;
      return true;
    });

    const cardsHtml = filtered.length ? filtered.map((w, idx) => {
      const revealed = !!ui.writtenRevealed[w.id];
      const draft = progress.writtenDrafts[w.id] || "";
      const grade = progress.writtenGrades[w.id] || "";
      return `
        <article class="walkthrough-card">
          <div class="item-top">
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <span class="badge mono">Q${idx + 1}</span>
              <span class="badge ${escHtml(w.difficulty)}">${escHtml(w.difficulty)}</span>
              <span class="badge">${escHtml(w.type || "written")}</span>
              <span class="badge brass">${w.marks || 5} marks</span>
              ${w.source ? `<span class="badge mono">${escHtml(w.source)}</span>` : ""}
            </div>
            ${grade ? `<span class="badge ${grade === "full" ? "easy" : grade === "partial" ? "medium" : "hard"}">${grade === "full" ? "Full marks" : grade === "partial" ? "Partial" : "Needs review"}</span>` : ""}
          </div>
          <div class="mcq-question">${formatRichText(w.question)}</div>
          <textarea class="scratchpad" data-draft-id="${escHtml(w.id)}" placeholder="Draft your proof outline, steps, or written answer before checking the model answer...">${escHtml(draft)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn primary sm" data-toggle-model="${escHtml(w.id)}" type="button">
              ${revealed ? "Hide model answer" : "Reveal model answer & rubric"}
            </button>
          </div>
          ${revealed ? `
            <div class="model-answer-box">
              <strong style="display:block;font-size:12.5px;margin-bottom:6px">Model answer</strong>
              <div class="prose-serif">${formatRichText(w.modelAnswer)}</div>
              ${(w.rubric && w.rubric.length) ? `
                <strong style="display:block;margin-top:14px;font-size:12.5px">Marking rubric</strong>
                <ul class="rubric-list">${w.rubric.map(r => `<li>${formatRichText(r)}</li>`).join("")}</ul>
              ` : ""}
              ${w.commonTrap ? `<div class="callout trap" style="margin-top:12px"><strong>Common trap</strong>${formatRichText(w.commonTrap)}</div>` : ""}
              <div class="self-grade-bar">
                <span class="muted-note" style="margin:0">Self-grade:</span>
                <button class="grade-pill ${grade === "full" ? "active-full" : ""}" data-grade-id="${escHtml(w.id)}" data-grade="full" type="button">Got full marks</button>
                <button class="grade-pill ${grade === "partial" ? "active-partial" : ""}" data-grade-id="${escHtml(w.id)}" data-grade="partial" type="button">Partial credit</button>
                <button class="grade-pill ${grade === "missed" ? "active-missed" : ""}" data-grade-id="${escHtml(w.id)}" data-grade="missed" type="button">Missed — review again</button>
              </div>
            </div>
          ` : ""}
        </article>
      `;
    }).join("") : `<div class="panel"><p class="muted-note">No written questions match this filter.</p></div>`;

    root.innerHTML = `
      <div class="filter-bar">
        <select id="wrDiffSel" class="filter-select">
          <option value="all" ${ui.writtenDiff === "all" ? "selected" : ""}>All difficulties</option>
          <option value="easy" ${ui.writtenDiff === "easy" ? "selected" : ""}>Easy</option>
          <option value="medium" ${ui.writtenDiff === "medium" ? "selected" : ""}>Medium</option>
          <option value="hard" ${ui.writtenDiff === "hard" ? "selected" : ""}>Hard</option>
        </select>
        <select id="wrTypeSel" class="filter-select">
          <option value="all" ${ui.writtenType === "all" ? "selected" : ""}>All types</option>
          ${types.map(t => `<option value="${escHtml(t)}" ${ui.writtenType === t ? "selected" : ""}>${escHtml(t)}</option>`).join("")}
        </select>
        <select id="wrLecSel" class="filter-select">
          <option value="all">All Lectures</option>
          ${(course.lectures || []).map(l => `<option value="${escHtml(l.id)}" ${ui.writtenLec === l.id ? "selected" : ""}>${escHtml(l.id.toUpperCase())}</option>`).join("")}
        </select>
        <span class="mono-num" style="margin-left:auto">${filtered.length} questions</span>
      </div>
      ${cardsHtml}
    `;

    document.getElementById("wrDiffSel").onchange = e => { ui.writtenDiff = e.target.value; renderWrittenTab(course, root); renderMath(root); };
    document.getElementById("wrTypeSel").onchange = e => { ui.writtenType = e.target.value; renderWrittenTab(course, root); renderMath(root); };
    document.getElementById("wrLecSel").onchange = e => { ui.writtenLec = e.target.value; renderWrittenTab(course, root); renderMath(root); };

    root.querySelectorAll("[data-draft-id]").forEach(ta => {
      ta.oninput = () => {
        progress.writtenDrafts[ta.dataset.draftId] = ta.value;
        saveProgress();
      };
    });
    root.querySelectorAll("[data-toggle-model]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.toggleModel;
        ui.writtenRevealed[id] = !ui.writtenRevealed[id];
        renderWrittenTab(course, root);
        renderMath(root);
      };
    });
    root.querySelectorAll("[data-grade-id]").forEach(btn => {
      btn.onclick = () => {
        progress.writtenGrades[btn.dataset.gradeId] = btn.dataset.grade;
        saveProgress();
        renderSidebar();
        renderCourseView(course);
      };
    });
  }

  /* ==================== TAB 5: 3D FLASHCARDS ==================== */
  function getActiveFlashDeck(course) {
    const cards = (course.flashcards || []).filter(f => {
      if (ui.flashDiff !== "all" && f.difficulty !== ui.flashDiff) return false;
      if (ui.flashLec !== "all" && f.lectureId !== ui.flashLec) return false;
      if (ui.flashReviewOnly && progress.flashcardStatus[f.id] === "mastered") return false;
      return true;
    });
    if (ui.flashDeckOrder) {
      const byId = {};
      cards.forEach(c => { byId[c.id] = c; });
      const ordered = ui.flashDeckOrder.map(id => byId[id]).filter(Boolean);
      const missing = cards.filter(c => !ui.flashDeckOrder.includes(c.id));
      return ordered.concat(missing);
    }
    return cards;
  }

  function renderFlashcardsTab(course, root) {
    const deck = getActiveFlashDeck(course);
    if (ui.flashIndex >= deck.length) ui.flashIndex = Math.max(0, deck.length - 1);
    const card = deck[ui.flashIndex];
    const totalCards = (course.flashcards || []).length;
    const masteredCount = (course.flashcards || []).filter(f => progress.flashcardStatus[f.id] === "mastered").length;
    const deckPct = deck.length ? Math.round(((ui.flashIndex + 1) / deck.length) * 100) : 0;

    root.innerHTML = `
      <div class="filter-bar">
        <select id="fDiffSel" class="filter-select">
          <option value="all" ${ui.flashDiff === "all" ? "selected" : ""}>All difficulties</option>
          <option value="easy" ${ui.flashDiff === "easy" ? "selected" : ""}>Easy</option>
          <option value="medium" ${ui.flashDiff === "medium" ? "selected" : ""}>Medium</option>
          <option value="hard" ${ui.flashDiff === "hard" ? "selected" : ""}>Hard</option>
        </select>
        <select id="fLecSel" class="filter-select">
          <option value="all">All Lectures</option>
          ${(course.lectures || []).map(l => `<option value="${escHtml(l.id)}" ${ui.flashLec === l.id ? "selected" : ""}>${escHtml(l.id.toUpperCase())}</option>`).join("")}
        </select>
        <button id="fReviewBtn" class="btn sm ${ui.flashReviewOnly ? "primary" : ""}" type="button">Unmastered only</button>
        <button id="fShuffleBtn" class="btn sm" type="button">Shuffle deck</button>
        <span class="mono-num" style="margin-left:auto">Mastered: ${masteredCount}/${totalCards}</span>
      </div>

      ${card ? `
        <div class="flashcard-stage">
          <div class="flashcard-progress-bar">
            <div class="flashcard-progress-fill" style="width:${deckPct}%"></div>
          </div>

          <div id="flashcardScene" class="flashcard-scene" tabindex="0" role="button" aria-label="Flip flashcard">
            <div id="flashcardCard" class="flashcard-card ${ui.flashFlipped ? "is-flipped" : ""}">
              <div class="flashcard-face front">
                <div class="flashcard-face-label">
                  <span>Prompt — Card ${ui.flashIndex + 1} of ${deck.length}</span>
                  <span style="display:flex;gap:6px">
                    <span class="badge ${escHtml(card.difficulty)}">${escHtml(card.difficulty)}</span>
                    <span class="badge mono">${escHtml((card.lectureId || "").toUpperCase())}</span>
                    ${progress.flashcardStatus[card.id] ? `<span class="badge">${escHtml(progress.flashcardStatus[card.id])}</span>` : ""}
                  </span>
                </div>
                <div class="flashcard-body">${formatRichText(card.front)}</div>
                <div class="flashcard-face-label">
                  <span>${card.hint ? `Hint: ${formatRichText(card.hint)}` : ""}</span>
                  <span>Click card or press <kbd class="shortcut-hint">Space</kbd> to flip</span>
                </div>
              </div>

              <div class="flashcard-face back">
                <div class="flashcard-face-label">
                  <span>Answer — Card ${ui.flashIndex + 1} of ${deck.length}</span>
                  <span style="display:flex;gap:6px">
                    <span class="badge ${escHtml(card.difficulty)}">${escHtml(card.difficulty)}</span>
                    <span class="badge mono">${escHtml((card.lectureId || "").toUpperCase())}</span>
                  </span>
                </div>
                <div class="flashcard-body">${formatRichText(card.back)}</div>
                <div class="flashcard-face-label">
                  <span>${card.hint ? `Key: ${formatRichText(card.hint)}` : ""}</span>
                  <span>Rate below or click to flip back</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flashcard-controls">
            <div style="display:flex;gap:6px">
              <button id="fPrevBtn" class="btn" type="button" ${ui.flashIndex === 0 ? "disabled" : ""}>Previous</button>
              <button id="fFlipBtn" class="btn" type="button">Flip card</button>
              <button id="fNextBtn" class="btn" type="button" ${ui.flashIndex >= deck.length - 1 ? "disabled" : ""}>Next</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="btn sm" data-fstatus="again" type="button"><span class="shortcut-hint">1</span>Again</button>
              <button class="btn sm" data-fstatus="good" type="button"><span class="shortcut-hint">2</span>Good</button>
              <button class="btn success sm" data-fstatus="mastered" type="button"><span class="shortcut-hint">3</span>Mastered</button>
            </div>
          </div>
        </div>
      ` : `<div class="panel"><p class="muted-note">All cards in this filter are mastered. Turn off "Unmastered only" to review again.</p></div>`}
    `;

    document.getElementById("fDiffSel").onchange = e => { ui.flashDiff = e.target.value; ui.flashIndex = 0; ui.flashFlipped = false; renderFlashcardsTab(course, root); renderMath(root); };
    document.getElementById("fLecSel").onchange = e => { ui.flashLec = e.target.value; ui.flashIndex = 0; ui.flashFlipped = false; renderFlashcardsTab(course, root); renderMath(root); };
    document.getElementById("fReviewBtn").onclick = () => { ui.flashReviewOnly = !ui.flashReviewOnly; ui.flashIndex = 0; ui.flashFlipped = false; renderFlashcardsTab(course, root); renderMath(root); };
    document.getElementById("fShuffleBtn").onclick = () => {
      ui.flashDeckOrder = deck.map(c => c.id).sort(() => Math.random() - 0.5);
      ui.flashIndex = 0;
      ui.flashFlipped = false;
      renderFlashcardsTab(course, root);
      renderMath(root);
      showToast("Flashcard deck shuffled");
    };

    if (card) {
      const toggleFlip = () => {
        ui.flashFlipped = !ui.flashFlipped;
        const cardEl = document.getElementById("flashcardCard");
        if (cardEl) cardEl.classList.toggle("is-flipped", ui.flashFlipped);
      };
      document.getElementById("flashcardScene").onclick = toggleFlip;
      document.getElementById("fFlipBtn").onclick = toggleFlip;
      document.getElementById("fPrevBtn").onclick = () => { if (ui.flashIndex > 0) { ui.flashIndex--; ui.flashFlipped = false; renderFlashcardsTab(course, root); renderMath(root); } };
      document.getElementById("fNextBtn").onclick = () => { if (ui.flashIndex < deck.length - 1) { ui.flashIndex++; ui.flashFlipped = false; renderFlashcardsTab(course, root); renderMath(root); } };
      root.querySelectorAll("[data-fstatus]").forEach(btn => {
        btn.onclick = () => {
          progress.flashcardStatus[card.id] = btn.dataset.fstatus;
          saveProgress();
          renderSidebar();
          if (ui.flashIndex < deck.length - 1) ui.flashIndex++;
          ui.flashFlipped = false;
          renderFlashcardsTab(course, root);
          renderMath(root);
        };
      });
    }
  }

  /* ==================== TAB 6: TIMED MOCK EXAM ==================== */
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderMockTab(course, root) {
    const mock = course.mockExam;
    if (!mock) {
      root.innerHTML = `<div class="panel"><p class="muted-note">No mock exam configured for this course.</p></div>`;
      return;
    }

    const active = ui.mockActive && ui.mockActive.courseId === course.id ? ui.mockActive : null;
    const history = progress.mockHistory[course.id] || [];

    if (!active) {
      const totalMcqs = mock.sections.reduce((a, s) => a + (s.mcqIds || []).length, 0);
      const totalWr = mock.sections.reduce((a, s) => a + (s.writtenIds || []).length, 0);
      root.innerHTML = `
        <div class="panel">
          <h3 class="section-title" style="margin-bottom:8px">${escHtml(mock.title)}</h3>
          <p class="course-masthead-overview" style="margin-bottom:16px">${escHtml(mock.instructions)}</p>
          <div class="meta-badges" style="margin-bottom:18px">
            <span class="badge brass">${mock.durationMinutes} minutes</span>
            <span class="badge mono">${mock.totalMarks} total marks</span>
            <span class="badge">${totalMcqs} MCQs + ${totalWr} Written / Proof questions</span>
          </div>
          <div class="table-wrap" style="margin-bottom:20px">
            <table class="comp-table">
              <thead><tr><th>Section</th><th>Difficulty</th><th>Questions</th><th>Marks</th></tr></thead>
              <tbody>
                ${mock.sections.map(s => `
                  <tr>
                    <td><strong>${escHtml(s.name)}</strong></td>
                    <td><span class="badge ${escHtml(s.difficulty)}">${escHtml(s.difficulty)}</span></td>
                    <td>${(s.mcqIds || []).length} MCQs, ${(s.writtenIds || []).length} Written</td>
                    <td class="mono-num">${s.marks}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <button id="startMockBtn" class="btn primary" type="button">Start timed mock exam</button>
        </div>

        ${history.length ? `
          <div class="panel">
            <h3 class="section-title" style="font-size:19px;margin-bottom:10px">Previous attempts</h3>
            <table class="data-table">
              <thead><tr><th>Date</th><th>MCQs</th><th>Total Score</th></tr></thead>
              <tbody>
                ${history.slice().reverse().map(h => `
                  <tr>
                    <td class="mono-num">${escHtml(h.date)}</td>
                    <td class="mono-num">${h.mcqCorrect}/${h.mcqTotal}</td>
                    <td class="mono-num"><strong>${h.score} / ${h.totalMarks}</strong> (${Math.round((h.score / h.totalMarks) * 100)}%)</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : ""}
      `;

      document.getElementById("startMockBtn").onclick = () => {
        ui.mockActive = {
          courseId: course.id,
          secondsLeft: mock.durationMinutes * 60,
          running: true,
          intervalId: null,
          mcqAnswers: {},
          writtenDrafts: {},
          writtenScores: {},
          submitted: false
        };
        startMockTimer(course);
        renderMockTab(course, root);
        renderMath(root);
      };
      return;
    }

    const mcqById = {};
    (course.mcqs || []).forEach(q => { mcqById[q.id] = q; });
    const wrById = {};
    (course.written || []).forEach(w => { wrById[w.id] = w; });
    const letters = ["A", "B", "C", "D", "E", "F"];

    const allMockMcqs = mock.sections.flatMap(s => (s.mcqIds || []).map(id => mcqById[id]).filter(Boolean));
    const allMockWr = mock.sections.flatMap(s => (s.writtenIds || []).map(id => wrById[id]).filter(Boolean));

    const wrMaxMarks = allMockWr.reduce((a, w) => a + (w.marks || 5), 0);
    const mcqTotalMarks = Math.max(0, mock.totalMarks - wrMaxMarks);
    const marksPerMcq = allMockMcqs.length ? (mcqTotalMarks / allMockMcqs.length) : 0;
    const mcqCorrectCount = allMockMcqs.filter(q => active.mcqAnswers[q.id] === q.answerIndex).length;
    const mcqEarned = Math.round(mcqCorrectCount * marksPerMcq * 10) / 10;
    const wrEarned = allMockWr.reduce((a, w) => a + (Number(active.writtenScores[w.id]) || 0), 0);
    const totalEarned = Math.round((mcqEarned + wrEarned) * 10) / 10;

    let qCounter = 0;
    const sectionsHtml = mock.sections.map(sec => {
      const mItems = (sec.mcqIds || []).map(id => mcqById[id]).filter(Boolean);
      const wItems = (sec.writtenIds || []).map(id => wrById[id]).filter(Boolean);

      const mHtml = mItems.map(q => {
        qCounter++;
        const chosen = active.mcqAnswers[q.id];
        return `
          <div class="mcq-card">
            <div class="mcq-question"><span class="mono-num">Q${qCounter}.</span> ${formatRichText(q.question)}</div>
            <div class="mcq-options">
              ${(q.options || []).map((opt, oi) => {
                let cls = "mcq-option";
                if (active.submitted) {
                  if (oi === q.answerIndex) cls += " correct";
                  else if (oi === chosen && oi !== q.answerIndex) cls += " wrong";
                } else if (oi === chosen) {
                  cls += " selected";
                }
                return `
                  <button class="${cls}" data-mock-q="${escHtml(q.id)}" data-oi="${oi}" type="button" ${active.submitted ? "disabled" : ""}>
                    <span class="opt-letter">${letters[oi]}</span>
                    <span>${formatRichText(opt)}</span>
                  </button>
                `;
              }).join("")}
            </div>
            ${active.submitted ? `<div class="mcq-explanation"><strong>Explanation:</strong> ${formatRichText(q.explanation)}</div>` : ""}
          </div>
        `;
      }).join("");

      const wHtml = wItems.map(w => {
        qCounter++;
        const maxM = w.marks || 5;
        const selfVal = active.writtenScores[w.id] ?? 0;
        return `
          <div class="walkthrough-card">
            <div class="item-top">
              <strong>Q${qCounter}. (${maxM} marks — ${escHtml(w.type || "written")})</strong>
              <span class="badge ${escHtml(w.difficulty)}">${escHtml(w.difficulty)}</span>
            </div>
            <div class="prose-serif" style="margin-bottom:8px">${formatRichText(w.question)}</div>
            <textarea class="scratchpad" data-mock-draft="${escHtml(w.id)}" ${active.submitted ? "readonly" : ""} placeholder="Write your answer / proof steps here...">${escHtml(active.writtenDrafts[w.id] || "")}</textarea>
            ${active.submitted ? `
              <div class="model-answer-box">
                <strong style="font-size:12.5px">Model Answer</strong>
                <div class="prose-serif" style="margin-top:4px">${formatRichText(w.modelAnswer)}</div>
                ${(w.rubric && w.rubric.length) ? `<ul class="rubric-list">${w.rubric.map(r => `<li>${formatRichText(r)}</li>`).join("")}</ul>` : ""}
                <div class="self-grade-bar">
                  <label class="muted-note" style="margin:0">Self-score (0 to ${maxM}):
                    <input type="number" min="0" max="${maxM}" step="0.5" value="${selfVal}" data-mock-wscore="${escHtml(w.id)}" class="filter-select" style="width:82px;margin-left:6px" />
                  </label>
                </div>
              </div>
            ` : ""}
          </div>
        `;
      }).join("");

      return `
        <div class="exam-section-heading">
          <h3>${escHtml(sec.name)}</h3>
          <span class="badge brass">${sec.marks} marks</span>
        </div>
        ${mHtml}
        ${wHtml}
      `;
    }).join("");

    root.innerHTML = `
      <div class="exam-sticky-bar">
        <div>
          <strong>${escHtml(mock.title)}</strong>
          <div class="muted-note" style="margin:2px 0 0;font-size:12.5px">
            ${active.submitted
              ? `MCQs: ${mcqCorrectCount}/${allMockMcqs.length} (${mcqEarned} pts) + Written: ${wrEarned} pts = <strong>${totalEarned} / ${mock.totalMarks}</strong>`
              : `MCQs answered: ${Object.keys(active.mcqAnswers).length}/${allMockMcqs.length}`}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span id="mockTimerDisplay" class="timer-readout ${active.secondsLeft < 300 ? "low" : ""}">${formatTime(active.secondsLeft)}</span>
          ${!active.submitted ? `
            <button id="pauseMockBtn" class="btn sm" type="button">${active.running ? "Pause" : "Resume"}</button>
            <button id="finishMockBtn" class="btn primary sm" type="button">Finish &amp; grade</button>
          ` : `
            <button id="saveMockResultBtn" class="btn success sm" type="button">Save final score</button>
            <button id="closeMockBtn" class="btn sm" type="button">Close exam</button>
          `}
        </div>
      </div>
      ${sectionsHtml}
    `;

    root.querySelectorAll("[data-mock-q]").forEach(btn => {
      btn.onclick = () => {
        if (active.submitted) return;
        active.mcqAnswers[btn.dataset.mockQ] = Number(btn.dataset.oi);
        renderMockTab(course, root);
        renderMath(root);
      };
    });
    root.querySelectorAll("[data-mock-draft]").forEach(ta => {
      ta.oninput = () => { active.writtenDrafts[ta.dataset.mockDraft] = ta.value; };
    });
    root.querySelectorAll("[data-mock-wscore]").forEach(inp => {
      inp.onchange = () => {
        const max = Number(inp.max);
        let val = Number(inp.value);
        if (isNaN(val) || val < 0) val = 0;
        if (val > max) val = max;
        active.writtenScores[inp.dataset.mockWscore] = val;
        renderMockTab(course, root);
        renderMath(root);
      };
    });

    const pauseBtn = document.getElementById("pauseMockBtn");
    if (pauseBtn) {
      pauseBtn.onclick = () => {
        if (active.running) {
          clearInterval(active.intervalId);
          active.running = false;
        } else {
          active.running = true;
          startMockTimer(course);
        }
        renderMockTab(course, root);
        renderMath(root);
      };
    }

    const finishBtn = document.getElementById("finishMockBtn");
    if (finishBtn) {
      finishBtn.onclick = () => {
        clearInterval(active.intervalId);
        active.running = false;
        active.submitted = true;
        allMockMcqs.forEach(q => {
          if (active.mcqAnswers[q.id] !== undefined) {
            progress.mcqAnswers[q.id] = { selected: active.mcqAnswers[q.id], correct: active.mcqAnswers[q.id] === q.answerIndex };
          }
        });
        saveProgress();
        renderSidebar();
        renderMockTab(course, root);
        renderMath(root);
        showToast("MCQs graded. Self-score your written answers and save your final score.");
      };
    }

    const saveBtn = document.getElementById("saveMockResultBtn");
    if (saveBtn) {
      saveBtn.onclick = () => {
        progress.mockHistory[course.id] = progress.mockHistory[course.id] || [];
        progress.mockHistory[course.id].push({
          date: new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
          score: totalEarned,
          totalMarks: mock.totalMarks,
          mcqCorrect: mcqCorrectCount,
          mcqTotal: allMockMcqs.length
        });
        saveProgress();
        ui.mockActive = null;
        renderSidebar();
        renderMockTab(course, root);
        showToast(`Saved mock score: ${totalEarned}/${mock.totalMarks}`);
      };
    }

    const closeBtn = document.getElementById("closeMockBtn");
    if (closeBtn) {
      closeBtn.onclick = () => {
        ui.mockActive = null;
        renderMockTab(course, root);
      };
    }
  }

  function startMockTimer(course) {
    if (!ui.mockActive) return;
    clearInterval(ui.mockActive.intervalId);
    ui.mockActive.intervalId = setInterval(() => {
      if (!ui.mockActive || !ui.mockActive.running) return;
      ui.mockActive.secondsLeft = Math.max(0, ui.mockActive.secondsLeft - 1);
      const el = document.getElementById("mockTimerDisplay");
      if (el) {
        el.textContent = formatTime(ui.mockActive.secondsLeft);
        el.classList.toggle("low", ui.mockActive.secondsLeft < 300);
      }
      if (ui.mockActive.secondsLeft === 0) {
        clearInterval(ui.mockActive.intervalId);
        ui.mockActive.running = false;
        showToast("Time is up. Click Finish & grade to review your exam.");
      }
    }, 1000);
  }

  /* ==================== GLOBAL SEARCH ==================== */
  function openSearch() {
    const modal = document.getElementById("searchModal");
    const inp = document.getElementById("globalSearchInput");
    document.body.classList.add("modal-open");
    modal.hidden = false;
    inp.value = "";
    document.getElementById("globalSearchResults").innerHTML =
      `<p class="muted-note">Type at least 2 characters to search lecture notes, cheatsheets, PDFs, roadmaps, proofs/walkthroughs, MCQs, written questions, and flashcards across all 6 courses.</p>`;
    setTimeout(() => inp.focus(), 20);
  }

  function closeSearch() {
    document.body.classList.remove("modal-open");
    document.getElementById("searchModal").hidden = true;
  }

  function runGlobalSearch(raw) {
    const q = raw.trim().toLowerCase();
    const out = document.getElementById("globalSearchResults");
    if (q.length < 2) {
      out.innerHTML = `<p class="muted-note">Keep typing (2+ characters)…</p>`;
      return;
    }

    const hits = [];
    getCoursesList().forEach(c => {
      const lib = getLibrary(c.id);
      if (lib) {
        (lib.lectureNotes || []).concat(lib.extraNotes || []).forEach(n => {
          const hay = `${n.noteName} ${n.subtitle || ""} ${n.markdown || ""}`.toLowerCase();
          if (hay.includes(q)) hits.push({ course: c, tab: "library", opts: { libSubTab: "lectures", libSelectedId: n.id }, kind: "Lecture Note", title: `${n.noteName}${n.subtitle ? ` — ${n.subtitle}` : ""}`, sub: n.pdfName || "note" });
        });
        (lib.sectionNotes || []).forEach(sn => {
          const hay = `${sn.noteName} ${sn.title || ""} ${sn.markdown || ""}`.toLowerCase();
          if (hay.includes(q)) hits.push({ course: c, tab: "library", opts: { libSubTab: "sections", libSelectedId: sn.id }, kind: "Section / Lab", title: sn.noteName, sub: sn.pdfName || "section" });
        });
        (lib.cheatsheets || []).forEach(cs => {
          const hay = `${cs.noteName} ${cs.subtitle || ""} ${cs.markdown || ""}`.toLowerCase();
          if (hay.includes(q)) hits.push({ course: c, tab: "library", opts: { libSubTab: "cheatsheets", libSelectedId: cs.id }, kind: "Cheatsheet", title: `${cs.noteName}${cs.subtitle ? ` — ${cs.subtitle}` : ""}`, sub: "cram" });
        });
        (lib.pdfs || []).forEach(p => {
          if (p.name.toLowerCase().includes(q)) hits.push({ course: c, tab: "library", opts: { libSubTab: "pdfs", libActivePdfHref: p.href, libActivePdfName: p.name }, kind: "Source PDF", title: p.name, sub: p.category });
        });
      }
      (c.roadmap || []).forEach(r => {
        const hay = `${r.title} ${(r.keyPoints || []).join(" ")} ${r.examTrap || ""}`.toLowerCase();
        if (hay.includes(q)) hits.push({ course: c, tab: "roadmap", kind: "Roadmap", title: r.title, sub: r.difficulty });
      });
      (c.walkthroughs || []).forEach(w => {
        const hay = `${w.title} ${w.statement} ${w.finalAnswer || ""}`.toLowerCase();
        if (hay.includes(q)) hits.push({ course: c, tab: "walkthroughs", kind: "Walkthrough", title: w.title, sub: w.kind });
      });
      (c.mcqs || []).forEach(m => {
        const hay = `${m.question} ${(m.options || []).join(" ")} ${m.explanation || ""}`.toLowerCase();
        if (hay.includes(q)) hits.push({ course: c, tab: "mcqs", kind: "MCQ", title: safeSnippet(m.question, 120), sub: m.origin });
      });
      (c.written || []).forEach(w => {
        const hay = `${w.question} ${w.modelAnswer || ""}`.toLowerCase();
        if (hay.includes(q)) hits.push({ course: c, tab: "written", kind: "Written", title: safeSnippet(w.question, 120), sub: w.type });
      });
      (c.flashcards || []).forEach(f => {
        const hay = `${f.front} ${f.back}`.toLowerCase();
        if (hay.includes(q)) hits.push({ course: c, tab: "flashcards", kind: "Flashcard", title: safeSnippet(f.front, 120), sub: f.difficulty });
      });
    });

    const sliced = hits.slice(0, 30);
    if (!sliced.length) {
      out.innerHTML = `<p class="muted-note">No matches found for "${escHtml(raw)}".</p>`;
      return;
    }

    out.innerHTML = sliced.map((h, i) => `
      <button class="search-hit" data-hit="${i}" type="button">
        <div style="display:flex;gap:6px;align-items:center;margin-bottom:5px;flex-wrap:wrap">
          <span class="ribbon-swatch" style="background:${escHtml(h.course.accent)}"></span>
          <strong style="font-size:12px">${escHtml(h.course.name)}</strong>
          <span class="badge">${escHtml(h.kind)}</span>
          <span class="badge mono">${escHtml(h.sub || "")}</span>
        </div>
        <div style="font-size:13.5px">${formatRichText(h.title)}</div>
      </button>
    `).join("");

    renderMath(out);

    out.querySelectorAll("[data-hit]").forEach(btn => {
      btn.onclick = () => {
        const h = sliced[Number(btn.dataset.hit)];
        closeSearch();
        navigate(h.course.id, h.tab, h.opts);
      };
    });
  }

  /* ==================== MOBILE MENU & EVENTS ==================== */
  function closeMobileMenu() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").hidden = true;
    document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
  }

  function renderCurrentView() {
    if (currentRoute === "dashboard") {
      renderDashboard();
    } else if (currentRoute === "archive") {
      renderArchiveView();
    } else if (currentRoute === "gpa") {
      renderGpaCalculatorView();
    } else {
      const course = getCourse(currentRoute);
      if (course) renderCourseView(course);
      else renderDashboard();
    }
  }

  /* ==================== CUSTOMIZABLE PRIVACY-SAFE GPA CALCULATOR ==================== */
  const DEFAULT_GPA_SCALE = [
    { letter: "A+", min: 96, pts: 4.0, cls: "easy" },
    { letter: "A",  min: 92, pts: 3.7, cls: "easy" },
    { letter: "A-", min: 88, pts: 3.4, cls: "easy" },
    { letter: "B+", min: 84, pts: 3.2, cls: "past" },
    { letter: "B",  min: 80, pts: 3.0, cls: "past" },
    { letter: "B-", min: 76, pts: 2.8, cls: "past" },
    { letter: "C+", min: 72, pts: 2.6, cls: "medium" },
    { letter: "C",  min: 68, pts: 2.4, cls: "medium" },
    { letter: "C-", min: 64, pts: 2.2, cls: "medium" },
    { letter: "D+", min: 60, pts: 2.0, cls: "medium" },
    { letter: "D",  min: 55, pts: 1.5, cls: "medium" },
    { letter: "D-", min: 50, pts: 1.0, cls: "medium" },
    { letter: "F",  min: 0,  pts: 0.0, cls: "hard" }
  ];

  function ensureCustomGpa() {
    if (!progress.customGpa || typeof progress.customGpa !== "object") {
      progress.customGpa = structuredClone(defaultState.customGpa);
    }
    if (!Array.isArray(progress.customGpa.courses)) {
      progress.customGpa.courses = [];
    }
    return progress.customGpa;
  }

  function renderGpaCalculatorView() {
    const vc = document.getElementById("viewContainer");
    const cfg = ensureCustomGpa();
    const scale = (Array.isArray(cfg.scale) && cfg.scale.length)
      ? [...cfg.scale].sort((a, b) => b.min - a.min)
      : DEFAULT_GPA_SCALE;
    const maxGpa = Number(cfg.maxGpa) > 0 ? Number(cfg.maxGpa) : 4.0;
    const minFinalPass = Number(cfg.minFinalPass) >= 0 ? Number(cfg.minFinalPass) : 15;
    const oldCredits = Math.max(0, Number(cfg.oldCredits) || 0);
    const oldCgpa = Math.max(0, Math.min(maxGpa, Number(cfg.oldCgpa) || 0));
    const degreeCredits = Math.max(1, Number(cfg.degreeCredits) || 134);

    const resolveBand = (pct, finalScore, finalMax) => {
      if (minFinalPass > 0 && finalMax >= minFinalPass && finalScore < minFinalPass) {
        return { letter: `F (<${minFinalPass})`, pts: 0, cls: "hard" };
      }
      for (const b of scale) {
        if (pct >= Number(b.min)) return { letter: b.letter, pts: Number(b.pts), cls: b.cls || "medium" };
      }
      return { letter: "F", pts: 0, cls: "hard" };
    };

    const standingFor = gpa => {
      const ratio = gpa / maxGpa;
      if (ratio >= 0.875) return "Excellent";
      if (ratio >= 0.75) return "Very Good";
      if (ratio >= 0.625) return "Good";
      if (ratio >= 0.5) return "Pass";
      if (ratio >= 0.25) return "Weak";
      return "Very Weak";
    };

    const needFor = (cw, cwMax, finalMax, targetPct, enforceFinal) => {
      const totMax = cwMax + finalMax;
      if (totMax <= 0) return "—";
      const targetPts = (targetPct / 100) * totMax;
      const raw = Math.ceil(targetPts - cw);
      const n = enforceFinal ? Math.max(minFinalPass, raw) : raw;
      if (n > finalMax) return "—";
      if (n <= 0) return "Done";
      return String(n);
    };

    let termCredits = 0;
    let termQualityPts = 0;
    const rowsHtml = cfg.courses.map((c, idx) => {
      const cr = Math.max(0, Number(c.credits) || 0);
      const cwMax = Math.max(0, Number(c.cwMax) || 50);
      const finalMax = Math.max(0, Number(c.finalMax) || 50);
      const cw = Math.max(0, Math.min(cwMax, Number(c.cw) || 0));
      const fin = Math.max(0, Math.min(finalMax, Number(c.final) || 0));
      const tot = cw + fin;
      const totMax = cwMax + finalMax;
      const pct = totMax > 0 ? (tot / totMax) * 100 : 0;
      const band = resolveBand(pct, fin, finalMax);
      termCredits += cr;
      termQualityPts += band.pts * cr;
      return `
        <tr>
          <td>
            <input type="text" class="gpa-input name" value="${escHtml(c.name || "")}" data-gpa-field="name" data-gpa-idx="${idx}" aria-label="Course name" />
          </td>
          <td class="mono-num">
            <input type="number" class="gpa-input num" min="0" max="12" step="0.5" value="${cr}" data-gpa-field="credits" data-gpa-idx="${idx}" aria-label="Credits" />
          </td>
          <td class="mono-num">
            <input type="number" class="gpa-input num" min="0" max="${cwMax}" step="0.5" value="${cw}" data-gpa-field="cw" data-gpa-idx="${idx}" aria-label="Coursework score" />
            <span class="gpa-sep">/</span>
            <input type="number" class="gpa-input num sm" min="0" max="200" step="1" value="${cwMax}" data-gpa-field="cwMax" data-gpa-idx="${idx}" aria-label="Coursework max" />
          </td>
          <td class="mono-num">
            <input type="number" class="gpa-input num" min="0" max="${finalMax}" step="0.5" value="${fin}" data-gpa-field="final" data-gpa-idx="${idx}" aria-label="Final score" />
            <span class="gpa-sep">/</span>
            <input type="number" class="gpa-input num sm" min="0" max="200" step="1" value="${finalMax}" data-gpa-field="finalMax" data-gpa-idx="${idx}" aria-label="Final max" />
          </td>
          <td class="mono-num"><strong>${tot.toFixed(tot % 1 ? 1 : 0)}</strong> / ${totMax} <span class="gpa-pct">(${pct.toFixed(1)}%)</span></td>
          <td><span class="badge ${band.cls}">${escHtml(band.letter)} (${band.pts.toFixed(2)})</span></td>
          <td class="mono-num" title="Final score needed for 50% / 80% / 92%">${needFor(cw, cwMax, finalMax, 50, true)} / ${needFor(cw, cwMax, finalMax, 80, false)} / ${needFor(cw, cwMax, finalMax, 92, false)}</td>
          <td>
            <button class="util-btn small danger" data-gpa-del="${idx}" type="button" title="Remove course">✕</button>
          </td>
        </tr>
      `;
    }).join("");

    const sgpa = termCredits > 0 ? termQualityPts / termCredits : 0;
    const totalCredits = oldCredits + termCredits;
    const newCgpa = totalCredits > 0 ? ((oldCredits * oldCgpa) + termQualityPts) / totalCredits : oldCgpa;
    const delta = newCgpa - oldCgpa;
    const deltaStr = `${delta >= 0 ? "+" : ""}${delta.toFixed(3)}`;
    const deltaCls = delta > 0.0005 ? "easy" : delta < -0.0005 ? "hard" : "mono";
    const hasLocalPrivate = Boolean(window.LOCAL_GRADES && window.LOCAL_GRADES.courses);

    const scaleRowsHtml = scale.map((b, i) => `
      <tr>
        <td><input type="text" class="gpa-input num" value="${escHtml(b.letter)}" data-scale-field="letter" data-scale-idx="${i}" /></td>
        <td><input type="number" class="gpa-input num" min="0" max="100" step="1" value="${b.min}" data-scale-field="min" data-scale-idx="${i}" />%</td>
        <td><input type="number" class="gpa-input num" min="0" max="${maxGpa}" step="0.05" value="${b.pts}" data-scale-field="pts" data-scale-idx="${i}" /></td>
      </tr>
    `).join("");

    vc.innerHTML = `
      <div class="archive-shell">
        <div class="archive-header">
          <div>
            <h2 class="archive-title">Customizable GPA Calculator</h2>
            <p class="archive-sub">Saved only in your browser — no personal courses or grades are hardcoded in the site (safe to push to GitHub).</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button id="gpaAddCourseBtn" class="btn primary" type="button">+ Add Course</button>
            ${hasLocalPrivate ? `<button id="gpaImportLocalBtn" class="btn" type="button">Load My GPA</button>` : ""}
            <button id="gpaExportBtn" class="util-btn small" type="button">Export JSON</button>
            <button id="gpaImportBtn" class="util-btn small" type="button">Import JSON</button>
            <button id="gpaResetBtn" class="util-btn small danger" type="button">Reset Blank</button>
            <input id="gpaImportFile" type="file" accept="application/json" hidden />
          </div>
        </div>

        <div class="gpa-controls-bar">
          <label>Completed credits
            <input type="number" min="0" max="300" step="1" value="${oldCredits}" id="gpaOldCredits" class="gpa-input num" />
          </label>
          <label>Current CGPA
            <input type="number" min="0" max="${maxGpa}" step="0.01" value="${oldCgpa.toFixed(2)}" id="gpaOldCgpa" class="gpa-input num" />
          </label>
          <label>Degree target (cr)
            <input type="number" min="1" max="300" step="1" value="${degreeCredits}" id="gpaDegreeTarget" class="gpa-input num" />
          </label>
          <label>Max GPA scale
            <input type="number" min="1" max="10" step="0.5" value="${maxGpa}" id="gpaMaxScale" class="gpa-input num" />
          </label>
          <label>Min final to pass
            <input type="number" min="0" max="100" step="1" value="${minFinalPass}" id="gpaMinFinal" class="gpa-input num" />
          </label>
        </div>

        <div class="gpa-stats-strip">
          <div class="gpa-stat-card">
            <span class="gpa-stat-label">Term Credits</span>
            <span class="gpa-stat-val mono-num">${termCredits}</span>
          </div>
          <div class="gpa-stat-card">
            <span class="gpa-stat-label">Term SGPA</span>
            <span class="gpa-stat-val mono-num">${sgpa.toFixed(3)}</span>
          </div>
          <div class="gpa-stat-card">
            <span class="gpa-stat-label">Projected CGPA</span>
            <span class="gpa-stat-val mono-num">${newCgpa.toFixed(2)} <span class="badge ${deltaCls}" style="font-size:11px;vertical-align:middle">${deltaStr}</span></span>
          </div>
          <div class="gpa-stat-card">
            <span class="gpa-stat-label">Standing · Progress</span>
            <span class="gpa-stat-val" style="font-size:1.02rem">${escHtml(standingFor(newCgpa))} · ${totalCredits}/${degreeCredits} cr</span>
          </div>
        </div>

        <div class="ledger-shell" style="margin-bottom:18px">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Course Name</th>
                  <th>Credits</th>
                  <th>Coursework</th>
                  <th>Final Exam</th>
                  <th>Total</th>
                  <th>Grade</th>
                  <th>Need (50% / 80% / 92%)</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml || `<tr><td colspan="8" class="muted-note" style="text-align:center;padding:20px">No courses added yet. Click <strong>+ Add Course</strong> to build your own GPA plan.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>

        <details class="gpa-scale-details">
          <summary>Customize Grading Scale (default: 4.0 scale)</summary>
          <div class="table-wrap" style="margin-top:10px">
            <table class="data-table" style="max-width:460px">
              <thead>
                <tr><th>Letter</th><th>Min %</th><th>Points</th></tr>
              </thead>
              <tbody>${scaleRowsHtml}</tbody>
            </table>
          </div>
          <div style="margin-top:10px">
            <button id="gpaResetScaleBtn" class="util-btn small" type="button">Restore Default 4.0 Scale</button>
          </div>
        </details>
      </div>
    `;

    // Bind global config inputs
    const bindCfg = (id, key, min, max) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.onchange = () => {
        let v = Number(el.value);
        if (isNaN(v)) v = min;
        v = Math.max(min, Math.min(max, v));
        cfg[key] = v;
        saveProgress();
        renderGpaCalculatorView();
      };
    };
    bindCfg("gpaOldCredits", "oldCredits", 0, 300);
    bindCfg("gpaOldCgpa", "oldCgpa", 0, maxGpa);
    bindCfg("gpaDegreeTarget", "degreeCredits", 1, 300);
    bindCfg("gpaMaxScale", "maxGpa", 1, 10);
    bindCfg("gpaMinFinal", "minFinalPass", 0, 100);

    // Bind course row inputs
    vc.querySelectorAll("[data-gpa-field]").forEach(inp => {
      inp.onchange = () => {
        const idx = Number(inp.dataset.gpaIdx);
        const field = inp.dataset.gpaField;
        const c = cfg.courses[idx];
        if (!c) return;
        c[field] = field === "name" ? inp.value : Math.max(0, Number(inp.value) || 0);
        saveProgress();
        renderGpaCalculatorView();
      };
    });

    vc.querySelectorAll("[data-gpa-del]").forEach(btn => {
      btn.onclick = () => {
        cfg.courses.splice(Number(btn.dataset.gpaDel), 1);
        saveProgress();
        renderGpaCalculatorView();
      };
    });

    vc.querySelectorAll("[data-scale-field]").forEach(inp => {
      inp.onchange = () => {
        if (!Array.isArray(cfg.scale) || !cfg.scale.length) {
          cfg.scale = structuredClone(DEFAULT_GPA_SCALE);
        }
        const i = Number(inp.dataset.scaleIdx);
        const f = inp.dataset.scaleField;
        cfg.scale[i][f] = f === "letter" ? inp.value.trim() : (Number(inp.value) || 0);
        saveProgress();
        renderGpaCalculatorView();
      };
    });

    document.getElementById("gpaAddCourseBtn").onclick = () => {
      cfg.courses.push({
        id: `c-${Date.now()}`,
        name: `Course ${cfg.courses.length + 1}`,
        credits: 3,
        cw: 0,
        cwMax: 50,
        final: 0,
        finalMax: 50
      });
      saveProgress();
      renderGpaCalculatorView();
    };

    const resetScaleBtn = document.getElementById("gpaResetScaleBtn");
    if (resetScaleBtn) {
      resetScaleBtn.onclick = () => {
        cfg.scale = null;
        saveProgress();
        renderGpaCalculatorView();
      };
    }

    const impLocalBtn = document.getElementById("gpaImportLocalBtn");
    if (impLocalBtn && window.LOCAL_GRADES && window.LOCAL_GRADES.courses) {
      impLocalBtn.onclick = () => {
        const g = window.LOCAL_GRADES;
        cfg.oldCredits = Number(g.defaultOldCredits) || 0;
        cfg.oldCgpa = Number(g.currentCumulativeGPA) || 0;
        cfg.degreeCredits = Number(g.totalDegreeCredits) || 134;
        cfg.courses = getCoursesList().filter(c => g.courses[c.id]).map(c => {
          const gc = g.courses[c.id];
          return {
            id: c.id,
            name: c.name,
            credits: gc.credits || g.defaultCourseCredits || 3,
            cw: gc.coursework || 0,
            cwMax: 50,
            final: gc.defaultFinalEstimate || 0,
            finalMax: 50
          };
        });
        saveProgress();
        renderGpaCalculatorView();
        showToast("Loaded local private grades into browser storage");
      };
    }

    document.getElementById("gpaExportBtn").onclick = () => {
      const blob = new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `custom-gpa-${todayIso()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("GPA setup exported");
    };

    document.getElementById("gpaImportBtn").onclick = () => document.getElementById("gpaImportFile").click();
    document.getElementById("gpaImportFile").onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          progress.customGpa = Object.assign(structuredClone(defaultState.customGpa), parsed);
          saveProgress();
          renderGpaCalculatorView();
          showToast("GPA setup imported");
        } catch {
          showToast("Invalid JSON file");
        }
      };
      reader.readAsText(file);
    };

    document.getElementById("gpaResetBtn").onclick = () => {
      if (!confirm("Reset the GPA calculator to blank default values?")) return;
      progress.customGpa = structuredClone(defaultState.customGpa);
      saveProgress();
      renderGpaCalculatorView();
      showToast("GPA calculator reset to blank");
    };
  }

  /* ==================== ALL LEVELS & PDFs OVERVIEW (L1–L4) ==================== */
  function renderArchiveView() {
    const vc = document.getElementById("viewContainer");
    const archiveAll = window.ARCHIVE_DATA || {};
    const activeLvlKey = ui.archiveLevel || "level-2";
    const lvlData = archiveAll[activeLvlKey];

    // Live college-wide summary across all 4 levels
    const l1 = archiveAll["level-1"]?.courses || [];
    const l2 = archiveAll["level-2"]?.courses || [];
    const l3Courses = getCoursesList();
    const l3Notes = l3Courses.reduce((s, c) => {
      const lib = getLibrary(c.id);
      if (!lib) return s;
      return s + (lib.lectureNotes?.length || 0) + (lib.cheatsheets?.length || 0) + (lib.sectionNotes?.length || 0) + (lib.extraNotes?.length || 0);
    }, 0);
    const l3Files = l3Courses.reduce((s, c) => s + ((getLibrary(c.id)?.pdfs?.length) || 0), 0);
    const sumLvl = list => ({
      courses: list.length,
      notes: list.reduce((s, c) => s + c.lectures.length + c.cheatsheets.length + c.sections.length, 0),
      files: list.reduce((s, c) => s + c.pdfs.length, 0)
    });
    const l1S = sumLvl(l1);
    const l2S = sumLvl(l2);

    const overviewStrip = `
      <div class="uni-overview-strip">
        <button class="uni-lvl-card ${activeLvlKey === "level-1" ? "active" : ""}" data-alvl="level-1" type="button">
          <div class="uni-lvl-head"><strong>Level 1</strong><span class="badge mono">Archive</span></div>
          <div class="uni-lvl-meta">${l1S.courses} courses · ${l1S.notes} notes · ${l1S.files} files</div>
        </button>
        <button class="uni-lvl-card ${activeLvlKey === "level-2" ? "active" : ""}" data-alvl="level-2" type="button">
          <div class="uni-lvl-head"><strong>Level 2</strong><span class="badge mono">Archive</span></div>
          <div class="uni-lvl-meta">${l2S.courses} courses · ${l2S.notes} notes · ${l2S.files} files</div>
        </button>
        <button class="uni-lvl-card active-term" id="jumpLevel3Btn" type="button">
          <div class="uni-lvl-head"><strong>Level 3</strong><span class="badge easy">Active · Term 1</span></div>
          <div class="uni-lvl-meta">${l3Courses.length} courses · ${l3Notes} notes · ${l3Files} files</div>
        </button>
        <div class="uni-lvl-card upcoming">
          <div class="uni-lvl-head"><strong>Level 4</strong><span class="badge mono">Upcoming</span></div>
          <div class="uni-lvl-meta">0 courses · Ready for future terms</div>
        </div>
      </div>
    `;

    if (!lvlData || !Array.isArray(lvlData.courses) || !lvlData.courses.length) {
      vc.innerHTML = `
        <div class="archive-shell">
          <div class="archive-header">
            <h2 class="archive-title">All Levels &amp; PDFs</h2>
            <p class="archive-sub">Archive data bundles not found. Run <code>node build-archive.js</code> inside Exam Hub.</p>
          </div>
          ${overviewStrip}
        </div>
      `;
      const j3 = document.getElementById("jumpLevel3Btn");
      if (j3) j3.onclick = () => navigate("dashboard");
      return;
    }

    const activeCourse = ui.archiveCourseId
      ? lvlData.courses.find(c => c.id === ui.archiveCourseId) || null
      : null;

    if (!activeCourse) {
      const terms = ["First Term", "Second Term"];
      vc.innerHTML = `
        <div class="archive-shell">
          <div class="archive-header">
            <div>
              <h2 class="archive-title">All Levels &amp; PDFs</h2>
              <p class="archive-sub">Full college content overview — your active focus remains Level 3 Term 1.</p>
            </div>
            <div class="archive-level-switch" role="tablist" aria-label="Archive level">
              <button class="archive-lvl-btn ${activeLvlKey === "level-2" ? "active" : ""}" data-alvl="level-2" type="button">Level 2</button>
              <button class="archive-lvl-btn ${activeLvlKey === "level-1" ? "active" : ""}" data-alvl="level-1" type="button">Level 1</button>
            </div>
          </div>

          ${overviewStrip}

          ${terms.map(term => {
            const list = lvlData.courses.filter(c => c.term === term);
            if (!list.length) return "";
            return `
              <div class="archive-term-group">
                <h3 class="archive-term-heading">${escHtml(lvlData.label)} · ${escHtml(term)}</h3>
                <div class="archive-grid">
                  ${list.map(c => `
                    <button class="archive-course-card" data-acourse="${escHtml(c.id)}" type="button">
                      <div class="archive-course-name">${escHtml(c.name)}</div>
                      <div class="archive-course-stats">
                        ${c.lectures.length} lecs · ${c.cheatsheets.length} cheatsheets · ${c.sections.length} labs/sec · ${c.pdfs.length} files
                      </div>
                    </button>
                  `).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      const j3 = document.getElementById("jumpLevel3Btn");
      if (j3) j3.onclick = () => navigate("dashboard");
      vc.querySelectorAll("[data-alvl]").forEach(btn => {
        btn.onclick = () => {
          ui.archiveLevel = btn.dataset.alvl;
          ui.archiveCourseId = null;
          ui.archiveNoteId = null;
          renderArchiveView();
        };
      });
      vc.querySelectorAll("[data-acourse]").forEach(btn => {
        btn.onclick = () => {
          ui.archiveCourseId = btn.dataset.acourse;
          ui.archiveTab = "lectures";
          ui.archiveNoteId = null;
          renderArchiveView();
        };
      });
      return;
    }

    const tabs = [
      { id: "lectures", label: `Lectures (${activeCourse.lectures.length})` },
      { id: "cheatsheets", label: `Cheatsheets (${activeCourse.cheatsheets.length})` },
      { id: "sections", label: `Sections & Labs (${activeCourse.sections.length})` },
      { id: "files", label: `Source Files (${activeCourse.pdfs.length})` },
      { id: "profile", label: "Profile" }
    ];
    const tab = tabs.some(t => t.id === ui.archiveTab) ? ui.archiveTab : "lectures";
    let items = [];
    if (tab === "lectures") items = activeCourse.lectures;
    else if (tab === "cheatsheets") items = activeCourse.cheatsheets;
    else if (tab === "sections") items = activeCourse.sections;

    let bodyHtml = "";
    if (tab === "profile") {
      bodyHtml = activeCourse.profile
        ? `
          <div class="archive-reader-toolbar">
            <span class="archive-note-title">${escHtml(activeCourse.profile.title)}</span>
            <a class="util-btn small" href="${obsidianUrl(activeCourse.profile.vaultPath)}">Open in Obsidian</a>
          </div>
          <div class="obsidian-rendered archive-rendered">${renderObsidianMarkdown(activeCourse.profile.markdown)}</div>
        `
        : `<p class="muted-note">No course profile found.</p>`;
    } else if (tab === "files") {
      bodyHtml = activeCourse.pdfs.length
        ? `<div class="archive-files-list">${activeCourse.pdfs.map(f => `
            <a class="archive-file-row" href="${escHtml(f.href)}" target="_blank" rel="noopener">
              <span class="archive-file-name">${escHtml(f.name)}</span>
              <span class="archive-file-meta">${escHtml(f.category)} · ${f.sizeKB >= 1024 ? (f.sizeKB / 1024).toFixed(1) + " MB" : f.sizeKB + " KB"}</span>
            </a>
          `).join("")}</div>`
        : `<p class="muted-note">No source files in this course.</p>`;
    } else if (!items.length) {
      bodyHtml = `<p class="muted-note">No markdown notes in this section yet.</p>`;
    } else {
      const selected = items.find(i => i.id === ui.archiveNoteId) || items[0];
      bodyHtml = `
        <div class="archive-split">
          <div class="archive-note-list">
            ${items.map(i => `
              <button class="archive-note-btn ${i.id === selected.id ? "active" : ""}" data-anote="${escHtml(i.id)}" type="button">
                ${escHtml(i.title)}
              </button>
            `).join("")}
          </div>
          <div class="archive-note-pane">
            <div class="archive-reader-toolbar">
              <span class="archive-note-title">${escHtml(selected.title)}</span>
              <a class="util-btn small" href="${obsidianUrl(selected.vaultPath)}">Open in Obsidian</a>
            </div>
            <div class="obsidian-rendered archive-rendered">${renderObsidianMarkdown(selected.markdown)}</div>
          </div>
        </div>
      `;
    }

    vc.innerHTML = `
      <div class="archive-shell">
        <div class="archive-header">
          <div>
            <button id="archiveBackBtn" class="archive-back-btn" type="button">← Back to ${escHtml(lvlData.label)} Archive</button>
            <h2 class="archive-title">${escHtml(activeCourse.name)}</h2>
            <p class="archive-sub">${escHtml(lvlData.label)} · ${escHtml(activeCourse.term)}</p>
          </div>
        </div>
        <div class="archive-tabs">
          ${tabs.map(t => `
            <button class="archive-tab-btn ${tab === t.id ? "active" : ""}" data-atab="${escHtml(t.id)}" type="button">${escHtml(t.label)}</button>
          `).join("")}
        </div>
        <div class="archive-body">${bodyHtml}</div>
      </div>
    `;

    document.getElementById("archiveBackBtn").onclick = () => {
      ui.archiveCourseId = null;
      ui.archiveNoteId = null;
      renderArchiveView();
    };
    vc.querySelectorAll("[data-atab]").forEach(btn => {
      btn.onclick = () => {
        ui.archiveTab = btn.dataset.atab;
        ui.archiveNoteId = null;
        renderArchiveView();
      };
    });
    vc.querySelectorAll("[data-anote]").forEach(btn => {
      btn.onclick = () => {
        ui.archiveNoteId = btn.dataset.anote;
        renderArchiveView();
      };
    });

    renderMath(vc);
    fitWideEquations(vc);
  }

  function init() {
    applyTheme();
    applySidebarCollapsed();
    renderSidebar();
    renderCurrentView();

    const collapseBtn = document.getElementById("sidebarCollapseBtn");
    const expandBtn = document.getElementById("sidebarExpandBtn");
    if (collapseBtn) collapseBtn.onclick = toggleSidebarCollapsed;
    if (expandBtn) expandBtn.onclick = toggleSidebarCollapsed;

    document.getElementById("themeToggle").onclick = () => {
      progress.theme = progress.theme === "dark" ? "light" : "dark";
      saveProgress();
      applyTheme();
    };

    // Sidebar Focus Timer (25m / 50m)
    const pomo = { minutes: 25, secondsLeft: 25 * 60, running: false, id: null };
    const pomoDisp = document.getElementById("pomoDisplay");
    const pomoToggle = document.getElementById("pomoToggleBtn");
    const pomoMode = document.getElementById("pomoModeBtn");
    const pomoReset = document.getElementById("pomoResetBtn");
    function renderPomo() {
      if (!pomoDisp) return;
      pomoDisp.textContent = formatTime(pomo.secondsLeft);
      pomoDisp.classList.toggle("running", pomo.running);
      pomoToggle.textContent = pomo.running ? "Pause" : "Start";
      pomoMode.textContent = pomo.minutes === 25 ? "50m" : "25m";
    }
    if (pomoToggle) {
      pomoToggle.onclick = () => {
        if (pomo.running) {
          clearInterval(pomo.id);
          pomo.running = false;
        } else {
          if (pomo.secondsLeft <= 0) pomo.secondsLeft = pomo.minutes * 60;
          pomo.running = true;
          pomo.id = setInterval(() => {
            pomo.secondsLeft = Math.max(0, pomo.secondsLeft - 1);
            renderPomo();
            if (pomo.secondsLeft === 0) {
              clearInterval(pomo.id);
              pomo.running = false;
              renderPomo();
              showToast(`${pomo.minutes}-minute focus sprint complete! Take a 5-min break.`);
            }
          }, 1000);
        }
        renderPomo();
      };
      pomoMode.onclick = () => {
        clearInterval(pomo.id);
        pomo.running = false;
        pomo.minutes = pomo.minutes === 25 ? 50 : 25;
        pomo.secondsLeft = pomo.minutes * 60;
        renderPomo();
      };
      pomoReset.onclick = () => {
        clearInterval(pomo.id);
        pomo.running = false;
        pomo.secondsLeft = pomo.minutes * 60;
        renderPomo();
      };
      renderPomo();
    }

    document.getElementById("menuToggle").onclick = () => {
      const sb = document.getElementById("sidebar");
      const open = sb.classList.toggle("open");
      document.getElementById("sidebarBackdrop").hidden = !open;
      document.getElementById("menuToggle").setAttribute("aria-expanded", String(open));
    };
    document.getElementById("sidebarBackdrop").onclick = closeMobileMenu;

    document.getElementById("openSearchBtn").onclick = openSearch;
    document.getElementById("mobileSearchBtn").onclick = openSearch;
    document.getElementById("closeSearchBtn").onclick = closeSearch;
    document.getElementById("searchModal").onclick = e => {
      if (e.target.id === "searchModal") closeSearch();
    };
    document.getElementById("globalSearchInput").oninput = e => runGlobalSearch(e.target.value);

    document.getElementById("exportProgressBtn").onclick = () => {
      const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `exam-hub-progress-${todayIso()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Progress exported");
    };

    document.getElementById("importProgressBtn").onclick = () => {
      document.getElementById("importFileInput").click();
    };
    document.getElementById("importFileInput").onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          progress = Object.assign(structuredClone(defaultState), parsed);
          saveProgress();
          applyTheme();
          renderSidebar();
          renderCurrentView();
          showToast("Progress imported");
        } catch {
          showToast("Invalid JSON file");
        }
      };
      reader.readAsText(file);
    };

    document.getElementById("resetProgressBtn").onclick = () => {
      if (!confirm("Reset all study progress, quiz scores, flashcards, and written drafts?")) return;
      progress = structuredClone(defaultState);
      saveProgress();
      applyTheme();
      renderSidebar();
      renderCurrentView();
      showToast("All progress reset");
    };

    document.addEventListener("keydown", e => {
      const tag = (e.target.tagName || "").toLowerCase();
      const inField = tag === "input" || tag === "textarea" || tag === "select";

      if (e.key === "Escape" && !document.getElementById("searchModal").hidden) {
        closeSearch();
        return;
      }
      if (e.key === "[" && !inField && window.innerWidth > 960) {
        e.preventDefault();
        toggleSidebarCollapsed();
        return;
      }
      if (e.key === "/" && !inField) {
        e.preventDefault();
        openSearch();
        return;
      }
      if (!inField && currentRoute !== "dashboard" && currentTab === "flashcards") {
        const tabEl = document.getElementById("tabContent");
        if (!tabEl) return;
        if (e.code === "Space") {
          e.preventDefault();
          const btn = document.getElementById("fFlipBtn");
          if (btn) btn.click();
        } else if (e.key === "ArrowRight") {
          const btn = document.getElementById("fNextBtn");
          if (btn && !btn.disabled) btn.click();
        } else if (e.key === "ArrowLeft") {
          const btn = document.getElementById("fPrevBtn");
          if (btn && !btn.disabled) btn.click();
        } else if (e.key === "1") {
          const btn = tabEl.querySelector('[data-fstatus="again"]');
          if (btn) btn.click();
        } else if (e.key === "2") {
          const btn = tabEl.querySelector('[data-fstatus="good"]');
          if (btn) btn.click();
        } else if (e.key === "3") {
          const btn = tabEl.querySelector('[data-fstatus="mastered"]');
          if (btn) btn.click();
        }
      }
    });
  }

  window.addEventListener("DOMContentLoaded", init);
  window.addEventListener("load", () => {
    const vc = document.getElementById("viewContainer");
    if (vc) renderMath(vc);
  });
  window.addEventListener("resize", () => {
    const vc = document.getElementById("viewContainer");
    if (vc) fitWideEquations(vc);
  });
})();
