const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password_hash: { type: String, required: true },
  role: { type: String, enum: ['admin','doctor','nurse','patient'], required: true },
  email: String,
  phone: String,
  created_at: { type: Date, default: Date.now },
  last_login: Date
});

// Compare password
userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password_hash);
};

// Hash password before saving (optional)
userSchema.pre('save', async function(next){
  if(!this.isModified('password_hash')) return next();
  this.password_hash = await bcrypt.hash(this.password_hash, 10);
  next();
});

module.exports = mongoose.model('User', userSchema);
