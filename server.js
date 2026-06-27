import express from "express"
import {employeedb} from "./src/config/db.js"
import employeeRoutes from "./src/routes/employee.route.js"
import cors from "cors";
const app = express()
employeedb()


app.use(cors({
        origin: "http://localhost:5173",
  })
);
app.use(express.json())


app.get("/test", (req, res) => { 
  res.send("backend start ")
});


app.use('/api/employees',employeeRoutes)

app.listen(3000, ()=>{
    console.log("sever is running ");
    
})