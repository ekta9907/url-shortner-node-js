const mysql = require('mysql2');
const db = mysql.createConnection({

    host : process.env.DB_HOST,
    user : process.env.DB_USER,
    password :'',
    database : process.env.DB_NAME,
    //debug: true

});
db.on('enqueue', (sequence) => {
  console.log('Last Query:', sequence.sql);
});
db.connect((error)=>{
    if(error){
        console.error('Database connection failed:',error);
        return;

    }
console.log('Database connected');
console.log(process.pid);
});

module.exports=db;