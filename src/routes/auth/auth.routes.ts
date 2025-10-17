import express from "express";
import controllers from "./auth.controller";
import validators from "./auth.valdiators";

const router = express.Router();

router.post("create/user", validators.signup, controllers.signup);

router.post("/login", validators.signup, controllers.login);

export default router;
