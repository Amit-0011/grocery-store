import UserModel from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

import generateAccessToken from "../utils/generateAccessToken.js";
import generateRefreshToken from "../utils/generateRefreshToken.js";
import sendEmailFun from "../config/sendEmail.js";
import VerifificationEmail from "../utils/verifyEmailTemplate.js";
import { error } from "console";

// User Registration
export async function registerUserController(request, response) {
  try {
    let user;

    const { name, email, password } = request.body;
    // console.log(name, email, password);

    if (!name || !email || !password) {
      return response.status(400).json({
        message: "provide name email and password",
        error: true,
        success: false,
      });
    }

    // user = await UserModel.findOne({email, email});
    user = await UserModel.findOne({ email: email });

    if (user) {
      return response.json({
        message: "User already register with this email",
        error: true,
        success: false,
      });
    }

    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    const salt = await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash(password, salt);

    user = new UserModel({
      email: email,
      password: hashPassword,
      name: name,
      otp: verifyCode,
      otpExpires: Date.now() + 120000,
    });

    await user.save();

    // Send Verification email
    await sendEmailFun({
      sendTo: email,
      subject: "verify email from PatnaSnacks",
      text: "",
      html: VerifificationEmail(name, verifyCode),
    });

    const token = jwt.sign(
      { email: user?.email, id: user?._id },
      process.env.JSON_WEB_TOKEN_SECRET_KEY
    );

    return response.status(200).json({
      success: true,
      error: false,
      message: "User registered successfully! Please verify your email",
      token: token,
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      error: true,
      message: error.message || error,
    });
  }
}

// User Email Verification Through OTP
export async function verifyEmailController(request, response) {
  try {
    const { email, otp } = request.body;
    // console.log(email, otp)

    const user = await UserModel.findOne({ email: email });

    if (!user) {
      return response.status(400).json({
        message: "User not found",
        error: true,
        success: false,
      });
    }

    const isCodeValid = user.otp === otp;
    const isNotExpired = user.otpExpires > Date.now();

    if (isCodeValid && isNotExpired) {
      user.verify_Email = true;
      user.otp = null;
      user.otpExpires = null;
      await user.save();

      return response.status(200).json({
        message: "Email Verified",
        error: false,
        success: true,
      });
    } else if (!isCodeValid) {
      return response.status(400).json({
        message: "Invalid OTP",
        error: true,
        success: false,
      });
    } else {
      return response.status(400).json({
        message: "OTP Expired",
        error: true,
        success: false,
      });
    }
  } catch (error) {
    return response.status(500).json({
      success: false,
      error: true,
      message: error.message || error,
    });
  }
}

// User Login
export async function loginUserController(request, response) {
  try {
    const { email, password } = request.body;

    const user = await UserModel.findOne({ email: email });

    if (!user) {
      return response.status(400).json({
        message: "User not register",
        error: true,
        success: false,
      });
    }

    if (user.status !== "Active") {
      return response.status(400).json({
        message: "Contact to admin",
        error: true,
        success: false,
      });
    }

    if (user?.verify_Email !== true) {
      return response.status(400).json({
        message:
          "Your email is not verify yet please verify your email address",
        error: true,
        success: false,
      });
    }

    const checkPassword = await bcryptjs.compare(password, user.password);

    if (!checkPassword) {
      return response.status(400).json({
        message: "Check your password",
        error: true,
        success: false,
      });
    }

    const accessToken = await generateAccessToken(user?._id);
    const refreshToken = await generateRefreshToken(user?._id);

    const updateUser = await UserModel.findByIdAndUpdate(user?._id, {
      last_login_date: new Date(),
    });

    const cookiesOptions = {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    };

    response.cookie("accessToken", accessToken, cookiesOptions);
    response.cookie("refreshToken", refreshToken, cookiesOptions);

    return response.json({
      message: "Login successfully",
      error: false,
      success: true,
      data: {
        accessToken,
        refreshToken,
        userEmail: user?.email,
        userName: user?.name,
      },
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      error: true,
      message: error.message || error,
    });
  }
}

// User Logout
export async function logoutController(request, response) {
  try {
    const userId = request?.userId;

    const cookiesOptions = {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    };

    response.clearCookie("accessToken", cookiesOptions);
    response.clearCookie("refreshToken", cookiesOptions);

    const removeRefreshToken = await UserModel.findByIdAndUpdate(userId, {
      refreshToken: "",
    });

    return response.json({
      message: "Logout Successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      error: true,
      message: error.message || error,
    });
  }
}

// User Forgot Password
export async function forgotPasswordController(request, response) {
  try {
    const { email } = request.body;
    const user = await UserModel.findOne({ email: email });

    if (!user) {
      return response.status(400).json({
        message: "User not available",
        error: true,
        success: false,
      });
    } else {
      const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

      user.otp = verifyCode;
      user.otpExpires = Date.now() + 120000;

      await user.save();

      await sendEmailFun({
        sendTo: email,
        subject: "Verify OTP from PatnaSnacks",
        text: "",
        html: VerifificationEmail(user.name, verifyCode),
      });

      return response.json({
        message: "Check your email",
        error: false,
        success: true,
      });
    }
  } catch (error) {
    return response.status(500).json({
      success: false,
      error: true,
      message: error.message || error,
    });
  }
}

