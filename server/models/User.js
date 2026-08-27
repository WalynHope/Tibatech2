// models/User.js
const mongoose = require('mongoose');

function generatePassportId() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const digits = '0123456789';
  const num = Array.from({ length: 4 }, () => digits[Math.floor(Math.random() * digits.length)]).join('');
  const letter = letters[Math.floor(Math.random() * letters.length)];
  return `TIBA-${num}-${letter}`;
}

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required']
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['patient', 'doctor', 'admin'],
    default: 'patient'
  },
  passportId: {
    type: String,
    unique: true,
    sparse: true
  },
  specialization: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// Auto-generate passportId for patients before saving
UserSchema.pre('save', async function (next) {
  if (this.isNew && this.role === 'patient' && !this.passportId) {
    let id;
    let exists = true;
    while (exists) {
      id = generatePassportId();
      exists = await mongoose.model('User').findOne({ passportId: id });
    }
    this.passportId = id;
  }
  next();
});

module.exports = mongoose.model('User', UserSchema);