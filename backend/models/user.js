const mongoose = require("mongoose");
const bcryptjs = require("bcryptjs");

const userSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required :true,
            trim : true
        },
        email:{
            type:String,
            required :true,
            lowercase: true,
            unique: true,
            trim:true
        },
        password:{
            type:String,
            required :true,
            minlength:6
        },
        role:{
            type:String,
            emu:["admin","employee"],
            default:"employee"
        }
    },{
        timestamp: true
    }
    
);

//hashing password before saving
userSchema.pre("save",async function () {
    if (!this.isModified("password")) return;

    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password,salt);
});

 //compare password with hash
userSchema.methods.comparePassword = async function (enteredpassword) {
    return await bcryptjs.compare(enteredpassword, this.password);
 };

const User = mongoose.model("user",userSchema);

module.exports=User;