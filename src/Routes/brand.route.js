const express=require('express');
const router=express.Router();
const{GetAllBrand,CreateBrand,GetSingleBrand,UpdateBrand,DeleteBrand}=require('../controlor/brand.controller')
const authMiddleware=require('../middleware/authmiddleware')
const role=require('../middleware/checkacesse')

router.get('/',authMiddleware,GetAllBrand);
router.post('/create',authMiddleware,role('admin'),CreateBrand);
router.get('/:id',authMiddleware,GetSingleBrand);
router.patch('/:id',authMiddleware,role('user','admin'),UpdateBrand);
router.delete('/:id',authMiddleware,role('user','admin'),DeleteBrand);
module.exports=router
