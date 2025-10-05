//ใช้งาน Module แบบ CommonJS
const sau01 = require("./dti.wow.js");
const {displayHey, total, info1} = require("./dti.woo.js");

console.log(sau01.data1)
console.log(sau01.data2)

sau01.data1 = "Eiei";
console.log(sau01.data1)

console.log(info1)
console.log(total(100,200))