//create mini express application
import express from 'express'
import {hash,compare} from 'bcryptjs'
import {UserModel} from '../models/UserModel.js'
import jwt from 'jsonwebtoken'
const {sign}=jwt
export const userRoute=express.Router()

//Define API routes

//route for user registration
userRoute.post('/user',async (req,res)=>{
    try{
        const newUser=req.body
        //hash password
       let hashedpassword=await hash(newUser.password,12)
       //replace plain password with hashed password
       newUser.password=hashedpassword
       //create new user document
       let newUserDoc=new UserModel(newUser)
       //save in db
        await newUserDoc.save()
        res.status(201).json({message:"user registered successfully"})


    }catch(err){
        res.status(400).json({message:err.message})
    }
})

//route for user authentication(login)
// userRoute.post("/login",async(req,res)=>{
//     try{
//     //get user object  from req
//     const credObj=req.body;
//     //check username
//     let userInDB=await UserModel.findOne({email:credObj.email});
//     //if user not existed i.e it will return null
//     if(userInDB===null){
//         res.status(404).json({message:"email not found"})
//     }else{
//         let isEqual=await compare(credObj.password,userInDB.password)
//         //if passwords not matched
//         if(isEqual===false){
//           res.status(404).json({message:"invalid password"})
//         }
//         else{
//             let encodedToken=sign({email:userInDB.email},'abcdef',{expiresIn:'1h'})
//             //save in cookies
//             res.cookie('token',encodedToken,{
//                 httpOnly:true,
//                 secure:"true",
//                 sameSite:'none',
//             })
//             res.status(200).json({message:"login success"})
//         }
//     }
    
// }catch(err){
//     res.status(400).json({message:err.message})
// }
// })
 //route for user authentication (login)
userRoute.post("/login", async (req, res) => {
  try {
    // 1. get user credentials from request
    const credObj = req.body;

    // 2. check if email exists
    let userInDB = await UserModel.findOne({ email: credObj.email });

    if (userInDB === null) {
      return res.status(404).json({ message: "email not found" });
    }

    // 3. compare passwords
    let isEqual = await compare(credObj.password, userInDB.password);

    if (!isEqual) {
      return res.status(404).json({ message: "invalid password" });
    }

    // 4. generate JWT token
    let encodedToken = sign(
      { email: userInDB.email },
      "abcdef",
      { expiresIn: "1h" }
    );

    // 5. save token in cookie
    res.cookie("token", encodedToken, {
      httpOnly: true,
      secure: true,        // use false if testing without HTTPS
      sameSite: "none",    // use "lax" if same server
    });

    // 6. send success response WITH PAYLOAD (very important)
    res.status(200).json({
      message: "login success",
      payload: {
        _id: userInDB._id,
        username: userInDB.username,
        email: userInDB.email,
        todos: userInDB.todos,
      },
    });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// //add the new task
   userRoute.put('/todo/:userid',async(req,res)=>{
    //get new task obj
    let newTask=req.body;
    //get userid from url
    let uid=req.params.userid;
    //udh new task to "todo" array of user object
    let userafteraddingToDo=await UserModel.findOneAndUpdate(
        {_id:uid},
        {$push:{todos:newTask}},
        {new:true}
    );
    res.status(200).json({message:"task added successfully",payload:userafteraddingToDo})
})

//route to edit the task
userRoute.put('/edit-todo/userid/:userid/taskid/:taskid',async(req,res)=>{
    try{
       // console.log(req.params) //{userid:" ",taskid:" "}
       //get userid and taskid from url params
       let {userid,taskid}=req.params;
       //get modified task object
         let modifiedTaskObj=req.body;
         //update the task in todos array
        let userWithModifiedTask= await UserModel.findOneAndUpdate({_id:userid,"todos._id":taskid},
            {$set:{
               "todos.$.taskName": modifiedTaskObj.taskName,
                "todos.$.description": modifiedTaskObj.description,
                "todos.$.status": modifiedTaskObj.status
              }},
            {new:true})
            res.status(200).json({message:"task modified",payload:userWithModifiedTask})
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
})

//send task completed
userRoute.put('/edit-status/userid/:userid/taskid/:taskid',async(req,res)=>{
    try{
       // console.log(req.params) //{userid:" ",taskid:" "}
       //get userid and taskid from url params
       let {userid,taskid}=req.params;
         //update the task in todos array
        let userWithModifiedTask= await UserModel.findOneAndUpdate({_id:userid,"todos._id":taskid},
            {$set:{"todos.$.status":"completed"}},
            {new:true})
        
        res.status(200).json({message:"status updated",payload:userWithModifiedTask})
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
})


//route to delete the task
userRoute.put('/delete-todo/userid/:userid/taskid/:taskid',async(req,res)=>{
    try{
       // console.log(req.params) //{userid:" ",taskid:" "}
       //get userid and taskid from url params
       let {userid,taskid}=req.params;
         //update the task in todos array
        let userWithModifiedTask= await UserModel.findOneAndUpdate(
            {_id:userid},
            {$pull:{todos:{_id:taskid}}},
            {new:true}
        );
           
        
        res.status(200).json({message:"task deleted",payload:userWithModifiedTask})
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
})

userRoute.get("/logout", (req, res) => {
  res.clearCookie("jwtToken", {
    httpOnly: true,
    secure: true,       // set false on localhost if needed
    sameSite: "none"
  });

  return res.status(200).json({ msg: "logout success" });
});
