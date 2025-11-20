import { Router } from "express";
import { auth } from "../../meddileware/auth.meddileware";
import { chatService } from "./chat.services";
const router = Router({
    mergeParams: true
})


const chatServices = new chatService()


router.get('/',auth,chatServices.getChat)




export default router