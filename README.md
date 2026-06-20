# EventEmitter Basics in Node.js

A simple Node.js project to understand the fundamentals of **Event-Driven Architecture** and the **EventEmitter** class from the built-in `events` module.

##  Concepts Covered

* Event-Driven Architecture
* EventEmitter Class
* Creating Event Emitters
* Registering Event Listeners using `on()`
* Emitting Events using `emit()`
* Passing Arguments to Events
* Class-based EventEmitter
* Publisher-Subscriber (Pub-Sub) Model
* Building a Mini Chat Room using EventEmitter

---

##  What is Event-Driven Architecture?

Event-driven architecture means:

> When an event occurs, specific actions are performed in response.

Node.js heavily relies on an asynchronous event-driven architecture, where objects called **Event Emitters** emit named events and listeners respond to them.

---

##  Technologies Used

* Node.js
* Built-in `events` module
* JavaScript (ES6 Classes)

---

##  Examples Included

### Basic EventEmitter

```javascript
const EventEmitter = require('events');

const eventEmitter = new EventEmitter();

eventEmitter.on('greet', () => {
    console.log("Hello World");
});

eventEmitter.emit('greet');
```

Output:

```
Hello World
```

---

### Class-based EventEmitter

```javascript
const EventEmitter = require('events');

class Chat extends EventEmitter {
    sendMessage(msg) {
        console.log(`Message Sent: ${msg}`);
        this.emit('messageReceived', msg);
    }
}

const chat = new Chat();

chat.on('messageReceived', (msg) => {
    console.log(`New Message: ${msg}`);
});

chat.sendMessage("Hello Hitesh");
```

---

## Mini Chat Room Project

Features:

* User joins the chat
* User sends messages
* User leaves the chat
* Prevents inactive users from sending messages



---

## Key Methods

### `on()`

Registers a listener for an event.

```javascript
eventEmitter.on('eventName', callback);
```

### `emit()`

Triggers an event and executes all registered listeners.

```javascript
eventEmitter.emit('eventName');
```

### `super()`

Invokes the constructor of the parent `EventEmitter` class, allowing the child class to inherit its functionality.

---

## Event Flow

```
Something Happens
        ↓
Event is Emitted
        ↓
Listeners Detect the Event
        ↓
Callback Executes
        ↓
Required Action is Performed
```

---



## Run Locally

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project directory:

```bash
cd <project-folder>
```

Run the file:

```bash
node filename.js
```

---

## References

* Node.js Documentation
* Events Module
* EventEmitter API


