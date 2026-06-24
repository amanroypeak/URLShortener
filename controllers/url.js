const shortid = require("shortid");
const URL  = require('../models/url');

async function handleGenerateNewShortURL(req,res){
    const body = req.body;
    if(!body.url) return res.status(400).json({error:"url is required"})
    const shortID = shortid.generate();
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitedHistory:[]
    });

    return res.json({id: shortID})

}

 async function handleVisitHistory(req, res) {
    const shortId = req.params.shortId;

    console.log("Route hit:", shortId); // debug

    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                },
            },
        },
        { new: true }
    );

    if (!entry) {
        return res.send("URL not found");
    }

    res.redirect(entry.redirectURL);
 };

module.exports = {
    handleGenerateNewShortURL,
    handleVisitHistory,
}