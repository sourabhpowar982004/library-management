// import mongoose from "mongoose";

// const studentSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   trade: { type: String, required: true },
//   year: { type: Number, required: true }
// }, { timestamps: true });

// export default mongoose.model("Student", studentSchema);

import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    trade: { type: String },
    year: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
