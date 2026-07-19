const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
{
    employeeId: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true
    },

    designation: {
        type: String,
        required: true
    },

    salary: {
        type: Number,
        required: true
    },

    joiningDate: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    },

    role: {
        type: String,
        enum: ["Super Admin", "HR Manager", "Employee"],
        default: "Employee"
    },

    manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        default: null
    },

    profileImage: {
        type: String,
        default: ""
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Employee", employeeSchema);