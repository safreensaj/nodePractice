const http=require ("http");
const server=http.createServer((req,res)=>{
    if(req.url==="/api/data" && req.method==="GET"){
        res.writeHead(200,{
            'Content-Type':'application/json',
            'access-control-allow-origin':'*'
        })
        res.end(JSON.stringify({
            message:"Hello welcome to Nodejs"
        }))

        }else{
            res.writeHead(404);
            res.end("Not Found");
        }

})
server.listen(3000,()=>{
            console.log("Server running on port 3000")
        })