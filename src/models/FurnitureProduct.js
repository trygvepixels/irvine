import mongoose from "mongoose";

const VendorSchema = new mongoose.Schema({
  name: String,
  contact: String,
  email: String,
  phone: String,
});

const AttributeSchema = new mongoose.Schema({
  label: String,   // e.g. "Finish", "Arm Height"
  value: String,   // e.g. "SoftGrain Walnut", "24 inches"
});

const FurnitureProductSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },

  itemNumber: { type: String, required: true, unique: true },
  itemName: { type: String, required: true },
  scheme: { type: String }, // e.g. "Kinetic"
  category: {
    type: String,
    enum: [
      "Seating", "Lighting", "Casegoods", "Window Treatment",
      "Art", "Mirrors", "Bed Sets", "Equipment",
    ],
    required: true,
  },
  areaName: { type: String, default: "Guestroom" },

  // Common furniture data
  dimensions: String,
  upholstery: String,
  color: String,
  materialFinish: String,
  abrasion: String,
  cushionContent: String,
  seatHeight: String,
  seatDepth: String,
  armHeight: String,

  // Dynamic attributes (extra fields for any category)
  attributes: [AttributeSchema],

  // Multiple images
  images: [String], // Cloudinary URLs

  vendors: [VendorSchema],
  notes: String,
  instructions: String,
  required: { type: Boolean, default: false },

  createdAt: { type: Date, default: Date.now },
});

export const FurnitureProduct =
  mongoose.models.FurnitureProduct ||
  mongoose.model("FurnitureProduct", FurnitureProductSchema);
