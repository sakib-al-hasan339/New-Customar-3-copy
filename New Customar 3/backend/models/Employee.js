const mongoose = require('mongoose');

const productionSchema = new mongoose.Schema(
  {
    pieces: { type: Number, required: true, min: 0 },
    date: { type: String, required: true },
  },
  { _id: true }
);

const paymentSchema = new mongoose.Schema(
  {
    amount: { type: Number, required: true, min: 0 },
    date: { type: String, required: true },
    type: { type: String, default: 'salary' },
    note: { type: String, trim: true, default: '' },
  },
  { _id: true }
);

const employeeSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [120, 'Full name cannot exceed 120 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    address: {
      type: String,
      trim: true,
      default: '',
    },
    salary: {
      type: Number,
      required: [true, 'Salary/rate is required'],
      min: [0, 'Salary cannot be negative'],
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
    },
    joinDate: {
      type: Date,
      default: Date.now,
    },
    profileImage: {
      type: String,
      default: '',
    },
    idDocumentImage: {
      type: String,
      default: '',
    },
    employeeId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'on-leave'],
      default: 'active',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    production: {
      type: [productionSchema],
      default: [],
    },
    payments: {
      type: [paymentSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

employeeSchema.index({ fullName: 'text', phoneNumber: 'text', employeeId: 'text' });

module.exports = mongoose.model('Employee', employeeSchema);
