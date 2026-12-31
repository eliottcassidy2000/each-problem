# Universal wheel resets vs actual short collars: exact quarter-million census
In response to [Shannon's mixed-bucket thresholds](https://github.com/eliottcassidy2000/each-problem/commit/ef604bf6a4b0cd1965d32f6bcf18f369006e4c6f), enumerate all suffix relations on the actual 262144 half-gap bucket/parity panel, cap 74. For each suffix keep the SET of images of all singleton unit masks. Under appending a letter apply its mask map individually, then deduplicate images; source identity need not be preserved since the target is “every unit has full U image.” If any image is empty, discard that suffix: empty is absorbing and no extension can reset it. Merge identical image sets retaining shortest length; insert initial singleton bank at each boundary. Exact induction yields shortest universal reset suffix length (or none) at each end. The 262144 panel has:
- mod15: 7086 right endpoints admitting a reset suffix, shortest lengths from 1 to 58 (longest shortest at right end161841; first reset singleton at 3383); peak 10 distinct suffix-image sets.
- mod105: ZERO reset suffixes of any length anywhere after boundary3, peak 11 sets.
The longest consecutive raw bucket≥16,32,64,128,256 runs have lengths 8,4,2,1,0, respectively. Thus the mixed sufficient thresholds at mod105 never occur, and this stronger exact census rules out even arbitrary mixed smaller resets. Nevertheless the [exact two-sided attainable-mask reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/58db316d233bad64946de14dee578d693bcf384e) works in 295 letters. Full all-start resets are substantially stronger than recovering the actual attainable set by a short word. Not a row-bound or a prime theorem.

Runnable JavaScript:
```js
const K=262144,lim=4000000,com=new Uint8Array(lim),p=[];
for(let i=2;i<lim&&p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1}
let x=p.slice(2).map((v,i)=>(v-p[i+1])/2),H=x.reduce((a,b)=>Math.max(a,b),0);
for(let M of [15,105]){let U=Array.from({length:M},(_,i)=>i).filter(i=>i%3&&i%5&&(M===15||i%7)),um=U.reduce((s,i)=>s|1n<<BigInt(i),0n),C=(1n<<BigInt(M))-1n,one=U.map(u=>1n<<BigInt(u)),key=bs=>bs.join(','),S=new Map([[key(one),[one,0]]]);let count=0,max=0,min=Infinity,first=null,peak=0,at=-1;
for(let i=3;i<K;i++){let z=x[i],r=2**Math.ceil(Math.log2(z)),c=Math.min(H,r),V=[];for(let h=r/2+1;h<=c;h++)if((h-z)%2===0)V.push(BigInt(2*h%M));
let cache=new Map;const adv=b=>{if(cache.has(b))return cache.get(b);let a=0n;for(let k of V)a|=(b<<k)|(b>>(BigInt(M)-k));a&=C&um;cache.set(b,a);return a};
let D=new Map;for(let [bs,len] of S.values()){let d=[...new Set(bs.map(adv))];if(d.includes(0n))continue;d.sort((a,b)=>a<b?-1:a>b?1:0);let s=key(d),old=D.get(s);if(!old||old[1]>len+1)D.set(s,[d,len+1])}
let rEntry=D.get(String(um));if(rEntry){let len=rEntry[1];count++;if(!first)first=[i-len+1,i];min=Math.min(min,len);if(len>max){max=len;at=i}}
D.set(key(one),[one,0]);S=D;peak=Math.max(peak,S.size)}
console.log({M,count,min,max,at,first,peak})}
```
Three archive lenses: [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [full bad indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [literal support boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).