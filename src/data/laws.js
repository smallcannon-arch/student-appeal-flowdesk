(function () {
  window.CheckdeskData = window.CheckdeskData || {};

  window.CheckdeskData.statusLabels = {
    verified: "已核",
    warning: "已核但高風險",
    needs_check: "待補查核",
  };

  window.CheckdeskData.laws = [
    {
      source: "國民教育法",
      article: "第45條",
      topic: "申訴、再申訴、提出主體、40日期限、誤提訴願移送",
      status: ["verified", "warning"],
      note: "國小、國中申訴與再申訴期限均需保留40日防呆。",
    },
    {
      source: "國民教育法",
      article: "第46條",
      topic: "申評會設置、組成、陳述答辯、書面決定與救濟程序",
      status: ["verified"],
      note: "承辦人只檢核程序，不取代申評會判斷。",
    },
    {
      source: "學生申訴辦法",
      article: "第3條",
      topic: "特殊教育學生申訴加嚴檢核",
      status: ["verified", "warning"],
      note: "特殊教育學生仍走學生申訴流程，但須啟動加嚴檢核。",
    },
    {
      source: "學生申訴辦法",
      article: "第8條",
      topic: "疑似性平事件、霸凌事件分流",
      status: ["warning"],
      note: "疑似性平、霸凌須先分流，不進一般學生申訴主流程。",
    },
    {
      source: "學生申訴辦法",
      article: "第6、7、9、11至17、19、21至26條",
      topic: "程序、調查、陳述、評議與決定書查核來源",
      status: ["verified"],
      note: "已依 NotebookLM 批次 A、B 納入 verified 條文群。",
    },
    {
      source: "學生申訴辦法",
      article: "第53條",
      topic: "國小、國中申評會組成",
      status: ["verified"],
      note: "家長代表、專家學者與性別比例需逐項檢核。",
    },
    {
      source: "學生申訴辦法",
      article: "第55條",
      topic: "國小、國中申訴提出主體、40日期限、不作為申訴、逾期例外20日",
      status: ["verified", "warning"],
      note: "逾期例外20日屬高風險提醒，不得自動判斷受理。",
    },
    {
      source: "學生申訴辦法",
      article: "第56條",
      topic: "國小、國中再申訴40日期限",
      status: ["verified", "warning"],
      note: "救濟教示不得誤植為高級中等學校程序之30日。",
    },
    {
      source: "學生申訴辦法",
      article: "第58條",
      topic: "申訴評議決定書及再申訴評議決定書送達對象",
      status: ["verified"],
      note: "送達對象與送達證明需納入結案檢核。",
    },
    {
      source: "學生申訴辦法",
      article: "第59條",
      topic: "國小、國中準用第3條及第6條至第27條等規定",
      status: ["verified"],
      note: "準用關係已依批次 A、B 查核納入。",
    },
    {
      source: "特殊教育學生及幼兒申訴服務辦法",
      article: "第28條",
      topic: "特教學生外部專業人員、出席與備查",
      status: ["verified", "warning"],
      note: "增聘至少2名相關外部專業人員，且增聘委員出席始得開會。",
    },
    {
      source: "歸檔與校內文書規範",
      article: "待補",
      topic: "申評會會議紀錄應記載之具體欄位",
      status: ["needs_check"],
      note: "需依主管機關、校內文書或會議紀錄規範補充。",
    },
    {
      source: "行政程序法",
      article: "第32條",
      topic: "具體迴避事由",
      status: ["needs_check"],
      note: "需再確認具體事由與本流程引用方式。",
    },
    {
      source: "檔案管理與校內文書規範",
      article: "待補",
      topic: "卷證歸檔年限、彌封方式與校內檔案保存細節",
      status: ["needs_check"],
      note: "應依機關檔案管理、校內文書或主管機關規定補充。",
    },
  ];
})();
