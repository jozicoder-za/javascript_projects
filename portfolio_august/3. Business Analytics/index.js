const appState = {
  records: [],
  filteredRecords: [],
  settings: {
    currency: "ZAR",
    dateFormat: "dd-mm-yyyy",
    decimalPlaces: 2,
    negativeNumbers: "minus",
    tableRows: 10,
    theme: "light",
    chartType: "line",
    dashboardLayout: "grid",
    refreshInterval: 0,
  },
};

const currencySymbols = {
  ZAR: "R",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

function formatCurrency(amount) {
  const num = Number(amount) || 0;
  const symbol = currencySymbols[appState.settings.currency] || "R";
  const decimals = Number(appState.settings.decimalPlaces);
  const absFormatted = Math.abs(num).toFixed(decimals);

  if (num < 0) {
    return appState.settings.negativeValues === "parentheses"
      ? `(${symbol} ${absFormatted})`
      : `-${symbol} ${absFormatted}`;
  }
  return `${symbol} ${absFormatted}`;
}
