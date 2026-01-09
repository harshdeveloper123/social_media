const user_service = require('../services/user_services')

const register = async (req,res)=>{
    try{
        let profilepicUrl = null;
        if(req.file){
            profilepicUrl = `/profile-pics/${req.file.filename}`
        }
         await user_service.registerUser(req.body,profilepicUrl);
             res.status(200).json({
                 message: "User registered successfully"
             })
    }
    catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}


//read controller 
//get user by id
const {getUserProfileService} = require('../services/user_services')

const getuserbyid = async(req,res)=>{
 try{ 
  const user = await getUserProfileService(req.user.id);
  res.status(200).json({
    success:true,
    user
  })


}catch(error){
  res.status(error.statusCode || 500).json({
    success:false,
    message : error.message || "server error"
  })
}
}

//get all users pagination
const getallUsers = async(req,res)=>{
  try{
    const page = Math.max(parseInt(req.query.page)|| (1,1));
    const limit = Math.max(parseInt(req.query.limit)||(2,1));

    const { users, totalUsers } = await user_service.getalluserService({page,limit});
    res.status(200).json({
      success:true,
      page,
      limit,
      totalUsers,
      users
    })
  }catch(error){
    res.status(404).json({
      success:false,
      message:error.message
    })
  }
}

//update controller 

//const userService = require("../services/user_services");

const updateUser = async (req, res) => {
  try {
    const updatedUser = await user_service.updateUserService(
      req.user.id,   // user id from JWT
      req.body,      // username & email
      req.file       // profile pic (optional)
    );

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


//soft deletion of user controller only req,rs
const softDeleteUser = async (req, res) => {
  try {
    await user_service.softDeleteUserService(req.user.id);

    res.status(200).json({
      success: true,
      message: "User account deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};



module.exports = {
    register,updateUser,softDeleteUser,getuserbyid,getallUsers
}
