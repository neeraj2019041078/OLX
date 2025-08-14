import mongoose from 'mongoose';

const adSchema = new mongoose.Schema({
  title:      { type: String, required: true },
  description:{ type: String, required: true },
  price:      { type: Number, required: true },
  category:   { type: String, default: "General" },
  images:     [{ public_id: String, url: String }],
  location:   { type: String },
  seller:     { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  // Track if product is available, sold, or expired
  status:     { type: String, enum: ["active", "sold", "expired"], default: "active" },

  // New: store buyer information if sold
  buyer:      { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },

}, { timestamps: true });

export default mongoose.model('Ad', adSchema);
