const mongoose = require("mongoose");
const basketSchema = new mongoose.Schema({
    
    
    product:{
        type:mongoose.Schema.ObjectId,
        ref:'Product'
    },
    amount:{
        type:Number,
        default:1
    }
},{
    timestamps: true
});

module.exports = basketSchema;