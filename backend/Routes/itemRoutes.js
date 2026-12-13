import express from 'express';
import Item from '../models/itemSchema.js';
import upload from '../middleware/upload.js';
import uploadToCloudinary from '../utils/uploadToCloudinary.js';
import authMiddleware from '../middleware/authMiddleware.js';
import cloudinary from '../config/cloudinary.js';

const router = express.Router();

router.post("/upload",authMiddleware, upload.single("image"), async(req, res)=>{
    try {
        console.log("1. upload start");
        // extract data from fronted
        const data = {
            ...req.body,
            createdBy: req.user.id
        };

        // if image is not provided then show a message
        if(!req.file){
            return res.status(400).json({
                message : "Please upload an image"
            });
        }
        console.log("2. step complete");
        // extract image data from file.buffer
        const imageData = await uploadToCloudinary(req.file.buffer);
        console.log("3. step complete");

        // add some attributes to data
        data.image = {
            url : imageData.url,
            public_id : imageData.public_id
        }
        console.log("4. step complete");

        const newItem = new Item(data);

        const response = await newItem.save();
        console.log("5. step complete");

        console.log("Item Save", response);

        res.status(201).json({
            message: "Item created successfully",
            item: response
        });

    }
    catch(err) {
    console.log("Item upload error:", err.message);

    res.status(500).json({
        message: "Internal server error"
    });
}
});


// Get all items from database
router.get("/", authMiddleware, async (req, res) => {
    try {
        console.log("1. fetching start");
        const items = await Item.find()
            // creteor ki details fetch krne ke liye usme se name and email extract krega
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });
        console.log("2. item fetched");
        res.status(200).json({
            message: "Items fetched successfully",
            items: items
        });

    }
    catch(err) {

        console.log("Fetch items error:", err.message);

        res.status(500).json({
            message: "Internal server error"
        });

    }
});


// isme cloudinary se item ki image and atlas se data dono delete krna hai
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        console.log("1. Delete route started");

        const itemId = req.params.id;

        const item = await Item.findById(itemId);
        console.log("2. Item found");

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        console.log("3. Authorization successful");

        if (item.image?.public_id) {
            console.log("4. Cloudinary deletion started");

            const result = await cloudinary.uploader.destroy(
                item.image.public_id
            );

            console.log("5. Cloudinary response:", result);
        }

        await Item.findByIdAndDelete(itemId);

        console.log("6. MongoDB deletion completed");

        return res.status(200).json({
            message: "Item deleted successfully"
        });

    } catch (error) {
        console.log("Delete error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});
export default router;