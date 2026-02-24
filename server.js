const express =require("express");
const cors=require("cors");
const routerAuth =require("./routes/auth");
const routeUsers=require("./routes/users");
const routeTickets=require("./routes/tickets")
const db = require ("./db");

const app=express();

app.use(cors());
app.use(express.json());


app.use("/auth", routerAuth);
app.use("/users",routeUsers);
app.use("/tickets",routeTickets);

app.get("/", (req,res)=>{
    res.send("Api is running");
});

app.listen(3000,()=>{
    console.log("server startde at 3000")
});
