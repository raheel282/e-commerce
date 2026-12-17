const express = require("express");
const bcrypt = require('bcrypt');
const userModel = require('../models/user-model');
const Joi = require('joi');
const jwt = require('jsonwebtoken');
const generateToken = require('../utils/generateToken');
const ownerModel = require("../models/owner-model");

 async function registerUser (req,res) {
    try {
      let {email , password , fullname} = req.body;
      let user = await userModel.findOne({email});
      if (user) {
        req.flash("message" , "user already exists");
        res.redirect('/');
      }
      bcrypt.genSalt(10, function(err, salt) {
        bcrypt.hash(password, salt, async function(err, hash) {
            let user = await userModel.create({
            email,
            password : hash,
            fullname,
            })
        let token = generateToken(user);
        res.cookie("token" , token);
        req.flash("message" , "user created successfully");
        res.redirect('/');
        });
    });
    }
    catch(err) {
        res.send(err.message);
    }
}

async function loginUser (req,res) {
  let {email , password} = req.body;
  let user = await userModel.findOne({email});
  let ownerUser = await ownerModel.findOne({email});
  if (!user && !ownerUser) {
    req.flash("message" , "wrong email or password");
    res.redirect('/');
  }

  else if (ownerUser) {
    bcrypt.compare(password, ownerUser.password, function(err, result) {
      if (result) {
          let token = generateToken(ownerUser);
          res.cookie("token" , token);
          res.redirect("/products/createProduct");
      }
      else {
        req.flash("message" , "wrong email or password");
        res.redirect('/');
      }
  });
  }

  else if (user) {
    bcrypt.compare(password, user.password, function(err, result) {
      if (result) {
          let token = generateToken(user);
          res.cookie("token" , token);
          res.redirect("/users/products");
      }
      else {
        req.flash("message" , "wrong email or password");
        res.redirect('/');
      }
  });
  }
}

function logout(req,res) {
  res.cookie("token" , "");
  res.redirect('/');
}

async function registerOwner(req,res) {
  const {fullname , gstNumber , email , password} = req.body;
   let owner = await ownerModel.findOne({email});
   if (owner) {
    req.flash("message" , "owner already exists");
    res.redirect('/');
   }
   bcrypt.genSalt(10, function(err, salt) {
    bcrypt.hash(password, salt, async function(err, hash) {
        let owner = await ownerModel.create({
        email,
        gstNumber,
        password : hash,
        fullname,
        })
    let token = generateToken(owner);
    res.cookie("token" , token);
    req.flash("message" , "owner created successfully");
    res.redirect('/');
    });
});
}

module.exports = {registerUser , loginUser , logout , registerOwner};