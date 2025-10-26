const mongoose = require("mongoose");
const Basket = require("./Basket")
const userSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:true,
    },
    userCode:{
        type:String,
        required:true,
        unique:true,
        trim:true,
    },
    password:{
        type:String,
        required:true,
    },
    phone:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        includs:"@"
    },
    roles:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },
    basket:[Basket]
},{
    timestamps:true
});
module.exports =mongoose.model("User",userSchema);