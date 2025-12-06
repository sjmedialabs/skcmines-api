const mongoose = require('mongoose');
const loginSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  resetToken: { type: String },
  resetTokenExpiry: { type: Date }
});
module.exports=mongoose.model('Login',loginSchema);