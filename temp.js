

const date = new Date();
date.setHours(0, 0, 0, 0);

console.log(date);

const tommarow = new Date(date.getTime() + 24 * 60 * 60 * 1000).toISOString();

console.log( new Date(tommarow)) 