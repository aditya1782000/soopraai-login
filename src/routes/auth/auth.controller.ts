import jwt from "jsonwebtoken";
import User from "../../models/user";
import { Response, Request } from "express";
import bcrypt from "bcrypt";

const controllers = {
  signup: async (req: Request, res: Response) => {
    try {
      const { email, firstName, lastName, password } = req.body;

      const hash = await bcrypt.hash(password, 10);

      const user = await User.create({
        email,
        firstName,
        lastName,
        password: hash,
      });

      return res.json({ mesage: "user created", user: user });
    } catch (error) {
      console.log(error);
    }
  },

  login: async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });

      if (!user) {
        return res.json({
          statusCode: 404,
          success: false,
          message: "User not found",
        });
      }

      const passwordMatch: boolean = await bcrypt.compare(
        password,
        user.password
      );

      if (!passwordMatch) {
        return res.json({
          statusCode: 406,
          success: false,
          message: "Invalid Password",
        });
      }

      let token = "";

      token = jwt.sign(
        {
          id: user._id,
          email: user.email || "",
          firstName: user.firstName || "",
          lastName: user.lastName || "",
        },
        jwtSecret as string,
        {
          expiresIn: process.env.JWT_EXPIRES_IN as string,
        }
      );
    } catch (error) {}
  },
};

export default controllers;
