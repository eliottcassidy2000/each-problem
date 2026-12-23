const report=x=>console.log(JSON.stringify(x));
// Exact conditional triple-probe bank for seam-reflected homometric masks, H<=30.
function rot(x,H,k){let mask=(1<<H)-1;return ((x<<k)|(x>>>(H-k)))&mask}
function reflect(x,H){let y=0;for(let j=0;j<H;j++)if((x>>j)&1)y|=1<<(H-1-j);return y}
function can(x,H){let a=x,r=reflect(x,H);for(let k=1;k<H;k++)a=Math.min(a,rot(x,H,k),rot(r,H,k));return Math.min(a,r)}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
for(let H of [12,16,18,20,24,28,30]){
let seen=new Set(),M=new Map();
for(let h=0;h<1<<(H/2);h++){let x=0;for(let j=0;j<H/2;j++)if(h>>j&1)x|=1<<j|1<<(H-1-j);let a=can(x,H);if(seen.has(a))continue;seen.add(a);let sig=Array.from({length:H/2+1},(_,j)=>pop(x&rot(x,H,j))).join(","),p=M.get(sig)||[];p.push(x);M.set(sig,p)}
let F=[...M.values()].filter(x=>x.length>1),pairs=F.flatMap(a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]))),probes=[],coverage=0n,all=(1n<<BigInt(pairs.length))-1n;
for(let a=1;a<=Math.floor(H/3);a++)for(let b=a;b<=(H-a)/2;b++){let c=H-a-b;if(b>c)continue;let m=0n;for(let i=0;i<pairs.length;i++){let [x,y]=pairs[i],f=z=>pop(z&rot(z,H,a)&rot(z,H,a+b));if(f(x)!==f(y))m|=1n<<BigInt(i)}probes.push({gaps:[a,b,c],m});coverage|=m}
if(coverage!==all)throw Error("unresolved triple fiber");
let active=probes.filter(z=>z.m),dom=active.filter((x,i)=>!active.some((y,j)=>i!==j&&(x.m|y.m)===y.m&&(x.m!==y.m||j<i))),visited=0,best=null;
function find(covered,k,path){visited++;if(covered===coverage)return path;if(k===0)return null;let rem=coverage&~covered,opts=null,bestN=1e9;for(let i=0;i<pairs.length;i++){let bit=1n<<BigInt(i);if(!(rem&bit))continue;let acc=dom.filter(z=>z.m&bit);if(acc.length<bestN){bestN=acc.length;opts=acc;if(bestN===1)break}}if(!opts)return null;for(let z of opts){let ret=find(covered|z.m,k-1,[...path,z.gaps]);if(ret)return ret}return null}
for(let k=1;k<=12;k++){best=find(0n,k,[]);if(best)break}
let hist={},adaptive=1;for(let a of F){hist[a.length]=(hist[a.length]||0)+1;let vals=probes.map(({gaps:[k,l]})=>a.map(x=>pop(x&rot(x,H,k)&rot(x,H,k+l))));if(!vals.some(v=>new Set(v).size===a.length))throw Error("one adaptive query fails")}
report({H,classes:seen.size,F:F.length,hist,pairs:pairs.length,probes:probes.length,minFixed:best?.length,bank:best,visited,adaptive})}