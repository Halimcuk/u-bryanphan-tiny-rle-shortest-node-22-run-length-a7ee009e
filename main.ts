a=require('fs'),d='/input/'+a.readdirSync('/input'),
a.writeFileSync(d.replace(/in/g,'out'),(a.readFileSync(d)+'').replace(/([A-Z])\1*|.+\n/g,(m,c)=>m.length+c||''))