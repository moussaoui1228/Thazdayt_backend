const express = require("express") ;
const  mongoose = require ("mongoose")  ;
require("dotenv").config() ;

//here i created the server 
const app = express() ;

//to make our server able to read json data
app.use(express.json()) ;

//connection to mongo atlas 
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MONGO DB IS CONNECTED")) 
.catch(error => console.log(`MONGO DB CONNECTION FAILURE ${error}`)) ;




//sent the server to the port to listen to requests
const PORT = process.env.PORT ;
app.listen(PORT , () => {
    console.log(`THE SERVER IS RUNNIG ON PORT ${PORT}`);
});