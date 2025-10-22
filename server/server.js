

const express= require("express")
const mongoose= require("mongoose")
const bodyparser=require("body-parser")
const dotenv=require("dotenv")
const nodemon=require("nodemon")
const cors = require("cors")
const PORT = process.env.PORT || 5000
const userRoutes = require("./routes/userRoutes");
const jobRoutes = require("./routes/jobRoutes");
dotenv.config();
const app = express()
// middlewares
app.use(cors());
app.use(bodyparser.json())

// Routes
app.use("/api/users", userRoutes);
app.use("/api/jobs", jobRoutes);

//  Mongoose Connection

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Database Connected ")
}).catch((error)=>{
    console.log("Database Notconnected", error)
})

app.listen(PORT,()=>{
    console.log("Server Running Sucessfully")

})


