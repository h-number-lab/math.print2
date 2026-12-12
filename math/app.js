// ==========================================
// 数学ユーティリティ関数（各単元ファイルから共通利用）
// ==========================================
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randNonZero(min, max) {
  let n = 0;
  while (n === 0) {
    n = randInt(min, max);
  }
  return n;
}

// ax^2 + bx + c を自然な数式文字列に整形
function formatQuadratic(a, b, c) {
  const parts = [];

  if (a !== 0) {
    if (a === 1) parts.push("x^2");
    else if (a === -1) parts.push("-x^2");
    else parts.push(`${a}x^2`);
  }

  if (b !== 0) {
    if (parts.length === 0) {
      if (b === 1) parts.push("x");
      else if (b === -1) parts.push("-x");
      else parts.push(`${b}x`);
    } else {
      if (b === 1) parts.push("+ x");
      else if (b === -1) parts.push("- x");
      else if (b > 0) parts.push(`+ ${b}x`);
      else parts.push(`- ${Math.abs(b)}x`);
    }
  }

  if (c !== 0) {
    if (parts.length === 0) {
      parts.push(`${c}`);
    } else {
      if (c > 0) parts.push(`+ ${c}`);
      else parts.push(`- ${Math.abs(c)}`);
    }
  }

  return parts.length > 0 ? parts.join(" ") : "0";
}

function formatLinearFactor(m, p) {
  const xPart = m === 1 ? "x" : `${m}x`;
  const sign = p > 0 ? "+" : "-";
  return `(${xPart} ${sign} ${Math.abs(p)})`;
}

function formatFraction(num, den) {
  if (den === 1) return `${num}`;
  if (num < 0) return `-\\frac{${Math.abs(num)}}{${den}}`;
  return `\\frac{${num}}{${den}}`;
}

// ==========================================
// 単元登録レジストリ（topics/*.js から登録される）
// ==========================================
const TOPIC_META = {};

function renderMath(tex, targetEl) {
  if (typeof katex !== "undefined") {
    katex.render(tex, targetEl, { throwOnError: false });
  } else {
    targetEl.textContent = tex;
  }
}

function populateTopicSelect() {
  const selectEl = document.getElementById("topicSelect");
  selectEl.innerHTML = "";

  Object.entries(TOPIC_META).forEach(([key, meta]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = meta.optionLabel || meta.label.replace(/^単元：/, "");
    selectEl.appendChild(option);
  });
}

function generateSheet() {
  const topicKey = document.getElementById("topicSelect").value;
  const count = Number(document.getElementById("countSelect").value);
  const title = document.getElementById("titleInput").value.trim() || "数学 計算小テスト";
  const meta = TOPIC_META[topicKey];
  if (!meta) return;

  document.getElementById("offlineNotice").style.display =
    typeof katex === "undefined" ? "block" : "none";

  document.getElementById("problemTitleDisplay").textContent = title;
  document.getElementById("answerTitleDisplay").textContent = `${title}【解答】`;
  document.getElementById("problemTopicDisplay").textContent = meta.label;
  document.getElementById("answerTopicDisplay").textContent = meta.label;
  document.getElementById("instructionText").textContent = meta.instruction;
  document.getElementById("maxScore").textContent = count;

  const problemGrid = document.getElementById("problemGrid");
  const answerGrid = document.getElementById("answerGrid");
  problemGrid.innerHTML = "";
  answerGrid.innerHTML = "";

  const itemMinHeight = count <= 6 ? "62mm" : count <= 10 ? "38mm" : "31mm";

  const usedKeys = new Set();
  let generated = 0;
  let safety = 0;

  while (generated < count && safety < 500) {
    safety++;
    const item = meta.generator();
    if (usedKeys.has(item.key)) continue;
    usedKeys.add(item.key);
    generated++;

    const pRow = document.createElement("div");
    pRow.className = "problem-item";
    pRow.style.minHeight = itemMinHeight;
    pRow.innerHTML = `<span class="problem-num">(${generated})</span><span class="math-box"></span>`;
    renderMath(item.question, pRow.querySelector(".math-box"));
    problemGrid.appendChild(pRow);

    const aRow = document.createElement("div");
    aRow.className = "answer-item";
    aRow.innerHTML = `<span class="problem-num">(${generated})</span><span class="math-box"></span>`;
    renderMath(item.answer, aRow.querySelector(".math-box"));
    answerGrid.appendChild(aRow);
  }
}

function toggleAnswerSheet() {
  const checked = document.getElementById("showAnswerCheck").checked;
  document.getElementById("answerSheet").classList.toggle("hidden-sheet", !checked);
}

function bindEvents() {
  document.getElementById("generateBtn").addEventListener("click", generateSheet);
  document.getElementById("topicSelect").addEventListener("change", generateSheet);
  document.getElementById("countSelect").addEventListener("change", generateSheet);
  document.getElementById("titleInput").addEventListener("input", () => {
    const title = document.getElementById("titleInput").value.trim() || "数学 計算小テスト";
    document.getElementById("problemTitleDisplay").textContent = title;
    document.getElementById("answerTitleDisplay").textContent = `${title}【解答】`;
  });
  document.getElementById("showAnswerCheck").addEventListener("change", toggleAnswerSheet);
  document.getElementById("printBtn").addEventListener("click", () => window.print());
}