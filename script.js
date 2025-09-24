// RALAB308.4.1/script.js

function parseCSVLine(line) {
  return line ? line.split(",") : [];
}

function objectsToCSV(objs) {
  if (!objs || objs.length === 0) return "";
  // Collect all unique headers from all objects
  const headersSet = new Set();
  objs.forEach((obj) => Object.keys(obj).forEach((key) => headersSet.add(key)));
  const headers = Array.from(headersSet);

  const escape = (value) => {
    const s = String(value ?? "");
    const mustQuote = /[",\n]/.test(s);
    const escaped = s.replace(/"/g, '""');
    return mustQuote ? `"${escaped}"` : escaped;
  };

  const headerLine = headers.map(escape).join(",");
  const lines = objs.map((obj) => headers.map((h) => escape(obj[h])).join(","));
  return [headerLine, ...lines].join("\n");
}

const sampleCSV = [
  "ID,Name,Occupation,Age",
  "42,Bruce,Knight,41",
  '57,Bob,"Fry Cook",19',
  '63,Blaine,"Quiz Master",58',
  '98,Bill,"Doctor’s Assistant",26',
].join("\n");

function csvTo2DArray(csv) {
  return csv.split("\n").map(parseCSVLine);
}

function rowsToObjects(rows) {
  if (!rows || rows.length === 0) return [];
  const headers = rows[0];
  return rows.slice(1).map((row) => {
    let obj = {};
    headers.forEach((header, index) => {
      obj[header] = row[index];
    });
    return obj;
  });
}

function manipulateAndSummarize(records) {
  if (!records || records.length === 0) return { data: [], averageAge: 0 };
  let totalAge = 0;
  const mutated = records.map((record) => {
    const copy = { ...record };
    copy.Age = Number(copy.Age);
    totalAge += copy.Age;
    return copy;
  });
  return { data: mutated, averageAge: totalAge / mutated.length };
}

function main() {
  console.log("--- Part 2: CSV → 2D Array ---");
  const table = csvTo2DArray(sampleCSV);
  console.log(table);

  console.log("\n--- Part 3: 2D Array → Array of Objects ---");
  const records = rowsToObjects(table);
  console.log(records);

  console.log("\n--- Part 4: Manipulate + Average Age ---");
  const { data: mutated, averageAge } = manipulateAndSummarize(records);
  console.log(mutated);
  console.log("Average age:", averageAge);

  console.log("\n--- Part 5: Back to CSV ---");
  const finalCSV = objectsToCSV(mutated);
  console.log(finalCSV);
}

if (typeof require !== "undefined" && require.main === module) {
  main();
}
console.log(main());
// final commit