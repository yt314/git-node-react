const Product = require("../models/Product");

//הצגת כל המוצרים
const getAllProducts = async (req,res)=>{
    const products = await Product.find();
    if(!products || products.length === 0 ){
        return res.status(404).json({ message: "לא נמצאו מוצרים." });   
    }
    res.json(products)
}

//הצגת המוצרים מהסוג שהמשתמש הכניס
const getProductsByType = async (req,res)=>{
    const {type} = req.params;
    const products = await Product.find({type:type});
    if(!products){
        return res.status(404).json({ message: "לא נמצאו מוצרים מסוג זה." });
    }
    res.json(products);
}

//id הצגת מוצר לפי 
const getProductById = async(req,res)=>{
   const {_id} = req.params;
    const product = await Product.findById(_id);
    if(!product){
        return res.status(404).json({ message: "מוצר לא נמצא." });    
    }
    res.json(product);
}


//id מחיקת מוצר לפי 
const deleteProductById = async (req,res)=>{
    const {_id} = req.params;
    const product = await Product.findById({_id});
    if(!product){
        return res.status(404).json({ message: "מוצר לא נמצא." });    
    }
    const del = await product.deleteOne()
    res.status(200).json({ message: "המוצר נמחק בהצלחה!" });
    }

//id עדכון מוצר לפי 
const updateProductById = async (req,res)=>{
   const {_id,name,type,description,color,countryOfOrigin,price,picture,amount} = req.body;
    if(!_id || !name || !type || !price || !picture || !amount){
        return res.status(400).json({ message: "כל הפרטים נדרשים לעדכון המוצר." });
    }
   const product = await Product.findById(_id);
    if(!product){
        return res.status(404).json({ message: "מוצר לעדכון לא נמצא." });
    }
    product.name=name,
    product.type=type,
    product.description=description,
    product.color=color,
    product.countryOfOrigin=countryOfOrigin,
    product.price=price,
    product.picture=picture,
    product.amount=amount
    
    if(product.amount==0){
        product.active = false
    }
    else{
        product.active = true
    }
    const updateProduct = await product.save()
    res.status(200).json({ message: `המוצר ${updateProduct.name} עודכן בהצלחה!`, product: updateProduct }); 
}

//הוספת מוצר 
const createProduct = async (req,res)=>{
   const {name,type,description,color,countryOfOrigin,price,picture,amount} = req.body;
    if(!name || !type || !price || !picture){
       return res.status(400).json({ message: "כל הפרטים נדרשים ליצירת מוצר." }); 
    }
    const duplicate = await Product.findOne({name:name});
    if(duplicate){
       return res.status(409).json({ message: "שם מוצר זה כבר קיים." }); 
    } 
    const product = await Product.create({name,type,description,color,countryOfOrigin,price,picture,amount})
    if(product){
       return res.status(200).json({ message: `המוצר ${product.name} נוצר בהצלחה!`, product: product }); 
    }
    else{
       return res.status(500).json({ message: "שגיאה ביצירת המוצר." }); 
    }
         }
module.exports = {getAllProducts,getProductsByType,getProductById,deleteProductById,updateProductById,createProduct}