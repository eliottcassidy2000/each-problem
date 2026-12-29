"use strict";
function stableCount(n,gs) {
 const pairs=[],e=Array.from({length:n},()=>Array(n));
 for(let j=1;j<n;j++)for(let i=0;i<j;i++){e[i][j]=e[j][i]=pairs.length;pairs.push([i,j]);}
 const k=pairs.length+gs.length*(n-1),rows=new Map(),bit=i=>1n<<BigInt(i),rhs=bit(k);
 let rank=0;
 for(let h=0;h<gs.length;h++)for(const [i,j] of pairs){
  const g=gs[h];let r=bit(e[i][j])^bit(e[g[i]][g[j]])^(g[i]>g[j]?rhs:0n);
  if(i)r^=bit(pairs.length+h*(n-1)+i-1);
  if(j)r^=bit(pairs.length+h*(n-1)+j-1);
  let inserted=false;
  for(let s=k-1;s>=0;s--)if(r&bit(s)){
   if(rows.has(s))r^=rows.get(s);else{rows.set(s,r);rank++;inserted=true;break;}
  }
  if(!inserted && r===rhs)return 0n;
 }
 return 2n**BigInt(k-rank-(n-1));
}
const mod=(i,m)=>(i%m+m)%m;
function repeat(g,t){return Array.from({length:g.length*t},(_,i)=>g[i%g.length]+g.length*Math.floor(i/g.length))}
function cyclic(m){return [Array.from({length:m},(_,i)=>(i+1)%m)]}
function dihedral(m){ // labels r^i s^j: left multiplication r, s
 return [Array.from({length:2*m},(_,x)=>mod(x%m+1,m)+m*Math.floor(x/m)),
 Array.from({length:2*m},(_,x)=>mod(-x%m,m)+m*(1-Math.floor(x/m)))]
}
function quaternion(m){ // |Q|=2m, r^m=1, s^2=r^(m/2)
 return [Array.from({length:2*m},(_,x)=>mod(x%m+1,m)+m*Math.floor(x/m)),
 Array.from({length:2*m},(_,x)=>mod(-x%m+(x>=m?m/2:0),m)+m*(1-Math.floor(x/m)))]
}
function check(gs,g,i,h,t,name){
 const n=g*t,e=(n*(n-1)+i*n)/(2*g),pred=2n**BigInt(e-t+1-h);
 const got=stableCount(n,gs.map(x=>repeat(x,t)));
 if(got!==pred)throw new Error(name+" "+got+" vs "+pred);
 return [name,n,pred.toString()];
}
let out=[];
for(let m of [2,4,8,16])for(let t of [1,2,3])if(m*t<=32)out.push(check(cyclic(m),m,1,1,t,"C"+m));
for(let m of [2,4,8,16])for(let t of [1,2,3])if(2*m*t<=32)out.push(check(dihedral(m),2*m,m+1,2,t,"D"+(2*m)));
for(let m of [4,8]){if(stableCount(2*m,quaternion(m))!==0n)throw Error("Q should fail");out.push(["Q"+2*m,2*m,"0"]);}
const e8=Array.from({length:3},(_,j)=>Array.from({length:8},(_,i)=>i^(1<<j)));
if(stableCount(8,e8)!==0n)throw Error("E8 should fail");
const c4=cyclic(4)[0].concat([4]);
if(stableCount(5,[c4])!==0n)throw Error("nonfree C4 should fail");
console.log(JSON.stringify(out,null,2));
