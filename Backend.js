const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors');
const { default: AsyncStorage } = require('@react-native-async-storage/async-storage');
const app=express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/config");
const schema= new mongoose.Schema({
    name:String,
    password:String,
    email:String
})
const User=mongoose.model('users',schema)


app.post('/Sign_up',async(req,res)=>{
    const{email,password}=req.body;
    const regex=/^[a-bA-Z0-9]+@gmail\.com$/
    const check=await User.findOne({email});
    if(!regex.test(email)){
        res.json({message:"please enter a valid email structure"})
    }
    else{
        const newUser=new User({email:email,
    password:password});
         if(check){
            res.json({message:"your email has already been used"})
         }
         else{
             const response= await newUser.save();
        if(response){
            res.json({message:"You have been signed_up",answer:response})
        }
        else{
            res.json({message:"some error has been occured"})

        }
         }


       

    }
    
})
app.post('/Login_in',async(req,resp)=>{
    const{email,password}=req.body;
    
    try{
        const response=await User.findOne({email,password});
        if(response){
            resp.json({message:"you are login successfully",answer:response})

        }
        else{
            resp.json({message:"please enter valid credentials"})
        }
    }
    catch(err){
        resp.json({message:err})

    }
})
app.post('/Forget',async(req,resp)=>{
    const {email}=req.body;
    const response=await User.findOne({email})
    if(response){
        resp.json({message:"your email has been varified",answer:response})
    }
    else{
        resp.json(
            {message:"please enter a valid email"}
        )
    }
})
app.post('/Update',async(req,resp)=>{
    const{email,password}=req.body;
    const response=await User.updateOne({email:email},
        {$set:{password:password}}
    )
    if(response){
        resp.json({message:'your password has been sucessfully set',answer:response})
    }
    else{
        resp.json({message:"please enter a valid password"})
    }
})
app.post("/Changes",async(req,res)=>{
    const{email,password,prevemail,prevpassword}=req.body;
    console.log(prevemail,prevpassword)
    const response=await User.updateOne({email:prevemail,
        
    },
{$set:{email:email,
    password:password
}})
if(response){
    res.json({message:"your changes have been saved",answer:response})
}
else{
    res.json({message:"your chnages have nt been updated"})
}


})
app.post('/Delete',async(req,resp)=>{
    
    const{email,password}=req.body
    console.log("console data",email,password)

    const response=await User.deleteOne({email,password})
    if(response){
        resp.json({message:"your are now logged out",answer:response})
    }
    else{
        resp.json({message:"error in deletion is ocuured"})
    }

})
app.listen(3000,()=>{
    console.log("Server is running at 3000")
})