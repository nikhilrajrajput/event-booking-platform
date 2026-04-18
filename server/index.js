const express= require('express');
const dotenv= require('dotenv');
const cors= require('cors');
const mongoose= require('mongoose');
const authRoutes= require('./routes/auth');
const eventRoutes= require('./routes/event');
const bookingRoutes= require('./routes/booking');
const connectDB= require('./db/connection');

dotenv.config();
const app= express();
app.use(cors());
app.use(express.json());
connectDB();
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);

const PORT= process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})