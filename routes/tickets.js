const express=require("express");
const db=require("../db");

const {verifyToken}=require("../middleware/authMiddleware");

const routeTickets=express.Router();

routeTickets.post("/",verifyToken, function(req,res){
    const userId=req.body.userId;
    const title=req.body.title;
    const description=req.body.description;
    const priority=req.body.priority;

    if(!title || title.length<3){
        res.status(400).send("it needed");
        return;
    }

    if(!description || description.length<10){
        res.status(400).send("description should be more then 10 chars");
        return;
    }

    const sql="INSERT INTO(title,description,priority,created_by) VALUES (?,?,?,?)"
    db.query(sql,[title,description,priority ,userId], (err,result) => {
        if(err){
            res.send("DB error");
            return;
        }  
    });  
});

routeTickets.get("/", verifyToken, (req,res)=>{
    const userId=req.user.id;
    const roleId=req.user.role_id;

    const rolesql="SELECT name FROM roles WHERE id=?";
    const roleParams=[roleId];

    db.query(rolesql,[roleId], (err,roleRes)=>{
        const roleName=roleRes[0].name;

        let sql=""
        let params=""

        if(roleName=="MANAGER"){
            sql="SELECT * FROM tickets";
        }
        else if(roleName=="SUPPORT"){
            sql="SELECT * FROM tickets  WHERE assigned_to";
            params=[userId];
        }
        else{
            sql="SELECT * FROM tickets WHERE created_by";
            params=[userId];
        }

        db.query(sql,params, (err,tickets)=>{
            if(err){
                res.status(500).send("DB error");
                return;
            }
        });
    });
});

routeTickets.delete("/:id", verifyToken, (req,res)=>{
    const ticketId=req.params.id;

    const rolesql="SELECT name FROM roles WHERE id=?";
    const roleParams=[req.user.role_id];

    db.query(rolesql,roleParams,(err,roleRes)=>{
        if(err){
            res.status(500).send("DB err");
            return;
        }

        const roleName=roleRes[0].name;
        
        if(roleName!="MANAGER"){
            res.send("Error")
        }

        const deletesql="DELETE FROM tickets WHERE id=?";
        const deleteParams=[ticketId];

        db.query(deletesql,deleteParams,(err)=>{
            if(err){
                res.status(500).send("DB error");
            }
            res.send({message:"ticket deleted"})
        });

    });
    

});

module.exports=routeTickets;