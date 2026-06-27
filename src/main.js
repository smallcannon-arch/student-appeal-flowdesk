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

  function renderScreening() {
    const host = byId("screening-form");
    host.innerHTML = "";

    data.screeningQuestions.forEach((question, index) => {
      screeningState[question.id] = "unknown";
      const card = createElement("article", "question-card");
      card.setAttribute("role", "group");
      card.setAttribute("aria-labelledby", `screening-title-${question.id}`);
      const title = createElement("div", "question-title");
      const textWrap = createElement("div");
      const strong = createElement("strong", "", question.label);
      strong.id = `screening-title-${question.id}`;
      textWrap.appendChild(strong);
      textWrap.appendChild(createElement("p", "", question.description));
      title.appendChild(textWrap);
      title.appendChild(statusTag("verified"));
      card.appendChild(title);

      const radioRow = createElement("div", "radio-row");
      [
        ["unknown", "待確認"],
        ["yes", "是"],
        ["no", "否"],
      ].forEach(([value, label]) => {
        const option = document.createElement("label");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `screening-${index}`;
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
      host.appendChild(card);
    });

    updateRouting();
  }

  function addResult(host, type, title, body, statuses) {
    const card = createElement("article", `result-card ${type}`);
    card.appendChild(createElement("strong", "", title));
    card.appendChild(createElement("p", "", body));
    card.appendChild(renderStatuses(statuses));
    host.appendChild(card);
  }

  function updateRouting() {
    const host = byId("routing-result");
    const summary = byId("screening-summary");
    const flowNote = byId("flow-mode-note");
    const specialPanel = byId("special-education-panel");
    host.innerHTML = "";

    const hasGender = screeningState.gender === "yes";
    const hasBullying = screeningState.bullying === "yes";
    const hasSpecialEducation = screeningState.specialEducation === "yes";
    const answeredCount = Object.values(screeningState).filter((value) => value !== "unknown").length;
    const majorRisks = [];

    summary.textContent = `目前已回答 ${answeredCount} / ${data.screeningQuestions.length} 題。快篩只在本頁即時計算，不會儲存。`;

    if (hasGender) {
      addResult(host, "warning", "疑似性平事件", "提示轉入性平程序，不進一般學生申訴主流程。", ["warning"]);
    }

    if (hasBullying) {
      addResult(host, "warning", "疑似霸凌事件", "提示轉入霸凌防制程序，不進一般學生申訴主流程。行為人救濟與被行為人陳情路徑僅列提示。", ["warning"]);
    }

    if (hasSpecialEducation) {
      addResult(host, "warning", "特殊教育學生", "仍可進一般學生申訴流程，但須啟動特教加嚴檢核。", ["verified", "warning"]);
      specialPanel.classList.add("callout-warning");
    } else {
      specialPanel.classList.remove("callout-warning");
    }

    [
      ["elementary", "尚未確認是否為國小學生案件。"],
      ["eligibleApplicant", "申訴人適格仍有程序風險。"],
      ["validTarget", "申訴標的仍有程序風險。"],
      ["knownDate", "日期未知，無法完成期限檢核。"],
      ["completePetition", "申訴書基本欄位或附件可能需補正。"],
    ].forEach(([id, message]) => {
      if (screeningState[id] !== "yes") majorRisks.push(message);
    });

    majorRisks.forEach((message) => {
      addResult(host, "danger", "程序風險", message, ["warning"]);
    });

    if (!hasGender && !hasBullying && majorRisks.length === 0) {
      addResult(host, "ok", "一般學生申訴流程", "可進入一般學生申訴流程卡逐項檢核。", ["verified"]);
      flowNote.textContent = "快篩未顯示性平或霸凌分流，依節點逐項檢核。";
    } else if (hasGender || hasBullying) {
      flowNote.textContent = "快篩顯示需先分流；一般流程卡僅供後續參考，不作主流程使用。";
    } else {
      flowNote.textContent = "可檢視流程卡，但需先處理上方程序風險。";
    }

    if (host.children.length === 0) {
      addResult(host, "ok", "待快篩", "請先完成快篩問題。", ["verified"]);
    }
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
