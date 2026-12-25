const express = require("express");
const cors = require("cors");
const dotenv =require("dotenv");
const connectDB = require("./config/db")

dotenv.config();

const app = express();

//middleware

app.use(cors());
app.use(express.json());

// API test
app.get("/",(req,res) =>{
    res.send("employee management running....");
});

// server 
const startServer = async() =>{
    await connectDB();


    const PORT = process.env.PORT || 5000;
    
    app.listen(PORT, () =>{
        console.log(`server is running on port ${PORT}`);
    });
};

startServer();