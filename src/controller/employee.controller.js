import employeeModel from "../models/emplooyee.model.js";
import EmployeeModel from "../models/emplooyee.model.js";

//CREATE
export const createEmployeeController = async (req, res) => {
  try {

    console.log(req.body);
    
    let {
      employeeName,
      email,
      mobile,
      designation,
      address,
      company,
      employeeId,
    } = req.body;

    if (!employeeName || !email || !employeeId) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newEmployee = await EmployeeModel.create({
      employeeName,
      email,
      mobile,
      designation,
      address,
      company,
      employeeId,
    });
    return res.status(201).json({
      success: true,
      message: "Employee created",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//READ
export const readEmployeeController = async (req, res) => {
  try {
    let allEmployee = await employeeModel.find();
    return res.status(200).json({
      success: true,
      message: "all employee fetched",
      data: allEmployee,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "something went  wrong",
    });
  }
};


//UPDATE
export const updateEmployeeController = async (req, res) => {
  try {
     const { employee_Id } = req.params;
    const {
      employeeName,
      email,
      mobile,
      designation,
      address,
      company,
      employeeId,
    } = req.body;
    let updatedEmployee = await employeeModel.findByIdAndUpdate(
      employee_Id,
      {
        employeeName,
        email,
        mobile,
        designation,
        address,
        company,
        employeeId,
      },
      {
        new: true,
        runValidators: true,
      },
    );
    return res.status(200).json({
      success: true,
      message: "employee updated",
      data: updatedEmployee,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "something went  wrong",
    });
  }
};

//SINGLEPRODUCT
export const singleEmployeeCOntroller = async(req,res)=>{
  try {
     const { employee_Id } = req.params;
    const singleEmployee = await employeeModel.findById(employee_Id)
   return res.status(200).json({
      success: true,
      message: "single product fetched",
      data: singleEmployee
    })
  } catch (error) {
    return res.status(500).json({
      success:false,
      message:"something went  wrong"
    })
    
  }
}

//DELETE
export const deleteEmployeeCOntroller = async(req,res)=>{
try {
   const { employee_Id } = req.params;;
 const deleteEmployee = await employeeModel.findByIdAndDelete(employee_Id)
   return res.status(200).json({
      success:true,
      message:" employee delete",
      data:deleteEmployee,
   })

} catch (error) {
  return res.status(500).json({
      success:false,
      message:error.message
    })
}
}