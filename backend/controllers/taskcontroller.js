const jwt=require('jsonwebtoken')
const Tasks=require('../models/Task')
exports.createtask=async(req,res)=>{
    try{
    const {title,description,status}=req.body;
    const newTask=await Tasks.create({
        title,
        description,
        status,
        userid:req.user.userid
    })
    res.status(201).json({message:"Task created",task:newTask})
    }catch(err){
        res.status(500).json({message:err})
    } 
}
exports.gettask=async(req,res)=>{
    try{
        const tasks=await Tasks.find({userid:req.user.userid})
        if(tasks){
            res.status(201).json({message:"tasks retrieved success",task:tasks})
        }
    }catch(err){
        res.status(500).json({message:err.message})
    }
}
exports.UpdateTaskById=async(req,res)=>{
    try{
    const updatedtask=await Tasks.findOneAndUpdate(
         { _id: req.params.id, userid: req.user.userid },
            {
                title: req.body.title,
                description: req.body.description,
                status: req.body.status
            },
            { new: true }
    )
    if(!updatedtask){
        return res.status(404).json({message:"task was not found"});
    }
    res.status(200).json({message:"task was updated", task: updatedtask});
    }catch(err){
        res.status(500).json({message:err.message})
    }
}
exports.updateTaskbyidpatch =async(req,res)=>{
    try {
        const updatedbypatch = await Tasks.findOneAndUpdate(
            { _id: req.params.id, userid: req.user.userid },
            req.body,
            { new: true }
        );
        if (!updatedbypatch) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task updated successfully by patch", task: updatedbypatch });
    } catch (err) {
        return res.status(500).json({ message: "Internal server error in updating task by patch" });
    }
}
exports.DeleteTask = async(req,res)=>{
    try {
        const deltask = await Tasks.findOneAndDelete(
            { _id: req.params.id, userid: req.user.userid }
        )
        if(!deltask){
            return res.status(404).json({ message: "Task not found" })
        }
        res.status(200).json({ message: "task deleted successfully", task: deltask })
    } catch (err) {
        return res.status(500).json({ message: "Internal server error in deleting task" })
    }
}