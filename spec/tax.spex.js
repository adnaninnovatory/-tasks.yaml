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
    // 11,000 * 0.10 = 1,100
    // (44,725 - 11,000) * 0.12 = 4,047
    // (60,000 - 44,725) * 0.22 = 3,360.50
    // Total = 8,507.50
    expect(res.estimatedTax).toBe(8507.5);
    expect(res.netIncome).toBe(51492.5);
  });

  it("calculates married filing jointly tax", function () {
    const res = calculateTax(50000, "married");
    // 22,000 * 0.10 = 2,200
    // (50,000 - 22,000) * 0.12 = 3,360
    // Total = 5,560
    expect(res.estimatedTax).toBe(5560);
    expect(res.netIncome).toBe(44440);
  });

  it("throws an error for negative income", function () {
    expect(function () {
      calculateTax(-500, "single");
    }).toThrowError("Income must be a non-negative number");
  });
});