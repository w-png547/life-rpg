let records =
  JSON.parse(localStorage.getItem("records")) || [];

let knowledge = 0;
let stamina = 0;
let happiness = 0;
let social = 0;
let money = 0;

let exp = 0;
let level = 1;

let selectedMood = "🌙 微弱但还活着";

function chooseMood(button) {

  selectedMood = button.textContent;

  document.querySelectorAll(".mood-btn")
    .forEach(btn => {

      btn.classList.remove("selected");

    });

  button.classList.add("selected");
}

function classifyEvent(text) {

  const rules = {

    知识: [
      "学",
      "看",
      "背单词",
      "写代码",
      "课",
      "复习"
    ],

    体力: [
      "睡觉",
      "运动",
      "散步",
      "洗澡"
    ],

    快乐: [
      "游戏",
      "奶茶",
      "电影",
      "饭",
      "吃"
    ],

    社交: [
      "朋友",
      "聊天",
      "出门",
      "聚会",
      "玩"
    ],

    金币: [
      "工作",
      "钱",
      "兼职"
    ]
  };

  let bestCategory =
    "普通事件";

  let bestScore = 0;

  for (const category in rules) {

    let score = 0;

    for (const word of rules[category]) {

      if (text.includes(word)) {

        score++;
      }
    }

    if (score > bestScore) {

      bestScore = score;

      bestCategory = category;
    }
  }

  return bestCategory;
}

function getToday() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

function renderCalendar() {
  const calendar = document.getElementById("calendar");
  calendar.innerHTML = "";

  const weekNames = [
    "日",
    "一",
    "二",
    "三",
    "四",
    "五",
    "六"
    ];

    weekNames.forEach(name => {

    const week =
        document.createElement("div");

    week.className =
        "week-name";

    week.textContent =
        name;

    calendar.appendChild(week);
    });

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay =
  new Date(year, month, 1).getDay();

  for (let i = 0; i < firstDay; i++) {

  const empty =
    document.createElement("div");

  empty.className =
    "calendar-empty";

  calendar.appendChild(empty);
    }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateText =
      year + "-" +
      String(month + 1).padStart(2, "0") + "-" +
      String(day).padStart(2, "0");

    const dayBox = document.createElement("div");
    dayBox.className = "calendar-day";
    dayBox.textContent = day;

    if (document.getElementById("day-" + dateText)) {
      dayBox.classList.add("checked");
    }

    calendar.appendChild(dayBox);
  }
}

function addCustomEvent() {

  const input =
    document.getElementById("customEvent");

  const text =
    input.value.trim();

  if (text === "") return;

  const category =
    classifyEvent(text);

  let rewardText = "EXP +1";

  let expGain = 1;

  if (category === "知识") {

    knowledge += 3;

    rewardText =
      "知识 +3，EXP +2";

    expGain = 2;
  }

  else if (category === "体力") {

    stamina += 3;

    rewardText =
      "体力 +3，EXP +2";

    expGain = 2;
  }

  else if (category === "快乐") {

    happiness += 3;

    rewardText =
      "快乐 +3，EXP +2";

    expGain = 2;
  }

  else if (category === "社交") {

    social += 3;

    rewardText =
      "社交 +3，EXP +2";

    expGain = 2;
  }

  else if (category === "金币") {

    money += 3;

    rewardText =
      "金币 +3，EXP +2";

    expGain = 2;
  }

  exp += expGain;

  if (exp >= 10) {

    exp = exp - 10;

    level += 1;
  }

  document.getElementById("knowledge").textContent =
    knowledge;

  document.getElementById("stamina").textContent =
    stamina;

  document.getElementById("happiness").textContent =
    happiness;

  document.getElementById("social").textContent =
    social;

  document.getElementById("money").textContent =
    money;

  document.getElementById("level").textContent =
    "Lv." + level;

  document.getElementById("exp").textContent =
    "EXP：" + exp + " / 10";

  document.getElementById("message").textContent =
    "识别为：" + category +
    "。你完成了「" + text + "」。" +
    rewardText;

  const today = getToday();

  const list =
    document.getElementById("eventList");

  let dayBlock =
    document.getElementById("day-" + today);

  if (!dayBlock) {
    dayBlock =
    document.createElement("div");

  dayBlock.id =
    "day-" + today;

  dayBlock.className =
    "day-block";

  dayBlock.innerHTML =

    "<h3>" + today + "</h3>" +

    "<p class='mood'>" +
    "今日心情：" +
    selectedMood +
    "</p>" +

    "<p class='summary'>" +
    "今日总结：今天刚刚开始。" +
    "</p>" +

    "<ul></ul>";

  list.prepend(dayBlock);
  }

  const ul =
    dayBlock.querySelector("ul");
    
  const summary =
    dayBlock.querySelector(".summary");

  const item =
  document.createElement("li");

  const recordId = Date.now();

  item.innerHTML =
  "✓ [" + category + "] " + text + " ｜ " + rewardText +
  " <button class='delete-btn' onclick='deleteRecord(" + recordId + ")'>删除</button>";

  records.push({
  id: recordId,
  date: today,
  category: category,
  text: text,
  reward: rewardText,
  mood: selectedMood
  });
    
  ul.prepend(item);

  localStorage.setItem(
  "records",
  JSON.stringify(records)
  );

  const total =
    ul.children.length;

  summary.textContent =

    "今日总结：完成了 " +

    total +

    " 件事件，当前主要成长方向为「" +

    category +

    "」。";

  input.value = "";

  renderCalendar();

  }


function deleteRecord(id) {
  records = records.filter(record => record.id !== id);

  localStorage.setItem("records", JSON.stringify(records));

  location.reload();
}

let savedName =
  localStorage.getItem("characterName");

if (!savedName) {

  savedName =
    prompt("创建你的角色名称");

  if (!savedName || savedName.trim() === "") {

    savedName = "未命名生命体";
  }

  localStorage.setItem(
    "characterName",
    savedName
  );
}

document.getElementById(
  "characterName"
).textContent = savedName;