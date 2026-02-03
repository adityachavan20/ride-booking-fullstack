const userModel = require("../model/user.model");
const BlacklistToken = require("../model/blacklistToken.model");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const BlacklistTokenModel = require("../model/blacklistToken.model");
const captainModel = require("../model/captain.model"); 

// to check if user is auth or not
module.exports.authUser = async(req, res ,next)=>{
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
    //check if token exist in token or header
    console.log(token);  
    if(!token){//not found
        return res.status(401).json({errors: [{msg: "Unauthorized access"}]});
    }

    const isBlacklisted = await BlacklistTokenModel.findOne({token: token});
console.log(isBlacklisted);  
    if(isBlacklisted){
        return res.status(401).json({errors: [{msg: "Unauthorized access"}]});
    }
    //verify token
    try{
        const decoded =jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded._id);
         req.user = user;

       return next();
    }catch(error){
        return res.status(401).json({errors: [{msg: "Unauthorized access"}]});
    }

}



module.exports.authCaptain = async(req, res ,next)=>{
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
    //check if token exist in token or header
    console.log(token); 
    if(!token){//not found
        return res.status(401).json({errors: [{msg: "Unauthorized access"}]});
    }

    const isBlacklisted = await BlacklistTokenModel.findOne({token: token});

    if(isBlacklisted){
        return res.status(401).json({errors: [{msg: "Unauthorized access"}]});
    }
    //verify token
    try{
        const decoded =jwt.verify(token, process.env.JWT_SECRET);
        const captain = await captainModel.findById(decoded._id);
         req.captain = captain;
         
        return next();
    }catch(error){
        return res.status(401).json({errors: [{msg: "Unauthorized access"}]});
    }
}   