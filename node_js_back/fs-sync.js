const {readFileSync, writeFileSync} = require('fs');
console.log('start');
const first = readFileSync('./content/first.txt','utf-8');
const second = readFileSync('./content/second.txt','utf-8');
const result=readFileSync('./content/result.txt','utf-8');
/*readFileSync is a synchronous function the program
completely stops here or system stops here
*/


writeFileSync('./content/result.txt',
    `\nhello this is file written from ${first} and ${second}`,{flag: 'a'} //Flag is used to make sure the node doesn't overwrite the result and only appends
);
console.log(result);
console.log('end task');
console.log('next task');