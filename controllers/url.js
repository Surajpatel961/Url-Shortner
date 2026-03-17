import Url from "../models/url.js";
import shortid from "shortid";

export async function HandleCreateShortUrl(req,res) {
    const shortId = shortid(8);
    const body = req.body;
    if(!body.url) res.status(400).json({error:"url is required" })

    await Url.create({
        ShortUrl:shortId,
        redirectUrl:body.url,
        visitHistory:[],
    })
    return res.json({id:shortId});
}

export async function HandleGetRequest(req , res){
    const shortId = await req.params.Id

    const entry = await Url.findOneAndUpdate({
         ShortUrl: shortId
       },{  
        $push:{visitHistory:{
                     timestamp:Date.now()
                    },
             }
        } 
     
    )
    res.redirect(entry.redirectUrl) 
   } 

export async function HandleAnalyticsRequest(req,res){
    const shortId = req.params.Id
    const result = await Url.findOne({ShortUrl: shortId})
    return res.json({
        totalClicks:result.visitHistory.length,
        Analytics:result.visitHistory
    })   
     
}


