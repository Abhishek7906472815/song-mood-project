const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected To DB");
  } catch (err) {
    console.log("DB Connection Error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
