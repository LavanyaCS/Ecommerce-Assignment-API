const express = require("express");
const { getAllProducts, getProductsID, createProduct, editProduct, deleteProduct } = require("../controller/ProductController");
const router = express.Router();
const checkSellerRole = require("../middleware/checkSellerRole");
//getAllProduct
router.get("/products/",getAllProducts);//getAllProduct
router.get("/products/:id",getProductsID);
router.post("/products/",checkSellerRole,createProduct);
router.put("/products/:id",checkSellerRole,editProduct);
router.delete("/products/:id",checkSellerRole,deleteProduct);

module.exports = router;