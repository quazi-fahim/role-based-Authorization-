const express=require("express")
const{Signup,login,logout, RefreshTkn}=require('../controlor/authcontroller')
const router=express.Router()

router.post('/signup',Signup)
router.post('/login',login)
router.post('/logout',logout)
router.post('/token',RefreshTkn)
module.exports =router