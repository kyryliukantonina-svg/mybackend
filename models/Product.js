import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, minlength: 2 },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export const Product = mongoose.model("Product", productSchema);
