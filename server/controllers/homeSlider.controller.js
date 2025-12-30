import HomeSliderModel from "../models/homeSlider.model";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.clodinary_config_cloud_nam,
  api_key: process.env.clodinary_config_api_key,
  api_secret: process.env.clodinary_config_api_secret,
  secure: true,
});

// image upload

var imagesArr = [];

export async function uploadImages(request, response) {
  try {

    imagesArr = [];

    const images = request.files;

    const options = {
        use_filename:true,
        unique_filename:false,
        overwrite:false
    }

    for (let i = 0; i < images.length; i++) {
        const img = await cloudinary.uploader.upload(
            images[i].path,
            options,
            function(error, result){
                imagesArr.push(result.secure_url);
                fs.unlinkSync(`/uploads/${request.files[i].filename}`)
            }
        )
        
    }

    return response.status(200).json({
        images:imagesArr
    })

  } catch (error) {
    return response.status(500).json({
      success: false,
      error: true,
      message: error.message || error,
    });
  }
}
