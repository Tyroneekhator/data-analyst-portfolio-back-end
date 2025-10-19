import mongoose from "mongoose";

/**
 * @description Establishes a connection to the MongoDB database using Mongoose.
 * The connection URI is expected to be in the MONGO_URI environment variable.
 */
const connectDB = async () => {
  try {
    // Mongoose 6+ connection options are implied and don't need to be passed explicitly.
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);

    // Exit process with failure
    process.exit(1);
  }
};

export default connectDB;
