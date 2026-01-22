const express=require('express')
const router=express.Router()
const {createtask,gettask,UpdateTaskById,updateTaskbyidpatch,DeleteTask}=require('../controllers/taskcontroller')
const {protect}=require('../middleware/authmiddleware')
router.post('/createtask',protect,createtask)
router.get('/gettask',protect,gettask)
router.put("/update/:id",protect,UpdateTaskById);
router.patch("/updatepatch/:id",protect,updateTaskbyidpatch);
router.delete("/del/:id",protect,DeleteTask);

module.exports= router