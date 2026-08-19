const currencyList = {
  USD: { country: "us", name: "United States Dollar" },
  EUR: { country: "eu", name: "Euro" },
  GBP: { country: "gb", name: "British Pound" },
  INR: { country: "in", name: "Indian Rupee" },
  JPY: { country: "jp", name: "Japanese Yen" },
  CAD: { country: "ca", name: "Canadian Dollar" },
  AUD: { country: "au", name: "Australian Dollar" },
  CHF: { country: "ch", name: "Swiss Franc" },
  CNY: { country: "cn", name: "Chinese Yuan" },
  AED: { country: "ae", name: "UAE Dirham" },
  SGD: { country: "sg", name: "Singapore Dollar" },
  NZD: { country: "nz", name: "New Zealand Dollar" },
  MXN: { country: "mx", name: "Mexican Peso" },
  BRL: { country: "br", name: "Brazilian Real" },
  KRW: { country: "kr", name: "South Korean Won" },
  ZAR: { country: "za", name: "South African Rand" },
  RUB: { country: "ru", name: "Russian Ruble" },
  SAR: { country: "sa", name: "Saudi Riyal" }
};

const fallbackRates = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.78,
  INR: 83.50,
  JPY: 155.20,
  CAD: 1.36,
  AUD: 1.51,
  CHF: 0.90,
  CNY: 7.23,
  AED: 3.67,
  SGD: 1.35,
  NZD: 1.64,
  MXN: 16.80,
  BRL: 5.15,
  KRW: 1360.0,
  ZAR: 18.40,
  RUB: 91.50,
  SAR: 3.75
};

const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("fromCurrency");
const toSelect = document.getElementById("toCurrency");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");
const swapBtn = document.getElementById("swapBtn");
const resultBox = document.getElementById("resultBox");
const exchangeRateEl = document.getElementById("exchangeRate");
const convertedAmountEl = document.getElementById("convertedAmount");
const convertBtn = document.getElementById("convertBtn");

function initCurrencyDropdowns() {
  Object.keys(currencyList).forEach(code => {
    const opt1 = document.createElement("option");
    opt1.value = code;
    opt1.textContent = `${code} - ${currencyList[code].name}`;
    if (code === "USD") opt1.selected = true;
    fromSelect.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = code;
    opt2.textContent = `${code} - ${currencyList[code].name}`;
    if (code === "INR") opt2.selected = true;
    toSelect.appendChild(opt2);
  });
}

function updateFlags() {
  const fromCode = fromSelect.value;
  const toCode = toSelect.value;

  if (currencyList[fromCode]) {
    fromFlag.src = `https://flagcdn.com/w40/${currencyList[fromCode].country}.png`;
  }
  if (currencyList[toCode]) {
    toFlag.src = `https://flagcdn.com/w40/${currencyList[toCode].country}.png`;
  }
}

async function convertCurrency() {
  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0) {
    convertedAmountEl.textContent = "Enter valid amount";
    return;
  }

  const from = fromSelect.value;
  const to = toSelect.value;

  exchangeRateEl.textContent = "Fetching latest rates...";

  let rate = null;

  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();
    if (data && data.rates && data.rates[to]) {
      rate = data.rates[to];
    }
  } catch (err) {
    rate = null;
  }

  if (rate === null) {
    const fromUsd = fallbackRates[from] || 1;
    const toUsd = fallbackRates[to] || 1;
    rate = toUsd / fromUsd;
  }

  const total = (amount * rate).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4
  });

  const unitRate = rate.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4
  });

  exchangeRateEl.textContent = `1 ${from} = ${unitRate} ${to}`;
  convertedAmountEl.textContent = `${total} ${to}`;
}

function swapCurrencies() {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  updateFlags();
  convertCurrency();
}

initCurrencyDropdowns();
updateFlags();
convertCurrency();

fromSelect.addEventListener("change", () => {
  updateFlags();
  convertCurrency();
});

toSelect.addEventListener("change", () => {
  updateFlags();
  convertCurrency();
});

swapBtn.addEventListener("click", swapCurrencies);

amountInput.addEventListener("input", () => {
  convertCurrency();
});

convertBtn.addEventListener("click", (e) => {
  e.preventDefault();
  convertCurrency();
});
