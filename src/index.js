
import dotenv from 'dotenv';
dotenv.config();

import dns from 'dns';

// Force Google DNS
dns.setServers(['8.8.8.8', '8.8.4.4']);

import express from 'express';
import connectDB  from "./config/db.js"

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}))

const PORT = process.env.PORT;



const startServer = async() => {
       
    await connectDB();
    app.listen(PORT, () => {
    console.log(`server started at port ${PORT}`);
 
})
}

startServer();