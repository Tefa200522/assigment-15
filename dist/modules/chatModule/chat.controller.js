"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_meddileware_1 = require("../../meddileware/auth.meddileware");
const chat_services_1 = require("./chat.services");
const router = (0, express_1.Router)({
    mergeParams: true
});
const chatServices = new chat_services_1.chatService();
router.get('/', auth_meddileware_1.auth, chatServices.getChat);
exports.default = router;
