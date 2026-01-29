const mongoose=require('mongoose');

const UserSchema=new mongoose.Schema({
    userEmail:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    systemConnect:{
        type:String,
        default:false
    },
    address:{
        type:String,
        default:'',
        required:true
    }
});

const UserModel=mongoose.model('HUser',UserSchema);
module.exports=UserModel;