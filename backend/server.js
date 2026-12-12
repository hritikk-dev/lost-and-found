import express from 'express';
import connectDB from './config/db.js';
import router from './Routes/userRoutes.js'
import mongoose from 'mongoose';
import User from './models/userSchema.js';
import 'dotenv/config';
import cors from 'cors';
import itemRoutes from './Routes/itemRoutes.js';

const app = express();
const PORT = 3000 || process.env.PORT;

app.use(cors({
  origin : 'http://localhost:5173'
}));

app.use('/items', itemRoutes);

app.use(express.json());

await connectDB();
app.use('/', router);


app.use('/', (req,res) =>{
  res.send("Server is running");
})

app.listen(PORT, ()=>{
  console.log("running on port no 3000");
});