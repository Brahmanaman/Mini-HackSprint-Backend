const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({

    username: {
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

    bio: {
        type: String,
        default: ""
    },

    profilePicture: {
        type: String,
        default: ""
    },

    bannerImage: {
        type: String,
        default: ""
    },

    skills: [String],

    socialLinks: {
        github: String,
        linkedin: String,
        twitter: String,
        website: String
    }

}, { timestamps: true })

module.exports = mongoose.model("User", userSchema)