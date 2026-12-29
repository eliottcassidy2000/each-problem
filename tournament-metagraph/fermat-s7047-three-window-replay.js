// Direct union-find audit of the strip cycle defect.
const gcd=(a,b)=>b?gcd(b,a%b):a;
function defect(L,u,v){let n=L+u+v,par=Array.from({length:n},(_,i)=>i),find=x=>par[x]===x?x:par[x]=find(par[x]);let d=0;for(let a of [0,u,u+v])for(let j=0;j<Math.floor(L/2);j++){let x=find(a+j),y=find(a+L-1-j);if(x===y)d++;else par[x]=y}return d}
let checked=0;for(let L=2;L<=80;L++)for(let u=1;u<=L+1;u++)for(let v=1;v<=L+1;v++){let d=defect(L,u,v),q=Math.max(0,Math.floor(L/2)-u-v+gcd(u,v));if(d!==q)throw Error(JSON.stringify({L,u,v,d,q}));checked++}
console.log(checked,"strip comparisons passed");
