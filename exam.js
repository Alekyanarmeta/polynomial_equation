const fs = require("fs");

const data = JSON.parse(fs.readFileSync("testcase.json", "utf-8"));

function parseBigInt(value, base) {
  const digits = value.toString();
  const bigBase = BigInt(base);
  let result = 0n;
  for (let i = 0; i < digits.length; i++) {
    const ch = digits[i].toLowerCase();
    let digit;
    if (/[0-9]/.test(ch)) {
      digit = BigInt(ch.charCodeAt(0) - "0".charCodeAt(0));
    } else {
      digit = BigInt(ch.charCodeAt(0) - "a".charCodeAt(0) + 10);
    }
    result = result * bigBase + digit;
  }
  return result;
}

function buildPolynomial(roots) {
  let poly = [1n];
  for (let r of roots) {
    let newPoly = new Array(poly.length + 1).fill(0n);
    for (let i = 0; i < poly.length; i++) {
      newPoly[i] += -r * poly[i];
      newPoly[i + 1] += poly[i];
    }
    poly = newPoly;
  }
  return poly.reverse();
}

function solveTestcase(data) {
  const k = data.keys.k;
  let roots = [];
  let count = 0;

  for (let key in data) {
    if (key !== "keys" && count < k) {
      const base = parseInt(data[key].base, 10);
      const value = data[key].value;
      const root = parseBigInt(value, base);
      roots.push(root);
      count++;
    }
  }

  console.log("\nRoots (decimal):", roots.map(r => r.toString()));
  const poly = buildPolynomial(roots);
  console.log("\nPolynomial coefficients:", poly[poly.length-1].toString());
}

solveTestcase(data);
