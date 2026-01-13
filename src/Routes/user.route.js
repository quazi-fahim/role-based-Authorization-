const express=require('express');
const router=express.Router();
const {getUser, deleteUser}=require('../controlor/user.controller');
const authMiddleware=require('../middleware/authmiddleware')
const role=require('../middleware/checkacesse')

router.get('/:id',authMiddleware,role('admin'),getUser);
router.delete('/:id',authMiddleware,role('admin','user'),deleteUser)

module.exports=router