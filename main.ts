const fs = require('fs'),f=fs.readdirSync('/input')[0];
fs.writeFileSync('/output/'+f.replace(/in$/,'out'),fs.readFileSync('/input/'+f,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]));
