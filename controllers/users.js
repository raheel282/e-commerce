const express = require("express");
const productModel = require("../models/product-model");
const userModel = require("../models/user-model");

async function products(req,res) {
    let products = await productModel.find();
    let message = req.flash("message");
    if (message) {
        res.render("shop" , {products , message});
    }
    else {
        res.render("shop" , {products});
    }
}

async function add(req,res) {
    let productID = req.params.id;
    let user = await userModel.findOne({email : req.user.email});
    user.cart.push(productID);
    await user.save();
    req.flash("message" , "product added to cart");
    res.redirect("/users/products");
}

async function cart(req,res) {
    let user = await userModel.findOne({email : req.user.email}).populate("cart");
    res.render("cart" , {user});
}

async function remove(req,res) {
    let productID = req.params.id;
    let user = await userModel.findOne({email : req.user.email});
    user.cart.pop(productID);
    await user.save();
    res.redirect("/users/cart");
}

async function removeAtCheckout(req,res) {
    let productID = req.params.id;
    let user = await userModel.findOne({email : req.user.email});
    user.cart.pop(productID);
    await user.save();
    res.redirect("/users/checkout");
}

async function addAtCheckout(req,res) {
    let productID = req.params.id;
    let user = await userModel.findOne({email : req.user.email});
    user.cart.push(productID);
    await user.save();
    res.redirect("/users/checkout");
}

async function addCart(req,res) {
    let productID = req.params.id;
    let user = await userModel.findOne({email : req.user.email});
    user.cart.push(productID);
    await user.save();
    res.redirect("/users/cart");
}

async function checkout(req,res) {
    let user = await userModel.findOne({email : req.user.email}).populate("cart");
    res.render("payment" , {user});
}

async function discountedProducts(req,res) {
    let products = await productModel.find();
    for (let i=0; i<products.length ; i++) {
        if (products[i].discount == 0) {
           products.pop(products[i]);
        }
    }
    let message = null
    res.render("shop" , {products , message});
}

module.exports = {products , add , cart , remove , addCart , checkout, removeAtCheckout , addAtCheckout , discountedProducts};