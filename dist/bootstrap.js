"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("./modules/routes"));
const connectDB_1 = require("./DB/config/connectDB");
const cors_1 = __importDefault(require("cors"));
const gateway_1 = require("./modules/gateway/gateway");
const app = (0, express_1.default)();
const bootstrap = async () => {
    const port = process.env.PORT || 5000;
    app.use((0, cors_1.default)());
    app.use(express_1.default.json());
    app.use('/api/v1', routes_1.default);
    await (0, connectDB_1.DBconnection)();
    app.use((err, req, res, next) => {
        res.status(err.statusCode || 500).json({
            msg: err.message,
            stack: err.stack,
            status: err.statusCode || 500
        });
    });
    //     const userRepo = new UserRepo()
    //     const testHook = async () =>{
    //     const user = await userRepo.find({
    //         filter:{
    //             _id :'691714145ec4cf84bc222fbc'
    //         }
    //     })
    //     console.log({user});
    //     if (!user) {
    //         return
    //     }
    //     // user.email = `${Date.now()}_test@gmail.com`,
    //     // user.password = `123456`
    //     // await user.save()
    //     // await user.updateOne({
    //     //     email : `${Date.now()}_test@gmail.com`
    //     // })
    //     console.log("save successfully");
    // }
    // testHook()
    const Server = app.listen(port, () => {
        console.log(`server running on port ${port}`);
    });
    (0, gateway_1.initialize)(Server);
};
exports.default = bootstrap;
