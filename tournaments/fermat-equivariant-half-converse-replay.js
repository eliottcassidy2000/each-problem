const assert=require('node:assert/strict');
for(let s=1;s<=5;s++){const m=2**(s-1),n=2*m,seen=new Set();let orbits=0;for(let a=0;a<2**m;a++){if(seen.has(a))continue;let x=a,L=0;do{assert(!seen.has(x));seen.add(x);x=((x<<1)&((1<<m)-1))|(((x>>(m-1))&1)^1);L++}while(x!==a);assert.equal(L,n);orbits++}assert.equal(orbits,2**(m-s));console.log(s,seen.size,orbits)}
