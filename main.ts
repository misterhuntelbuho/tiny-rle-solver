f=require('fs');a=f.readdirSync(i='/input/')[0];
f.writeFileSync('/output/'+a.slice(0,-2)+'out',(f.readFileSync(i+a)+'').replace(/.*\n/,'').replace(/([A-Z])\1*/g,m=>m.length+m[0]))