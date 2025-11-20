"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initialize = exports.connectedSockets = void 0;
const socket_io_1 = require("socket.io");
const auth_meddileware_1 = require("../../meddileware/auth.meddileware");
const chat_gateway_1 = require("../chatModule/chat.gateway");
exports.connectedSockets = new Map();
const initialize = (httpServer) => {
    const chatGateway = new chat_gateway_1.ChatGateway();
    const io = new socket_io_1.Server(httpServer, {
        cors: {
            origin: "*"
        }
    });
    io.use(async (socket, next) => {
        try {
            const user = await (0, auth_meddileware_1.decodeToken)({ authorization: socket.handshake.auth.authorization });
            socket.user = user;
            next();
        }
        catch (err) {
            next(new Error("unauthorized"));
        }
    });
    io.on('connection', (socket) => {
        let currentSockets = exports.connectedSockets.get(socket.user?._id.toString()) || [];
        currentSockets.push(socket.id);
        exports.connectedSockets.set(socket.user?._id.toString(), currentSockets);
        chatGateway.register(socket);
    });
};
exports.initialize = initialize;
