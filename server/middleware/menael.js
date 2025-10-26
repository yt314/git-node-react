const jwt =  require("jsonwebtoken");

const menael =  (req,res,next) => {
    const authHeader = req.headers.Authorization ||  req.headers.authorization
    if(!authHeader?.startsWith("Bearer ")){
        return res.status(401).send("unathorized");
    }
    const token = authHeader.split(" ")[1];

    jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET,
        (err, decode)=>{
            if(err)
                return res.status(401).send("forbidden");
            if(decode.roles != "admin")
                return res.status(401).send("unathorized");
            req.user = decode;
            next();
        }
    )

}

module.exports = menael