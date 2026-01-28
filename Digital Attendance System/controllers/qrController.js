const qrCode = require("qrcode")
const staffModel = require("../models/staffModel")
const attendanceModel = require("../models/attendanceModel")

const generateQRCode = async(req, res)=>{
    try {
        // from jwt authentication middleware
        const staffId = req.user.id

        const timestamp = Date.now()
        const qrData = `${staffId}-${timestamp}`

        //generate qrCode image
        const qrCodeImage = await qrCode.toDataURL(qrData)

        res.status(200).json({
            message: "QRCode generated successfully",
            qrCode: qrCodeImage,
            timestamp,
        })


    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Unable to generate QR Code"})
    }
}

const scanQrCode = async(req, res)=>{
   try {
    const {qrData} = req.body

    if(!qrData)
        return res.status(400).json({message: "QR data is required"})
    const [staffId, qrTimeStamp] = qrData.split("-")

    //check if staff exists
    const existingStaff = await staffModel.findById(staffId)
    if(!existingStaff){
        return res.status(404).json({message: "Invalid QRCode"})
    }

    //check if you clocked in already
    const today = new Date()
    today.setHours(0,0,0,0)
    const alreadyClockedIn = await attendanceModel.findOne({
        staff: staffId,
        timeIn: {$gte: today}
    })
    if(alreadyClockedIn){
        return res.status(400).json({message: "Already clocked in today"})
    }

    //record attendance
    const attendance = await attendanceModel.create({
        staff: staffId,
        timeIn: Date.now(),
        qrTimeStamp
    })

    res.status(200).json({
        message: "Attendance recorded successfully",
        attendance
    })
    
   } catch (error) {
    console.error(error)
    return res.status(500).json({message: "Failed to record attendance"})
   }
}

module.exports = {generateQRCode, scanQrCode}