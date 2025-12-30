import {Router} from "express"
import auth from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";
import { uploadImages } from "../controllers/homeSlider.controller.js";

const homeSliderRouter = Router();

userRouter.post('/uploadImages',auth, upload.array('images'), uploadImages)

export default homeSliderRouter