import express, {  type NextFunction, type Response, type Request} from "express";
import router from "./modules/routes";
import { IError } from "./utils/errors/types";
import { DBconnection } from "./DB/config/connectDB";
import { SendEmail } from "./utils/email/sendEmail";
import { UserRepo } from "./DB/repos/user.repos";
import { UserModel } from "./DB/models/userModel";
import cors from "cors";
import { initialize } from "./modules/gateway/gateway";
const app = express()



const bootstrap = async ()=>{
    const port = process.env.PORT || 5000
    app.use(cors())
    app.use(express.json())
    app.use('/api/v1',router)
    await DBconnection()

    app.use((err:IError, req:Request, res:Response, next:NextFunction) =>{
        res.status(err.statusCode || 500).json({
            msg:err.message,
            stack: err.stack,
            status: err.statusCode || 500
        })
    })




//     const userRepo = new UserRepo()

//     const testHook = async () =>{
//     const user = await userRepo.find({
//         filter:{
//             _id :'691714145ec4cf84bc222fbc'
//         }
//     })
//     console.log({user});
    
//     if (!user) {
//         return
//     }
//     // user.email = `${Date.now()}_test@gmail.com`,
//     // user.password = `123456`
//     // await user.save()

//     // await user.updateOne({
//     //     email : `${Date.now()}_test@gmail.com`
//     // })


    
//     console.log("save successfully");
// }

// testHook()

    const Server = app.listen(port,()=>{
        console.log(`server running on port ${port}`);
        
    })

    initialize(Server)
}


export default bootstrap
