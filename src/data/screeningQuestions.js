(function () {
  window.CheckdeskData = window.CheckdeskData || {};

  window.CheckdeskData.screeningQuestions = [
    {
      id: "elementary",
      label: "是否為國小學生案件",
      description: "本工具第一版以國民小學承辦場景為主。",
      riskWhenFalse: "可能非本工具主要適用範圍，請先確認教育階段與救濟程序。",
    },
    {
      id: "eligibleApplicant",
      label: "申訴人是否為法定代理人或實際照顧者",
      description: "國小學生由法定代理人或實際照顧者代為提出。",
      riskWhenFalse: "提出主體可能不適格，請先進行適格或補正檢核。",
    },
    {
      id: "validTarget",
      label: "標的是否為懲處、其他措施、決議或不作為",
      description: "確認是否屬學生權益救濟流程可檢核事項。",
      riskWhenFalse: "標的可能不符學生申訴流程，請先分流或補充說明。",
    },
    {
      id: "gender",
      label: "是否疑似校園性別事件",
      description: "疑似性平事件應轉性平程序。",
      warningWhenTrue: "疑似性平事件須先分流，不進一般學生申訴主流程。",
    },
    {
      id: "bullying",
      label: "是否疑似校園霸凌事件",
      description: "疑似霸凌事件應轉霸凌防制程序。",
      warningWhenTrue: "疑似霸凌事件須先分流，不進一般學生申訴主流程。",
    },
    {
      id: "specialEducation",
      label: "是否為特殊教育學生",
      description: "特教學生不排除學生申訴流程，但須加嚴檢核。",
      warningWhenTrue: "啟動特教加嚴檢核：增聘外部專業人員、出席條件與備查。",
    },
    {
      id: "knownDate",
      label: "是否已知收受或知悉原措施日期",
      description: "期限檢核需要明確起算日期。",
      riskWhenFalse: "日期未知會形成時效檢核風險，請補齊日期證據。",
    },
    {
      id: "completePetition",
      label: "申訴書是否具備基本欄位與附件",
      description: "基本欄位、請求事項與附件不完整時，應先進行補正檢核。",
      riskWhenFalse: "文件可能需補正，請先以可留存方式通知補正。",
    },
  ];
})();
