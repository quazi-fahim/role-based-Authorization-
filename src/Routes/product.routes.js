const express=require('express');
const { getproduct, getSingle, createProduct, Delete,update } = require('../controlor/product.controller');
const router=express.Router();
const authMiddleware=require('../middleware/authmiddleware')
const role=require('../middleware/checkacesse')


router.get('/',getproduct)
router.get('/:id',authMiddleware,getSingle)
router.post('/create',authMiddleware,role('user','admin'),createProduct)
router.patch('/:id',authMiddleware,role('user','admin'),update)
router.delete('/:id',authMiddleware,role('user','admin'),Delete)


module.exports=router