(() => {
  const course = window.COURSE,
    $ = (id) => document.getElementById(id),
    KEY = "atlas-progress-" + course.id + "-v2";
  const esc = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const defaultState = () => ({
    chapter: 0,
    step: 0,
    stepAnswers: {},
    chapterExams: {},
    chapterRatings: {},
    finalExam: null,
    learner: "",
  });
  let s = defaultState();
  try {
    const old = JSON.parse(localStorage.getItem(KEY));
    if (old && typeof old === "object")
      s = {
        ...s,
        ...old,
        chapter: Math.min(
          Math.max(0, Number(old.chapter) || 0),
          course.chapters.length,
        ),
        step: Math.max(0, Number(old.step) || 0),
        stepAnswers: old.stepAnswers || {},
        chapterExams: old.chapterExams || {},
        chapterRatings: old.chapterRatings || {},
      };
  } catch {}
  const store = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {}
  };
  const chapters = course.chapters,
    totalSteps = chapters.reduce((n, c) => n + c.steps.length, 0);
  const answeredStep = (b) => !!s.stepAnswers[b.id]?.correct;
  const chapterPassed = (c) => !!s.chapterExams[c.id]?.passed;
  const allChaptersPassed = () => chapters.every(chapterPassed);
  const pct = () =>
    Math.round(
      (100 *
        (chapters.reduce(
          (n, c) =>
            n +
            c.steps.filter(answeredStep).length +
            (chapterPassed(c) ? 1 : 0),
          0,
        ) +
          (s.finalExam?.passed ? 1 : 0))) /
        (totalSteps + chapters.length + 1),
    );
  const score = (qs, ans) =>
    Math.round(
      (qs.filter((q) => ans?.[q.id] === q.correct).length / qs.length) * 100,
    );
  function diagram(v) {
    if (!v) return "";
    const head =
      '<div class="diagram-title">REPRESENTACIÓN VISUAL DEL CONCEPTO</div>';
    switch (v.kind) {
      case "comparison":
        return `<div class="diagram">${head}<div class="compare"><div class="compare-block"><div class="compare-label">${esc(v.left.caption)}</div><div class="compare-value">${esc(v.left.value)}</div><div class="compare-sub">${esc(v.left.sub)}</div></div><div class="compare-symbol">≠</div><div class="compare-block highlight"><div class="compare-label">${esc(v.right.caption)}</div><div class="compare-value">${esc(v.right.value)}</div><div class="compare-sub">${esc(v.right.sub)}</div></div></div></div>`;
      case "orbit":
        return `<div class="diagram">${head}<div class="orbit"><div class="orbit-center">${esc(v.center)}</div><span class="orbit-plus">+</span>${v.items.map((x) => `<div class="orbit-pill">${esc(x)}</div>`).join("")}</div></div>`;
      case "layers":
        return `<div class="diagram">${head}<div class="layers-list">${v.items.map((x) => `<div class="layer"><small>${esc(x[0])}</small><b>${esc(x[1])}</b><span>${esc(x[2])}</span></div>`).join("")}</div></div>`;
      case "checklist":
        return `<div class="diagram">${head}<div class="checklist">${v.items.map((x) => `<div>${esc(x)}</div>`).join("")}</div></div>`;
      case "cycle":
        return `<div class="diagram">${head}<div class="cycle">${v.items.map((x, i) => `${i ? '<span class="cycle-arrow">→</span>' : ""}<div class="cycle-step">${esc(x)}</div>`).join("")}</div></div>`;
      case "action":
        return `<div class="diagram">${head}<div class="action-list">${v.items.map((x, i) => `<div><b>${String(i + 1).padStart(2, "0")}</b>${esc(x)}</div>`).join("")}</div></div>`;
      default:
        return "";
    }
  }
  function codeBlocks(blocks) {
    if (!blocks?.length) return "";
    return blocks
      .map(
        (b) =>
          `<div class="code-block">${b.label ? `<div class="code-label">${esc(b.label)}</div>` : ""}<pre><code>${esc(b.lines.join("\n"))}</code></pre></div>`,
      )
      .join("");
  }
  function current() {
    if (s.chapter >= chapters.length)
      return { kind: s.finalExam?.passed ? "finish" : "final" };
    const ch = chapters[s.chapter];
    if (s.step >= ch.steps.length) return { kind: "chapterExam", ch };
    return { kind: "step", ch, step: ch.steps[s.step] };
  }
  function chapterAccess(i) {
    return i === 0 || chapters.slice(0, i).every(chapterPassed);
  }
  function navigate(ch, st) {
    if (ch === chapters.length) {
      if (!allChaptersPassed()) return;
      s.chapter = ch;
      s.step = 0;
    } else {
      if (!chapterAccess(ch)) return;
      s.chapter = ch;
      s.step = Math.max(0, Math.min(st, chapters[ch].steps.length));
    }
    store();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    $("sidebar").classList.remove("open");
  }
  function renderToc() {
    const active = current();
    $("sidePct").textContent = pct() + "%";
    $("sideFill").style.setProperty("--progress", pct() + "%");
    $("toc").innerHTML =
      chapters
        .map(
          (c, i) =>
            `<div class="chapter-group"><button class="toc-chapter ${i === s.chapter ? "active" : ""}" data-ch="${i}" data-st="0" ${chapterAccess(i) ? "" : "disabled"}><span class="toc-num">${String(i + 1).padStart(2, "0")}</span><span>${esc(c.title)}</span><span class="toc-state">${chapterPassed(c) ? "✓" : chapterAccess(i) ? "" : "⌁"}</span></button>${i === s.chapter ? `<div class="toc-steps">${c.steps.map((b, j) => `<button data-ch="${i}" data-st="${j}" class="toc-btn ${s.step === j ? "active" : ""}"><span class="tiny-dot ${answeredStep(b) ? "ok" : ""}"></span>${esc(b.nav)} ${answeredStep(b) ? "✓" : ""}</button>`).join("")}<button data-ch="${i}" data-st="${c.steps.length}" class="toc-btn ${s.step === c.steps.length ? "active" : ""}"><span class="tiny-dot ${chapterPassed(c) ? "ok" : ""}"></span>Examen y valoración ${chapterPassed(c) ? "✓" : ""}</button></div>` : ""}</div>`,
        )
        .join("") +
      `<button class="toc-chapter final-entry ${active.kind === "final" || active.kind === "finish" ? "active" : ""}" data-final="1" ${allChaptersPassed() ? "" : "disabled"}>◈ <span>Examen final</span> ${s.finalExam?.passed ? "✓" : ""}</button>`;
    $("segments").innerHTML =
      chapters
        .map(
          (c, i) =>
            `<button class="segment ${chapterPassed(c) ? "done" : i === s.chapter ? "active" : ""}" data-ch="${i}" data-st="0" ${chapterAccess(i) ? "" : "disabled"} aria-label="Capítulo ${i + 1}"></button>`,
        )
        .join("") +
      `<button class="segment ${s.finalExam?.passed ? "done" : s.chapter === chapters.length ? "active" : ""}" data-final="1" ${allChaptersPassed() ? "" : "disabled"} aria-label="Examen final"></button>`;
    $("crumbTitle").textContent =
      active.ch?.title.toUpperCase() || "EVALUACIÓN FINAL";
    $("stepCount").textContent =
      s.chapter < chapters.length
        ? `CAPÍTULO ${String(s.chapter + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`
        : "EXAMEN FINAL";
  }
  function stepView({ step: b, ch }) {
    $("quizWrap").hidden = false;
    $("quizIndex").textContent = `PASO ${s.step + 1} / ${ch.steps.length}`;
    $("lesson").innerHTML =
      `<div class="lesson-kicker"><span class="kicker-rule"></span>${esc(b.tag)}</div><h1>${esc(b.title)}</h1><p class="lead">${esc(b.lead)}</p><p class="body-copy">${esc(b.body)}</p>${codeBlocks(b.code)}${diagram(b.visual)}<div class="note"><div class="note-symbol">✦</div><div><div class="note-label">${esc(b.note.label)}</div><p>${esc(b.note.text)}</p></div></div>`;
    $("quizQuestion").textContent = b.question;
    const ans = s.stepAnswers[b.id];
    $("options").innerHTML = b.options
      .map(
        (op, i) =>
          `<label class="option ${ans?.selected === i ? "selected" : ""} ${ans?.correct && i === b.correct ? "correct" : ""} ${ans && !ans.correct && ans.selected === i ? "wrong" : ""}" data-option><input type="radio" name="answer" value="${i}" ${ans?.selected === i ? "checked" : ""} ${ans?.correct ? "disabled" : ""}><span>${esc(op)}</span></label>`,
      )
      .join("");
    $("feedback").hidden = !ans;
    $("feedback").className =
      "feedback" + (ans && !ans.correct ? " error" : "");
    if (ans)
      $("feedback").innerHTML =
        `<strong>${ans.correct ? "✓ ¡Correcto!" : "↺ No exactamente. Vuelve a intentarlo."}</strong>${esc(b.explanation)}`;
    $("hint").textContent = ans?.correct
      ? "✓ Paso superado. Continúa."
      : ans
        ? "Puedes corregir tu respuesta."
        : "Elige la respuesta más adecuada.";
    $("checkBtn").disabled =
      ans?.correct || !document.querySelector("input[name=answer]:checked");
    $("checkBtn").textContent = ans?.correct
      ? "Completado ✓"
      : "Comprobar respuesta ↗";
    $("quizForm")
      .querySelectorAll("input")
      .forEach((el) =>
        el.addEventListener("change", () => {
          $("options")
            .querySelectorAll("[data-option]")
            .forEach((op) =>
              op.classList.toggle(
                "selected",
                op.querySelector("input").checked,
              ),
            );
          $("checkBtn").disabled = false;
        }),
      );
    $("prev").disabled = s.chapter === 0 && s.step === 0;
    $("next").disabled = !answeredStep(b);
    $("next").textContent =
      s.step === ch.steps.length - 1
        ? "Ir al examen del capítulo →"
        : "Siguiente paso →";
    $("footerNote").textContent =
      "Refuerzo inmediato: aprende una idea y comprueba que la entiendes.";
  }
  function assessments(questions, answers, editable) {
    return `<div class="exam-questions">${questions.map((q, i) => `<fieldset class="exam-question"><legend><span class="exam-n">${String(i + 1).padStart(2, "0")}</span>${esc(q.question)}</legend><div class="exam-options">${q.options.map((o, j) => `<label class="option ${answers?.[q.id] === j ? "selected" : ""}"><input type="radio" name="q-${esc(q.id)}" data-question="${esc(q.id)}" value="${j}" ${answers?.[q.id] === j ? "checked" : ""} ${editable ? "" : "disabled"}><span>${esc(o)}</span></label>`).join("")}</div></fieldset>`).join("")}</div>`;
  }
  function getExamAnswers(qs) {
    const a = {};
    for (const q of qs) {
      const chosen = document.querySelector(`input[name="q-${q.id}"]:checked`);
      if (chosen) a[q.id] = Number(chosen.value);
    }
    return a;
  }
  function examView(ch) {
    const result = s.chapterExams[ch.id],
      complete = ch.steps.every(answeredStep),
      ready = !!result?.passed;
    const missing = ch.steps.filter((x) => !answeredStep(x)).length;
    $("quizWrap").hidden = true;
    $("lesson").innerHTML =
      `<div class="lesson-kicker"><span class="kicker-rule"></span>EVALUACIÓN · CAPÍTULO ${s.chapter + 1}</div><h1>${esc(ch.title)}</h1><p class="lead">Has llegado al examen del capítulo. Comprueba que puedes aplicar las ideas sin las pistas de cada paso.</p><div class="exam-notice">${complete ? "✓ Todos los pasos de aprendizaje completados." : "Faltan " + missing + " pasos por superar antes de presentar el examen."} · Aprobado: ${course.passingScore}% · ${ch.exam.length} preguntas</div>${complete ? `<form id="examForm">${assessments(ch.exam, result?.answers, !ready)}${!ready ? '<button class="btn primary exam-submit" type="submit">Corregir examen →</button>' : ""}</form>` : '<button class="btn primary" id="goPending">Volver al aprendizaje →</button>'}${result ? `<div class="result-box ${result.passed ? "passed" : ""}"><b>${result.score}%</b><div><strong>${result.passed ? "Capítulo aprobado" : "Todavía no aprobado"}</strong><p>${result.passed ? "Puedes valorar el capítulo y continuar." : "Revisa las explicaciones y vuelve a intentarlo."} · Intentos: ${result.attempts}</p></div></div>${result.passed ? '<div class="review-list">' + ch.exam.map((q) => `<p><b>${esc(q.question)}</b><span>${esc(q.explanation)}</span></p>`).join("") + "</div>" : ""}` : ""}<div id="ratingArea">${ready ? ratingView(ch) : ""}</div>`;
    if (!complete)
      $("goPending")?.addEventListener("click", () =>
        navigate(
          s.chapter,
          Math.max(
            0,
            ch.steps.findIndex((b) => !answeredStep(b)),
          ),
        ),
      );
    if (complete && !ready)
      $("examForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const answers = getExamAnswers(ch.exam);
        if (Object.keys(answers).length !== ch.exam.length) {
          alert("Responde todas las preguntas antes de corregir.");
          return;
        }
        const val = score(ch.exam, answers);
        s.chapterExams[ch.id] = {
          score: val,
          passed: val >= course.passingScore,
          attempts: (result?.attempts || 0) + 1,
          answers,
        };
        store();
        render();
      });
    $("prev").disabled = false;
    $("next").disabled = !ready;
    $("next").textContent =
      s.chapter === chapters.length - 1
        ? "Ir al examen final →"
        : "Siguiente capítulo →";
    $("footerNote").textContent =
      "Los exámenes se califican por separado de las preguntas de refuerzo.";
  }
  function ratingView(ch) {
    const v = s.chapterRatings[ch.id];
    return `<section class="rating-panel"><div class="quiz-kicker">VALORACIÓN DEL CAPÍTULO</div><h2>¿Qué tal ha funcionado este capítulo para ti?</h2><p>Tu opinión no influye en la nota.</p><div class="rating-options" role="group" aria-label="Valorar capítulo">${[1, 2, 3, 4, 5].map((n) => `<button class="rating-btn ${v === n ? "selected" : ""}" data-rating="${n}" aria-label="${n} de 5" aria-pressed="${v === n}">${n} ★</button>`).join("")}</div><span class="rating-note">${v ? "Valoración guardada: " + v + " de 5." : "Valora del 1 al 5. Es opcional."}</span></section>`;
  }
  function finalView() {
    const result = s.finalExam,
      passed = !!result?.passed;
    $("quizWrap").hidden = true;
    $("lesson").innerHTML =
      `<div class="lesson-kicker"><span class="kicker-rule"></span>PRUEBA FINAL</div><h1>Demuestra lo aprendido.</h1><p class="lead">Una evaluación global de todos los capítulos. Podrás obtener tu certificado tras aprobar.</p><div class="exam-notice">${course.finalExam.length} preguntas · Mínimo ${course.passingScore}% · Sin límite de intentos en este prototipo.</div><form id="examForm">${assessments(course.finalExam, result?.answers, !passed)}${!passed ? '<button class="btn primary exam-submit" type="submit">Calificar examen final →</button>' : ""}</form>${result ? `<div class="result-box ${result.passed ? "passed" : ""}"><b>${result.score}%</b><div><strong>${result.passed ? "Examen final aprobado" : "Aún no has aprobado"}</strong><p>${result.passed ? "Ya puedes generar el certificado." : "Revisa las ideas y presenta de nuevo el examen."} · Intentos: ${result.attempts}</p></div></div>` : ""}${passed ? `<div class="certificate-action"><div class="lesson-kicker">CERTIFICADO DE FINALIZACIÓN</div><h2>Tu aprendizaje merece quedar registrado.</h2><label for="learner">Nombre que aparecerá en el certificado</label><input id="learner" type="text" maxlength="90" placeholder="Tu nombre y apellidos" value="${esc(s.learner)}"><p>El certificado se genera localmente. Es un reconocimiento de autoaprendizaje, no una acreditación oficial ni una verificación de identidad.</p><button class="btn primary" id="certBtn" type="button">Generar certificado para imprimir / PDF ↗</button></div>` : ""}`;
    if (!passed)
      $("examForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const answers = getExamAnswers(course.finalExam);
        if (Object.keys(answers).length !== course.finalExam.length) {
          alert("Responde todas las preguntas antes de corregir.");
          return;
        }
        const val = score(course.finalExam, answers);
        s.finalExam = {
          score: val,
          passed: val >= course.passingScore,
          attempts: (result?.attempts || 0) + 1,
          answers,
          date: new Date().toISOString(),
        };
        store();
        render();
      });
    $("learner")?.addEventListener("input", (e) => {
      s.learner = e.target.value;
      store();
    });
    $("certBtn")?.addEventListener("click", certificate);
    $("prev").disabled = false;
    $("next").disabled = true;
    $("next").textContent = passed ? "Curso completado ✓" : "Supera el examen";
    $("footerNote").textContent =
      "El certificado solo se habilita con todos los capítulos y examen final aprobados.";
  }
  function certificate() {
    if (!allChaptersPassed() || !s.finalExam?.passed) return;
    const name = (s.learner || "").trim();
    if (!name) {
      $("learner").focus();
      alert("Escribe tu nombre para generar el certificado.");
      return;
    }
    const date = new Date(s.finalExam.date || Date.now()).toLocaleDateString(
      "es-ES",
      { year: "numeric", month: "long", day: "numeric" },
    );
    const cert = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Certificado · ATLAS</title><style>@page{size:A4 landscape;margin:12mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;background:#f4f6f7;color:#152338;margin:0;padding:24px}.paper{min-height:180mm;border:3px solid #14283b;padding:35px 52px;text-align:center;background:#fff;position:relative}.mark{font-size:34px;color:#398462;letter-spacing:4px;font-weight:bold}.overline{font-size:12px;letter-spacing:4px;color:#51718a;margin:24px 0}.name{font-size:40px;margin:12px 0;color:#12273a}.course{font-size:25px;font-weight:bold;margin:20px auto}.muted{color:#516174;line-height:1.6}.seal{margin:28px auto;font-size:16px;border:2px solid #398462;display:inline-block;padding:14px 22px;color:#267b54}.bottom{border-top:1px solid #ccd5dc;margin-top:24px;padding-top:12px;font-size:12px;color:#5a6675}.actions{margin:12px auto;text-align:center}button{padding:10px 24px;cursor:pointer}@media print{body{background:white;padding:0}.actions{display:none}.paper{border:3px solid #14283b}}</style></head><body><div class="actions"><button onclick="window.print()">Imprimir / Guardar como PDF</button></div><div class="paper"><div class="mark">◈ ATLAS.</div><div class="overline">CERTIFICADO DE FINALIZACIÓN</div><p class="muted">Se reconoce que</p><div class="name">${esc(name)}</div><p class="muted">ha completado satisfactoriamente el curso de autoaprendizaje</p><div class="course">${esc(course.title)}</div><p class="muted">${esc(course.subtitle)} · ${chapters.length} capítulos superados</p><div class="seal">EXAMEN FINAL · ${s.finalExam.score}%</div><p class="muted">Fecha de finalización: ${esc(date)}</p><div class="bottom">Emitido localmente por ATLAS · Learning Studio. Certificado demostrativo de autoaprendizaje; no es una acreditación oficial ni verifica la identidad de la persona.</div></div></body></html>`;
    const win = window.open("", "_blank");
    if (!win) {
      alert(
        "El navegador ha bloqueado la ventana. Permite ventanas emergentes para generar el certificado.",
      );
      return;
    }
    win.document.open();
    win.document.write(cert);
    win.document.close();
  }
  function render() {
    const c = current();
    renderToc();
    $("sourceLink").href = course.source;
    if (c.kind === "step") stepView(c);
    else if (c.kind === "chapterExam") examView(c.ch);
    else finalView();
  }
  function back() {
    if (s.chapter === chapters.length) {
      const i = chapters.length - 1;
      navigate(i, chapters[i].steps.length);
    } else if (s.step > 0) navigate(s.chapter, s.step - 1);
    else if (s.chapter > 0) {
      const prev = chapters[s.chapter - 1];
      navigate(s.chapter - 1, prev.steps.length);
    }
  }
  function next() {
    const c = current();
    if (c.kind === "step" && answeredStep(c.step))
      navigate(s.chapter, s.step + 1);
    else if (c.kind === "chapterExam" && chapterPassed(c.ch)) {
      if (s.chapter === chapters.length - 1) navigate(chapters.length, 0);
      else navigate(s.chapter + 1, 0);
    }
  }
  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-ch],[data-final]");
    if (target) {
      if (target.hasAttribute("data-final")) navigate(chapters.length, 0);
      else navigate(Number(target.dataset.ch), Number(target.dataset.st));
    }
    const r = e.target.closest("[data-rating]");
    if (r && s.chapter < chapters.length) {
      s.chapterRatings[chapters[s.chapter].id] = Number(r.dataset.rating);
      store();
      $("ratingArea").innerHTML = ratingView(chapters[s.chapter]);
    }
  });
  $("quizForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const c = current();
    if (c.kind !== "step" || answeredStep(c.step)) return;
    const el = document.querySelector('input[name="answer"]:checked');
    if (!el) return;
    const n = Number(el.value);
    s.stepAnswers[c.step.id] = { selected: n, correct: n === c.step.correct };
    store();
    render();
  });
  $("prev").addEventListener("click", back);
  $("next").addEventListener("click", next);
  $("restart").addEventListener("click", () => {
    if (
      confirm(
        "¿Borrar todo tu progreso, calificaciones y valoraciones de este curso?",
      )
    ) {
      s = defaultState();
      store();
      render();
    }
  });
  $("menu").addEventListener("click", () =>
    $("sidebar").classList.toggle("open"),
  );
  const themeKey = "atlas-theme";
  let theme = "dark";
  try {
    theme = localStorage.getItem(themeKey) || "dark";
  } catch {}
  function setTheme(t) {
    theme = t;
    document.body.classList.toggle("light", theme === "light");
    $("theme").textContent = theme === "light" ? "☀" : "☾";
    try {
      localStorage.setItem(themeKey, theme);
    } catch {}
  }
  setTheme(theme);
  $("theme").addEventListener("click", () =>
    setTheme(theme === "light" ? "dark" : "light"),
  );
  render();
})();
