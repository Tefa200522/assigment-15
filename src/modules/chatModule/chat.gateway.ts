import { AuthSocket } from "../gateway/gateway";


export class ChatGateway {
    register = (socket: AuthSocket) => {
        socket.on('sendMessage', (data: any) => {
            console.log({data});
        })
    }
}