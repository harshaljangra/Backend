const { faker } = require('@faker-js/faker');  // faker pacakage
const mysql = require('mysql2');   // connecting sql

const connection =  mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'TESTAPP',
    password: '161103'
  });

  let q="INSERT INTO user(id,username,email,password) VALUES(?,?,?,?)";
  let user= ["123","123_newuser","abcd@gmail.com","abc"];
  try{
    connection.query(q,user,(err,result)=>{
        if(err) throw err;
        console.log(result);
      });
  } catch(err){
    console.log(err);
  }

 connection.end();

let getRandomUser= ()=> {
    return {
      id: faker.string.uuid(),
      username: faker.internet.username(), // before version 9.1.0, use userName()
      email: faker.internet.email(),
      password: faker.internet.password(),
    };
  }

 

   