// ==========================================
// 単元：導関数（整式の微分）
// ==========================================
function createDerivativePoly() {
  const a = randInt(-3, 4);
  const b = randInt(-6, 6);
  const c = randInt(-9, 9);
  const d = randInt(-9, 9);

  if (a === 0 && b === 0 && c === 0) {
    return createDerivativePoly();
  }

  const qParts = [];
  if (a !== 0) qParts.push(a === 1 ? "x^3" : a === -1 ? "-x^3" : `${a}x^3`);
  if (b !== 0) {
    if (qParts.length === 0) qParts.push(b === 1 ? "x^2" : b === -1 ? "-x^2" : `${b}x^2`);
    else qParts.push(b === 1 ? "+ x^2" : b === -1 ? "- x^2" : b > 0 ? `+ ${b}x^2` : `- ${Math.abs(b)}x^2`);
  }
  if (c !== 0) {
    if (qParts.length === 0) qParts.push(c === 1 ? "x" : c === -1 ? "-x" : `${c}x`);
    else qParts.push(c === 1 ? "+ x" : c === -1 ? "- x" : c > 0 ? `+ ${c}x` : `- ${Math.abs(c)}x`);
  }
  if (d !== 0) {
    qParts.push(d > 0 ? `+ ${d}` : `- ${Math.abs(d)}`);
  }

  const answer = formatQuadratic(3 * a, 2 * b, c);
  return {
    key: `diff:${a},${b},${c},${d}`,
    question: `y = ${qParts.join(" ")}`,
    answer: `y' = ${answer}`
  };
}

TOPIC_META.derivative_poly = {
  optionLabel: "導関数（整式の微分）",
  label: "単元：導関数（整式の微分）",
  instruction: "次の関数を微分せよ。",
  generator: createDerivativePoly
};