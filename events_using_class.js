const EventEmitter=require('events') //or import EventEmitter from 'events'

class Chat extends EventEmitter{//Chat now has all EventEmitter powers (on, emit, etc.)
    sendMessage(msg){
        console.log(`Message Sent:${msg}`)
        this.emit('messageReceived',msg)//msg here is a payload
    }
}
const chat=new Chat()
chat.on('messageReceived',(msg)=>{
    console.log(`new message ${msg}`)
})
chat.sendMessage('hello niraj')