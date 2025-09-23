import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    verifyOTP:{type:String,default:''},
    verifyOTPExpiredAt:{type:Number,defaul: 0},
    isVerifyOTPExpiredAt:{type:Boolean,defaul:false},
    restOTP:{type:String,default:''},
    restOTPExpierAt:{type:Boolean,default:false},
})

const userModel=mongoose.models.user||mongoose.model('user',userSchema);
export default userModel;