 const express = require('express');
 const server = express(); // extuct function banya 
 const mongoose = require('mongoose');
//  const { newdatacreate } = require('./src/controller/backend/defult.controller');
 
 const cors = require('cors');
 const bodyParser = require('body-parser');
 server.use(cors());
 server.use(bodyParser.json());


 server.use(express.json()); // middleware
 server.use(express.urlencoded({extended:true})); // middleware


 server.get('/', (request, response)=>{

    response.send('Hello World r');
 })


 // website routes



 // backend routes 
// server.post('/category/create', newdatacreate);

require('./src/routes/backend/defult.routes')(server);



 // application routes




 server.listen(5003, () =>{
mongoose.connect('mongodb://127.0.0.1:27017/ravionlinemongoose')
  .then(() => console.log('Connected!'));
 })