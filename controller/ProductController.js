const productModel = require("../model/ProductModel");
const userModel = require("../model/UserModel")

//get all products
const getAllProducts = (req,res) => {
    res.status(200).json({
        message:"All Products is Displayed ",
        productModel
    });
}
//get a products by ID
const getProductsID = (req,res) => {
  const id = parseInt(req.params.id);
  const productById = productModel.find(data => data.id === id);
  if(productById){
    return res.status(200).json({
        message:"Selected Products is Displayed ",
        productById
    });
}
else{
    return res.status(404).json({
        message:"No Product is found under this id"
    })
}
}
//Create a product
const createProduct  = (req,res) => {
    if(userModel.role == 'seller'){
    const { title,description,quantity,price,stock} = req.body;
    if(!title || !description || !quantity || !price || !stock){
        return res.status(400).json({message:"All field are required to fill"});
    }
    const newProduct = {
        id: productModel.length ? productModel[productModel.length -1].id +1 : 1,
        title,description,quantity,price,stock
    }
    productModel.push(newProduct);
    res.status(201).json({
        message:"Product addedd successfully",
        newProductDetails:newProduct
    })
}
else{
    res.status(401).json({
        message:"Unauthorized to add a product"
    })
}
    
}
//Edit a Product 
const editProduct = (req,res) =>{
    const id = parseInt(req.params.id);
    const { title,description,quantity,price,stock} = req.body;
    const editProductData = productModel.find(data => data.id === id);
    if(editProductData){
        editProductData.title = title ?? editProductData.title;
        editProductData.description = description ?? editProductData.description;
        editProductData.quantity = quantity ?? editProductData.quantity;
        editProductData.price = price ?? editProductData.price;
        editProductData.stock = stock ?? editProductData.stock;
res.status(200).json({ message: "Product updated successfully", editProductData });
    }
    else{
        res.status(404).json({
            message:"Product not found"
        })
    }
    

}
//Delete Product
const deleteProduct = (req,res) => {
    const id = parseInt(req.params.id);
    const index = productModel.findIndex(data => data.id === id);
    if(index != -1){
        const deletedProduct = productModel.splice(index,1)[0];
        return res.status(200).json({
            message:"Product Deleted Successfully",
            deletedProduct
        }
    );
    }
    else{
        return res.status(404).json({
            message:"Product not found"
        })
    }
}
module.exports = { getAllProducts,getProductsID,createProduct,editProduct,deleteProduct}