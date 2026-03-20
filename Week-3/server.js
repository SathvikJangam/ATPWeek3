//create express app
import exp from 'express'
import { connect } from 'mongoose'
import cookieParser from 'cookie-parser';
import { productApp } from './ProductAPI.js';
import {config} from 'dotenv'

config(); //access
const app=exp();

//add body parser
app.use(exp.json())

//add cookieParser middleware
app.use(cookieParser())

//Forward req to productAPP if path starts with /product-api
app.use("/product-api",productApp)

const port=process.env.PORT || 4545

//connect to DB server
async function connectDB(){
    try{
        await connect(process.env.DB_URL)
        console.log("DB Connection Successful")
    }catch(err){
        console.log("Error in connecting with DB :",err)
    }
}
connectDB();


//error handling middleware
app.use((err,req,res,next)=>{
    console.log(err)
    //ValidationError
    if(err.name==='ValidationError'){
        return res.status(400).json({message:"Error : ",err});
    }
    //castError
    if(err.name==="CastError"){
        return res.status(400).json({message:"Error : ",err});
    }
    res.status(500).json({message:"Error : ",error:"Server side error"});
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});