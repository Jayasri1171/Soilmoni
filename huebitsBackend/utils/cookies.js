const jwt=require('jsonwebtoken');

function generateToken(user){
    const payload={
        id:user._id,
    };
    return jwt.sign(payload,"Uday",{expiresIn:'1h'});
}

function verifyToken(token){
    try{
        return jwt.verify(token,"Uday");
    }catch(err){
        return null;
    }
}
module.exports={generateToken,verifyToken};