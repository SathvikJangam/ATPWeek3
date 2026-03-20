import { model,Schema, Types } from "mongoose";
const productSchema = new Schema({
    product:{
        type:Types.ObjectId,
        ref:"product"          //name of the product model
    },
    count:{
        type:Number,
        default:1
    }
})
const product=new Schema({
    productId:{
        type:Number,
        required:[true,'product ID is required'],
        unique:[true,'product already exists']
    },
    productName:{
        type:String,
        required:[true,'product name required'],
        minLength:[4,'minimum 4 characters required']
    },
    price:{
        type:Number,
        required:[true,'price cannot be empty'],
        min:10000,
        max:50000
    },
    brand:{
        type:String,
        required:true
    }
}
,{
    versionKey:false,
    timestamps:true
})
export const productModel=model("product",product)