const express = require("express");
const router = express.Router();
const isLoggedin = require('../middlewares/isLoggedin');


router.get('/'  , function(req,res) {
    let message = req.flash("message");
    res.render("index" , {message});
})

router.get('/shop' , isLoggedin , function(req,res) {
    res.render("shop");
})


module.exports = router;