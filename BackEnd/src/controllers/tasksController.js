import Task from "../models/Task.js";

export const getAllTaks= async (req, res)=>{
        const {filter="today"} = req.query;
        const now = new Date();
        let startDate;

        switch(filter){
            case "today":{
                startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                break;
            }
            case "week":{
                // Lấy ngày hiện tại (nhưng set giờ về 00:00:00)
                const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                const dayOfWeek = today.getDay(); // 0=CN, 1=T2, ..., 6=T7
                
                // Lùi ngày về Thứ Hai (diff = 0 nếu là T2, 1 nếu là T3, ... 6 nếu là CN)
                const diff = (dayOfWeek === 0) ? 6 : (dayOfWeek - 1);
                
                today.setDate(today.getDate() - diff);
                startDate = today;
                break;
            }
            case "month":{
                startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                break;
            }
            case "all":
                default:{
                    startDate =null;
                }
        }

        const query = startDate ? {createdAt: {$gte: startDate}} :{};



    try {
    //    const tasks = await Task.find().sort({createdAt: -1});

       const result = await Task.aggregate([
            {$match:query} ,

        {
            $facet:{
                tasks:[{$sort:{createdAt:-1}}],
                activeCount:[{$match:{status:"active" }}, {$count:"count"}],
                completeCount :[{$match:{status:"complete" }}, {$count:"count"}],

            },
        },
       ]);


       const tasks = result[0].tasks;
       const activeCount = result[0].activeCount[0]?.count || 0;
       const completeCount = result[0].completeCount[0]?.count || 0;
    //    const activeCount = await Task.countDocuments({status:"active"});
    //    const completeCount = await Task.countDocuments({status:"complete"}); 
        res.status(200).json({tasks, activeCount, completeCount});
    } catch (error) {
        console.error("Lỗi khi gọi getAllTaks:",error);
        res.status(500).json({message:"Lỗi server"});
    }
};

export const createTask= async(req, res)=>{
    try {
        const {title} =req.body;

        const task = new Task({ title })
        const newTask= await task.save();
        res.status(201).json(newTask);

    } catch (error) {
       console.error("Lỗi khi gọi createTask:",error);
        res.status(500).json({message:"Lỗi server"});
    }
}

export const updateTask=async(req, res)=>{
    try {
        const {title,status,completedAt} = req.body;

        const updateTask = await Task.findByIdAndUpdate(
            req.params.id,
            {
                title,
                status,
                completedAt,
            },
            {
                new: true,
            }

        );
        if(!updateTask){
            return res.status(404).json({message:"Không tìm thấy / Không tồn tại"});
        }

        res.status(200).json(updateTask);

    } catch (error) {
        console.error("Lỗi khi gọi updateTask:",error);
        res.status(500).json({message:"Lỗi server"});
    }
}

export const deleteTask= async (req, res)=>{
    try {
        const deleteTask = await Task.findByIdAndDelete(req.params.id);

        if(!deleteTask){
            return res.status(404).json({message:"Không tìm thấy / Không tồn tại"});

        }
        res.status(200).json(deleteTask);
    } catch (error) {
        console.error("Lỗi khi gọi deleteTask:",error);
        res.status(500).json({message:"Lỗi server"});
    }
   
}