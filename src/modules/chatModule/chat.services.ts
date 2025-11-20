


import { Request,Response } from "express";
import { ChatRepo } from "../../DB/repos/chat.repos";
import { HUserDocument } from "../userModule/user.types";
import { UserRepo } from "../../DB/repos/user.repos";
import { NotFoundException } from "../../utils/errors/types";
import { successHandler } from "../../utils/successHandler";


export class chatService {
    private readonly chatModel = new ChatRepo()
    private readonly userModel = new UserRepo()


    getChat = async(req : Request,res: Response) =>{
        const authUser: HUserDocument = res.locals.user
        const { id } = req.params as { id: string} 
        const friend = await this.userModel.findById({ id })
        if (!friend) {
            throw new NotFoundException('user not found')
        }
        let chat = await this.chatModel.findOne({
            filter: {
                group:{
                    $exists: false
                },
                participants:{
                    $all: [authUser._id, friend._id]
                }
            },
            options:{
                populate:[{
                    path: 'participants',
                    select: 'firstName lastName profileImage'
                }]
            }
        }) 
        if (!chat) {
            chat = await this.chatModel.create({
                doc:{
                    participants: [authUser._id, friend._id],
                    createdBy: authUser._id,
                    message: []
                }
            })
            chat = await chat.populate('participants')
        }
        
        return successHandler({ res, data: chat })       
    }

}