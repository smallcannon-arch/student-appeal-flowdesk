(function () {
  window.CheckdeskData = window.CheckdeskData || {};

  window.CheckdeskData.nonAcceptanceReasons = [
    {
      type: "提出主體不適格",
      question: "是否非國小學生之法定代理人或實際照顧者代為提出。",
      reminder: "先確認是否可補正或補充身分證明。",
      status: ["verified"],
    },
    {
      type: "非學生申訴事項",
      question: "是否僅為一般意見、陳情、諮詢或非學生權益事項。",
      reminder: "保留分流紀錄並告知適當管道。",
      status: ["verified"],
    },
    {
      type: "疑似性平或霸凌",
      question: "是否應轉入專法程序。",
      reminder: "不進一般學生申訴主流程。",
      status: ["warning"],
    },
    {
      type: "重複案件",
      question: "是否已就同一原因事實作成評議、撤回或進入其他程序。",
      reminder: "由承辦人依校內案號、收文紀錄、撤回紀錄與評議決定紀錄人工查核；本工具不比對個人識別資料。",
      status: ["warning"],
    },
  ];

  window.CheckdeskData.privacyItems = [
    "學生全名",
    "身分證字號",
    "完整班級座號",
    "電話與地址",
    "原始對話截圖",
    "含臉照片",
    "可辨識家庭背景之資料",
    "未遮蔽姓名之會議紀錄",
    "未去識別化之調查資料",
  ];
})();
