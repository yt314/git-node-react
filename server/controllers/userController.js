const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const loginUser = async (req,res) => {
    const {userName,userCode,password} = req.body;
    if(!userName || !userCode || !password){
        return res.status(400).json({ message: "אנא מלא את כל השדות." });
    }
    const user = await User.findOne({userCode:userCode}).lean();
    if(!user){
    return res.status(401).json({ message: "שם משתמש או סיסמה שגויים." });  
    }
    const match = await bcrypt.compare(password, user.password);
     if(!match){
        return res.status(401).json({ message: "שם משתמש או סיסמה שגויים." });
    }

    const userInfo = {
        _id: user._id,
        userName: user.userName,
        userCode: user.userCode,
        phone: user.phone,
        email: user.email,
        roles: user.roles,
        basket: user.basket
    }
    const token = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SECRET)
    res.status(200).json({ message: `שלום ${user.userName}!`, token: token, user: userInfo });
}

const registerUser = async (req,res) => {
    const {userName,userCode,password,phone,email} = req.body;

    if(!userName || !userCode || !password || !phone || !email){
    return res.status(400).json({ message: "כל השדות נדרשים." });    
    }
    const duplicate = await User.findOne({userCode:userCode}).lean();
    if(duplicate){
        return res.status(409).json({ message: "קוד משתמש זה כבר קיים במערכת." });
    }
    const hashPassword = await bcrypt.hash(password,10);
    const user = await User.create({userName,userCode,password:hashPassword,phone,email});
    if(!user){
        return res.status(400).json({ message: "שגיאה ביצירת משתמש, אנא נסה שוב." });
    }
    res.status(200).json({ message: `שלום ${user.userName}!`});    
}

module.exports = {loginUser,registerUser}