const EventEmitter=require('events')

const eventEmitter=new EventEmitter()

eventEmitter.on('error',(err)=>{
    console.error(`Error Occured: ${err}`)
})
//error is a vast class/module in the node js

eventEmitter.emit('error',new Error('Something went wrong'))