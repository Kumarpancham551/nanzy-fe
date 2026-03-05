export const salaryFreqOptions = [
  { 
    label: "Yearly", 
    value: "year",
  },
  { 
    label: "Monthly", 
    value: "month",
  },
  { 
    label: "Hourly", 
    value: "hour",
  }
];

export const countryCurrencyMap: Record<string, string> = {
  US: "USD",
  IN: "INR",
  GB: "GBP",
  CA: "CAD",
  AU: "AUD",
  JP: "JPY",
  AE: "AED",
  SG: "SGD",
  SA: "SAR",
  KR: "KRW",
  BR: "BRL",
  DE: "EUR", // Germany
  FR: "EUR", // France
  ES: "EUR", // Spain
  IT: "EUR", // Italy
  NL: "EUR", // Netherlands
  IE: "EUR", // Ireland
};

export const currencyOptions = [
  { label: "USD", value: "USD", symbol: "$", baseRanges: [30000, 50000, 70000, 100000, 150000] },
  { label: "INR", value: "INR", symbol: "₹", baseRanges: [400000, 900000, 1800000, 2500000, 5000000] },
  { label: "EUR", value: "EUR", symbol: "€", baseRanges: [30000, 45000, 60000, 80000, 100000] },
  { label: "GBP", value: "GBP", symbol: "£", baseRanges: [25000, 40000, 55000, 75000, 100000] },
  { label: "CAD", value: "CAD", symbol: "CA$", baseRanges: [40000, 60000, 80000, 100000, 150000] },
  { label: "AUD", value: "AUD", symbol: "A$", baseRanges: [50000, 75000, 100000, 125000, 175000] },
  { label: "JPY", value: "JPY", symbol: "¥", baseRanges: [3000000, 5000000, 7000000, 10000000, 15000000] },
  { label: "AED", value: "AED", symbol: "د.إ", baseRanges: [60000, 100000, 150000, 200000, 300000] },
  { label: "SGD", value: "SGD", symbol: "S$", baseRanges: [40000, 60000, 90000, 120000, 160000] },
  { label: "SAR", value: "SAR", symbol: "﷼", baseRanges: [50000, 80000, 120000, 180000, 250000] },
  { label: "KRW", value: "KRW", symbol: "₩", baseRanges: [30000000, 50000000, 70000000, 100000000, 150000000] },
  { label: "BRL", value: "BRL", symbol: "R$", baseRanges: [30000, 50000, 70000, 100000, 150000] }
];
