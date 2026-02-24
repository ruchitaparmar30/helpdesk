const express=require("express");
const bcrypt=require("bcrypt");
const db=require("../db");
const{verifyToken,requireRole}= require("../middleware/authMiddleware");

const routeUsers=express.Router();

routeUsers.post("/",verifyToken,requireRole("MANAGER"),function(req,res){
    const name=req.body.name;
    const email=req.body.email;
    const password=req.body.password;
    const role_id=req.body.role_id;

    if(!name ||name.length<3){
        res.status(400).send("for name more than 3 chars req");
        return;
    }

    if(!email){
        res.status(400).send("email is req");
        return;
    }

    if(!password || password.length<6){
        res.status(400).send("password is req");
        return;
    }

    if(!role_id){
        res.status(400).send("role is req");
        return;
    }

    bcrypt.hash(password,10,function(err,hashedpassword){
            if(err){
                res.status(500).send("error hashing password");
                return;
            }

            const sql="INSERT INTO users(name,email,password,role_id) VALUES(?,?,?,?)";
            db.query(sql,[name,email,hashedpassword,role_id], function(err,result){
                if(err){
                    res.status(500).send("could not create users");
                    return;
                }
                
            res.status(201).send({
                message:"user is created", userId:result.insertId
            });
        });
    });
});

routeUsers.get("/", verifyToken,requireRole("MANAGER"), function(req,res){
    const sql="SELECT u.id,u.email,u.name,r.name as role FROM users u JOIN roles r ON u.role_id";
    db.query(sql,function(err,result){
        if(err){
            res.status(500).send("does not fetch users");
            return;
        }
        res.send(result);
    });
});

module.exports=routeUsers;