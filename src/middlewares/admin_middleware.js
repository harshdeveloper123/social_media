const adminAuth = (req,res,next) =>{
    const {username ,password} = req.body;

    if(!username || !password){
         return res.status(200).json({
            message:"Admin Credentials are required"
         })
    }
    if(username === "mine4667" && password === "mine@123"){
        next();
    }
    else{
        return res.status(403).json({
            message: "Admin access denied"
        })
    }
}

module.exports= adminAuth