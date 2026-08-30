import dns from "node:dns";
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // console.log(process.env.MONGODB_URI);
    console.log(dns.getServers());
    await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err);
  }
};

export default connectDB;