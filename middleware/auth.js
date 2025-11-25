import { getUser } from "../service/auth.js";

export const verifyUser = (req, res, next) => {
    // Try normal cookie-parser
    let Token = req.cookies?.Token;

    // Manually extract cookie if cookie-parser failed
    if (!Token) {
        const raw = req.headers.cookie || "";
        raw.split(";").forEach(pair => {
            const [name, value] = pair.trim().split("=");
            if (name === "Token") Token = value;
        });
    }

     

    // If still not found → user not logged in
    if (!Token) {
        return next()
    }

    const user = getUser(Token);

    req.user = user;

    next();
};

export const verifyRole = (roles)=>{

   return  function(req,res,next) {
     if(!req.user) return res.redirect("/login")

        console.log(req.user.role,roles)
    if(!roles.includes(req.user.role)) return res.end("unAuthorized")

    return next()
   }
}
