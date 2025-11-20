"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatService = void 0;
const chat_repos_1 = require("../../DB/repos/chat.repos");
const user_repos_1 = require("../../DB/repos/user.repos");
const types_1 = require("../../utils/errors/types");
const successHandler_1 = require("../../utils/successHandler");
class chatService {
    chatModel = new chat_repos_1.ChatRepo();
    userModel = new user_repos_1.UserRepo();
    getChat = async (req, res) => {
        const authUser = res.locals.user;
        const { id } = req.params;
        const friend = await this.userModel.findById({ id });
        if (!friend) {
            throw new types_1.NotFoundException('user not found');
        }
        let chat = await this.chatModel.findOne({
            filter: {
                group: {
                    $exists: false
                },
                participants: {
                    $all: [authUser._id, friend._id]
                }
            },
            options: {
                populate: [{
                        path: 'participants',
                        select: 'firstName lastName profileImage'
                    }]
            }
        });
        if (!chat) {
            chat = await this.chatModel.create({
                doc: {
                    participants: [authUser._id, friend._id],
                    createdBy: authUser._id,
                    message: []
                }
            });
            chat = await chat.populate('participants');
        }
        return (0, successHandler_1.successHandler)({ res, data: chat });
    };
}
exports.chatService = chatService;
