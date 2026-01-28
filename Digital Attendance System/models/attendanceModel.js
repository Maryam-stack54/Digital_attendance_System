const mongoose = require("mongoose")

const attendanceSchema = new mongoose.Schema({
    staff: {
        type: mongoose.Schema.Types.ObjectId,
         ref: "Staff"
        },
    timeIn: {
        type: Date,
        default: Date.now()
    },
    timeOut: {
        type: Date
    },
    qrTimeStamp: {
        type: Number
    }
})

const attendanceModel= mongoose.model("Attendance", attendanceSchema)

module.exports = attendanceModel