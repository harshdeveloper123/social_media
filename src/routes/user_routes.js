const express = require('express');
const router = express.Router()
const user_controller = require('../controllers/user_controller')
const validate = require('../middlewares/user_middleware');
const {registerSchema, loginSchema} = require('../validators/user.validator')
const loginController = require('../controllers/loginController')
const authMiddleware = require('../middlewares/authMiddleware')
const upload = require('../utils/multer')
//const adminController = require('../controllers/admin_controller');
//const adminmiddleware = require('../middlewares/admin_middleware');



//routes creation
router.post('/register',upload.single('profilepic'),validate(registerSchema),user_controller.register);
router.post("/login", validate(loginSchema),loginController.loginUser); 
router.get("/profile", authMiddleware,user_controller.getuserbyid);
router.get('/allusers',authMiddleware,user_controller.getallUsers);
router.patch('/update',authMiddleware,upload.single('profilepic'),user_controller.updateUser)
router.patch('/delete',authMiddleware,user_controller.softDeleteUser);


//router.post('/adminLogin',adminmiddleware,adminController.getallusers);


module.exports= router;