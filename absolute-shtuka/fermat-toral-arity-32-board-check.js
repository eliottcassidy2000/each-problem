// Exact finite replay of the toral arity threshold; Node.js or V8.
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
const dot=(a,b)=>pop(a&b)%2;
let checks=0;
for(let r=1;r<=4;r++){
  const N=1<<r, full=(1<<(N-1))-1;
  const masks=Array.from({length:N},(_,x)=>Array.from({length:N-1},(_,j)=>dot(j+1,x)<<j).reduce((a,b)=>a|b,0));
  // all sets hit by some <=k columns; compress unions by bitmask.
  let U=new Set([0]);const layers=[new Set(U)];
  for(let k=1;k<=r;k++){const V=new Set(U);for(const x of U)for(const z of masks)V.add(x|z);U=V;layers.push(U)}
  const maxima=Array(N).fill(0);
  for(let S=1;S<=full;S++){
    let k=1;while(![...layers[k]].some(x=>(x&S)===S))k++;
    const n=pop(S), bound=Math.floor(Math.log2(n+1));
    if(k>bound)throw Error('arity bound');
    maxima[n]=Math.max(maxima[n],k);checks++;
  }
  for(let n=1;n<N;n++){if(maxima[n]!==Math.floor(Math.log2(n+1)))throw Error('sharpness');checks++}
}
// The 32x32 board is the binary dot-product table, with nonzero row labels.
const r=5,N=32;let ordered=1n;for(let k=0;k<r;k++)ordered*=BigInt(N-(1<<k));
if(ordered!==9999360n)throw Error('basis count');
for(let u=0;u<N;u++)for(let v=0;v<N;v++){
 const inner=Array.from({length:N},(_,x)=>1-2*dot(u^v,x)).reduce((a,b)=>a+b,0);
 if(inner!==(u===v?N:0))throw Error('Walsh orthogonality');checks++;
}
console.log({checks,orderedFiveReads:ordered.toString()});
// Verify G2 character-level classification for ordered pairs in (Z/N)^2.
let g2=0;for(let N=2;N<=9;N++){const L=N*N, neg=a=>((N-Math.floor(a/N))%N)*N+(N-a%N)%N,add=(a,b)=>((Math.floor(a/N)+Math.floor(b/N))%N)*N+(a%N+b%N)%N;const im=a=>Math.min(a,neg(a)), canon=(a,b,c)=>{let q=[a,b,c].sort((x,y)=>x-y).join(','),r=[neg(a),neg(b),neg(c)].sort((x,y)=>x-y).join(',');return q<r?q:r};let dict=new Map();for(let a=0;a<L;a++)for(let b=0;b<L;b++){let c=neg(add(a,b)), key=[im(a),im(b),im(c)].sort((x,y)=>x-y).join(','),v=canon(a,b,c);if(dict.has(key)&&dict.get(key)!==v)throw Error('G2');dict.set(key,v);g2++}}
console.log({g2});