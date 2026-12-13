import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = (fileBuffer) =>{
    return new Promise((resolve, reject) =>{
       try{
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder : "campus-lost-and-found"
                },

                (error,result) =>{
                    if(error){
                        return reject(error);
                    }

                    resolve({
                        url : result.secure_url,
                        public_id : result.public_id
                    });
                }
            );
            stream.end(fileBuffer);
        }
       catch(err){
            reject(err);   
       }
    });
};

export default uploadToCloudinary;