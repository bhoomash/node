const express=require('express')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const Users=require('../models/User')
exports.register=async(req,res)=>{
    try{
        const {name,email,password,role}=req.body
        const existuser=await Users.findOne({email})
        if(existuser){
            res.status(400).json({msg:"Existing user"})
        }
        const haspassword=await bcrypt.hash(password,10);
        const newuser=await Users.create({
            name,
            email,
            password:haspassword,
            role
        })
        res.status(201).json({msg:"user created sucessfull"})
    }catch(err){
        res.status(500).json({msg:err})
    }
}