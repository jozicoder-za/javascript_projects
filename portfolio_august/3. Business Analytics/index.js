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

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  return lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim());
    const row = {};
    headers.forEach((header, idx) => {
      row[header] = values[idx] || "";
    });
    return {
      date: row.date || "",
      product: row.product || "Unknown Product",
      category: row.category || "Uncategorized",
      customer: row.customer || "Walk-in Customer",
      quantity: Number(row.quantity) || 1,
      sales: Number(row.sales || row.amount) || 0,
      profit: Number(row.profit) || 0,
    };
  });
}

function handleFileUpload() {
  const fileInput = document.getElementById("file-upload");
  const validationEl = document.getElementById("validation-message");
  const statusEl = document.getElementById("upload-status");

  validationEl.textContent = "";
  if (!file) {
    validationEl.textContent = "Please select a CSV or Excel file first.";
    return;
  }

  statusEl.textContent = "Reading file...";
  const reader = new FileReader();

  reader.onload = (event) => {
    const parsed = parseCSV(event.target.result);
    appState.records = parsed;
    appState.filteredRecords = [...parsed];

    document.getElementById("uploaded-file-name").textContent =
      `File name: ${file.name}`;
    document.getElementById("uploaded-file-type").textContent =
      `File type: ${file.name.split(".").pop().tuUpperCase()}`;
    document.getElementById("uploaded-file-count").textContent =
      `Records count: ${parsed.length}`;
    statusEl.textContent = "Upload and analysis complete.";

    refreshDashboard();
  };
  reader.readAsText(file);
}

function updateMetrics(records) {
  const totalSales = records.reduce(
    (sum, r) => sum + (Number(r.sales) || 0),
    0,
  );
  const totalOrders = records.length;
  const averageOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;
  const uniqueCustomers = new Set(records.map((r) => r.customer)).size;

  document.getElementById("total-sales").textContent =
    formatCurrency(totalSales);
  document.getElementById("total-orders").textContent = String(totalOrders);
  document.getElementById("average-order-value").textContent =
    formatCurrency(averageOrderValue);
  document.getElementById("total-customers").textContent =
    String(uniqueCustomers);
}
