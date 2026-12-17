const express = require("express");
const router  = express.Router();
const validateOwner = require('../middlewares/ownerValidator');
const {registerOwner} = require('../controllers/authController');
const isloggedin = require("../middlewares/isLoggedin");
const Memoryupload = require("../config/multer-config");


router.get('/ownerRegister' , function(req,res) {
    let message = req.flash("message");
    res.render("ownerRegistration" , {message});
})

router.post('/createOwner' , validateOwner , registerOwner);

module.exports = router;