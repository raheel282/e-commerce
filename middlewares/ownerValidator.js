const Joi = require('joi');

const registerSchema = Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Please enter a valid email address.",
      "any.required": "Email is required.",
    }),
  
    password: Joi.string()
      .min(8)
      .max(30)
      .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,30}$"))
      .required()
      .messages({
        "string.pattern.base": "Password must be 8-30 characters long, with at least one uppercase letter, one lowercase letter, one number, and one special character.",
        "any.required": "Password is required.",
      }),
  
    fullname: Joi.string().min(3).max(50).required().messages({
      "string.min": "Full name must be at least 3 characters long.",
      "string.max": "Full name cannot exceed 50 characters.",
      "any.required": "Full name is required.",
    }),
  
    gstNumber: Joi.string()
      .length(15)
      .pattern(new RegExp("^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$"))
      .required()
      .messages({
        "string.length": "GST number must be exactly 15 characters long.",
        "string.pattern.base": "Invalid GST number format. Example: 08ABCDE9999F1Z8",
        "any.required": "GST number is required.",
      }),
  });
  
  
  
 async function validateOwner (req, res, next) {
    try {
      await registerSchema.validateAsync(req.body);
      next(); 
    } catch (error) {
      req.flash("message" , `${error.details[0].message}`);
      res.redirect('/owners/ownerRegister');
    }
  };

module.exports = validateOwner;