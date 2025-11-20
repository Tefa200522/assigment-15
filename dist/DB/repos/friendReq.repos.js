"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FriendRequestRepo = void 0;
const DBRepo_1 = require("../DBRepo");
const friendRequestModel_1 = require("../models/friendRequestModel");
class FriendRequestRepo extends DBRepo_1.DBRepo {
    model;
    constructor(model = friendRequestModel_1.friendRequestModel) {
        super(friendRequestModel_1.friendRequestModel);
        this.model = model;
    }
}
exports.FriendRequestRepo = FriendRequestRepo;
