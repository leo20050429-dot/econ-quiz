(() => {
  "use strict";

  const STORAGE_KEY = "econ_quiz_state_v1";
  const ALL_QUESTIONS = window.ECON_QUESTIONS || [];
  const TOPICS = [
    "全部主題",
    ...Array.from(new Set(ALL_QUESTIONS.map((q) => q.topic)))
  ];

  // ==================== STATE ====================
  const defaultState = {
    theme: "light",
    mode: "practice", // practice | exam | wrong | bookmark | browse
    topic: "全部主題",
    dedup: false,
    onlyUnanswered: false,
    shuffle: false,
    autoNext: false,
    answers: {}, // { [qId]: { selected: "A", correct: true } }
    wrongIds: [], // [qId, ...]
    bookmarks: [], // [qId, ...]
    currentId: 1
  };

  let state = loadState();
  let practiceQueue = [];
  let practiceIdx = 0;
  let autoNextTimer = null;

  // Exam session state (ephemeral)
  let exam = {
    active: false,
    finished: false,
    count: 30,
    questions: [], // [{ ...q, shuffledOptions: [...] }]
    answers: {}, // { [idx]: "A" } (stores ORIGINAL key)
    flagged: new Set(),
    currentIdx: 0,
    startTime: 0,
    elapsedSec: 0,
    timerHandle: null,
    reviewFilter: "all"
  };

  // ==================== DOM REFS ====================
  const $ = (id) => document.getElementById(id);

  const els = {
    headerStats: $("headerStats"),
    themeToggle: $("themeToggle"),
    themeIcon: $("themeIcon"),
    resetBtn: $("resetBtn"),
    navTabs: document.querySelectorAll(".nav-tab"),
    wrongCountBadge: $("wrongCountBadge"),
    bookmarkCountBadge: $("bookmarkCountBadge"),

    // Views
    practiceView: $("practiceView"),
    examView: $("examView"),
    browseView: $("browseView"),

    // Practice controls
    topicFilter: $("topicFilter"),
    dedupToggle: $("dedupToggle"),
    unansweredToggle: $("unansweredToggle"),
    unansweredWrap: $("unansweredWrap"),
    shuffleToggle: $("shuffleToggle"),
    shuffleWrap: $("shuffleWrap"),
    autoNextToggle: $("autoNextToggle"),
    practiceProgressFill: $("practiceProgressFill"),
    practiceProgressText: $("practiceProgressText"),

    // Practice card
    practiceEmpty: $("practiceEmpty"),
    emptyIcon: $("emptyIcon"),
    emptyTitle: $("emptyTitle"),
    emptyDesc: $("emptyDesc"),
    emptyActionBtn: $("emptyActionBtn"),
    questionCard: $("questionCard"),
    qNumber: $("qNumber"),
    qTopic: $("qTopic"),
    qDup: $("qDup"),
    bookmarkBtn: $("bookmarkBtn"),
    bookmarkIcon: $("bookmarkIcon"),
    qStem: $("qStem"),
    optionsList: $("optionsList"),
    explanationBox: $("explanationBox"),
    expStatus: $("expStatus"),
    removeWrongBtn: $("removeWrongBtn"),
    expNote: $("expNote"),
    expText: $("expText"),
    prevBtn: $("prevBtn"),
    nextBtn: $("nextBtn"),
    openMapBtn: $("openMapBtn"),

    // Exam
    examSetup: $("examSetup"),
    examCountGroup: $("examCountGroup"),
    examTopic: $("examTopic"),
    examDedup: $("examDedup"),
    examShuffleOpts: $("examShuffleOpts"),
    startExamBtn: $("startExamBtn"),

    examActive: $("examActive"),
    examTimer: $("examTimer"),
    examAnsweredCount: $("examAnsweredCount"),
    examMapBtn: $("examMapBtn"),
    submitExamBtn: $("submitExamBtn"),
    examQIndex: $("examQIndex"),
    examQTopic: $("examQTopic"),
    examOrigId: $("examOrigId"),
    examFlagBtn: $("examFlagBtn"),
    examQStem: $("examQStem"),
    examOptionsList: $("examOptionsList"),
    examPrevBtn: $("examPrevBtn"),
    examNextBtn: $("examNextBtn"),
    examQuitBtn: $("examQuitBtn"),

    examResult: $("examResult"),
    scoreRing: $("scoreRing"),
    resultScore: $("resultScore"),
    resultHeadline: $("resultHeadline"),
    resCorrect: $("resCorrect"),
    resWrong: $("resWrong"),
    resTotal: $("resTotal"),
    resTime: $("resTime"),
    retakeExamBtn: $("retakeExamBtn"),
    goWrongAfterExamBtn: $("goWrongAfterExamBtn"),
    topicBreakdownList: $("topicBreakdownList"),
    examReviewList: $("examReviewList"),

    // Browse
    browseSearch: $("browseSearch"),
    browseTopic: $("browseTopic"),
    browseDedup: $("browseDedup"),
    browseShowAns: $("browseShowAns"),
    browseCount: $("browseCount"),
    browseList: $("browseList"),

    // Modal & Toast
    mapModal: $("mapModal"),
    mapModalTitle: $("mapModalTitle"),
    mapLegend: $("mapLegend"),
    mapBackdrop: $("mapBackdrop"),
    closeMapBtn: $("closeMapBtn"),
    mapGrid: $("mapGrid"),
    toast: $("toast")
  };

  // ==================== PERSISTENCE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        answers: parsed.answers || {},
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : []
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  // ==================== HELPERS ====================
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 2200);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    els.themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function populateTopicSelects() {
    const html = TOPICS.map((t) => {
      const count =
        t === "全部主題"
          ? ALL_QUESTIONS.length
          : ALL_QUESTIONS.filter((q) => q.topic === t).length;
      return `<option value="${t}">${t} (${count})</option>`;
    }).join("");
    els.topicFilter.innerHTML = html;
    els.examTopic.innerHTML = html;
    els.browseTopic.innerHTML = html;
    els.topicFilter.value = state.topic;
  }

  function updateHeaderStats() {
    const pool = state.dedup
      ? ALL_QUESTIONS.filter((q) => !q.duplicateOf)
      : ALL_QUESTIONS;
    const answeredList = pool.filter((q) => state.answers[q.id]);
    const correctCount = answeredList.filter((q) => state.answers[q.id].correct).length;
    const acc =
      answeredList.length > 0
        ? `${Math.round((correctCount / answeredList.length) * 100)}%`
        : "—";

    els.headerStats.textContent = `已作答 ${answeredList.length} / ${pool.length} · 正確率 ${acc}`;
    els.wrongCountBadge.textContent = state.wrongIds.length;
    els.bookmarkCountBadge.textContent = state.bookmarks.length;
  }

  // ==================== MODE SWITCHING ====================
  function setMode(mode) {
    clearTimeout(autoNextTimer);
    state.mode = mode;
    saveState();

    els.navTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
    });

    els.practiceView.classList.add("hidden");
    els.examView.classList.add("hidden");
    els.browseView.classList.add("hidden");

    if (mode === "practice" || mode === "wrong" || mode === "bookmark") {
      els.practiceView.classList.remove("hidden");
      const isPractice = mode === "practice";
      els.unansweredWrap.classList.toggle("hidden", !isPractice);
      buildPracticeQueue(true);
      renderPracticeQuestion();
    } else if (mode === "exam") {
      els.examView.classList.remove("hidden");
      renderExamState();
    } else if (mode === "browse") {
      els.browseView.classList.remove("hidden");
      renderBrowseList();
    }
  }

  // ==================== PRACTICE / WRONG / BOOKMARK ====================
  function buildPracticeQueue(preserveCurrent = false) {
    const prevId =
      preserveCurrent && practiceQueue[practiceIdx]
        ? practiceQueue[practiceIdx].id
        : state.currentId;

    let list = ALL_QUESTIONS.slice();

    if (state.mode === "wrong") {
      const wrongSet = new Set(state.wrongIds);
      list = list.filter((q) => wrongSet.has(q.id));
    } else if (state.mode === "bookmark") {
      const bmSet = new Set(state.bookmarks);
      list = list.filter((q) => bmSet.has(q.id));
    }

    if (state.dedup) {
      list = list.filter((q) => !q.duplicateOf);
    }

    if (state.topic !== "全部主題") {
      list = list.filter((q) => q.topic === state.topic);
    }

    if (state.mode === "practice" && state.onlyUnanswered) {
      list = list.filter((q) => !state.answers[q.id]);
    }

    if (state.shuffle) {
      list = shuffleArray(list);
    }

    practiceQueue = list;

    if (practiceQueue.length === 0) {
      practiceIdx = 0;
      return;
    }

    const foundIdx = practiceQueue.findIndex((q) => q.id === prevId);
    practiceIdx = foundIdx >= 0 ? foundIdx : 0;
  }

  function renderPracticeQuestion() {
    updateHeaderStats();

    if (practiceQueue.length === 0) {
      els.questionCard.classList.add("hidden");
      els.practiceEmpty.classList.remove("hidden");
      els.practiceProgressFill.style.width = "0%";
      els.practiceProgressText.textContent = "0 / 0";

      if (state.mode === "wrong") {
        els.emptyIcon.textContent = "✨";
        els.emptyTitle.textContent = "錯題本是空的！";
        els.emptyDesc.textContent = "太棒了，目前沒有待複習的錯題。去刷題或做一次模擬測驗吧！";
        els.emptyActionBtn.textContent = "前往循序刷題";
      } else if (state.mode === "bookmark") {
        els.emptyIcon.textContent = "☆";
        els.emptyTitle.textContent = "還沒有收藏任何題目";
        els.emptyDesc.textContent = "在刷題時點擊右上角「收藏」按鈕（或按 S 鍵），即可加入重點複習清單。";
        els.emptyActionBtn.textContent = "前往循序刷題";
      } else {
        els.emptyIcon.textContent = "🎉";
        els.emptyTitle.textContent = "此篩選範圍的題目都已完成！";
        els.emptyDesc.textContent = "可以關閉「只看未作答」或切換其他主題繼續複習。";
        els.emptyActionBtn.textContent = "顯示全部題目";
      }
      return;
    }

    els.practiceEmpty.classList.add("hidden");
    els.questionCard.classList.remove("hidden");

    const q = practiceQueue[practiceIdx];
    state.currentId = q.id;
    saveState();

    // Progress bar
    const pct = Math.round(((practiceIdx + 1) / practiceQueue.length) * 100);
    els.practiceProgressFill.style.width = `${pct}%`;
    els.practiceProgressText.textContent = `${practiceIdx + 1} / ${practiceQueue.length}`;

    // Meta
    els.qNumber.textContent = `第 ${q.id} 題`;
    els.qTopic.textContent = q.topic;
    if (q.duplicateOf) {
      els.qDup.textContent = `同第 ${q.duplicateOf} 題`;
      els.qDup.classList.remove("hidden");
    } else {
      els.qDup.classList.add("hidden");
    }

    const isBookmarked = state.bookmarks.includes(q.id);
    els.bookmarkBtn.classList.toggle("active", isBookmarked);
    els.bookmarkIcon.textContent = isBookmarked ? "★" : "☆";

    els.qStem.textContent = q.question;

    // Answer state: in wrong-review mode we let user re-attempt smoothly unless just answered in this view
    const record = state.mode === "wrong" ? q._sessionAttempt : state.answers[q.id];

    els.optionsList.innerHTML = "";
    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.key = opt.key;

      let badgeText = "";
      if (record) {
        btn.disabled = true;
        if (opt.key === q.answer) {
          btn.classList.add("correct");
          badgeText = "✓ 正解";
        } else if (opt.key === record.selected) {
          btn.classList.add("wrong");
          badgeText = "✕ 你的選擇";
        } else {
          btn.classList.add("dimmed");
        }
      }

      btn.innerHTML = `
        <span class="option-key">${opt.key}</span>
        <span class="option-text">${opt.text}</span>
        ${badgeText ? `<span class="option-badge">${badgeText}</span>` : ""}
      `;

      btn.addEventListener("click", () => handlePracticeAnswer(q, opt.key));
      els.optionsList.appendChild(btn);
    });

    // Explanation box
    if (record) {
      els.explanationBox.classList.remove("hidden", "is-correct", "is-wrong");
      els.explanationBox.classList.add(record.correct ? "is-correct" : "is-wrong");
      els.expStatus.textContent = record.correct
        ? `✓ 答對了！正確答案是 (${q.answer})`
        : `✕ 答錯了，你選 (${record.selected})，正確答案是 (${q.answer})`;

      if (q.note) {
        els.expNote.textContent = `⚠ ${q.note}`;
        els.expNote.classList.remove("hidden");
      } else {
        els.expNote.classList.add("hidden");
      }
      els.expText.textContent = q.explanation;

      const inWrongList = state.wrongIds.includes(q.id);
      els.removeWrongBtn.classList.toggle("hidden", !(inWrongList && record.correct));
    } else {
      els.explanationBox.classList.add("hidden");
    }

    els.prevBtn.disabled = practiceIdx === 0;
    els.nextBtn.textContent =
      practiceIdx === practiceQueue.length - 1 ? "已達最後一題" : "下一題 →";
    els.nextBtn.disabled = practiceIdx === practiceQueue.length - 1;
  }

  function handlePracticeAnswer(q, selectedKey) {
    clearTimeout(autoNextTimer);
    const isCorrect = selectedKey === q.answer;
    const record = { selected: selectedKey, correct: isCorrect };

    state.answers[q.id] = record;
    if (state.mode === "wrong") {
      q._sessionAttempt = record;
    }

    if (!isCorrect && !state.wrongIds.includes(q.id)) {
      state.wrongIds.push(q.id);
    }

    saveState();
    renderPracticeQuestion();

    if (isCorrect && state.autoNext && practiceIdx < practiceQueue.length - 1) {
      autoNextTimer = setTimeout(() => {
        practiceIdx += 1;
        renderPracticeQuestion();
      }, 750);
    }
  }

  function toggleBookmark(qId) {
    const idx = state.bookmarks.indexOf(qId);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
      showToast(`已取消收藏第 ${qId} 題`);
    } else {
      state.bookmarks.push(qId);
      showToast(`已收藏第 ${qId} 題`);
    }
    saveState();
    updateHeaderStats();

    if (state.mode === "bookmark") {
      buildPracticeQueue(false);
    }
    if (state.mode === "practice" || state.mode === "wrong" || state.mode === "bookmark") {
      renderPracticeQuestion();
    } else if (state.mode === "browse") {
      renderBrowseList();
    }
  }

  function redoCurrentQuestion() {
    if (!practiceQueue.length) return;
    const q = practiceQueue[practiceIdx];
    delete state.answers[q.id];
    delete q._sessionAttempt;
    saveState();
    renderPracticeQuestion();
    showToast(`已清除第 ${q.id} 題作答狀態`);
  }

  // ==================== EXAM MODE ====================
  function renderExamState() {
    els.examSetup.classList.toggle("hidden", exam.active || exam.finished);
    els.examActive.classList.toggle("hidden", !exam.active);
    els.examResult.classList.toggle("hidden", !exam.finished);

    if (exam.active) {
      renderExamQuestion();
    }
  }

  function startExam() {
    let pool = ALL_QUESTIONS.slice();
    if (els.examDedup.checked) {
      pool = pool.filter((q) => !q.duplicateOf);
    }
    const chosenTopic = els.examTopic.value;
    if (chosenTopic !== "全部主題") {
      pool = pool.filter((q) => q.topic === chosenTopic);
    }
    if (pool.length === 0) {
      showToast("此範圍沒有可抽題目");
      return;
    }

    const shuffleOpts = els.examShuffleOpts.checked;
    const shuffled = shuffleArray(pool);
    const take = Math.min(exam.count, shuffled.length);
    const labels = ["A", "B", "C", "D", "E"];

    exam.questions = shuffled.slice(0, take).map((q) => {
      const opts = shuffleOpts ? shuffleArray(q.options) : q.options.slice();
      return {
        ...q,
        displayOptions: opts.map((o, i) => ({
          displayKey: labels[i],
          origKey: o.key,
          text: o.text
        }))
      };
    });

    exam.answers = {};
    exam.flagged = new Set();
    exam.currentIdx = 0;
    exam.active = true;
    exam.finished = false;
    exam.elapsedSec = 0;
    exam.startTime = Date.now();

    clearInterval(exam.timerHandle);
    els.examTimer.textContent = "00:00";
    exam.timerHandle = setInterval(() => {
      exam.elapsedSec = Math.floor((Date.now() - exam.startTime) / 1000);
      els.examTimer.textContent = formatTime(exam.elapsedSec);
    }, 1000);

    renderExamState();
  }

  function renderExamQuestion() {
    const q = exam.questions[exam.currentIdx];
    const total = exam.questions.length;
    const answeredCount = Object.keys(exam.answers).length;

    els.examAnsweredCount.textContent = `${answeredCount} / ${total}`;
    els.examQIndex.textContent = `第 ${exam.currentIdx + 1} / ${total} 題`;
    els.examQTopic.textContent = q.topic;
    els.examOrigId.textContent = `原題 #${q.id}`;
    els.examQStem.textContent = q.question;

    const isFlagged = exam.flagged.has(exam.currentIdx);
    els.examFlagBtn.classList.toggle("active", isFlagged);

    const chosenOrigKey = exam.answers[exam.currentIdx];
    els.examOptionsList.innerHTML = "";

    q.displayOptions.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      if (chosenOrigKey === opt.origKey) {
        btn.classList.add("selected");
      }
      btn.innerHTML = `
        <span class="option-key">${opt.displayKey}</span>
        <span class="option-text">${opt.text}</span>
      `;
      btn.addEventListener("click", () => {
        exam.answers[exam.currentIdx] = opt.origKey;
        renderExamQuestion();
      });
      els.examOptionsList.appendChild(btn);
    });

    els.examPrevBtn.disabled = exam.currentIdx === 0;
    els.examNextBtn.textContent =
      exam.currentIdx === total - 1 ? "完成並交卷" : "下一題 →";
  }

  function submitExam() {
    const total = exam.questions.length;
    const unanswered = total - Object.keys(exam.answers).length;
    if (
      unanswered > 0 &&
      !confirm(`還有 ${unanswered} 題尚未作答，確定要現在交卷計分嗎？`)
    ) {
      return;
    }

    clearInterval(exam.timerHandle);
    exam.active = false;
    exam.finished = true;

    let correct = 0;
    const topicMap = {};

    exam.questions.forEach((q, idx) => {
      const userOrig = exam.answers[idx];
      const isCorrect = userOrig === q.answer;
      if (isCorrect) correct += 1;

      if (!topicMap[q.topic]) topicMap[q.topic] = { total: 0, correct: 0 };
      topicMap[q.topic].total += 1;
      if (isCorrect) topicMap[q.topic].correct += 1;

      // Sync wrong answers into wrong notebook
      if (!isCorrect && !state.wrongIds.includes(q.id)) {
        state.wrongIds.push(q.id);
      }
      if (userOrig) {
        state.answers[q.id] = { selected: userOrig, correct: isCorrect };
      }
    });

    saveState();
    updateHeaderStats();

    const score = Math.round((correct / total) * 100);
    els.resultScore.textContent = score;
    els.scoreRing.classList.remove("pass", "fail");
    els.scoreRing.classList.add(score >= 60 ? "pass" : "fail");

    if (score >= 90) els.resultHeadline.textContent = "表現超群！觀念非常扎實！";
    else if (score >= 75) els.resultHeadline.textContent = "成績優良，繼續保持！";
    else if (score >= 60) els.resultHeadline.textContent = "順利及格，錯題再加強就穩了！";
    else els.resultHeadline.textContent = "再接再厲！建議先複習下方錯題解析。";

    els.resCorrect.textContent = correct;
    els.resWrong.textContent = total - correct;
    els.resTotal.textContent = total;
    els.resTime.textContent = formatTime(exam.elapsedSec);

    // Topic breakdown
    els.topicBreakdownList.innerHTML = Object.entries(topicMap)
      .map(([topic, stat]) => {
        const pct = Math.round((stat.correct / stat.total) * 100);
        const cls = pct < 60 ? "low" : pct < 80 ? "mid" : "";
        return `
          <div class="breakdown-item">
            <span>${topic}</span>
            <div class="breakdown-bar">
              <div class="breakdown-bar-fill ${cls}" style="width:${pct}%"></div>
            </div>
            <span class="breakdown-score">${stat.correct}/${stat.total} (${pct}%)</span>
          </div>
        `;
      })
      .join("");

    exam.reviewFilter = "all";
    document
      .querySelectorAll("[data-review-filter]")
      .forEach((b) => b.classList.toggle("active", b.dataset.reviewFilter === "all"));

    renderExamReviewList();
    renderExamState();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamReviewList() {
    const items = exam.questions
      .map((q, idx) => ({
        q,
        idx,
        userOrig: exam.answers[idx],
        isCorrect: exam.answers[idx] === q.answer
      }))
      .filter((item) => (exam.reviewFilter === "wrong" ? !item.isCorrect : true));

    if (items.length === 0) {
      els.examReviewList.innerHTML = `<div class="empty-state"><p>全部答對，沒有錯題可檢討！🎉</p></div>`;
      return;
    }

    els.examReviewList.innerHTML = items
      .map(({ q, idx, userOrig, isCorrect }) => {
        const optsHtml = q.displayOptions
          .map((o) => {
            const isAns = o.origKey === q.answer;
            const isUserWrong = userOrig === o.origKey && !isAns;
            const cls = isAns ? "is-ans" : isUserWrong ? "is-user-wrong" : "";
            return `<div class="browse-opt ${cls}">(${o.displayKey}) ${o.text}</div>`;
          })
          .join("");

        const chosenDisp = q.displayOptions.find((o) => o.origKey === userOrig);
        const ansDisp = q.displayOptions.find((o) => o.origKey === q.answer);
        const statusBadge = isCorrect
          ? `<span class="badge" style="background:var(--success-bg);color:var(--success)">✓ 答對</span>`
          : `<span class="badge badge-danger">✕ ${
              chosenDisp ? `選 (${chosenDisp.displayKey})` : "未作答"
            } · 正解 (${ansDisp.displayKey})</span>`;

        return `
          <div class="card browse-item">
            <div class="browse-item-head">
              <div class="q-meta-left">
                <span class="q-number">考題 #${idx + 1}（原題 ${q.id}）</span>
                <span class="q-topic">${q.topic}</span>
                ${statusBadge}
              </div>
            </div>
            <p class="browse-q-text">${q.question}</p>
            <div class="browse-options">${optsHtml}</div>
            <p class="browse-exp"><strong>解析：</strong>${q.explanation}</p>
          </div>
        `;
      })
      .join("");
  }

  // ==================== BROWSE / SEARCH VIEW ====================
  function renderBrowseList() {
    const keyword = els.browseSearch.value.trim().toLowerCase();
    const topic = els.browseTopic.value;
    const dedup = els.browseDedup.checked;
    const showAns = els.browseShowAns.checked;

    let list = ALL_QUESTIONS.slice();
    if (dedup) list = list.filter((q) => !q.duplicateOf);
    if (topic !== "全部主題") list = list.filter((q) => q.topic === topic);
    if (keyword) {
      list = list.filter((q) => {
        const haystack = [
          String(q.id),
          q.topic,
          q.question,
          q.explanation,
          ...q.options.map((o) => o.text)
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(keyword);
      });
    }

    els.browseCount.textContent = `共 ${list.length} 題`;

    if (list.length === 0) {
      els.browseList.innerHTML = `
        <div class="card empty-state">
          <div class="empty-icon">🔍</div>
          <h2>找不到符合的題目</h2>
          <p>請嘗試其他關鍵字或切換主題篩選。</p>
        </div>
      `;
      return;
    }

    els.browseList.innerHTML = list
      .map((q) => {
        const isBm = state.bookmarks.includes(q.id);
        const dupTag = q.duplicateOf
          ? `<span class="q-dup">同第 ${q.duplicateOf} 題</span>`
          : "";
        const optsHtml = q.options
          .map((o) => {
            const cls = showAns && o.key === q.answer ? "is-ans" : "";
            return `<div class="browse-opt ${cls}">(${o.key}) ${o.text}</div>`;
          })
          .join("");

        return `
          <div class="card browse-item">
            <div class="browse-item-head">
              <div class="q-meta-left">
                <span class="q-number">第 ${q.id} 題</span>
                <span class="q-topic">${q.topic}</span>
                ${dupTag}
              </div>
              <button class="bookmark-btn ${isBm ? "active" : ""}" data-bm-id="${q.id}">
                <span>${isBm ? "★" : "☆"}</span>
                <span>${isBm ? "已收藏" : "收藏"}</span>
              </button>
            </div>
            <p class="browse-q-text">${q.question}</p>
            <div class="browse-options">${optsHtml}</div>
            ${
              showAns
                ? `<p class="browse-exp"><strong>答案：(${q.answer})</strong>　${q.explanation}</p>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    els.browseList.querySelectorAll("[data-bm-id]").forEach((btn) => {
      btn.addEventListener("click", () => toggleBookmark(Number(btn.dataset.bmId)));
    });
  }

  // ==================== QUESTION MAP MODAL ====================
  function openQuestionMap(isExamMap = false) {
    els.mapGrid.innerHTML = "";
    els.mapModalTitle.textContent = isExamMap ? "模擬考答題卡" : "題號一覽";

    if (isExamMap) {
      els.mapLegend.innerHTML = `
        <span><i class="swatch swatch-current"></i>已答／目前</span>
        <span><i class="swatch swatch-unanswered"></i>未答</span>
        <span><i class="swatch" style="background:var(--amber)"></i>標記待查</span>
      `;
      exam.questions.forEach((_, idx) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "map-cell";
        cell.textContent = idx + 1;
        if (exam.answers[idx]) cell.classList.add("answered");
        if (exam.flagged.has(idx)) cell.classList.add("flagged");
        if (idx === exam.currentIdx) cell.classList.add("current");
        cell.addEventListener("click", () => {
          exam.currentIdx = idx;
          renderExamQuestion();
          closeQuestionMap();
        });
        els.mapGrid.appendChild(cell);
      });
    } else {
      els.mapLegend.innerHTML = `
        <span><i class="swatch swatch-correct"></i>答對</span>
        <span><i class="swatch swatch-wrong"></i>答錯</span>
        <span><i class="swatch swatch-current"></i>目前</span>
        <span><i class="swatch swatch-unanswered"></i>未作答</span>
      `;
      practiceQueue.forEach((q, idx) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "map-cell";
        cell.textContent = q.id;
        const rec = state.answers[q.id];
        if (rec) cell.classList.add(rec.correct ? "correct" : "wrong");
        if (state.bookmarks.includes(q.id)) cell.classList.add("flagged");
        if (idx === practiceIdx) cell.classList.add("current");
        cell.addEventListener("click", () => {
          practiceIdx = idx;
          renderPracticeQuestion();
          closeQuestionMap();
        });
        els.mapGrid.appendChild(cell);
      });
    }

    els.mapModal.classList.remove("hidden");
  }

  function closeQuestionMap() {
    els.mapModal.classList.add("hidden");
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Theme
    els.themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    // Reset
    els.resetBtn.addEventListener("click", () => {
      if (!confirm("確定要清除所有作答紀錄與錯題本？（收藏題可保留，若要一併清除請再確認）")) {
        return;
      }
      state.answers = {};
      state.wrongIds = [];
      ALL_QUESTIONS.forEach((q) => delete q._sessionAttempt);
      saveState();
      updateHeaderStats();
      if (state.mode === "practice" || state.mode === "wrong" || state.mode === "bookmark") {
        buildPracticeQueue(false);
        renderPracticeQuestion();
      }
      showToast("已重置所有作答紀錄");
    });

    // Tabs
    els.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => setMode(tab.dataset.mode));
    });

    // Practice filters
    els.topicFilter.addEventListener("change", () => {
      state.topic = els.topicFilter.value;
      saveState();
      buildPracticeQueue(false);
      renderPracticeQuestion();
    });

    els.dedupToggle.addEventListener("change", () => {
      state.dedup = els.dedupToggle.checked;
      saveState();
      buildPracticeQueue(true);
      renderPracticeQuestion();
    });

    els.unansweredToggle.addEventListener("change", () => {
      state.onlyUnanswered = els.unansweredToggle.checked;
      saveState();
      buildPracticeQueue(false);
      renderPracticeQuestion();
    });

    els.shuffleToggle.addEventListener("change", () => {
      state.shuffle = els.shuffleToggle.checked;
      saveState();
      buildPracticeQueue(false);
      renderPracticeQuestion();
    });

    els.autoNextToggle.addEventListener("change", () => {
      state.autoNext = els.autoNextToggle.checked;
      saveState();
    });

    els.bookmarkBtn.addEventListener("click", () => {
      if (!practiceQueue.length) return;
      toggleBookmark(practiceQueue[practiceIdx].id);
    });

    els.removeWrongBtn.addEventListener("click", () => {
      if (!practiceQueue.length) return;
      const q = practiceQueue[practiceIdx];
      state.wrongIds = state.wrongIds.filter((id) => id !== q.id);
      delete q._sessionAttempt;
      saveState();
      showToast(`第 ${q.id} 題已移出錯題本`);
      if (state.mode === "wrong") {
        buildPracticeQueue(false);
      }
      renderPracticeQuestion();
    });

    els.prevBtn.addEventListener("click", () => {
      if (practiceIdx > 0) {
        clearTimeout(autoNextTimer);
        practiceIdx -= 1;
        renderPracticeQuestion();
      }
    });

    els.nextBtn.addEventListener("click", () => {
      if (practiceIdx < practiceQueue.length - 1) {
        clearTimeout(autoNextTimer);
        practiceIdx += 1;
        renderPracticeQuestion();
      }
    });

    els.openMapBtn.addEventListener("click", () => openQuestionMap(false));

    els.emptyActionBtn.addEventListener("click", () => {
      if (state.mode === "wrong" || state.mode === "bookmark") {
        setMode("practice");
      } else {
        state.onlyUnanswered = false;
        state.topic = "全部主題";
        els.unansweredToggle.checked = false;
        els.topicFilter.value = "全部主題";
        saveState();
        buildPracticeQueue(false);
        renderPracticeQuestion();
      }
    });

    // Exam events
    els.examCountGroup.querySelectorAll(".pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        els.examCountGroup
          .querySelectorAll(".pill-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        exam.count = Number(btn.dataset.val);
      });
    });

    els.startExamBtn.addEventListener("click", startExam);
    els.examMapBtn.addEventListener("click", () => openQuestionMap(true));
    els.submitExamBtn.addEventListener("click", submitExam);

    els.examFlagBtn.addEventListener("click", () => {
      if (exam.flagged.has(exam.currentIdx)) exam.flagged.delete(exam.currentIdx);
      else exam.flagged.add(exam.currentIdx);
      renderExamQuestion();
    });

    els.examPrevBtn.addEventListener("click", () => {
      if (exam.currentIdx > 0) {
        exam.currentIdx -= 1;
        renderExamQuestion();
      }
    });

    els.examNextBtn.addEventListener("click", () => {
      if (exam.currentIdx < exam.questions.length - 1) {
        exam.currentIdx += 1;
        renderExamQuestion();
      } else {
        submitExam();
      }
    });

    els.examQuitBtn.addEventListener("click", () => {
      if (!confirm("確定要放棄本次模擬測驗嗎？")) return;
      clearInterval(exam.timerHandle);
      exam.active = false;
      exam.finished = false;
      renderExamState();
    });

    els.retakeExamBtn.addEventListener("click", () => {
      exam.finished = false;
      exam.active = false;
      renderExamState();
    });

    els.goWrongAfterExamBtn.addEventListener("click", () => {
      exam.finished = false;
      setMode("wrong");
    });

    document.querySelectorAll("[data-review-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        exam.reviewFilter = btn.dataset.reviewFilter;
        document
          .querySelectorAll("[data-review-filter]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderExamReviewList();
      });
    });

    // Browse events
    els.browseSearch.addEventListener("input", renderBrowseList);
    els.browseTopic.addEventListener("change", renderBrowseList);
    els.browseDedup.addEventListener("change", renderBrowseList);
    els.browseShowAns.addEventListener("change", renderBrowseList);

    // Modal
    els.mapBackdrop.addEventListener("click", closeQuestionMap);
    els.closeMapBtn.addEventListener("click", closeQuestionMap);

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (
        e.target.tagName === "INPUT" ||
        e.target.tagName === "SELECT" ||
        e.target.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (!els.mapModal.classList.contains("hidden")) {
        if (e.key === "Escape") closeQuestionMap();
        return;
      }

      if (state.mode === "practice" || state.mode === "wrong" || state.mode === "bookmark") {
        if (!practiceQueue.length) return;
        const q = practiceQueue[practiceIdx];
        const keyMap = {
          a: "A", b: "B", c: "C", d: "D", e: "E",
          "1": "A", "2": "B", "3": "C", "4": "D", "5": "E"
        };
        const lower = e.key.toLowerCase();
        if (keyMap[lower]) {
          const exists = q.options.some((o) => o.key === keyMap[lower]);
          const rec = state.mode === "wrong" ? q._sessionAttempt : state.answers[q.id];
          if (exists && !rec) {
            handlePracticeAnswer(q, keyMap[lower]);
          }
        } else if (e.key === "ArrowRight" || e.key === "Enter") {
          if (practiceIdx < practiceQueue.length - 1) {
            clearTimeout(autoNextTimer);
            practiceIdx += 1;
            renderPracticeQuestion();
          }
        } else if (e.key === "ArrowLeft") {
          if (practiceIdx > 0) {
            clearTimeout(autoNextTimer);
            practiceIdx -= 1;
            renderPracticeQuestion();
          }
        } else if (lower === "s") {
          toggleBookmark(q.id);
        } else if (lower === "r") {
          redoCurrentQuestion();
        }
      } else if (state.mode === "exam" && exam.active) {
        const q = exam.questions[exam.currentIdx];
        const keyMap = {
          a: "A", b: "B", c: "C", d: "D", e: "E",
          "1": "A", "2": "B", "3": "C", "4": "D", "5": "E"
        };
        const lower = e.key.toLowerCase();
        if (keyMap[lower]) {
          const found = q.displayOptions.find((o) => o.displayKey === keyMap[lower]);
          if (found) {
            exam.answers[exam.currentIdx] = found.origKey;
            renderExamQuestion();
          }
        } else if (e.key === "ArrowRight") {
          if (exam.currentIdx < exam.questions.length - 1) {
            exam.currentIdx += 1;
            renderExamQuestion();
          }
        } else if (e.key === "ArrowLeft") {
          if (exam.currentIdx > 0) {
            exam.currentIdx -= 1;
            renderExamQuestion();
          }
        }
      }
    });
  }

  // ==================== INIT ====================
  function init() {
    applyTheme();
    populateTopicSelects();

    els.dedupToggle.checked = state.dedup;
    els.unansweredToggle.checked = state.onlyUnanswered;
    els.shuffleToggle.checked = state.shuffle;
    els.autoNextToggle.checked = state.autoNext;

    bindEvents();
    updateHeaderStats();
    setMode(state.mode);
  }

  init();
})();
