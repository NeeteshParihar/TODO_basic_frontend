

const s = String(new Date());
const d = new Date(s);

const formattedDate = d.toLocaleString();
const isoDate = d.toISOString();

console.log("Original String:", s);
console.log("Converted Date:", d);
console.log("Local String (24h format):", formattedDate);
console.log("ISO Format:", isoDate);