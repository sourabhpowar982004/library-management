
import mongoose from "mongoose";

const borrowSchema = new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  borrowedAt: { type: Date, default: Date.now },
  dueDate: { 
    type: Date, 
    default: function() {
      // this.borrowedAt + 7 days
      return new Date(this.borrowedAt.getTime() + 7*24*60*60*1000);
    }
  }
});

export default mongoose.model("Borrow", borrowSchema);

















// import mongoose from "mongoose";

// const borrowSchema = new mongoose.Schema(
//   {
//     bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
//     studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
//     borrowedAt: { type: Date, default: Date.now },
//     returned: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Borrow", borrowSchema);
// import mongoose from "mongoose";

// const borrowSchema = new mongoose.Schema({
//   bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
//   title: { type: String, required: true },
//   author: { type: String, required: true },
//   image: { type: String },
//   quantity: { type: Number, required: true, default: 1 },
//   borrowedBy: { type: String, required: true },   // student email or id
//   borrowedAt: { type: String, default: Date.now }
// });

// export default mongoose.model("Borrow", borrowSchema);