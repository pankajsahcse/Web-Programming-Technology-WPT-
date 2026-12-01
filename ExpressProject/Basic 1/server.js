const express = require('express');
const app = express();

app.get('/',(req,resp) =>{
   
    resp.send('This is Home page')
})

app.get('/about',(req,resp) =>{
    resp.send('This is about Page');
    
})

app.get('/contact',(req,resp) =>{
    resp.send('This is contact Page');   
})

app.listen(3131,()=>{
    console.log('Server is running on the port no : 3131');
    
})