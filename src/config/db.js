const mongoose = require('mongoose');
//eshtablish connection

const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Mongo connection connected successfully');
        
    }
    catch(error){
        console.log("Mongo db connection failed",error);
        process.exit(1)
    }
}

module.exports = connectDb