const Product = require('../models/Product');

async function getPublicProducts(req,res){
    try{
        const products = await Product.find({});
        res.json(products);
    }catch(err){
        res.status(500).json({message:"Gagal mengambil produk"});
    }
}

async function createProduct(req,res){
    if(req.user.role!=='admin')
        return res.status(403).json({message:"Akses ditolak, admin hanya"});

    const product = await Product.create(req.body);
    res.json(product);
}

async function updateProduct(req,res){
    if(req.user.role!=='admin')
        return res.status(403).json({message:"Hanya admin yang boleh update"});

    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(updated);
}

async function deleteProduct(req,res){
    if(req.user.role!=='admin')
        return res.status(403).json({message:"Hanya admin yang boleh delete"});

    await Product.findByIdAndDelete(req.params.id);
    res.json({message:"Produk dihapus"});
}

module.exports = {
    getPublicProducts,
    createProduct,
    updateProduct,
    deleteProduct
};
