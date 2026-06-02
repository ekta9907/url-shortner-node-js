const db = require("../config/db");
const { generateShortCode } = require("../services/shortenerService");
const urlModel = require('../models/urlModels');

// CREATE SHORT URL
exports.createShortUrl = (req, res) => {
  const { url } = req.body;

  const shortCode = generateShortCode();

    const data = {
    url,
    shortCode
    }
  urlModel.insertUrl(data,(err,result)=>{
    if (err) return res.status(500).send(err);
    const PORT = process.env.PORT;
    res.json({
      shortUrl: `http://localhost:${PORT}/${shortCode}`
    });

  })
  
};

// REDIRECT
exports.redirectUrl = (req, res) => {
  const { code } = req.params;

  urlModel.selectUrlBySortCode(code,(err,result)=>{
    if (err) return res.status(500).send(err);

    if (result.length === 0) {
      return res.status(404).send("URL not found");
    }
 
  

    const url = result[0];
    const id =url.id;
    // increment clicks
    urlModel0.updateClick(id,(err,result)=>{
    if (err) return res.status(500).send(err);

    })

    res.redirect(url.original_url);
   })
};