(function () {
  window.CheckdeskData = window.CheckdeskData || {};

  window.CheckdeskData.riskRules = [
    {
      id: "no-storage",
      status: "verified",
      title: "不儲存個案資料",
      body: "本工具不使用瀏覽器持久化儲存、暫存儲存、識別資料、網路介接或檔案上傳。",
    },
    {
      id: "gender-warning",
      status: "warning",
      title: "疑似性平事件先分流",
      body: "疑似校園性別事件不進入一般學生申訴主流程，應轉性平程序。",
    },
    {
      id: "bullying-warning",
      status: "warning",
      title: "疑似霸凌事件先分流",
      body: "疑似校園霸凌事件不進入一般學生申訴主流程，應轉霸凌防制程序。",
    },
    {
      id: "special-education-warning",
      status: "warning",
      title: "特教加嚴檢核",
      body: "特殊教育學生仍走學生申訴流程，但須增聘至少2名特教相關外部委員，且增聘委員出席始得開會。",
    },
    {
      id: "forty-day-warning",
      status: "warning",
      title: "40日救濟期限防呆",
      body: "國小、國中申訴與再申訴均需注意40日，不得誤植高中職30日救濟教示。",
    },
    {
      id: "privacy-warning",
      status: "warning",
      title: "學生身分資料與隱私保密",
      body: "涉及個人隱私且有保密必要者，應去識別化或以其他適當方式處理。",
    },
    {
      id: "confrontation-warning",
      status: "warning",
      title: "權力不對等避免對質",
      body: "若學生可能承受壓力或陳述自由受影響，應避免不當對質。",
    },
    {
      id: "late-exception-warning",
      status: "warning",
      title: "逾期例外20日",
      body: "逾期例外屬高風險人工檢核，不得作為自動受理規則。",
    },
    {
      id: "record-fields-needs-check",
      status: "needs_check",
      title: "申評會會議紀錄具體欄位",
      body: "需依主管機關、校內文書或會議紀錄規範補充。",
    },
    {
      id: "recusal-needs-check",
      status: "needs_check",
      title: "行政程序法第32條具體迴避事由",
      body: "需再確認具體事由與本流程引用方式。",
    },
    {
      id: "archive-needs-check",
      status: "needs_check",
      title: "卷證歸檔年限、彌封方式與校內檔案保存細節",
      body: "應依機關檔案管理、校內文書或主管機關規定補充。",
    },
  ];
})();
