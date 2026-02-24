const express=require("express");
const db= require( "../db.js");
const bcrypt= require("bcrypt");
const jwt= require ("jsonwebtoken");

const routerAuth = express.Router();

routerAuth.post("/login", function(req,res)  {

     const email=req.body.email;
     const password=req.body.password;

     if(email=="null" || email==""){
        return res.status(400).json({message:"email required"});
     }

     if(password=="null" || password==""){
        return res.status(400).json({message:"invaliad password"})
     }

     const sql="SELECT * FROM users where email=?";

     db.query(sql, [email], async function (err,result) {

        if(err){
            res.status(500).send("DB error");
        }

        if(result.length==0){
            res.status(401).send("invaliad");
        }

        const user=result[0];

        bcrypt.compare(password,user.password, function(err,match){
                if(err){
                    res.status(500).send("check Pw");
                    return;
                }

                if(!match){
                    res.send(401).send("Invaliad");
                    return;
                }

                const token=jwt.sign(
                    {
                        id:users.id,
                        role_id:users.role_id
                    },
                    "secretkey",
                    {expiresIn: "1h"}
                );

                res.status(200).send({
                    message:"Login Successful",
                    token:token

             });    
        });

     });

});

module.exports=routerAuth;
