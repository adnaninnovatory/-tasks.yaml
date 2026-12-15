function calculateTax(income, filingStatus = "single") {
  if (typeof income !== "number" || Number.isNaN(income) || income < 0) {
    throw new Error("Income must be a non-negative number");
  }

  const brackets =
    filingStatus === "married"
      ? [
          { limit: 22000, rate: 0.1 },
          { limit: 89450, rate: 0.12 },
          { limit: Infinity, rate: 0.22 }
        ]
      : [
          { limit: 11000, rate: 0.1 },
          { limit: 44725, rate: 0.12 },
          { limit: Infinity, rate: 0.22 }
        ];

  let tax = 0;
  let prevLimit = 0;

  for (const bracket of brackets) {
    if (income > prevLimit) {
      const taxableInBracket = Math.min(income, bracket.limit) - prevLimit;
      tax += taxableInBracket * bracket.rate;
      prevLimit = bracket.limit;
    } else {
      break;
    }
  }

  const roundedTax = Math.round(tax * 100) / 100;
  const netIncome = Math.round((income - roundedTax) * 100) / 100;
  const effectiveRate =
    income > 0 ? Math.round((roundedTax / income) * 10000) / 100 : 0;

  return {
    grossIncome: income,
    filingStatus,
    estimatedTax: roundedTax,
    netIncome,
    effectiveRate
  };
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("taxForm");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const incomeVal = parseFloat(document.getElementById("income").value);
      const statusVal = document.getElementById("filingStatus").value;
      const resultBox = document.getElementById("result");

      try {
        const summary = calculateTax(incomeVal, statusVal);
        resultBox.innerHTML = `
          <p><strong>Gross Income:</strong> $${summary.grossIncome.toFixed(2)}</p>
          <p><strong>Estimated Tax:</strong> $${summary.estimatedTax.toFixed(2)}</p>
          <p><strong>Net Income:</strong> $${summary.netIncome.toFixed(2)}</p>
          <p><strong>Effective Tax Rate:</strong> ${summary.effectiveRate.toFixed(2)}%</p>
        `;
      } catch (err) {
        resultBox.innerHTML = `<p class="error">${err.message}</p>`;
      }
    });
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateTax };
}
