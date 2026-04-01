import express  from'express';
import cors from'cors';
import dotenv from 'dotenv';
import { connect } from 'mongoose';
import connectDB from'./config/connectionDb.js';
import userRoutes from './Routes/user.routes.js';
import blogRoutes from "./Routes/blog.routes.js";
dotenv.config();

const app = express();

//Middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());

//API ENDPOINTS
app.use("/images", express.static("uploads"));
app.use("/user", userRoutes);
app.use("/blog", blogRoutes);

const PORT = 8000;

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on PORT : ${PORT}`);

})

