const express = require("express");
const bcrypt = require('bcrypt');
const userModel = require('../models/user-model');
const Joi = require('joi');
const jwt = require('jsonwebtoken');
const generateToken = require('../utils/generateToken');
const {registerUser , loginUser , logout} = require('../controllers/authController');
const validateRegister = require('../middlewares/userValidator');
const isLoggedin = require("../middlewares/isLoggedin");
const { promiseImpl } = require("ejs");
const productModel = require("../models/product-model");
const {products , add , cart , remove , addCart , checkout , removeAtCheckout , addAtCheckout , discountedProducts} = require("../controllers/users");
const router  = express.Router();

router.post('/register' , validateRegister , registerUser);

router.post('/login' , loginUser);

router.get('/logout' , logout);

router.get("/products" , isLoggedin , products);

router.get("/add/:id" , isLoggedin , add);

router.get('/cart' , isLoggedin , cart);

router.get('/remove/:id' , isLoggedin ,remove);

router.get('/addCart/:id' , isLoggedin , addCart);

router.get("/checkout" , isLoggedin , checkout);

router.get("/removeAtCheckout/:id" , isLoggedin , removeAtCheckout);

router.get("/addAtCheckout/:id" , isLoggedin , addAtCheckout);

router.get("/discountedProducts" , isLoggedin ,discountedProducts);

module.exports = router;