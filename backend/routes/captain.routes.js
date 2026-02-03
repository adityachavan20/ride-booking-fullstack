const express = require('express');
const router =express.Router();
const{body} = require("express-validator");
const captainController = require("../controllers/captain.controller"); 
const authMiddleware = require("../middleware/auth.middleware");    
//For Captain Registration
//Req Body:
/*
{
    "fullname": {
        "firstname": "Captain",
        "lastname": "Roggers"
    },
    "email": "captain@example.com",
    "password": "password123",
    "vehicle": {
        "color": "Red",
        "plate": "MH-12-AB-1234",
        "capacity": 3,
        "vehicleType": "car" 
    }
}
*/
router.post('/register', [
    body('email').isEmail().withMessage('Invalid email address'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('fullname.firstname').isLength({ min: 3 }).withMessage('First name must be at least 3 characters long'),
    body('vehicle.color').isLength({ min: 3 }).withMessage('Color must be at least 3 characters long'),
    body('vehicle.plate').isLength({ min: 3 }).withMessage('Plate must be at least 3 characters long'),
    body('vehicle.capacity').isInt({ min: 1 }).withMessage('Capacity must be at least 1'),
    body('vehicle.vehicleType').isIn(['car', 'motorcycle', 'auto']).withMessage('Vehicle type must be car, motorcycle or auto'),
],
    captainController.registerCaptain
);


router.post('/login', [
    body('email').isEmail().withMessage('Invalid email address'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
],
    captainController.loginCaptain
)

//Req Body: { "email": "captain@example.com", "password": "password" }
router.get('/profile', authMiddleware.authCaptain, captainController.getCaptainProfile); 

//Headers: { "Authorization": "Bearer <token>" }
router.get('/logout', authMiddleware.authCaptain, captainController.logoutCaptain); 
module.exports = router;    