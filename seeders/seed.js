require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const ApiKey = require('../models/ApiKey');
const User = require('../models/User');

mongoose.connect(process.env.MONGODB_URI)
.then(async()=>{

    await Product.deleteMany({});
    await ApiKey.deleteMany({});
    await User.deleteMany({});

    await Product.create([
        {name:'Laptop', price:10000000, stock:5},
        {name:'Mouse', price:125000, stock:25}
    ]);

    await ApiKey.create([
        { key:"PRACTICUM_API_KEY_A_1234567890", owner:"user A"},
        { key:"PRACTICUM_API_KEY_B_0987654321", owner:"user B"}
    ]);

    await User.create([
        { username:'admin', password:'password123', role:'admin'},
        { username:'userbiasa', password:'userpass', role:'user'}
    ]);

    console.log("SEED BERHASIL");
    mongoose.connection.close();
});
