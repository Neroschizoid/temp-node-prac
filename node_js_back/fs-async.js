const {readFile,writeFile}=require('fs');
/*readFile is an asynchronous method meaning once its called 
the system moves on and when it finishes task it calls the system
using promises and callback
*/
console.log("Start");
readFile('./content/first.txt','utf-8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    const first=result;
    readFile('./content/result.txt','utf-8',(err,result)=>{
        if(err){
            console.log(err);
            return;
        }
        const second=result;
        writeFile('./content/third.txt',`hello This is newn append ${first}`,{flag:'a'},(err,result)=>{
            if(err){
                console.log(err);
            }
            console.log(first,second,);
            readFile('./content/third.txt','utf-8',(err,result)=>{
                if(err){
            console.log(err);
            return;
        }
       console.log('done');
            })
          
        })
    })
})
setTimeout(()=>{
    console.log('next')
},1000);

//without timeout the done will be printed at last