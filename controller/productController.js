const path=require("path")
const getProduct=(req,res)=>{
res.sendFile(path.join(__dirname,"..","views","product.html"))
}
const addProduct=(req,res)=>{
const data=req.body
 console.log("returned value: ",data.productName)
res.json({value:data.productName})
}

module.exports={getProduct,
    addProduct
}