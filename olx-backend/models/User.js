import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    password: { type: String, required: true },
    phone: { type: String, trim: true },
    location: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
