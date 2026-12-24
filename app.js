
const modelSelect = document.getElementById("currentModel");
MODELS.forEach(function (model, index) {
  const option = document.createElement("option");
  option.value = index;
  option.textContent = model.provider + " — " + model.name;
  modelSelect.appendChild(option);
});


function monthlyCost(model, inputTokens, outputTokens) {
  return (inputTokens / 1000000) * model.input
       + (outputTokens / 1000000) * model.output;
}


document.getElementById("calculateBtn").addEventListener("click", function () {
  const inputTokens = Number(document.getElementById("inputTokens").value);
  const outputTokens = Number(document.getElementById("outputTokens").value);
  const errorBox = document.getElementById("error");
  const resultBox = document.getElementById("result");

  if (!inputTokens || !outputTokens) {
    errorBox.textContent = "Please fill both token fields.";
    return;
  }
  errorBox.textContent = "";

  const current = MODELS[Number(modelSelect.value)];
  const currentCost = monthlyCost(current, inputTokens, outputTokens);

  const compared = MODELS
    .map(model => ({ model, cost: monthlyCost(model, inputTokens, outputTokens) }))
    .sort((a, b) => a.cost - b.cost);

  const sameTier = compared.filter(item => item.model.tier === current.tier);
  const best = sameTier[0];
  const saving = currentCost - best.cost;

  if (saving > 0) {
    resultBox.innerHTML =
      "<h2>Your result</h2>" +
      "<p>Current: " + current.name + " — $" + currentCost.toFixed(2) + "/month</p>" +
      "<p>Best in same quality tier: " + best.model.name + " — $" + best.cost.toFixed(2) + "/month</p>" +
      "<p>You could save $" + saving.toFixed(2) + " every month.</p>";
  } else {
    resultBox.innerHTML = "<p>You are already using the best LLM for your work.</p>";
  }
});