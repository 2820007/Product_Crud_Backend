import Product from "../models/productModel.js"

export const createProduct=async(req,res)=>{
    // console.log(req.body)
   const {name,price, descriptions}=req.body

//    console.log(name)
//    console.log(price)
//    console.log(descriptions)

const image=req.file.filename
const resProduct=await Product.create({
    name,
    price,
 descriptions,
 image
})


res.status(200).json({
    message:"Product created successfully..",
    data:resProduct
})

// const findProduct=await Product.find()

   




//new keyword to create product in mongoose

//   let productInfo=await new Product({
//     name,
//     price,
//     descriptions
//   })
//  productInfo=await productInfo.save()
//  console.log(productInfo)





}




export const getProduct=async(req,res)=>{
    const products=await Product.find()

    // const products=await Product.findOne()
    //    const products=await Product.findById()
    
    res.status(200).json({
        message:'product fetched successfully',
        data:products
    })
    
}


export const updateProduct = async (req, res) => {
  const image = req.file.filename;
  console.log(req.file.filename)
  const { name, price, descriptions } = req.body;
  let productInfo = await Product.findByIdAndUpdate(
    { _id: req.params.id },
    { image, name, price, descriptions },
    { new: true },
  );

  res.json({ message: "Product id Updated !", productInfo });
};



export const deleteProduct=async(req,res)=>{
    const id=req.params.id
    

    const deleteProduct=await Product.findByIdAndDelete({_id:id})
      

    res.status(200).json({
        message:'product deleted successfully'
    })
}