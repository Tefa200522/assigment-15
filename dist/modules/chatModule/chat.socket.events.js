"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatEvents = void 0;
const chat_socket_service_1 = require("./chat.socket.service");
class ChatEvents {
    chatSocketService = new chat_socket_service_1.ChatSocketService();
    sendMessage = async (socket) => {
        socket.on('sendMessage', (data) => {
            this.chatSocketService.sendMessage(socket, data);
        });
    };
}
exports.ChatEvents = ChatEvents;
