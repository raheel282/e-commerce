const express = require("express");
const router  = express.Router();
const Memoryupload = require("../config/multer-config");
const isLoggedin = require("../middlewares/isLoggedin");
const {createProduct , goToCreate} = require('../controllers/products');

router.get('/createProduct' , isLoggedin ,goToCreate);

router.post('/createProduct' , Memoryupload.single('file') , isLoggedin , createProduct);



module.exports = router;