const mongoose = require('mongoose');

const apiKeySchema = new mongoose.Schema({
    key: { type:String, required:true },
    owner: { type:String, required:true },
    allowed: { type:Boolean, default:true },
    requests: { type:Number, default:0 }
});

module.exports = mongoose.model('ApiKey', apiKeySchema);
