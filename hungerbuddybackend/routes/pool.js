const mysql= require("mysql")
const pool = mysql.createConnection({
    host:"localhost",
    user: "root",
    password: "12345",
    database:"hungersbuddy",
    multipleStatements:true,
    connectionlimit : 100

})
module.exports= pool