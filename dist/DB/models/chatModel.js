"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatModel = void 0;
const mongoose_1 = require("mongoose");
const messageSchema = new mongoose_1.Schema({
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: "users"
    },
    content: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});
const chatSchema = new mongoose_1.Schema({
    participants: {
        type: [mongoose_1.Schema.Types.ObjectId],
        required: true,
        ref: "users"
    },
    message: {
        type: [messageSchema],
        required: true
    },
    group: {
        type: String
    },
    groupImage: {
        type: String
    },
    roomId: {
        type: String,
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        require: true,
        ref: "users"
    }
}, {
    timestamps: true
});
exports.chatModel = (0, mongoose_1.model)('chat', chatSchema);
