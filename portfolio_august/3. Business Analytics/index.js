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
