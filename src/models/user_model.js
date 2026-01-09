const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true,
        trim: true, // removes extra spaces
        minlength: [3, "Username must be at least 3 characters"],
        maxlength: [30, "Username cannot exceed 30 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [ 
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 
            "Please enter a valid email"
        ]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters"],
        maxlength: [128, "Password cannot exceed 128 characters"]
    },
    profilepic:{
        type:String,
        default:null
    },
    isDeleted: {
  type: Boolean,
  default: false,
}

    // role: {
    //     type: String,
    //     enum: ['user', 'admin'], // only these two roles allowed
    //     default: 'user'
    // }
}, {
    timestamps: true // createdAt & updatedAt
});

// Optional: hide password when sending user object in response
userSchema.methods.toJSON = function() {
    const user = this.toObject();
    delete user.password;
    return user;
}

module.exports = mongoose.model("User", userSchema);




// // models/user_model.js
// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//     username: { type: String, required: true, unique: true },
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },  // hashed password
// }, {
//     timestamps: true // gives createdAt & updatedAt automatically
// });

// module.exports = mongoose.model("User", userSchema);
// models/user_model.js
