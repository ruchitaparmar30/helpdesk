const jwt=require("jsonwebtoken");
const db=require("../db");

function verifyToken(req,res,next){
    const authHeader=req.headers["authorization"];

    if(!authHeader){
        res.status(401).send("token is req");
        return;
    }

    const token =authHeader.split(" ")[1];
    if(!token){
        res.status(401).send("invaliad token");
    }

    jwt.verify(token,"secretkey", function(err,decoded){
        if(err){
            res.status(401).send("invaliad");
            return;
        }

        req.user=decoded;
        next();
    });

}

function requireRole(roleName){
    return function(req,res,next){

        const sql="SELECT name FROM roles WHERE id=?";

        db.query(sql,[req.user.role_id], function(err,result){
            if(err){
                res.status(500).send("role not found");
                return;
            }

            if(result.length==0){
                res.status(403).send("result not fpound");
                return;
            }

            if(result[0].name!=roleName){
                res.status(403).send("role is insufficient");
                return;
            }

            next();
        });
    };
}

module.exports={verifyToken,requireRole};