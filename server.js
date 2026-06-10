const {Server}=require("socket.io");
const io=new Server(process.env.PORT ||3000,{
    cors:{
        origin:"*",
        methods:["GET","POST"]
    }
});

io.on("connection",(socket)=>{

    socket.on("msg_client",(testo)=>
    {
        socket.broadcast.emit("msg_server",testo)
    });
    
})