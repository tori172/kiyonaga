const STORAGE_KEY="card_probability_settings_v2";

const MAX_CARDS = 59;
const MIN_CARDS = 3;

document.getElementById("addButton")
  .addEventListener("click", addRow);

document.getElementById("calcButton")
  .addEventListener("click", runCalculation);

document.getElementById("resetButton")
  .addEventListener("click", resetData);

loadData();