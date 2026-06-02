const db =require('../config/db');

exports.insertUrl=(data,callback)=>{

  const query = "INSERT INTO urls (original_url, short_code) VALUES (?, ?)";
  db.query(query,[data.url,data.shortCode],(err,result)=>{

    if(err) return callback(err,null);
    callback(null,result);
  })

}
exports.selectUrlBySortCode = (shortCode,callback)=>{

    const query = "SELECT * FROM urls WHERE short_code=?";
    db.query(query,[shortCode],(err,result)=>{

    if(err) return callback(err,null);
    callback(null,result);


    })
}
exports.updateClick=(id, callback)=>{

const query ="update urls set clicks = clicks+1 where id=?";

db.query(query,[id],(err,result)=>{
      if(err) return callback(err,null);
      callback(null,result);

})
}