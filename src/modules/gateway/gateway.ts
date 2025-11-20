import  {Server as HttpServer}  from "node:http";
import { Server, Socket } from "socket.io";
import { decodeToken } from "../../meddileware/auth.meddileware";
import { HydratedDocument } from "mongoose";
import { IUser } from "../userModule/user.types";
import { ChatGateway } from "../chatModule/chat.gateway";

export interface AuthSocket extends Socket{
    user? : HydratedDocument<IUser>
}
export const connectedSockets = new Map<string, string[]>()


export const initialize = (httpServer : HttpServer) =>{
    const chatGateway = new ChatGateway()
    const io = new Server(httpServer,{
        cors:{
            origin: "*"
        }
    })


    io.use(async(socket:AuthSocket , next: any) =>{
        try{
            const user = await decodeToken({authorization: socket.handshake.auth.authorization as string})
            socket.user = user
            next()
        }
        catch(err){
            next(new Error("unauthorized"))
        }
        
    })





    io.on('connection' ,(socket:AuthSocket) =>{
        let currentSockets = connectedSockets.get(socket.user?._id.toString() as string) || []
        currentSockets.push(socket.id)
        connectedSockets.set(socket.user?._id.toString() as string, currentSockets)
        
        chatGateway.register(socket)
    })
}