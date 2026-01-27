const express=require('express')
const mongoose=require('mongoose')
const dotenv=require('dotenv')
const app=express()
app.use(express.json())
dotenv.config()
mongoose.connect(process.env.MONGO_URL)
    .then(()=>{console.log("mongo connection SUCCESS")})
    .catch((err)=>{console.log(err)})
app.use('/auth',require('./routes/authRouter.js'))

app.post('/post',(req,res)=>{
    const temp=req.body
    res.json({msg:temp})
})
app.listen(3000,()=>{
    console.log("Stset server",3000);
})
