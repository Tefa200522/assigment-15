import { model, Schema, Types } from "mongoose";





export interface IFriendRequest {
    from : Types.ObjectId,
    to : Types.ObjectId,
    acceptedAt : Date,
    createdAt : Date,
    updatedAt : Date
}


const friendRequestSchema = new Schema <IFriendRequest>({
    from :{
        type : Schema.Types.ObjectId,
        required: true,
        ref : "user"
    },
    to:{
        type : Schema.Types.ObjectId,
        required: true,
        ref : "user"
    },
    acceptedAt:{
        type:Date
    }
},{
    timestamps: true
})


export const  friendRequestModel = model<IFriendRequest>('friendRequest', friendRequestSchema)