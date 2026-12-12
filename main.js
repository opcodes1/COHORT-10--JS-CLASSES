const {add, subtract} = require("./modules.js");
//named export

//default export
const times = require("./modules.js").default;

console.log(add(2, 3));
console.log(subtract(2, 3));
console.log(times(2, 3));
