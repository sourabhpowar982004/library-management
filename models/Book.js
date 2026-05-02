import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    image: { type: String },
    category: { type: String },
    quantity: { type: Number, default: 5 }, // ✅ added
  },
  { timestamps: true }
);

export default mongoose.model("Book", BookSchema);













// import mongoose from "mongoose";

// const BookSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     author: { type: String, required: true },
//     image: { type: String },
//     price: { type: Number, default: 0 },
//     category: { type: String },

//     // 🔥 Borrow fields
//     isBorrowed: { type: Boolean, default: false },
//     borrowedBy: { type: String, default: null },       // student email
//     studentPassword: { type: String, default: null },  // student password
//     borrowedAt: { type: Date, default: null },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Book", BookSchema);

// import mongoose from "mongoose";

// const bookSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     author: { type: String, required: true },
//     image: { type: String },
//     category: { type: String },
//     description: { type: String },
//     quantity: { type: Number, default: 1 },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Book", bookSchema);
