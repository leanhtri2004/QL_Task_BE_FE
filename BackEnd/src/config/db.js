import mongoose from "mongoose";

export const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING );
        console.log("Lieên kết CSDL thành công");
        
    } catch (error) {
        console.error("Lỗi khi kết nối CSDL:",error);
        process.exit(1); 
    }
};
