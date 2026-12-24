const express=require('express');
const app=express();
app.get('/',(req,res)=>{
    res.send("Home Page");
});
app.get('/about',(req,res)=>{
    res.send("About Page");
});
app.get('/contact',(req,res)=>{
    res.send("Contact Page");
});
app.use((req,res)=>{
    res.status(404).send("Not Found")
})
app.listen(3000,()=>{
    console.log("Server running");
})