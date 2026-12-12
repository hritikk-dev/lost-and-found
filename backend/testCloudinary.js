import cloudinary from "./config/cloudinary.js";

try{
    const result = await cloudinary.api.ping();

    console.log("Cloudinary connected successfully!");
    console.log(result);
    
}catch(err){
    console.log("Cloudinary connection failed")
    console.log(err.message);
}
