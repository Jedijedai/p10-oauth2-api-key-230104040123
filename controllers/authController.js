const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const authController = async(req,res)=>{
    const {username,password} = req.body;

    const user = await User.findOne({username});
    if(!user) return res.status(401).json({message:"User tidak ditemukan"});

    const match = await user.matchPassword(password);
    if(!match) return res.status(401).json({message:"Password salah"});

    const token = generateToken(user);
    res.json({ access_token:token, type:"Bearer" });
}

module.exports = authController;
