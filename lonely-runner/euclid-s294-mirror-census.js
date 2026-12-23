// Exact S294 reflected-board inverse census, no dependencies.
function rot(x,H,k){let mask=(1<<H)-1;return ((x<<k)|(x>>>(H-k)))&mask}
function reflect(x,H){let y=0;for(let j=0;j<H;j++)if((x>>j)&1)y|=1<<(H-1-j);return y}
function can(x,H){let a=x,r=reflect(x,H);for(let k=1;k<H;k++)a=Math.min(a,rot(x,H,k),rot(r,H,k));return Math.min(a,r)}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
let out=[],literal=0,parityChecks=0;
for(let H=2;H<=26;H++){let seen=new Set(),M=new Map();for(let h=0;h<1<<Math.ceil(H/2);h++){let x=0;for(let j=0;j<Math.ceil(H/2);j++)if(h>>j&1)x|=(1<<j)|(1<<(H-1-j));literal++;let C=Array.from({length:H},(_,j)=>pop(x&rot(x,H,j)));if(H%2){for(let j=0;j<H;j++){if((C[(2*j+1)%H]&1)!==((x>>j)&1))throw Error("parity odd");parityChecks++}}else{for(let j=0;j<H/2;j++){if((C[2*j+1]&1)!==(((x>>j)^(x>>(j+H/2)))&1))throw Error("parity even");parityChecks++}}let a=can(x,H);if(seen.has(a))continue;seen.add(a);let s=C.slice(0,Math.floor(H/2)+1).join(","),p=M.get(s)||[];p.push(x);M.set(s,p)}let coll=[...M.values()].filter(x=>x.length>1);out.push({H,classes:seen.size,collisionFibers:coll.length,max:Math.max(...[...M.values()].map(a=>a.length)),first:coll[0]})}
console.log(JSON.stringify({literal,parityChecks,out},null,2));