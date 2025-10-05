const mysql = require("mysql2");
const connection = mysql.createConnection({
  host : "localhost",
  user : "root",
  password : "1234",
  database : "school"
});

connection.connect((e)=>{
  if(e)
  {
    console.log(e)
    return;
  }
  console.log(`Connnection Success...`)
})

module.exports = connection
