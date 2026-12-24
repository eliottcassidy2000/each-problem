// S305 exact cap-three arithmetic replay (Node.js). Run with ample heap, e.g.
// node --max-old-space-size=4096 cauchy-s305-cap-three-verify.js
'use strict';
const assert = require('node:assert/strict');
const N=64, p2=Array.from({length:N},(_,i)=>2n**BigInt(i)),
      p3=Array.from({length:N},(_,i)=>3n**BigInt(i)), order=[];
for(let A=0;A<N;A++) for(let j=0;j<N;j++) order.push(A*N+j);
order.sort((x,y)=>{
  const a=x>>6,b=x&63,c=y>>6,d=y&63,z=p2[a]*p3[d]-p2[c]*p3[b];
  return z<0n?-1:z>0n?1:0;
});
const rank=new Int16Array(N*N);order.forEach((x,i)=>rank[x]=i);
const P=Array.from({length:N},(_,i)=>2**i);
const cache=Array.from({length:45},(_,i)=>i<=22?new Uint16Array(i?2**(i-1):1):new Map());
let states=0;
function best(x,k){
  if(k<=1)return 0;
  const m=cache[k],key=(x-1)/2,old=k<=22?m[key]:m.get(key);
  if(old)return old-1;
  let ans=0;
  for(const s of [-1,1]){
    let y=3*x+s,a=0;if(!y)continue;
    while(y%2===0&&a<=3){y/=2;a++}
    if(a>3||a>=k)continue;
    const r=best(y%P[k-a],k-a),v=r+a*N+1;
    if(rank[v]>rank[ans])ans=v;
  }
  if(k<=22)m[key]=ans+1;else m.set(key,ans+1);
  states++;return ans;
}
let cur=[1],solved=0,mass=0n,maxLen=0;
for(let k=1;k<=44;k++){
  const next=[];
  for(const x of cur){
    const q=best(x,k);
    if(q){
      const A=q>>6,j=q&63;
      assert(A<k&&p2[A]>p3[j]);solved++;
      mass+=1n<<BigInt(44-k);maxLen=Math.max(maxLen,j);
    }else next.push(x,x+P[k]);
  }
  console.log(k,cur.length,next.length,solved,states);cur=next;
}
assert.equal(solved,105694);assert.equal(states,18673110);assert.equal(maxLen,27);
assert.equal(mass,8796093007106n);assert.equal(cur.length,30204);
assert.equal((1n<<43n)-mass,15102n);
// Release large memo banks before the independent lower certificate.
for(let k=0;k<cache.length;k++)cache[k]=null;
let num=0n,den=1n;
for(let j=1;j<=27;j++){
  const d=(1n<<BigInt(p3[j].toString(2).length))-p3[j],b=BigInt(j)*p3[j-1];
  if(b*den>num*d){num=b;den=d}
}
assert.equal(num,731794257n);assert.equal(den,5077565n);assert(num<145n*den);
const abs=x=>x<0n?-x:x;
function gcd(a,b){while(b)[a,b]=[b,a%b];return abs(a)}
let Q=new Map([['14635/6561',[14635n,6561n,0]]]),sum=0;
for(let j=1;j<=57;j++){
  const next=new Map(),p=3n**BigInt(j);
  for(const [u,v,A] of Q.values())for(const s of [-1n,1n]){
    let y=3n*u+s*v,a=0;if(!y)continue;
    while(!(y&1n)&&a<=3){y>>=1n;a++}
    if(a>3)continue;
    const z=A+a,g=gcd(y,v),Y=y/g,V=v/g,key=Y+'/'+V;
    assert((1n<<BigInt(z))<p);
    const old=next.get(key);if(!old||old[2]<z)next.set(key,[Y,V,z]);
  }
  Q=next;sum+=Q.size;console.log('lower',j,Q.size);
}
assert.equal(Q.size,621573);assert.equal(sum,3047247);
const M=1n<<94n,R=15665101938977200418110789451n;
assert.equal((6561n*R-14635n)%M,0n);
function nextSafe(n){
  const out=[];
  for(const s of [-1,1]){
    let x=3*n+s,a=0;while(x%2===0){x/=2;a++}
    if(a>3||x===7||x===21)continue;
    let hole=false;for(let i=1;i<=a;i++)if(2**i*x-s===7||2**i*x-s===21)hole=true;
    if(!hole)out.push(x);
  }return out;
}
let checked=0,max=0;
for(let n=3;n<145;n+=2){
  if([5,7,21].includes(n))continue;
  let cur=[n],seen=new Set(cur),found=0;
  for(let j=1;j<=27&&!found;j++){
    const next=[];for(const x of cur){for(const y of nextSafe(x)){
      if(y<n){found=j;break}
      if(!seen.has(y)){seen.add(y);next.push(y)}
    }if(found)break}
    cur=next;
  }
  assert(found);checked++;max=Math.max(max,found);
}
assert.equal(checked,68);assert.equal(max,10);console.log('PASS cap-three partial and lower obstruction');
