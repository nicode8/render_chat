
const express=require ("express")
const {Server}=require("socket.io");

const http=require("http");

const app=express();
const server=http.createServer(app);

const io=new Server(server,{
    cors:{
        origin:"*", 
        methods:["GET","POST"]}
    });
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/chat.html')
});
server.listen(process.env.PORT || 3000);

io.on("connection",(socket)=>{

    socket.on("msg_client",(testo)=>
    {
        socket.broadcast.emit("msg_server",testo)
    });
    
})