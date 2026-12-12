import express from 'express';
import Item from '../models/itemSchema.js';

const router = express.Router();

router.post("/upload", async(req, res)=>{
    try {
        const data = {...req.body};

        const newItem = new Item(data);

        const response = await newItem.save();

        console.log("Item Save", response);

        res.status(201).json({
            message: "Item created successfully",
            item: response
        });

    }
    catch(err) {
        console.log(err);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

export default router;