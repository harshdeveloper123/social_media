const adminLogin = require('../services/admin_service');

const getallusers  = async(req,res)=>{
    try{
         const users = await adminLogin.getallusers();
         res.status(200).json({
            success :true,
            data:users
         })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

module.exports= {getallusers}