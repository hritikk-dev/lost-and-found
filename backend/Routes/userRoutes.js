import express from 'express';
import User from '../models/userSchema.js';
const router = express.Router();


// Sign-up routes
router.post('/signup', async(req,res) =>{
    try {
        const data = req.body;

        if(data.role === 'admin'){
            const existAdmin = User.findOne({ role : 'admin'});

            if(existAdmin){
                return res.status(400).json({
                    error : 'Admin already exists'
                });
            }
        }

        const newUser = new User(data);

        const response = await newUser.save();
        console.log("Data saved");

        res.status(200).json({response : response});

    } catch (error) {
        console.log(error);
        console.log("error in userRoutes");
        res.status(500).json({ error: 'internal server Error' });
    }
})

// Login routes




// profile routes

router.get('/users', async (req,res) =>{
    try{
        const data = await User.find();
        console.log("data fatched");
        res.status(200).json(data);
    }catch(error){
        console.log(error);
        console.log("Error in / route for get");
    
        res.status(500).json({
            error : "Internal server error"
        });
    }
})



export default router;