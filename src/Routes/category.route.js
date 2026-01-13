const express=require('express');
const router=express.Router();
const {getAll,CreateCategory,SingleCategory,UpdateCategory,DeleteCategory}=require('../controlor/category.controller')
const authMiddleware=require('../middleware/authmiddleware')
const role=require('../middleware/checkacesse')

router.get('/',authMiddleware,getAll);
router.get('/:id',authMiddleware,SingleCategory);
router.post('/create',authMiddleware,role('user','admin'),CreateCategory);
router.patch('/:id',authMiddleware,role('user','admin'),UpdateCategory);
router.delete('/:id',authMiddleware,role('user','admin'),DeleteCategory);


module.exports=router