import { flashcards, mockExam, modules, sprintPlan } from "./data.js";

const storageKey = "poo-sprint-progress-v1";

const navItems = [
  { id: "today", label: "Hoje", icon: "target" },
  { id: "theory", label: "Teoria", icon: "book" },
  { id: "practice", label: "Pratica", icon: "code" },
  { id: "cards", label: "Cards", icon: "cards" },
  { id: "exam", label: "Simulado", icon: "check" }
];

const app = document.querySelector("#app");

let state = {
  view: "today",
  selectedModuleId: "objects",
  flashcardIndex: 0,
  flashcardFlipped: false,
  revealedExercises: {},
  exam: {
    started: false,
    index: 0,
    answers: [],
    finished: false
  },
  progress: loadProgress()
};

function loadProgress() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return emptyProgress();
    return { ...emptyProgress(), ...JSON.parse(saved) };
  } catch {
    return emptyProgress();
  }
}

function emptyProgress() {
  return {
    checklist: {},
    quiz: {},
    exercises: {},
    flashcards: {},
    examRuns: []
  };
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(state.progress));
}

function setState(next) {
  state = { ...state, ...next };
  render();
}

function selectedModule() {
  return modules.find((module) => module.id === state.selectedModuleId) ?? modules[0];
}

function moduleById(id) {
  return modules.find((module) => module.id === id) ?? modules[0];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function icon(name) {
  const icons = {
    target:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21a9 9 0 1 0-9-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 17a5 5 0 1 0-5-5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 13a1 1 0 1 0-1-1" fill="none" stroke="currentColor" stroke-width="2"/><path d="m15 9 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M19 4h2v2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    book:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H7a3 3 0 0 0-3 3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M4 5.5V22" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 7h8M8 11h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cards:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h10a2 2 0 0 1 2 2v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4 8h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 12h6M6 16h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    reset:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.34-5.66L4 8.68" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4 4v4.68h4.68" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 18h2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  return icons[name] ?? icons.check;
}

function progressStats() {
  const totalChecklist = modules.reduce((sum, module) => sum + module.checklist.length, 0);
  const doneChecklist = Object.values(state.progress.checklist).reduce(
    (sum, items) => sum + items.length,
    0
  );
  const totalQuiz = modules.reduce((sum, module) => sum + module.quiz.length, 0);
  const quizEntries = Object.entries(state.progress.quiz);
  const correctQuiz = quizEntries.filter(([key, selected]) => {
    const [moduleId, index] = key.split(":");
    const question = moduleById(moduleId).quiz[Number(index)];
    return question && question.answer === selected;
  }).length;
  const totalExercises = modules.reduce((sum, module) => sum + module.exercises.length, 0);
  const doneExercises = Object.values(state.progress.exercises).filter(Boolean).length;
  const completed = doneChecklist + quizEntries.length + doneExercises;
  const total = totalChecklist + totalQuiz + totalExercises;

  return {
    totalChecklist,
    doneChecklist,
    totalQuiz,
    attemptedQuiz: quizEntries.length,
    correctQuiz,
    totalExercises,
    doneExercises,
    completed,
    total,
    percent: total ? Math.round((completed / total) * 100) : 0,
    quizPercent: quizEntries.length ? Math.round((correctQuiz / quizEntries.length) * 100) : 0
  };
}

function wrongCountsByModule() {
  const counts = Object.fromEntries(modules.map((module) => [module.id, 0]));
  Object.entries(state.progress.quiz).forEach(([key, selected]) => {
    const [moduleId, index] = key.split(":");
    const question = moduleById(moduleId).quiz[Number(index)];
    if (question && question.answer !== selected) counts[moduleId] += 1;
  });

  state.exam.answers.forEach((selected, index) => {
    const question = mockExam[index];
    if (selected !== undefined && question && selected !== question.answer) {
      counts[question.moduleId] += 1;
    }
  });

  return Object.entries(counts)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]);
}

