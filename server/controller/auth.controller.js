import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from '../model/userModel.js';
import transporter from '../config/nodemailer.js';

// Register
export const register = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.json({ success: false, message: "Missing details" });
    }

    try {
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.json({ success: false, message: "This email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new userModel({ name, email, password: hashedPassword });
        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });
        const mailOption={
            from:process.env.SENDER_EMAIL,
            to:email,
            subject:"welcome to my website",
            text:`your account has been created with email id: ${email}`
        }
        await transporter.sendMail(mailOption);

        res.json({ success: true });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Login
export const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.json({ success: false, message: "Both email and password are required" });
    }

    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.json({ success: true });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Logout
export const logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        });

        res.json({ success: true, message: "Logged out" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

//send verifications OTP to the users email

export const sendVerifyOTP=async(req,res)=>{
    try {
        const {userId}=req.body;
        const user=await userModel.findOne({userId});
        if (user.isAccountVerified) {
            return res.json({success:false,message:'account already verified'});

            
        }

     const otp=String(Math.floor(100000+Math.random()*900000));
     user.verifyOTP=otp;
     user.verifyOTPEpiredAt=Date.now()+2*60*60*1000;  
      await user.save();
    const mailOption={
            from:process.env.SENDER_EMAIL,
            to:email,
            subject:"account verification otp",
            text:`your OTP is: ${otp} please verify your account using this otp`
        }
        await transporter.sendMail(mailOption);
        res.json({success:true,message:"verification email is sent successfuly"})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

//verify the users email
export const verifyEmail=async (req,res) => {
    const {userId,otp}=req.body;
    if(!userId||!otp){
        res.json({success:false,message:"detail is missing to verify"});

    }
    try {
        const user=await userModel.findById(userId);
        if (!user) {
          return res.json({success:false,message:"user not found"});

        }
        if(user.verifyOTP===''||user.verifyOTP!==otp){
            return res.json({success:false,message:"invalid otp"});

        }

        if(user.verifyOTPEpiredAt<Date.now()){
            return res.json({success:false,message:"otp is expired"})
        }
       user.isAccountVerified=true;
       user.verifyOTP='';
       user.verifyOTPEpiredAt=0;
       await user.save();
       return res.json({success:true,message:"email is verified succsfully"});

        
    } catch (error) {
         res.json({ success: false, message: error.message });
    }
    
}