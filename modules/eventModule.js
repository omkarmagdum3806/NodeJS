const EventEmitter = require("events");

const emitter = new EventEmitter();


emitter.on("greet", () => {
    console.log("Greeting with emitter");
})
emitter.emit("greet");


//passing arguments
emitter.on("sayHello", (name) => {
    console.log(`Hello, ${name}`);
})
emitter.emit("sayHello","Omkar Magdum");