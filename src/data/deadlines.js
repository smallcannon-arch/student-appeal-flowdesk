(function () {
  window.CheckdeskData = window.CheckdeskData || {};

  window.CheckdeskData.deadlines = [
    {
      name: "國小、國中申訴",
      value: "40日",
      basis: "收受或知悉原措施次日起算",
      status: "warning",
      alert: "高風險防呆：不得誤用高中職30日。",
    },
    {
      name: "國小、國中再申訴",
      value: "40日",
      basis: "申訴評議書達到之次日起算",
      status: "warning",
      alert: "決定書救濟教示不得誤植為30日。",
    },
    {
      name: "補正",
      value: "7日",
      basis: "依補正通知辦理",
      status: "verified",
      alert: "補正提醒不取代承辦人程序判斷。",
    },
    {
      name: "調查報告完成",
      value: "15日",
      basis: "調查程序管理",
      status: "verified",
      alert: "調查不受該事件司法程序進行之影響。",
    },
    {
      name: "調查報告延長",
      value: "不得逾10日",
      basis: "調查程序管理",
      status: "verified",
      alert: "延長需留存程序紀錄。",
    },
    {
      name: "評議決定",
      value: "30日",
      basis: "申評會評議程序",
      status: "verified",
      alert: "此30日不是國小、國中再申訴救濟教示期限。",
    },
    {
      name: "評議決定書作成",
      value: "10日",
      basis: "書面決定作成",
      status: "verified",
      alert: "若依職權調查證據，決定書應載明。",
    },
    {
      name: "不得誤植高中職30日救濟教示",
      value: "禁止誤植",
      basis: "國小、國中再申訴為40日",
      status: "warning",
      alert: "任何國小、國中救濟教示出現30日均應列為高風險。",
    },
  ];
})();
