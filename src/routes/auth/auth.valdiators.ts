import { body } from "express-validator";

const validators = {
  signup: [
    body("firstName").notEmpty().withMessage("First Name is required"),
    body("lastName").notEmpty().withMessage("Last Name is required"),
    body("password").notEmpty().withMessage("Password is required"),
    body("email").notEmpty().withMessage("Email  is required"),
  ],

  login: [
    body("password").notEmpty().withMessage("Password is required"),
    body("email").notEmpty().withMessage("Email  is required"),
  ],
};

export default validators;
