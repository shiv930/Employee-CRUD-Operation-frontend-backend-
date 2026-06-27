import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    employeeName: {
      type: String,
      required: [true, "employee name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "employee name is required"],
      trim: true,
    },
    mobile: {
      type: String,
      minlength: [10, "minimum 10 no are required"],
      maxlength: [10, "maximum 10 no are required"],
    },
    designation: {
      type: String,
      enum: ["MANAGER", "DEVELOPER"],
      default: "DEVELOPER",
    },
    employeeId: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      default: "none",
    },
    address: {
      type: String,
      default: "none",
    },
  },
  {
    timestamps: true,
  },
);

const employeeModel = mongoose.model("employee", employeeSchema);
export default employeeModel;
