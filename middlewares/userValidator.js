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
  });
  
 async function validateRegister (req, res, next) {
    try {
      await registerSchema.validateAsync(req.body);
      next(); 
    } catch (error) {
      req.flash("message" , `${error.details[0].message}`);
      res.redirect('/');
    }
  };

module.exports = validateRegister;