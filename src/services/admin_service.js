const User = require('../models/user_model');

//get all users, so we need model 
const getallusers = async() =>{
    return await User.find().select('-password')
}

module.exports = {getallusers};