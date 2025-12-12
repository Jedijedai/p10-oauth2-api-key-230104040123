const jwt = require('jsonwebtoken');

function validateToken(req,res,next){
    const bearer = req.headers.authorization;
    if(!bearer) return res.status(403).json({message:"hanya admin"});

    const token = bearer.split(" ")[1];
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        res.status(403).json({message:"Token invalid atau kedaluwarsa."});
    }
}

module.exports = validateToken;
