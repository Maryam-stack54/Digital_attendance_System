const express = require("express")
const router = express.Router()

const registerValidator = require("../middlewares/registerValidate.js")
const loginValidator = require("../middlewares/loginValidate.js")


const {register, login} = require("../controllers/staffController.js")

router.post("/registerStaff", registerValidator, register)

router.post("/loginStaff", loginValidator, login)

module.exports = router