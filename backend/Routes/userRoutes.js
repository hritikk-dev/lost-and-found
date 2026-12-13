import express from "express";
import User from "../models/userSchema.js";
const router = express.Router();
import jwt from "jsonwebtoken";
import 'dotenv/config';
import authMiddleware from "../middleware/authMiddleware.js";

const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });
};


// Sign-up routes
router.post("/signup", async (req, res) => {
  try {
    const data = req.body;

    if (data.role === "admin") {
      const existAdmin =await User.findOne({ role: "admin" });

      if (existAdmin) {
        return res.status(400).json({
          error: "Admin already exists",
        });
      }
    }

    const newUser = new User(data);

    const response = await newUser.save();
    console.log("Data saved");

    res.status(200).json({ response: response });
  } catch (error) {
    console.log(error);
    console.log("error in userRoutes");
    res.status(500).json({ error: "internal server Error" });
  }
});

// Login routes
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // const user = await User.findOne({ email: email })
    // .select("+password");

    const user = await User.findOne({ email })
    .select("+password");

console.log("User found:", !!user);

if (user) {
    console.log("Password match:", await user.comparePassword(password));
}

if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({
        error: "Invalid credential"
    });
}
    // check for user and password found or not
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: "Invalid credential" });
    }

    // payload is use for generate Token (payload unique hona chaiye isiliye isme unique id dena hai )
    const payload = {
      id: user.id,
    };

    const token = generateToken(payload);

    // return token as response
    res.json({ token });
  } catch (error) {
    console.log("Error happened", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// profile routes

router.get("/users", authMiddleware, async (req, res) => {
  try {
    const data = await User.find();
    console.log("data fatched");
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    console.log("Error in / route for get");

    res.status(500).json({
      error: "Internal server error",
    });
  }
});

router.delete("/user/:userId", authMiddleware, async (req,res) =>{
    try{

        const userId = req.params.userId;
        const response = await User.findByIdAndDelete(userId);

        if(!response) {
            return res.status(404).json({
                message : "user not found"
            })
        }

        res.status(200).json({
            message : "User deleted"
        })

    }catch(error){
        res.status(500).json({
            message : "Internal server error"
        })
    }
})

export default router;
