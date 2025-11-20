"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatSocketService = void 0;
const chat_repos_1 = require("../../DB/repos/chat.repos");
const user_repos_1 = require("../../DB/repos/user.repos");
const gateway_1 = require("../gateway/gateway");
class ChatSocketService {
    chatModel = new chat_repos_1.ChatRepo();
    userModel = new user_repos_1.UserRepo();
    sendMessage = async (socket, data) => {
        const createdBy = socket.user?._id;
        const { content, sendTo } = data;
        const to = await this.userModel.findById({ id: sendTo });
        if (!to) {
            throw new Error('user not found');
        }
        const chat = await this.chatModel.findOne({
            filter: {
                group: {
                    $exists: false
                },
                participants: {
                    $all: [createdBy, to._id]
                }
            }
        });
        if (!chat) {
            throw new Error('chat not found');
        }
        await chat.updateOne({
            $push: {
                messages: {
                    content,
                    createdBy
                }
            }
        });
        socket.emit('successMessage', content);
        socket.to(gateway_1.connectedSockets.get(to._id.toString()) || []).emit('newMessage', { content, from: { _id: createdBy } });
    };
}
exports.ChatSocketService = ChatSocketService;
