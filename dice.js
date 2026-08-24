const crypto = require("crypto");

function dice() {
    return crypto.randomInt(1, 7);
}

for (let i = 1; i <= 5; i++) {
    console.log("Dice Rolled:", dice());
}