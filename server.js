require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");
// THIS BELOW USED FOR RESOLVING THE `Error: querySrv ECONNREFUSED MongoDB` ERROR 
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']); // Uses Cloudflare and Google DNS


const PORT = 3000
connectDB()

app.listen(PORT,()=>{
    console.log(`server is running ${PORT}` );
})