const express = require("express")

const mongoose = require("mongoose")

const staffSchema = new mongoose.Schema({
    firstName:{
        type: "String",
    },
    lastName:{
        type: "String",
    },
    email:{
        type: "String",
        required:  true,
        unique: true
    },
    password:{
        type: "String",
        required: true
    },
    staffId:{
        type: "String",
        required: true,
        unique: true
    }, 
    department: {
        type: "String",
    },
    unit: {
        type: "String",
    }

}, {timestamps : true})

const staffModel = mongoose.model("Staff", staffSchema)

module.exports = staffModel
