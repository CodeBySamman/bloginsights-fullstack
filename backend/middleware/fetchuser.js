import jwt from 'jsonwebtoken';

import dotenv from 'dotenv'
dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET

const fetchuser = (req,res,next)=>{
const token = req.header("auth-token")

if(!token){
    return res.status(401).json({error: "Please authenticate using a valid token"})
}

  try {
    const data = jwt.verify(token, JWT_SECRET);
    req.user = data.user
    next();

  } catch (error) {
    console.error(error.message);
     res.status(401).json({error: "Please authenticate using a valid token"})
  }
};
 export default fetchuser