import mongoose from 'mongoose'
const connectDB = async () => {
    try {
        // console.log("connection ",process.env.MONGODB_URL);
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("MongoDB Connected");

    } catch (error) {

        console.error(error);

        process.exit(1);
    }
};

export default connectDB;