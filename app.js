const isEven = require("./modules/isEven");
const logger = require("./modules/logger");

console.log("10 is even:", isEven(10));
console.log("6 is even:", isEven(6));

logger("Application started");