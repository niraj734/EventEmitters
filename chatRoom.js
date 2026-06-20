const EventEmitter=require('events')

class ChatRoom extends EventEmitter{
    constructor(){
        super()//by this we can have all the constructors of EventEmitter class
        this.users=new Set()//declaring the users set
    }
    join(user){
        this.users.add(user)
        this.emit('join',user)
    }

    sendMessage(user,msg){
        if(this.users.has(user)){//to check wheteher the user is active or not
            this.emit('message',user,msg)
        }
        else{
            console.log(`${user} is not in the chat`)
        }
    }

    leaveChatRoom(user){
        if(this.users.has(user)){
            this.users.delete(user)
            this.emit('leave',user)
        }
        else{
            console.log(`${user}is not in the chat `)
        }
    }
}

module.exports=ChatRoom
