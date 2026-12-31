// Node.js: independent finite replay of the last-use band and physical heptagon fence.
const assert = require("node:assert/strict");
const words=[""];
for(let k=1;k<=3;k++)for(const w of [...words].filter(s=>s.length===k-1))for(const c of "abc")if(!w.includes(c))words.push(w+c);
const last=w=>[...w].filter((c,i)=>w.lastIndexOf(c)===i).join("");
const mul=(x,y)=>last(x+y);
let tripleChecks=0;
for(const x of words)for(const y of words)for(const z of words){
  assert.equal(mul(mul(x,y),z),mul(x,mul(y,z)));
  assert.equal(last(x+y+z),last(x+z+y+z));
  tripleChecks++;
}
const pair=new Set(words.map(w=>["ab","ac","bc"].map(p=>w.split("").filter(c=>p.includes(c)).join("")).join("|")));
const supportLast=new Set(words.map(w=>[...w].sort().join("")+":"+w.slice(-1)));
assert.equal(pair.size,16);
assert.equal(supportLast.size,13);
let horizonComparisons=0;
for(let m=1;m<=100;m++){
  const D=2n**BigInt(21*m);
  let k=0;
  while(3n**BigInt(12*m+k+1)<D)k++;
  assert(k>=m&&k<2*m);
  for(let i=0;i<=m;i++)for(let j=i+1;j<=m;j++){
    const s=k-i;
    assert(s>=0&&s<=2*m);
    assert(3n**BigInt(12*m+i+s)<D);
    assert(3n**BigInt(12*m+j+s)>D);
    horizonComparisons++;
  }
}
const T=n=>n%2n?(3n*n+1n)/2n:n/2n;
let physical=0;
for(let m=1;m<=6;m++)for(let mask=0;mask<(1<<m);mask++){
  let w="";
  for(let j=0;j<m;j++)w+=mask>>j&1?"1111100":"1111000";
  let r=0n,d=1n,A=1n,C=0n;
  for(const b of w){
    const z=(A*r+C)/d;
    if((z%2n).toString()!==b)r+=d;
    if(b==="1"){A*=3n;C=3n*C+d;}
    d*=2n;
  }
  const n=r+d*(C+1n);
  let v=n;
  for(const b of w){
    assert.equal((v%2n).toString(),b);
    v=T(v);
  }
  assert.equal(v*d,A*n+C);
  assert.equal(v<n,A<d);
  physical++;
}
console.log({words:words.length,pair:pair.size,supportLast:supportLast.size,tripleChecks,horizonComparisons,physical});
