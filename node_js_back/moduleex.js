const names = require('./name')
const fun = require('./func')
const data = require('./altexp')


require('./problem')
for(let key in names){
    fun.sayhi(key);
}

//Os Module
const os = require('os')

const user = os.userInfo()


console.log(user)
console.log(os.uptime())
const currentOS = {
    name: os.type(),
    release: os.release(),
    tm: os.totalmem(),
    fm: os.freemem()
}
console.log(currentOS);

