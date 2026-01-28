const jwt = require("jsonwebtoken")

const authentication = async(req, res, next)=>{
    const{token}= req.cookies
    //check it token exists / user logged in
    if(!token){
        return res.json("Not authenticated")
    }

    jwt.verify(token, process.env.JWT_SECRET, (error, payload)=>{
        if(error){
            return res.json({message: "session expired"})
        } 
        req.user= {id:payload.id, role:payload.role}

        next()
    })

}

module.exports = authentication 