const mongoose = require("mongoose");
const mongoUri = process.env.MONGO_URI;
async function connectDB() {
  try {
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.log(err);
  }
}
module.exports = connectDB;
