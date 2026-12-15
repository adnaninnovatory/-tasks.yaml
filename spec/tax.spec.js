const { calculateTax } = require("../public/tax");

describe("Tax Calculator", function () {
  it("calculates tax for zero income", function () {
    const res = calculateTax(0, "single");
    expect(res.estimatedTax).toBe(0);
    expect(res.netIncome).toBe(0);
    expect(res.effectiveRate).toBe(0);
  });

  it("calculates single filer tax across brackets", function () {
    const res = calculateTax(60000, "single");
    expect(res.estimatedTax).toBe(8507.5);
    expect(res.netIncome).toBe(51492.5);
  });

  it("calculates married filing jointly tax", function () {
    const res = calculateTax(50000, "married");
    expect(res.estimatedTax).toBe(5560);
    expect(res.netIncome).toBe(44440);
  });

  it("throws an error for negative income", function () {
    expect(function () {
      calculateTax(-500, "single");
    }).toThrowError("Income must be a non-negative number");
  });
});
