function calculator(operation, a, b) {

    if (operation === "add") {
        return Number(a) + Number(b);
    }
    if (operation === "sub") {
        return Number(a) - Number(b);
    }
    if (operation === "mul") {
        return Number(a) * Number(b);
    }
    if (operation === "div") {
        return Number(a) / Number(b);
    }
    else {
        return "Invalid operation";
    }
}

console.log(calculator(process.argv[2], process.argv[3], process.argv[4]));