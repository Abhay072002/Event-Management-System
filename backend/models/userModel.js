const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please Enter Full Name"],
        minlength: [2, "Fullname should contain min 2 characters"],
        maxlength: [30, "Fullname doesn't exceed max 30 characters"],
        trim: true,
    },
    email: {
        type: String,
        required: [true, "Please Enter your Email"],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "Please Enter your Password"],
        minlength: 6,
        select: false,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    }
},
    { timestamps: true }
);

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);