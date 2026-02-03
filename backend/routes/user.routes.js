const express = require("express");
const router = express.Router();
const {body} = require("express-validator");
const userController = require("../controllers/user.controller");
const authMiddleware = require("../middleware/auth.middleware");
//For Register routes:- Fullname email password
router.post('/register',[
    body('email').isEmail().withMessage('Invalid email address'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long'),
    body('fullname').isLength({min: 3}).withMessage('Full name must be at least 3 characters long'),
    body('fullname.firstname').isLength({min: 3}).withMessage('First name must be at least 3 characters long'),
    body('fullname.lastname').isLength({min: 3}).withMessage('Last name must be at least 3 characters long'),
     
],
userController.registerUser
);
//For Login routes by email and password
router.post('/login',[
    body('email').isEmail().withMessage('Invalid email address'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long'),
     
],
userController.loginUser
);

//For User Profile
router.get('/profile',authMiddleware.authUser,userController.getProfile);

//For User Logout
router.get('/logout',authMiddleware.authUser,userController.logoutUser);
module.exports = router;   