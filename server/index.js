const express = require('express');
const app = express();

const cors = require('cors');
const http = require('http');
const {Server}= require('socket.io');
const { log } = require('console');

app.use(cors());
const server = http.createServer(app);

const io = new Server(server, {
  cors : {
    origin: 'http://localhost:5173', //--> aur ye hamare server ka path hai.

    //cors matlab ye wala hissa hamara frontend and backend ko milata hai. hum ne 2 folder banaye fron aur backend aur wo dono hum cors ke zarye milayge as a middle ware.

    // Now methods : matlab hum konse methods use karegy , ya tu hum send karegy ya recieve

    methods:['GET', 'POST'],
  }
});

//io.on ke zarye me connection establish karoga
io.on('connection', (socket)=>{
  // socket matlab client ,, matlab jo koi mssg send ya recive karega

  console.log(`user connected ${socket.id}`);

  socket.on('send-message', (message)=>{
  io.emit('received-message', message)
});

socket.on('disconnect', ()=>{
  console.log('user Disconnected');
  
})
  
});




server.listen(3000, ()=>{
  console.log('server running at port 3000');
  
})