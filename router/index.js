import {Router} from "express";
import validator from "../utils/validator.js";
import authMiddleware from "../utils/auth.js";
import User from "../controllers/user.js";

const router = Router()

const user = new User()

router.post('/user/register',validator, user.registerUser.bind(user))
router.post('/user/login', validator, user.loginUser.bind(user))


router.post('/user/clickers', authMiddleware, user.clicker.bind(user))



export default router



