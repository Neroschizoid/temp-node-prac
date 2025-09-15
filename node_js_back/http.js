const http=require('http');



const server = http.createServer((req,res)=>{//request,response
if(req.url==='/'){
    res.end('Welcome to response');
}
else if(req.url==='/about'){
    res.end('This is the about page');
}
else{
    res.end(`
    <h1>Sorry for not having info</h1>
    <img src="C:\Users\justn\Downloads\nat.jpg"> `
)
}//never use re.end() constantly, use else if or return
})
server.listen(5000);//local server