// import EventEmitter class from events module of nodejs
const EventEmitter=require('events')
//create an instance of EventEmitter class
const eventEmitter= new EventEmitter()

//register listeners
eventEmitter.on('greet',(username)=>{
    console.log(`hello ${username}`)
})//greet is a event name

eventEmitter.once('pushNotify',()=>{
    console.log("this would run only once ")
})//this one executes only and only once

//emit the event(meaning invoke the event)
// eventEmitter.emit('greet',"niraj")//we passed data
// eventEmitter.emit('greet',"varma")
// eventEmitter.emit('pushNotify')
// eventEmitter.emit('pushNotify')
// eventEmitter.emit('greet',"chanti")

const myListener=()=>console.log("i am a test listener")
eventEmitter.on("test",myListener)
eventEmitter.emit("test")
eventEmitter.emit("test")
//to remove listener
eventEmitter.removeListener("test",myListener)
eventEmitter.emit("test")

console.log(eventEmitter.listeners("greet"))//to check how many event are listening to greet 
