import jwt from "jsonwebtoken"
const key = "testkey"


export const setUser = (user) =>{
    if(!user) return null
    return jwt.sign({
        _id:user._id,
        name:user.name,
        email:user.email,
        role:user.role
    },key)
}


export const getUser = (id) =>{
   return jwt.verify(id,key)
}