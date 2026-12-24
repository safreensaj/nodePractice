const express=require ("express");
const app=express();
app.get('/products',(req,res)=>{
    res.json({
        item:"Brownies",
        pieces:16
    })
});
app.get('/welcome',(req,res)=>{
    res.send("<h1>Welcome</h1>")
})
app.get('/contacts',(req,res)=>{
    res.send("Helloooo")
})
app.use((req,res)=>{
    res.status(404).send("Not Found")
})
app.listen(3000,()=>{
    console.log("Server Running")
})