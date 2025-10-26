require("dotenv").config();
const express = require("express");
const path = require('path');
const cors = require("cors");
const mongoose = require("mongoose");
const corsOptions = require("./config/corsOptions");
const DBconnect = require("./config/DBconnection");
const PORT = process.env.PORT || 1234;
const app = express();

DBconnect();
app.use(express.static("public"));
app.use(express.json());
app.use(cors(corsOptions));

app.use('/api/product', require('./routes/productRoute'));
app.use('/api/basket', require('./routes/basketRoute'));
app.use('/api/user', require('./routes/userRoute'));


mongoose.connection.once('open', ()=>{
   console.log("connect to DB");
   app.listen(PORT,()=>{
   console.log(`server running on port ${PORT}`);
   })
})

mongoose.connection.on('err', (err) =>{
   console.log(err); 
})
