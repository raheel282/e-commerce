const express = require("express");
const productModel = require("../models/product-model");


async function createProduct(req,res) {
    const {name , price , discount , bgcolor , panelColor , textColor} = req.body;
    const image = req.file.buffer.toString('base64');
    let product = await productModel.create({
        name,
        image,
        price,
        discount,
        bgcolor,
        panelColor,
        textColor,
    })
    req.flash("message" , "product created successfully");
    res.redirect("/products/createProduct");
}

function goToCreate (req,res) {
    let message = req.flash("message");
    res.render("createProducts" , {message});
}


module.exports = {createProduct , goToCreate};