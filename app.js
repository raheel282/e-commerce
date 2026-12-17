const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");
const ownersRouter = require('./routes/ownersRouter');
const productsRouter = require('./routes/productsRouter');
const usersRouter = require('./routes/usersRouter');
const indexRouter = require('./routes/index');
require("dotenv").config();
const expressSession = require('express-session');
const flash = require("connect-flash");


const db = require("./config/mongoose-connection");

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname , "public")));
app.set("view engine" , "ejs");
app.use(
    expressSession({
        resave : false,
        saveUninitialized :false,
        secret : process.env.EXPRESS_SESSION_SECRET,
    })
)
app.use(flash());
app.use(function(req, res, next) { res.header('Cache-Control', 'no-cache, private, no-store, must-revalidate, max-stale=0, post-check=0, pre-check=0'); next(); }); 

app.use('/' , indexRouter); 
app.use("/owners" , ownersRouter);
app.use("/products" , productsRouter);
app.use("/users" , usersRouter);


app.listen(3000 , function(err) {
    console.log(err);
});