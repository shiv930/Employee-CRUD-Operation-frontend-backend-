import mongoose from "mongoose"

export const employeedb = async () => {
  try {
    await mongoose.connect(
      "mongodb://0.0.0.0/employees-crud"
    );

    console.log("MongoDB Connected");
  } catch (error) {
    console.log("DB Error:", error.message);
  }
};