// User Forgot Password Email Verification through OTP
export async function verifyForgotPasswordOTP(request, response) {
  try {
    const { email, otp } = request.body;

    const user = await UserModel.findOne({ email: email });

    if (!user) {
      return response.status(400).json({
        message: "User not found with this email",
        error: true,
        success: false,
      });
    }

    if (!email || !otp) {
      return response.status(400).json({
        message: "Provide required fields email, OTP",
        error: true,
        success: false,
      });
    }

    if (otp !== user.otp) {
      return response.status(400).json({
        message: "Invalid OTP",
        error: true,
        success: false,
      });
    }

    // const currentTime = new Date().toString();
    const currentTime = Date.now();

    if (user.otpExpires < currentTime) {
      return response.status(400).json({
        message: "OTP is expired",
        error: true,
        success: false,
      });
    }

    (user.otp = ""), (user.otpExpires = ""), await user.save();

    return response.status(200).json({
      message: "Verify OTP successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      error: true,
      message: error.message || error,
    });
  }
}

// Change Password
export async function changePasswordController(request, response) {
  try {
    const { email, newPassword, confirmPassword } = request.body;
    // console.log(email,newPassword,confirmPassword) // video no. #17 50min

    if (!email || !newPassword || !confirmPassword) {
      return response.status(400).json({
        error: true,
        success: false,
        message:
          "Provide required fields email, new password and confirm password",
      });
    }

    const user = await UserModel.findOne({ email: email });

    if (!user) {
      return response.status(400).json({
        message: "User not found with this email",
        error: true,
        success: false,
      });
    }

    if (newPassword !== confirmPassword) {
      return response.status(400).json({
        message: "new password and confirm password must be same",
        error: true,
        success: false,
      });
    }

    const salt = await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash(confirmPassword, salt);

    user.password = hashPassword;
    user.signUpWithGoogle = false;
    await user.save();

    return response.status(200).json({
      message: "Password updated successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      error: true,
      message: error.message || error,
    });
  }
}

// Resend OTP
export async function resendOtpController(request, response) {
  const { email } = request.body;
  let user;

  user = await UserModel.findOne({ email: email });

  if (!user) {
    return response.json({
      message: "User not register with this email",
      error: true,
      success: false,
    });
  }

  const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

  user.otp = verifyCode;
  user.otpExpires = Date.now() + 120000;

  // Send Verification email
  await sendEmailFun({
    sendTo: email,
    subject: "verify email from PatnaSnacks",
    text: "",
    html: VerifificationEmail(user.name, verifyCode),
  });

  await user.save();

  return response.status(200).json({
    success: true,
    error: false,
    message: "OTP send successfully",
  });
}

// login with google controller
export async function authWithGoogle(request, response) {
  const { name, email, password, avatar, mobile, role } = request.body;

  try {
    const existUser = await UserModel.findOne({ email: email });
    if (!existUser) {
      const user = await UserModel.create({
        name: name,
        mobile: mobile,
        email: email,
        password: "null",
        avatar: avatar,
        role: role,
        verify_Email: true,
        signUpWithGoogle: true,
      });

      await user.save();

      const accessToken = await generateAccessToken(user?._id);
      const refreshToken = await generateRefreshToken(user?._id);

      await UserModel.findByIdAndUpdate(user?._id, {
        last_login_date: new Date(),
      });

      const cookiesOptions = {
        httpOnly: true,
        secure: true,
        sameSite: "None",
      };

      response.cookie("accessToken", accessToken, cookiesOptions);
      response.cookie("refreshToken", refreshToken, cookiesOptions);

      return response.json({
        message: "Login successfully",
        error: false,
        success: true,
        data: {
          accessToken,
          refreshToken,
          userEmail: user?.email,
          userName: user?.name,
        }
      })

    }else{
      const accessToken = await generateAccessToken(existUser?._id);
      const refreshToken = await generateRefreshToken(existUser?._id);

      await UserModel.findByIdAndUpdate(existUser?._id, {
        last_login_date: new Date(),
      });

      const cookiesOptions = {
        httpOnly: true,
        secure: true,
        sameSite: "None",
      };

      response.cookie("accessToken", accessToken, cookiesOptions);
      response.cookie("refreshToken", refreshToken, cookiesOptions);

      return response.json({
        message: "Login successfully",
        error: false,
        success: true,
        data: {
          accessToken,
          refreshToken,
          userEmail: existUser?.email,
          userName: existUser?.name,
        }
      })

    }

  } catch (error) {
    return response.status(500).json({
      success: false,
      error: true,
      message: error.message || error,
    });
  }
}

