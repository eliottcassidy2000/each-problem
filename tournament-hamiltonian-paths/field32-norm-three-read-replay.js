
function mul(a,b){let c=0;for(;b;b>>=1){if(b&1)c^=a;a<<=1;if(a&32)a^=37;}return c;}
function sq(a){return mul(a,a);}
let basis=[3];for(let i=1;i<5;i++)basis.push(sq(basis[i-1]));let map=Array.from({length:32},(_,m)=>basis.reduce((v,a,i)=>v^((m>>i&1)?a:0),0));let inv=Array(32);map.forEach((v,i)=>inv[v]=i);
function fm(z,w){let x=z&31,y=z>>5,u=w&31,v=w>>5;let p=mul(y,v);return (mul(x,u)^p)|((mul(x,v)^mul(y,u)^p)<<5);}
function conj(z){let x=z&31,y=z>>5;return (x^y)|(y<<5);}
function norm(z){let x=z&31,y=z>>5;return sq(x)^mul(x,y)^sq(y);}
function fieldToBits(z){return inv[z&31]|(inv[z>>5]<<5);}
function bitsToField(z){return map[z&31]|(map[z>>5]<<5);}
function ham(mask){let A=Array(5).fill(0);for(let i=0;i<5;i++)for(let d=1;d<=2;d++){let j=(i+d)%5,bit=mask>>(i+5*(d-1))&1;if(bit)A[i]|=1<<j;else A[j]|=1<<i;}let dp=Array.from({length:32},()=>Array(5).fill(0));for(let i=0;i<5;i++)dp[1<<i][i]=1;for(let s=1;s<32;s++)for(let i=0;i<5;i++)if(s>>i&1)for(let j=0;j<5;j++)if(!(s>>j&1)&&(A[i]>>j&1))dp[s|1<<j][j]+=dp[s][i];return dp[31].reduce((a,b)=>a+b,0);}
let H=Array.from({length:1024},(_,z)=>ham(fieldToBits(z)));let reflectionData=[],valid=[];
for(let alpha=0;alpha<1024;alpha++)if(norm(alpha)===1){for(let c=0;c<1024;c++)if(fm(alpha,conj(c))===c){let fail=0,groups={};for(let z=0;z<1024;z++){let zz=fm(alpha,conj(z))^c;if(z<zz&&H[z]!==H[zz]){fail++;let pair=[H[z],H[zz]].sort((a,b)=>a-b).join(',');groups[pair]=(groups[pair]||0)+1;}}let d={alpha,c,fail,groups};reflectionData.push(d);if(!fail)valid.push(d);}}
let swap=reflectionData.find(x=>x.alpha===32&&x.c===0);let hist={};for(let r of reflectionData)hist[r.fail]=(hist[r.fail]||0)+1;
console.log({basis,normal: new Set(map).size,count:reflectionData.length,valid,minimum:Math.min(...reflectionData.map(x=>x.fail)),example:reflectionData.filter(x=>x.fail===Math.min(...reflectionData.map(x=>x.fail))).slice(0,10),swap,hist});

let dirs=Array.from({length:1024},(_,x)=>x).filter(x=>norm(x)===1);
let minUnavoidable=32,minWorst=999,maxGlobal=0;
for(let a=0;a<1024;a++){
 let best=Array(32).fill(999);
 for(let alpha of dirs){
  let f=Array(32).fill(0);
  for(let z=0;z<1024;z++){
   let zz=a^fm(alpha,conj(z^a));
   if(z<zz&&H[z]!==H[zz])f[norm(z^a)]++;
  }
  for(let r=0;r<32;r++)best[r]=Math.min(best[r],f[r]);
 }
 minUnavoidable=Math.min(minUnavoidable,best.filter(x=>x>0).length);
 minWorst=Math.min(minWorst,Math.max(...best));
 maxGlobal=Math.max(maxGlobal,Math.max(...best));
}
console.log({minUnavoidable,minWorst,maxGlobal});