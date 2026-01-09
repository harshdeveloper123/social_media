//create a model or schema for posts that stored in the db
const mongoose = require('mongoose');


//creation of post model
const postSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required : true,

    },
    content:{
        type:String,
        required:true,
        trim:true,
        maxlength:1000,
    },
    image:{
        type:String,
        default:null
    },
    isDeleted:{
        type:Boolean,
        default:false,
    },
   
}, {
        timestamps:true
    })


module.exports = mongoose.model("Post", postSchema);