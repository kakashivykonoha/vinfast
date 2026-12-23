const mysql = require("mysql2"); 
require('dotenv').config()
const username=process.env.usernamesql
const passmysql=process.env.PasswordMySQL
 const namedatabase=process.env.databasenamesql
 const hostsql=process.env.hostsql
  const port=process.env.Portmysql
 var connection=mysql.createConnection({
    host:hostsql,
    user:username,
    password:passmysql,
    database:namedatabase,
    port:port
})
connection.connect((err) => {
    if (err) {
    console.log(err)
    }
else{
    console.log("Kết nối MySQL thành công");
}});
module.exports = connection;