import Router from "express"
import { HandleCreateShortUrl , HandleGetRequest ,HandleAnalyticsRequest } from "../controllers/url.js";

const router = Router();

router.post("/" , HandleCreateShortUrl)

router.get("/:Id" , HandleGetRequest)

router.get("/analytics/:Id",HandleAnalyticsRequest)


export default router;