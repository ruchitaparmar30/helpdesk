const express=require("express");
const db=require("../db");

const {verifyToken}=require("../middleware/authMiddleware");

const router=express.Router();

