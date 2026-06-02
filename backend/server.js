import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import reviewRouter from './routes/reviewRoute.js';

// App Config 
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

// === MIDDLEWARES (CORRECT ORDER) ===

// 1. CORS hamesha sab se upar hona chahiye bypass settings ke saath!
app.use(cors({
    origin: '*',
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "token"]
}));

// 2. Body parsers uske baad aane chahiye
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// === API ENDPOINTS ===
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);
//app.use(reviewRouter);

app.get('/', (req, res) => {
    res.send("API Working")
})

app.listen(port, () => console.log('Server started on port ' + port))