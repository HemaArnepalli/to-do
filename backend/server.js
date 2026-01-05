//create server
import express from 'express'
import {connect} from 'mongoose'
import cookieParser from 'cookie-parser'
import {userRoute} from './APIs/UserAPI.js'
import cors from 'cors'
import  {verifyToken}  from './middlewares/verifyToken.js'
const app=express()
//enable cors
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

//add body parser middleware
app.use(express.json()) //if u dont write this line req.body will be undefined
//add cookie parser middle ware
app.use(cookieParser()) //if u dont write this line req.cookies will be undefined
//define routes 
//if path starts with /user-api forward request to userRoute
app.use('/user-api',userRoute);
//connect to database
async function connectDBAndStartServer(){
    try{
       //connect to database first if it is success go to http server
       await connect('mongodb://localhost:27017/tododb')
       console.log("db connection success")
       //start http server
       app.listen(8000,console.log("server listening on port 8000"))
    }catch(err){
        console.log('error in db connection: ',err)
    }
}
connectDBAndStartServer()

app.get('/refresh',verifyToken,async(req,res)=>{
  console.log("user is ",req.user);
  let userObj=await UserModel.findOne({email:req.user.email})
  res.status(200).json({message:"user",payload:userObj})
})