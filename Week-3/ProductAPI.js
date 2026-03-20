import exp from 'express'
import { productModel } from './productModel.js'
// import { userApp } from './UserAPI.js';
export const productApp=exp.Router();
productApp.post("/products",async( req,res)=>{
    const newProduct=req.body;
    const newProductDocument= new productModel(newProduct)
    await newProductDocument.save()
    res.status(201).json({message:'product created'});
})
//get all products
productApp.get("/products",async(req,res)=>{
    let productList=await productModel.find();
    res.status(200).json({message:'products',payload:productList})
})
// Get product by custom productId
productApp.get("/products/:id", async (req, res) => {
    const pid = req.params.id;
    // Use findOne because 'productId' is your custom field
    const productObj = await productModel.findOne({ productId: pid }); 
    res.status(200).json({ message: 'product found', payload: productObj });
});

// Update product by custom productId
productApp.put("/products/:id", async (req, res) => {
    const pid = req.params.id;
    const modifiedProduct = req.body;
    const updatedProduct = await productModel.findOneAndUpdate(
        { productId: pid }, 
        modifiedProduct, 
        { new: true, runValidators: true }
    );
    res.status(200).json({ message: "product updated", payload: updatedProduct });
});

// Delete product by custom productId
productApp.delete("/products/:id", async (req, res) => {
    const pid = req.params.id;
    const deletedProduct = await productModel.findOneAndDelete({ productId: pid });
    res.status(200).json({ message: "product deleted", payload: deletedProduct });
});