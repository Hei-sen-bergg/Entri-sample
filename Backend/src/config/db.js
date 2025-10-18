const { default: mongoose } = require("mongoose")
require('dotenv').config();


const connectDB = async () => {

    try {
        await mongoose.connect(process.env.Mongo_URI)
    console.log('MongoDB connected using .env credentials');
    } catch (error) {
        console.error('MongoDB connection error:', error);
    }

}

module.exports = connectDB; 