function render() {
  app.innerHTML = `
    <div class="layout">
      ${renderSidebar()}
      <main class="main">
        ${renderTopbar()}
        ${renderCurrentView()}
      </main>
    </div>
    ${renderBottomNav()}
  `;
  bindEvents();
}

function renderSidebar() {
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">${icon("code")}</div>
        <div>
          <h1>POO Sprint</h1>
          <p>Java em portugues</p>
        </div>
      </div>
      <nav class="nav-list" aria-label="Navegacao principal">
        ${navItems.map(renderNavButton).join("")}
      </nav>
      <div class="sidebar-note">
        <strong>Base do estudo</strong>
        <p>Slides do professor + Java, Java, Java. Conteudo adaptado para revisao em portugues.</p>
      </div>
    </aside>
  `;
}

function renderNavButton(item) {
  const active = state.view === item.id ? " is-active" : "";
  return `
    <button class="nav-button${active}" type="button" data-nav="${item.id}">
      <span class="nav-icon">${icon(item.icon)}</span>
      <span>${item.label}</span>
    </button>
  `;
}

function renderBottomNav() {
  return `
    <nav class="bottom-nav" aria-label="Navegacao inferior">
      ${navItems
        .map((item) => {
          const active = state.view === item.id ? " is-active" : "";
          return `
            <button class="${active}" type="button" data-nav="${item.id}">
              <span class="nav-icon">${icon(item.icon)}</span>
              <span>${item.label}</span>
            </button>
          `;
        })
        .join("")}
    </nav>
  `;
}

function renderTopbar() {
  const copy = {
    today: ["Roteiro de hoje", "Revise em ordem de impacto, marque o que ja domina e pule para treino quando sentir firmeza."],
    theory: ["Teoria", "Cada topico tem resumo, conceitos, exemplo em Java e pegadinhas comuns."],
    practice: ["Pratica", "Exercicios curtos para treinar leitura de codigo, modelagem e explicacao."],
    cards: ["Flashcards", "Vire o cartao, marque se sabia e avance para o proximo ponto."],
    exam: ["Simulado", "Perguntas misturadas com resultado comentado por assunto."]
  };
  const [title, subtitle] = copy[state.view];
  const stats = progressStats();

  return `
    <header class="topbar">
      <div>
        <p class="eyebrow">Preparacao para prova</p>
        <h2>${title}</h2>
        <p>${subtitle}</p>
      </div>
      <div class="status-pill">
        <span class="status-dot"></span>
        <span>${stats.percent}% concluido</span>
      </div>
    </header>
  `;
}

function renderCurrentView() {
  if (state.view === "theory") return renderTheory();
  if (state.view === "practice") return renderPractice();
  if (state.view === "cards") return renderFlashcards();
  if (state.view === "exam") return renderExam();
  return renderToday();
}

function renderToday() {
  const stats = progressStats();
  const wrong = wrongCountsByModule();
  const weakList = wrong.length
    ? wrong
        .slice(0, 3)
        .map(([moduleId, count]) => `<span class="tag">${moduleById(moduleId).shortTitle}: ${count} revisar</span>`)
        .join("")
    : '<span class="tag">Sem ponto fraco marcado ainda</span>';

  return `
    <section class="page grid">
      <div class="grid three">
        ${renderMetric(`${stats.percent}%`, "Progresso geral", `${stats.completed}/${stats.total} tarefas`, stats.percent)}
        ${renderMetric(`${stats.quizPercent}%`, "Acerto nos quizzes", `${stats.correctQuiz}/${stats.attemptedQuiz || 0} respondidas`, stats.quizPercent)}
        ${renderMetric(`${stats.doneExercises}`, "Exercicios feitos", `${stats.totalExercises} no roteiro`, stats.totalExercises ? Math.round((stats.doneExercises / stats.totalExercises) * 100) : 0)}
      </div>

      <div class="grid two">
        <section class="panel pad">
          <div class="panel-title">
            <h3>Sprint recomendado</h3>
            <span>${sprintPlan.reduce((sum, item) => sum + item.minutes, 0)} min</span>
          </div>
          <div class="sprint-list">
            ${sprintPlan
              .map((item, index) => {
                const module = moduleById(item.moduleId);
                return `
                  <article class="sprint-item">
                    <span class="sprint-number">${index + 1}</span>
                    <div>
                      <p>${item.label}</p>
                      <small>${module.source}</small>
                    </div>
                    <span class="tag">${item.minutes} min</span>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>

        <aside class="panel pad">
          <div class="panel-title">
            <h3>Foco agora</h3>
            <span>${icon("target")}</span>
          </div>
          <div class="tag-row">${weakList}</div>
          <div class="action-row">
            <button class="primary-button" type="button" data-nav="theory">Abrir teoria ${icon("arrow")}</button>
            <button class="secondary-button" type="button" data-nav="exam">Fazer simulado</button>
          </div>
        </aside>
      </div>

      <section class="panel pad">
        <div class="panel-title">
          <h3>Topicos</h3>
          <span>toque para abrir</span>
        </div>
        <div class="module-list">
          ${modules.map(renderModuleCard).join("")}
        </div>
      </section>
    </section>
  `;
}

function renderMetric(value, label, detail, percent) {
  return `
    <article class="metric">
      <strong>${value}</strong>
      <span>${label}</span>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-bar" style="width: ${Math.max(0, Math.min(100, percent))}%"></div>
      </div>
      <span>${detail}</span>
    </article>
  `;
}

function renderModuleCard(module) {
  const doneChecks = state.progress.checklist[module.id]?.length ?? 0;
  const quizDone = module.quiz.filter((_, index) => state.progress.quiz[`${module.id}:${index}`] !== undefined).length;
  return `
    <article class="module-card" data-open-module="${module.id}" style="--brand: ${module.accent}">
      <div class="module-strip"></div>
      <header>
        <div>
          <h3>${module.title}</h3>
          <p>${module.source}</p>
        </div>
        <span class="tag strong">${module.priority}</span>
      </header>
      <div class="tag-row">
        <span class="tag">${module.minutes} min</span>
        <span class="tag">${doneChecks}/${module.checklist.length} checklist</span>
        <span class="tag">${quizDone}/${module.quiz.length} quiz</span>
      </div>
    </article>
  `;
}

function renderTheory() {
  const module = selectedModule();
  return `
    <section class="page">
      ${renderModuleSelector()}
      <article class="panel pad" style="--brand: ${module.accent}">
        <div class="study-header">
          <div class="tag-row">
            <span class="tag strong">${module.priority}</span>
            <span class="tag">${module.source}</span>
            <span class="tag">${module.minutes} min</span>
          </div>
          <h3>${module.title}</h3>
          <p>${module.checklist[0]}</p>
        </div>

        <div class="grid two">
          <section>
            <div class="panel-title">
              <h3>Resumo</h3>
              <span>2 min</span>
            </div>
            <ul class="summary-list">
              ${module.summary.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </section>
          <section>
            <div class="panel-title">
              <h3>Checklist</h3>
              <span>${state.progress.checklist[module.id]?.length ?? 0}/${module.checklist.length}</span>
            </div>
            ${renderChecklist(module)}
          </section>
        </div>

        <div class="split-section">
          <section>
            <div class="panel-title">
              <h3>Conceitos</h3>
              <span>${module.concepts.length}</span>
            </div>
            <div class="concept-grid">
              ${module.concepts
                .map(
                  (concept) => `
                    <article class="concept-card">
                      <strong>${concept.term}</strong>
                      <p>${concept.detail}</p>
                    </article>
                  `
                )
                .join("")}
            </div>
          </section>
          <section>
            <div class="panel-title">
              <h3>${module.codeTitle}</h3>
              <span>Java</span>
            </div>
            <pre class="code-block"><code>${escapeHtml(module.code)}</code></pre>
          </section>
        </div>

        <div class="split-section">
          <section>
            <div class="panel-title">
              <h3>Pegadinhas</h3>
              <span>prova</span>
            </div>
            <ul class="summary-list">
              ${module.pitfalls.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </section>
          <section>
            <div class="panel-title">
              <h3>Quiz rapido</h3>
              <span>${module.quiz.length}</span>
            </div>
            ${renderQuizList(module)}
          </section>
        </div>
      </article>
    </section>
  `;
}

function renderModuleSelector() {
  return `
    <div class="module-selector" role="tablist" aria-label="Topicos de estudo">
      ${modules
        .map((module) => {
          const active = module.id === state.selectedModuleId ? " is-active" : "";
          return `<button class="${active}" type="button" data-select-module="${module.id}">${module.shortTitle}</button>`;
        })
        .join("")}
    </div>
  `;
}

function renderChecklist(module) {
  const done = new Set(state.progress.checklist[module.id] ?? []);
  return `
    <ul class="checklist">
      ${module.checklist
        .map((item, index) => {
          const checked = done.has(index);
          return `
            <li>
              <button class="${checked ? "is-done" : ""}" type="button" data-check="${module.id}:${index}" aria-label="Marcar item">${checked ? icon("check") : ""}</button>
              <span>${item}</span>
            </li>
          `;
        })
        .join("")}
    </ul>
  `;
}

function renderQuizList(module) {
  return `
    <div class="quiz-list">
      ${module.quiz
        .map((question, index) => {
          const key = `${module.id}:${index}`;
          const selected = state.progress.quiz[key];
          return renderQuestionCard(question, selected, `data-quiz-answer="${key}:`);
        })
        .join("")}
    </div>
  `;
}

function renderQuestionCard(question, selected, attributePrefix) {
  return `
    <article class="quiz-card">
      <h3>${question.question}</h3>
      <div class="answer-options">
        ${question.options
          .map((option, optionIndex) => {
            const answered = selected !== undefined;
            let className = "";
            if (answered && optionIndex === question.answer) className = "is-correct";
            if (answered && optionIndex === selected && selected !== question.answer) className = "is-wrong";
            const attr = `${attributePrefix}${optionIndex}"`;
            return `<button class="${className}" type="button" ${attr}>${option}</button>`;
          })
          .join("")}
      </div>
      ${selected !== undefined ? `<p class="feedback">${question.explanation}</p>` : ""}
    </article>
  `;
}

function renderPractice() {
  return `
    <section class="page">
      ${renderModuleSelector()}
      <div class="grid two">
        <section class="panel pad">
          <div class="panel-title">
            <h3>Exercicios comentados</h3>
            <span>${selectedModule().shortTitle}</span>
          </div>
          <div class="exercise-list">
            ${selectedModule().exercises.map((exercise, index) => renderExercise(selectedModule(), exercise, index)).join("")}
          </div>
        </section>
        <aside class="panel pad">
          <div class="panel-title">
            <h3>Quiz do topico</h3>
            <span>${selectedModule().quiz.length}</span>
          </div>
          ${renderQuizList(selectedModule())}
        </aside>
      </div>
    </section>
  `;
}

function renderExercise(module, exercise, index) {
  const key = `${module.id}:${index}`;
  const revealed = state.revealedExercises[key];
  const done = Boolean(state.progress.exercises[key]);
  return `
    <article class="exercise-card">
      <h3>Exercicio ${index + 1}</h3>
      <p>${exercise.prompt}</p>
      <div class="action-row">
        <button class="secondary-button" type="button" data-reveal-exercise="${key}">${revealed ? "Ocultar resposta" : "Ver resposta"}</button>
        <button class="${done ? "primary-button" : "secondary-button"}" type="button" data-complete-exercise="${key}">${done ? "Feito" : "Marcar feito"}</button>
      </div>
      ${revealed ? `<p class="feedback">${exercise.answer}</p>` : ""}
    </article>
  `;
}

function renderFlashcards() {
  const card = flashcards[state.flashcardIndex] ?? flashcards[0];
  const module = moduleById(card.moduleId);
  const status = state.progress.flashcards[card.id];
  const known = Object.values(state.progress.flashcards).filter((value) => value === "know").length;

  return `
    <section class="page grid">
      <div class="grid three">
        ${renderMetric(`${state.flashcardIndex + 1}/${flashcards.length}`, "Cartao atual", module.shortTitle, Math.round(((state.flashcardIndex + 1) / flashcards.length) * 100))}
        ${renderMetric(`${known}`, "Marcados como sei", "flashcards", Math.round((known / flashcards.length) * 100))}
        ${renderMetric(status === "know" ? "Sei" : status === "again" ? "Rever" : "Novo", "Status", module.title, status === "know" ? 100 : status === "again" ? 35 : 0)}
      </div>
      <section class="flashcard-stage">
        <button class="flashcard" type="button" data-flip-card aria-label="Virar flashcard">
          <p>${state.flashcardFlipped ? card.back : card.front}</p>
        </button>
        <div class="action-row">
          <button class="secondary-button" type="button" data-prev-card>Anterior</button>
          <button class="danger-button" type="button" data-card-again>Rever</button>
          <button class="primary-button" type="button" data-card-know>Sei</button>
          <button class="secondary-button" type="button" data-next-card>Proximo</button>
        </div>
      </section>
    </section>
  `;
}

function renderExam() {
  if (!state.exam.started) return renderExamStart();
  if (state.exam.finished) return renderExamResults();

  const question = mockExam[state.exam.index];
  const selected = state.exam.answers[state.exam.index];
  const module = moduleById(question.moduleId);

  return `
    <section class="page exam-grid">
      <article class="panel exam-question">
        <div class="tag-row">
          <span class="tag strong">${state.exam.index + 1}/${mockExam.length}</span>
          <span class="tag">${module.title}</span>
          <span class="tag">${question.type}</span>
        </div>
        <h3>${question.question}</h3>
        <div class="answer-options">
          ${question.options
            .map((option, index) => {
              const answered = selected !== undefined;
              let className = "";
              if (answered && index === question.answer) className = "is-correct";
              if (answered && index === selected && selected !== question.answer) className = "is-wrong";
              return `<button class="${className}" type="button" data-exam-answer="${index}">${option}</button>`;
            })
            .join("")}
        </div>
        ${selected !== undefined ? `<p class="feedback">${question.explanation}</p>` : ""}
        <div class="action-row">
          <button class="secondary-button" type="button" data-exam-prev>Anterior</button>
          ${
            state.exam.index === mockExam.length - 1
              ? '<button class="primary-button" type="button" data-exam-finish>Finalizar</button>'
              : '<button class="primary-button" type="button" data-exam-next>Proxima</button>'
          }
        </div>
      </article>
      <aside class="panel pad">
        <div class="panel-title">
          <h3>Mapa</h3>
          <span>${answeredExamCount()}/${mockExam.length}</span>
        </div>
        <div class="tag-row">
          ${mockExam
            .map((_, index) => {
              const answered = state.exam.answers[index] !== undefined;
              return `<button class="tag ${answered ? "strong" : ""}" type="button" data-exam-jump="${index}">${index + 1}</button>`;
            })
            .join("")}
        </div>
      </aside>
    </section>
  `;
}

function renderExamStart() {
  const lastRun = state.progress.examRuns.at(-1);
  return `
    <section class="page grid two">
      <article class="panel pad">
        <div class="panel-title">
          <h3>Simulado de revisao</h3>
          <span>${mockExam.length} questoes</span>
        </div>
        <ul class="summary-list">
          <li>Questoes de conceito, leitura de codigo e pegadinhas frequentes.</li>
          <li>Ao responder, voce ja ve a explicacao para corrigir rapido.</li>
          <li>No final, o resultado mostra os topicos que merecem nova passada.</li>
        </ul>
        <div class="action-row">
          <button class="primary-button" type="button" data-exam-start>Comecar simulado ${icon("arrow")}</button>
        </div>
      </article>
      <aside class="panel pad">
        <div class="panel-title">
          <h3>Ultima tentativa</h3>
          <span>${lastRun ? `${lastRun.score}/${mockExam.length}` : "sem registro"}</span>
        </div>
        <div class="empty-state">
          ${lastRun ? `Resultado salvo: ${lastRun.percent}% de acerto.` : "Assim que finalizar um simulado, o resultado aparece aqui."}
        </div>
      </aside>
    </section>
  `;
}

function renderExamResults() {
  const score = state.exam.answers.filter((selected, index) => selected === mockExam[index].answer).length;
  const percent = Math.round((score / mockExam.length) * 100);
  const weak = wrongCountsByModule();

  return `
    <section class="page grid">
      <div class="grid three">
        ${renderMetric(`${score}/${mockExam.length}`, "Resultado", `${percent}% de acerto`, percent)}
        ${renderMetric(`${answeredExamCount()}`, "Respondidas", "questoes", Math.round((answeredExamCount() / mockExam.length) * 100))}
        ${renderMetric(`${weak.length}`, "Topicos para revisar", "com erro", weak.length ? 30 : 100)}
      </div>
      <div class="grid two">
        <section class="panel pad">
          <div class="panel-title">
            <h3>Revisao do simulado</h3>
            <span>${percent}%</span>
          </div>
          <div class="result-list">
            ${mockExam
              .map((question, index) => {
                const selected = state.exam.answers[index];
                const correct = selected === question.answer;
                return `
                  <article class="result-item">
                    <strong>${index + 1}. ${correct ? "Correta" : "Rever"} - ${moduleById(question.moduleId).shortTitle}</strong>
                    <p>${question.explanation}</p>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>
        <aside class="panel pad">
          <div class="panel-title">
            <h3>Proxima revisao</h3>
            <span>${icon("target")}</span>
          </div>
          <div class="tag-row">
            ${
              weak.length
                ? weak.map(([moduleId, count]) => `<span class="tag">${moduleById(moduleId).title}: ${count}</span>`).join("")
                : '<span class="tag">Nenhum erro no simulado</span>'
            }
          </div>
          <div class="action-row">
            <button class="primary-button" type="button" data-exam-restart>Refazer</button>
            <button class="secondary-button" type="button" data-nav="theory">Voltar para teoria</button>
          </div>
        </aside>
      </div>
    </section>
  `;
}

function answeredExamCount() {
  return state.exam.answers.filter((answer) => answer !== undefined).length;
}

function bindEvents() {
  app.querySelectorAll("[data-nav]").forEach((button) => {
    button.addEventListener("click", () => setState({ view: button.dataset.nav }));
  });

  app.querySelectorAll("[data-open-module]").forEach((card) => {
    card.addEventListener("click", () =>
      setState({ selectedModuleId: card.dataset.openModule, view: "theory" })
    );
  });

  app.querySelectorAll("[data-select-module]").forEach((button) => {
    button.addEventListener("click", () => setState({ selectedModuleId: button.dataset.selectModule }));
  });

  app.querySelectorAll("[data-check]").forEach((button) => {
    button.addEventListener("click", () => {
      const [moduleId, indexValue] = button.dataset.check.split(":");
      const index = Number(indexValue);
      const current = new Set(state.progress.checklist[moduleId] ?? []);
      if (current.has(index)) current.delete(index);
      else current.add(index);
      state.progress.checklist[moduleId] = [...current].sort((a, b) => a - b);
      saveProgress();
      render();
    });
  });

  app.querySelectorAll("[data-quiz-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      const [moduleId, questionIndex, selectedIndex] = button.dataset.quizAnswer.split(":");
      state.progress.quiz[`${moduleId}:${questionIndex}`] = Number(selectedIndex);
      saveProgress();
      render();
    });
  });

  app.querySelectorAll("[data-reveal-exercise]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.revealExercise;
      state.revealedExercises = { ...state.revealedExercises, [key]: !state.revealedExercises[key] };
      render();
    });
  });

  app.querySelectorAll("[data-complete-exercise]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.completeExercise;
      state.progress.exercises[key] = !state.progress.exercises[key];
      saveProgress();
      render();
    });
  });

  const flashcardButton = app.querySelector("[data-flip-card]");
  if (flashcardButton) {
    flashcardButton.addEventListener("click", () =>
      setState({ flashcardFlipped: !state.flashcardFlipped })
    );
  }

  const prevCard = app.querySelector("[data-prev-card]");
  if (prevCard) {
    prevCard.addEventListener("click", () => {
      const nextIndex = (state.flashcardIndex - 1 + flashcards.length) % flashcards.length;
      setState({ flashcardIndex: nextIndex, flashcardFlipped: false });
    });
  }

  const nextCard = app.querySelector("[data-next-card]");
  if (nextCard) {
    nextCard.addEventListener("click", () => advanceCard());
  }

  const cardKnow = app.querySelector("[data-card-know]");
  if (cardKnow) {
    cardKnow.addEventListener("click", () => {
      const card = flashcards[state.flashcardIndex];
      state.progress.flashcards[card.id] = "know";
      saveProgress();
      advanceCard();
    });
  }

  const cardAgain = app.querySelector("[data-card-again]");
  if (cardAgain) {
    cardAgain.addEventListener("click", () => {
      const card = flashcards[state.flashcardIndex];
      state.progress.flashcards[card.id] = "again";
      saveProgress();
      advanceCard();
    });
  }

  const examStart = app.querySelector("[data-exam-start]");
  if (examStart) {
    examStart.addEventListener("click", () => {
      setState({
        exam: {
          started: true,
          index: 0,
          answers: Array(mockExam.length).fill(undefined),
          finished: false
        }
      });
    });
  }

  app.querySelectorAll("[data-exam-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      const answers = [...state.exam.answers];
      answers[state.exam.index] = Number(button.dataset.examAnswer);
      setState({ exam: { ...state.exam, answers } });
    });
  });

  const examPrev = app.querySelector("[data-exam-prev]");
  if (examPrev) {
    examPrev.addEventListener("click", () =>
      setState({ exam: { ...state.exam, index: Math.max(0, state.exam.index - 1) } })
    );
  }

  const examNext = app.querySelector("[data-exam-next]");
  if (examNext) {
    examNext.addEventListener("click", () =>
      setState({
        exam: { ...state.exam, index: Math.min(mockExam.length - 1, state.exam.index + 1) }
      })
    );
  }

  app.querySelectorAll("[data-exam-jump]").forEach((button) => {
    button.addEventListener("click", () =>
      setState({ exam: { ...state.exam, index: Number(button.dataset.examJump) } })
    );
  });

  const examFinish = app.querySelector("[data-exam-finish]");
  if (examFinish) {
    examFinish.addEventListener("click", () => {
      const score = state.exam.answers.filter((selected, index) => selected === mockExam[index].answer)
        .length;
      const percent = Math.round((score / mockExam.length) * 100);
      state.progress.examRuns.push({ score, percent, at: new Date().toISOString() });
      saveProgress();
      setState({ exam: { ...state.exam, finished: true } });
    });
  }

  const examRestart = app.querySelector("[data-exam-restart]");
  if (examRestart) {
    examRestart.addEventListener("click", () =>
      setState({
        exam: {
          started: true,
          index: 0,
          answers: Array(mockExam.length).fill(undefined),
          finished: false
        }
      })
    );
  }
}

function advanceCard() {
  const nextIndex = (state.flashcardIndex + 1) % flashcards.length;
  setState({ flashcardIndex: nextIndex, flashcardFlipped: false });
}

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

render();
