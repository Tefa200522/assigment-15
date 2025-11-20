import { Type } from "@aws-sdk/client-s3";
import { HydratedDocument } from "mongoose";
import { model, Schema, Types } from "mongoose";



export interface IMessage{
    createdBy : Types.ObjectId,
    content: string,
    createdAt : Date,
    updateAt : Date
}


const messageSchema = new Schema<IMessage>({
    createdBy :{
        type :Schema.Types.ObjectId,
        required :true,
        ref :"users"
    },
    content :{
        type :String,
        required :true
    }
},{
    timestamps: true
})





export interface IChat{
    //ovo
    participants: Types.ObjectId[],
    message: IMessage[]

    //ovm
    group? :string,
    groupImage? :string,
    roomId : string
    createdBy : Types.ObjectId,
    createdAt : Date,
    updatedAt : Date 
}


const chatSchema = new Schema<IChat>({
    participants :{
        type: [Schema.Types.ObjectId],
        required: true,
        ref: "users"
    },
    message:{
        type: [messageSchema],
        required: true
    },
    group:{
        type: String
    },
    groupImage:{
        type: String
    },
    roomId:{
        type:String,
    },
    createdBy:{
        type: Schema.Types.ObjectId,
        require: true,
        ref: "users"
    }
},{
    timestamps:true
})

export type HChatDocumment = HydratedDocument<IChat>
export const chatModel = model<IChat>('chat',chatSchema)