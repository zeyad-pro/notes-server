import mongoose from "mongoose";

const ConnectDB = async () => {
  const conn = await mongoose.connect(process.env.CONNECTDB_URL, {});
  console.log(`MongoDB connected => ${conn.connection.host}`);
};

export default ConnectDB;
