const ApiKey = require('../models/ApiKey');

async function validateApiKey(req,res,next){
    const key = req.headers['x-api-key'];
    if(!key) return res.status(401).json({message:"API Key wajib dikirim."});

    const existing = await ApiKey.findOne({key});
    if(!existing) return res.status(401).json({message:"API key salah atau tidak terdaftar."});

    next();
}
module.exports = validateApiKey;
