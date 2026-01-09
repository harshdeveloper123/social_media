// services/user_services.js
const ErrorResponse = require("../utils/errorRes");
const User = require('../models/user_model');
const bcrypt = require('bcrypt');
const Post = require('../models/user_post_model')
const registerUser = async (userdata,profilepic=null) => {
    const { username, email, password } = userdata;

    // check if email already registered
    const exist = await User.findOne({ email });
    if (exist) throw new Error("Email already exists");

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
        username,
        email,
        password: hashedPassword,
        profilepic:profilepic
    });

    return await user.save();
};


//read function (get user by id(it means user can read profile of ourselves));



const getUserProfileService = async (userId) => {
  const user = await User.findOne({ _id: userId, isDeleted: false })
    .select("_id username email profilepic createdAt updatedAt");

  if (!user) {
    throw new ErrorResponse("User not found", 404);
  }

  return user;
};


//get all users via pagination 
//read operation implemented
const getalluserService  = async({page,limit})=>{
  const skip = (page-1)*limit;
  const users = await User.find({isDeleted:false})
  .sort({updatedAt: 1})
  .skip(skip)
  .limit(limit)
  .select("username createdAt updatedAt")

  const totalUsers = await User.countDocuments({isDeleted:false})

  return { users, totalUsers };
}


//update service for user to update profile(username, email,profilepic)
const updateUserService = async (userId, body, file) => {
  const updates = {};

  // update username
  if (body.username) {
    updates.username = body.username;
  }

  // update email
  if (body.email) {
    updates.email = body.email;
  }

  // update profile pic
  if (file) {
    updates.profilepic = `/profile-pics/${file.filename}`;
  }

  // if nothing to update
  if (Object.keys(updates).length === 0) {
    throw new Error("No data provided to update");
  }

  const updatedUser = await User.findOneAndUpdate(
    { _id: userId, isDeleted: false },
    updates,
    { new: true, runValidators: true }
  );

  if (!updatedUser) {
    throw new Error("User not found or deleted");
  }

  return updatedUser;
};


//soft deletion of user
const softDeleteUserService = async (userId) => {
  const deletedUser = await User.findOneAndUpdate(
    { _id: userId, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );

  if (!deletedUser) {
    throw new Error("User not found or already deleted");
  }

  await Post.updateMany(
    {user : userId, isDeleted:false},
    {isDeleted:true}
  );



  return deletedUser;
};


module.exports = {
  registerUser,
  getUserProfileService ,
  updateUserService,
  softDeleteUserService,
  getalluserService
};
