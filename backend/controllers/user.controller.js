const UserModel = require("../model/user.model");
const userService = require("../services/user.service");
const {validationResult} = require("express-validator");
const BlacklistToken = require("../model/blacklistToken.model");



module.exports.registerUser = async(req, res ,next)=>{
     const errors =validationResult(req);
     if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()});
     }

     const { fullname, email, password} = req.body;

     const isUserAlreadyExists = await UserModel.findOne({email});
     if(isUserAlreadyExists){
        return res.status(400).json({message: "User already exists"});
     }

     
     const hashedPassword = await UserModel.hashPassword(password);
     const user = await userService.createUser({
          firstname: fullname.firstname,
          lastname: fullname.lastname,
           email,
            password: hashedPassword     
});
const token = user.generateAuthToken();

res.status(201).json({user, token}); 

}

module.exports.loginUser = async(req, res ,next)=>{
     const errors =validationResult(req);
     if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()});
     }

    const {email,password} = req.body;
    const user = await UserModel.findOne({email}).select('+password');
    if(!user){
        return res.status(401).json({errors: [{msg: "Invalid credentials"}]});
    }

    const isMatch = await user.comparePassword(password);
    if(!isMatch){
        return res.status(401).json({errors: [{msg: "Invalid credentials"}]});
    }

    const token = user.generateAuthToken();
    res.cookie("token", token);
    res.status(200).json({user, token}); 

}
//need middle wear to check user login if no user then shoe error of unauth access
/**
 * Get User Profile
 * Protected Route
 */
module.exports.getProfile = async(req, res ,next)=>{
   res.status(200).json(req.user);
}

/**
 * Logout User
 * Invalidates token (cookie & header) by blacklisting
 */
module.exports.logoutUser = async(req, res ,next)=>{
    const tokensToBlacklist = [];

    // Check cookie
    if(req.cookies?.token){
        tokensToBlacklist.push(req.cookies.token);
    }
    
    // Check header
    if(req.headers.authorization?.split(' ')[1]){
        const headerToken = req.headers.authorization.split(' ')[1];
        if(!tokensToBlacklist.includes(headerToken)){
             tokensToBlacklist.push(headerToken);
        }
    }

    // Blacklist all found tokens
    for(const token of tokensToBlacklist){
        try{
            await BlacklistToken.create({token});
        } catch(err){
            // If token already blacklisted (duplicate key), just continue
            if(err.code === 11000) continue;
            console.error("Blacklist Error:", err);
        }
    }

    res.clearCookie("token");
    res.status(200).json({msg: "User logged out successfully"});
}       