# A conditionally sharp 13-gap cutoff for {2,4,8,14}

The [15-gap mod-210 bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798564818839139) drops to **13 gaps** for primes greater than 11. Exact longest-path recursion on units modulo 210 finds four maximum labeled paths, and every one visits all 11 residue classes. On units mod 2310 the maximum is 14 vertices, with eight labeled paths across six start residues and seven distinct words.

The bound is sharp conditional on prime k-tuples. Take offsets 0,8,12,20,24,38,42,44,48,50,54,68,72,80 with start 59 mod 2310. The pattern misses a residue modulo 13, and larger primes cannot be covered by fourteen offsets. The only unmarked offsets surviving the wheel are 2,14,30,78. Use respective primes 17,19,23,29 to kill them. The resulting CRT progression is 284719109 mod 497668710 and all marked offsets are coprime to this modulus. At every other prime the pattern remains admissible. Prime k-tuples applied to the fourteen resulting linear forms produces infinitely many such consecutive runs. No actual fourteen-prime witness is asserted.

```js
const pal=[2,4,8,14];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function scan(M){
 const memo=new Map,active=new Set; let best=0,out=[];
 function f(i){
  if(active.has(i))throw Error("cycle");
  if(memo.has(i))return memo.get(i);
  active.add(i);let ans=[[0]];
  for(let j of pal){let u=(i+j)%M;if(gcd(u,M)!==1)continue;
   const z=f(u).map(p=>[0,...p.map(x=>x+j)]);
   if(z[0].length>ans[0].length)ans=z;
   else if(z[0].length===ans[0].length)ans.push(...z);}
  active.delete(i);memo.set(i,ans);return ans;
 }
 for(let i=0;i<M;i++)if(gcd(i,M)===1){const a=f(i);
  if(a[0].length>best){best=a[0].length;out=[];}
  if(a[0].length===best)out.push(...a.map(p=>[i,p]));}
 return {best,out};
}
const A=scan(210),B=scan(2310);
if(A.best!==16||A.out.length!==4||A.out.some(([i,p])=>new Set(p.map(x=>x%11)).size!==11))throw Error("first wheel");
if(B.best!==14||B.out.length!==8||new Set(B.out.map(x=>x[0])).size!==6||new Set(B.out.map(x=>String(x[1]))).size!==7)throw Error("second wheel");
const off=[0,8,12,20,24,38,42,44,48,50,54,68,72,80],start=284719109,period=497668710;
if(!B.out.some(([r,p])=>r===59&&String(p)===String(off))||start%2310!==59||off.some(a=>gcd(start+a,period)!==1)||new Set(off.map(a=>a%13)).size===13)throw Error("word");
for(let a=1;a<80;a++)if(!off.includes(a)&&gcd(start+a,period)===1)throw Error("unblocked site");
```
For starts at 11 or below the wheel argument has exceptions and this note makes no claim.