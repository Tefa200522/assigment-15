"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatRepo = void 0;
const DBRepo_1 = require("../DBRepo");
const chatModel_1 = require("../models/chatModel");
class ChatRepo extends DBRepo_1.DBRepo {
    model;
    constructor(model = chatModel_1.chatModel) {
        super(chatModel_1.chatModel);
        this.model = model;
    }
}
exports.ChatRepo = ChatRepo;
