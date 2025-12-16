import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    idProduto: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    priceBase: {
      type: Number,
      required: true,
    },
    priceCash: {
      type: Number,
      required: true,
    },
    stock: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

productSchema.pre("save", function () {
  this.priceCash = this.priceBase * 1.2;
});

const Product = mongoose.model("Product", productSchema);
export default Product;