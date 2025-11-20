import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import { userLoginCheck, userSignupCheck } from '../utils/validation.js';
import jwt from 'jsonwebtoken';

// @desc User Signup
// @route POST /api/users/signup
// @access Public
export const userSignup = asyncHandler(async(req, res) => {
    const { error, value } = userSignupCheck.validate(req.body);
    if(error){
        res.status(400);
        throw new Error(error.details[0].message);
    }
    const { name, email, password } = value;
    const existingUser = await User.findOne({ email });
    if(existingUser){
        res.status(400);
        throw new Error("User with this email already exists, please proceed to login");
    }
    const user = await User.create({
        name,
        email,
        password,
    });
    res.status(201).json({
        message: "User has been created successfully",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
    });
});

// @desc User Login
// @route POST /api/users/login
// @access Public
export const userLogin = asyncHandler(async(req, res) => {
    const { error, value } = userLoginCheck.validate(req.body);
    if(error){
        res.status(400);
        throw new Error(error.details[0].message);
    }
    const { email, password } = value;
    const user = await User.findOne({ email });
    if(user && await user.comparePassword(password)){
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRY},
        );
        res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
            token,
        });
    } else {
        res.status(400);
        throw new Error("Invalid Credentials");
    }
});