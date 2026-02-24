const mysql=require("mysql2")

const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"helpdesk"
});

db.connect((err)=>{
    if(err){
        console.log("DB connection failed",err)
    }
    else{
        console.log("DB connected")
    }
})

module.exports=db;