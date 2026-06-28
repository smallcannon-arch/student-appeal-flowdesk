(function () {
  "use strict";

  const data = window.CheckdeskData || {};
  const screeningState = {};
  const statusLabels = data.statusLabels || {};
  const copyStatus = document.getElementById("copy-status");

  function byId(id) {
    return document.getElementById(id);
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function statusTag(status) {
    const tag = createElement("span", `status status-${status}`, statusLabels[status] || status);
    return tag;
  }

  function renderStatuses(statuses) {
    const row = createElement("div", "status-row");
    (statuses || []).forEach((status) => row.appendChild(statusTag(status)));
    return row;
  }

  function showCopyStatus(message) {
    copyStatus.textContent = message;
    copyStatus.classList.add("show");
    window.clearTimeout(showCopyStatus.timer);
    showCopyStatus.timer = window.setTimeout(() => {
      copyStatus.classList.remove("show");
    }, 3600);
  }

  async function copyText(text, fallbackTarget) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        showCopyStatus("已複製 Prompt。");
        return;
      } catch (error) {
        showCopyStatus("無法自動複製，請手動選取文字複製。");
      }
    } else {
      showCopyStatus("目前環境不支援自動複製，請手動選取文字複製。");
    }

    if (fallbackTarget) {
      fallbackTarget.focus();
      fallbackTarget.select();
    }
  }

  function screeningPhases() {
    if (data.screeningPhases && data.screeningPhases.length) return data.screeningPhases;
    return [
      {
        id: "screening",
        title: "程序入口檢核",
        description: "程序入口檢核。",
        questions: data.screeningQuestions || [],
      },
    ];
  }

  function questionsFor(phaseId) {
    const phase = screeningPhases().find((item) => item.id === phaseId);
    return phase ? phase.questions : [];
  }

  function allScreeningQuestions() {
    return screeningPhases().flatMap((phase) => phase.questions);
  }

  function renderScreening() {
    const host = byId("screening-form");
    host.innerHTML = "";

    screeningPhases().forEach((phase) => {
      const phaseCard = createElement("section", "screening-phase");
      phaseCard.id = `phase-${phase.id}`;
      phaseCard.setAttribute("aria-labelledby", `phase-title-${phase.id}`);

      const header = createElement("div", "phase-header");
      const text = createElement("div");
      const title = createElement("h3", "", phase.title);
      title.id = `phase-title-${phase.id}`;
      text.appendChild(title);
      text.appendChild(createElement("p", "", phase.description));
      header.appendChild(text);
      header.appendChild(statusTag(phase.id === "admissibility" ? "verified" : "warning"));
      phaseCard.appendChild(header);

      const questionGrid = createElement("div", "question-grid phase-question-grid");
      phase.questions.forEach((question) => {
        screeningState[question.id] = screeningState[question.id] || "unknown";
        const card = createElement("article", "question-card");
        card.setAttribute("role", "group");
        card.setAttribute("aria-labelledby", `screening-title-${question.id}`);
        const questionTitle = createElement("div", "question-title");
        const textWrap = createElement("div");
        const strong = createElement("strong", "", question.label);
        strong.id = `screening-title-${question.id}`;
        textWrap.appendChild(strong);
        textWrap.appendChild(createElement("p", "", question.description));
        questionTitle.appendChild(textWrap);
        questionTitle.appendChild(renderStatuses(question.status || ["verified"]));
        card.appendChild(questionTitle);

        const radioRow = createElement("div", "radio-row");
        [
          ["unknown", "待確認"],
          ["yes", "是"],
          ["no", "否"],
        ].forEach(([value, label]) => {
          const option = document.createElement("label");
          const input = document.createElement("input");
          input.type = "radio";
          input.name = `screening-${question.id}`;
          input.value = value;
          input.checked = value === "unknown";
          input.addEventListener("change", () => {
            screeningState[question.id] = value;
            updateRouting();
          });
          option.appendChild(input);
          option.appendChild(document.createTextNode(label));
          radioRow.appendChild(option);
        });

        card.appendChild(radioRow);
        questionGrid.appendChild(card);
      });

      phaseCard.appendChild(questionGrid);
      host.appendChild(phaseCard);
    });

    updateRouting();
  }

  function addReasonList(card, reasons) {
    if (!reasons || reasons.length === 0) return;
    const list = createElement("ul", "result-reasons");
    const actions = createElement("div", "transfer-actions");
    let hasAction = false;

    reasons.forEach((reason) => {
      const item = createElement("li");
      item.appendChild(createElement("strong", "", reason.title));
      item.appendChild(document.createTextNode(`：${reason.body}`));
      item.appendChild(renderStatuses(reason.status || ["warning"]));
      list.appendChild(item);

      if (reason.actionUrl) {
        const link = createElement("a", "text-link", reason.actionLabel || "開啟分流工具");
        link.href = reason.actionUrl;
        link.target = "_blank";
        link.rel = "noopener";
        actions.appendChild(link);
        hasAction = true;
      }
    });

    card.appendChild(list);
    if (hasAction) card.appendChild(actions);
  }

  function addResult(host, type, title, body, statuses, reasons) {
    const card = createElement("article", `result-card ${type}`);
    card.appendChild(createElement("strong", "", title));
    card.appendChild(createElement("p", "", body));
    card.appendChild(renderStatuses(statuses));
    addReasonList(card, reasons);
    host.appendChild(card);
  }

  function setPhaseVisible(phaseId, isVisible) {
    const phase = byId(`phase-${phaseId}`);
    if (!phase) return;
    phase.hidden = !isVisible;
    phase.querySelectorAll("input").forEach((input) => {
      input.disabled = !isVisible;
    });
  }

  function issueForQuestion(question) {
    const value = screeningState[question.id];
    if (value === "unknown") {
      return {
        type: "missing",
        title: "待確認",
        body: question.label,
        status: ["warning"],
      };
    }

    if (question.yesMode === "transfer" && value === "yes") {
      return {
        type: "transfer",
        title: question.yesTitle,
        body: question.yesBody,
        status: question.status || ["warning"],
        actionLabel: question.actionLabel,
        actionUrl: question.actionUrl,
      };
    }

    if (question.expected && value !== question.expected) {
      return {
        type: "block",
        title: question.noTitle,
        body: question.noBody,
        status: question.status || ["warning"],
      };
    }

    return null;
  }

  function updateRouting() {
    const host = byId("routing-result");
    const summary = byId("screening-summary");
    const flowNote = byId("flow-mode-note");
    const specialPanel = byId("special-education-panel");
    host.innerHTML = "";

    const jurisdictionQuestions = questionsFor("jurisdiction");
    const admissibilityQuestions = questionsFor("admissibility");
    const hasSpecialEducation = screeningState.specialEducation === "yes";
    const jurisdictionIssues = jurisdictionQuestions.map(issueForQuestion).filter(Boolean);
    const transferIssues = jurisdictionIssues.filter((issue) => issue.type === "transfer");
    const jurisdictionBlocks = jurisdictionIssues.filter((issue) => issue.type === "block");
    const jurisdictionMissing = jurisdictionIssues.filter((issue) => issue.type === "missing");
    const hasJurisdictionExit = transferIssues.length > 0 || jurisdictionBlocks.length > 0;
    const jurisdictionReady = jurisdictionMissing.length === 0 && !hasJurisdictionExit;
    const admissibilityIssues = admissibilityQuestions.map(issueForQuestion).filter(Boolean);
    const admissibilityMissing = admissibilityIssues.filter((issue) => issue.type === "missing");
    const admissibilityBlocks = admissibilityIssues.filter((issue) => issue.type === "block");
    const totalQuestions = allScreeningQuestions().length;
    const answeredCount = allScreeningQuestions().filter((question) => screeningState[question.id] !== "unknown").length;
    const jurisdictionAnswered = jurisdictionQuestions.filter((question) => screeningState[question.id] !== "unknown").length;
    const admissibilityAnswered = admissibilityQuestions.filter((question) => screeningState[question.id] !== "unknown").length;

    setPhaseVisible("admissibility", jurisdictionReady);

    summary.textContent = `目前已回答 ${answeredCount} / ${totalQuestions} 題。第一層管轄分流 ${jurisdictionAnswered} / ${jurisdictionQuestions.length} 題；${jurisdictionReady ? `第二層受理要件 ${admissibilityAnswered} / ${admissibilityQuestions.length} 題。` : "第二層會在管轄分流通過後展開。"}本頁即時計算，不會儲存。`;

    const specialFlagReason = hasSpecialEducation && jurisdictionReady ? {
      title: "特教加嚴旗標",
      body: "進入一般學生申訴流程時，節點5需啟動特教加嚴檢核。",
      status: ["verified", "warning"],
    } : null;

    if (hasSpecialEducation && jurisdictionReady) specialPanel.classList.add("callout-warning");
    else specialPanel.classList.remove("callout-warning");

    if (hasJurisdictionExit) {
      const title = transferIssues.length > 0 ? "第一層：不進一般學生申訴主流程" : "第一層：非一般學生申訴入口";
      const body = transferIssues.length > 0 ? "此案應先交由其他法規程序或專用工具處理，本工具保留分流提示。" : "此案可能不屬本工具 v0.1 的一般學生申訴入口，請保留分流紀錄並確認適當管道。";
      addResult(host, "danger", title, body, ["warning"], [...transferIssues, ...jurisdictionBlocks]);
      flowNote.textContent = "管轄分流未進入一般學生申訴；流程卡僅供承辦人參考，不作主流程使用。";
      return;
    }

    if (jurisdictionMissing.length > 0) {
      addResult(host, "warning", "第一層：請先完成管轄分流", "先確認是否應轉性平、霸凌、特教鑑定安置輔導或非學生申訴事項；完成前不進入受理要件檢核。", ["warning"], jurisdictionMissing);
      flowNote.textContent = "先完成第一層管轄分流；一般流程卡暫作參考。";
      return;
    }

    if (admissibilityMissing.length > 0) {
      addResult(host, "ok", "第一層通過：進入一般學生申訴受理要件", "請完成第二層受理要件；此層對應不受理事由與補正風險，不判斷申訴有無理由。", ["verified"], specialFlagReason ? [specialFlagReason, ...admissibilityMissing] : admissibilityMissing);
      flowNote.textContent = "已通過管轄分流；正式受理前先完成第二層受理要件。";
      return;
    }

    if (admissibilityBlocks.length > 0) {
      addResult(host, "warning", "第二層：受理前程序風險", "可能需要補正、人工查核或作成不受理處理；本工具不自動作成結論。", ["warning"], specialFlagReason ? [specialFlagReason, ...admissibilityBlocks] : admissibilityBlocks);
      flowNote.textContent = "需先處理受理要件風險，再進入受理後流程卡。";
      return;
    }

    const readyBody = hasSpecialEducation ? "可進入一般學生申訴流程，並需在申評會組成節點啟動特教加嚴檢核。" : "可進入一般學生申訴流程卡逐項檢核。";
    addResult(host, "ok", "第三層：可進入一般學生申訴流程卡", readyBody, hasSpecialEducation ? ["verified", "warning"] : ["verified"], specialFlagReason ? [specialFlagReason] : []);
    flowNote.textContent = hasSpecialEducation ? "受理要件完成；依節點逐項檢核，並在節點5啟動特教加嚴。" : "受理要件完成；依節點逐項檢核。";
  }

  function renderDeadlines() {
    const host = byId("deadlines");
    host.innerHTML = "";
    data.deadlines.forEach((item) => {
      const card = createElement("article", "deadline-card");
      card.appendChild(createElement("strong", "", item.name));
      card.appendChild(createElement("div", "deadline-value", item.value));
      card.appendChild(createElement("p", "", item.basis));
      card.appendChild(createElement("p", "", item.alert));
      card.appendChild(renderStatuses([item.status]));
      host.appendChild(card);
    });
  }

  function renderFlowSteps() {
    const host = byId("flow-steps");
    host.innerHTML = "";
    data.flowSteps.forEach((step) => {
      const card = createElement("article", "flow-card");
      card.appendChild(createElement("h3", "", step.title));
      card.appendChild(renderStatuses(step.status));

      [
        ["承辦動作", step.action],
        ["法源", step.law],
        ["時限", step.deadline],
      ].forEach(([label, value]) => {
        const block = createElement("div");
        block.appendChild(createElement("div", "field-label", label));
        block.appendChild(createElement("p", "", value));
        card.appendChild(block);
      });

      const checklist = createElement("ul");
      step.checks.forEach((check) => checklist.appendChild(createElement("li", "", check)));
      const checklistBlock = createElement("div");
      checklistBlock.appendChild(createElement("div", "field-label", "檢核點"));
      checklistBlock.appendChild(checklist);
      card.appendChild(checklistBlock);

      const riskList = createElement("ul", "risk-list");
      step.risks.forEach((risk) => riskList.appendChild(createElement("li", "", risk)));
      const riskBlock = createElement("div");
      riskBlock.appendChild(createElement("div", "field-label", "風險提醒"));
      riskBlock.appendChild(riskList);
      card.appendChild(riskBlock);

      const copyButton = createElement("button", "copy-button", "複製節點 Prompt");
      copyButton.type = "button";
      copyButton.addEventListener("click", () => copyText(step.prompt));
      card.appendChild(copyButton);
      host.appendChild(card);
    });
  }

  function renderLaws() {
    const host = byId("law-index");
    host.innerHTML = "";
    data.laws.forEach((law) => {
      const card = createElement("article", "law-card");
      card.appendChild(createElement("h3", "", `${law.source} ${law.article}`));
      card.appendChild(createElement("p", "", law.topic));
      card.appendChild(createElement("p", "", law.note));
      card.appendChild(renderStatuses(law.status));
      host.appendChild(card);
    });
  }

  function renderPrompts() {
    const host = byId("prompt-list");
    host.innerHTML = "";
    data.notebookPrompts.forEach((prompt) => {
      const card = createElement("article", "prompt-card");
      card.appendChild(createElement("h3", "", prompt.title));
      card.appendChild(renderStatuses([prompt.status]));
      const textarea = document.createElement("textarea");
      textarea.value = prompt.text;
      textarea.setAttribute("readonly", "readonly");
      textarea.setAttribute("aria-label", prompt.title);
      const button = createElement("button", "copy-button", "複製 Prompt");
      button.type = "button";
      button.addEventListener("click", () => copyText(prompt.text, textarea));
      card.appendChild(textarea);
      card.appendChild(button);
      host.appendChild(card);
    });
  }

  function renderReferenceLists() {
    const tbody = document.querySelector("#nonacceptance-section tbody");
    tbody.innerHTML = "";
    data.nonAcceptanceReasons.forEach((item) => {
      const row = document.createElement("tr");
      const type = createElement("td");
      type.appendChild(createElement("strong", "", item.type));
      type.appendChild(renderStatuses(item.status));
      row.appendChild(type);
      row.appendChild(createElement("td", "", item.question));
      row.appendChild(createElement("td", "", item.reminder));
      tbody.appendChild(row);
    });

    const privacyList = byId("privacy-list");
    privacyList.innerHTML = "";
    data.privacyItems.forEach((item) => {
      privacyList.appendChild(createElement("li", "", item));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderScreening();
    renderDeadlines();
    renderFlowSteps();
    renderLaws();
    renderPrompts();
    renderReferenceLists();
  });
})();
