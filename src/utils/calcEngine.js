export function calculateExpression(expr) {
  if (!expr || expr.trim() === "") return "";

  let safeExpr = expr
    .replace(/X/g, "*")
    .replace(/÷/g, "/");

  try {
    const result = Function(`"use strict"; return (${safeExpr})`)();
    return result.toString();
  } catch (e) {
    return "Error";
  }
}
