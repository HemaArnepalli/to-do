// import jwt from 'jsonwebtoken'
// const {verify}=jwt
// export function verifyToken(req,res,next){

//     //get token from cookie
//     const encodedToken=req.cookies.token;
//     //if encoded token not found
//     if(encodedToken===undefined){
//         res.status(401).json({message:"unauthorized user"})
//     }else{
//         try{
//             //verify token
//             verify(encodedToken,'abcdef')
//             //forward req to nextr
//             letdecodedToken=
//             next()
//         }catch(err){
//           res.status(401).json({message:"session expired"})
//         }
//     }
// }
import jwt from "jsonwebtoken";
const { verify } = jwt;

export function verifyToken(req, res, next) {
  //get token from cookie
  const encodedToken = req.cookies.token;
  //if encodedtoken not found
  if (encodedToken === undefined) {
    res.status(401).json({ nessage: Unauthorized });
  } else {
    try {
      //verify token
      let decodedToken = verify(encodedToken, "abcdef");
      console.log("decoded token is ",decodedToken);
      req.user=decodedToken;
      //forward req to next
      next();
    } catch (err) {
      res.status(401).json({ nessage: "Session expired" });
    }
  }
}