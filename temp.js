

const localDate = new Date();

const hours = localDate.getHours();
const minutes = localDate.getMinutes();
const utcHours = localDate.getUTCHours();

console.log(localDate.toISOString())
console.log(`Local Time: ${hours}:${minutes}`);
console.log(`UTC Hours: ${utcHours}`);