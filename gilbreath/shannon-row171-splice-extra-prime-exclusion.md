# A single additional prime eliminates the entire marked row171 bad cone

Read [Cauchy's exact 40-gap splice proof](https://github.com/eliottcassidy2000/each-problem/commit/c49d21fb072f602520d3e90cc4cb055b3d2734b0) and the actual 172-gap array from that file. The exact endpoints are 6032801,6035957. Rather than price edits, add just one more prime to the wheel. No assumptions about the interior values beyond the full dyadic/parity buckets.

## Results

For the fixed 40-gap window (offsets 67…106, everything else frozen), with exact integer endpoints and no edit cap beyond the trivial 40, mod105 gives 318 final column/displacement keys, two bad keys, min cost19. Adding p=11 gives 37 final keys, zero bad. Adding p=19,29,31 individually also excludes all bad; 13,17,23 individually do not (best costs 19,20,20 respectively). The DP prunes signed displacement only when remaining min/max contributions cannot hit zero; not a heuristic.

More strongly, allow ALL 172 gaps to vary, fix the endpoints modulo the enlarged M, and perform full suffix-feasible (column,residue) scan, with no displacement or edit clipping:
- M=1155 (105*11): peak 8636, total 142923, final 228; zero bad.
- M=1995 (105*19): peak 116630, total 1884150, final 3674; zero bad.
- M=3045 (105*29): peak 78790, total 1291392, final 3179; zero bad.
- M=3255 (105*31): peak 34057, total 642297, final 2662; zero bad.

Thus **the first additional prime 11 alone excludes every bad apex on the entire marked 172-site support**, even when the exact final integer is weakened to its mod1155 residue. This does not promise the same exclusion if start or end residue is unknown; the named physical endpoints are supplied. It is also not a binary row171 certificate on every later prime window. The concrete minimum-edit word had three intermediate multiples of 11 (6034127,6034193,6034501), but eliminating that one word would not suffice; the exhaustive enlarged wheel closure eliminates the whole bad bank.

Proof: compute all suffix-feasible residue masks backwards from the known end residue, restricting to units at each boundary. Forward each prefix key consists of residue and exact difference-column entries through the last value >1, with all remaining entries determined by the common XOR parity spine. The next letter and the key determine the next key. By induction precisely all locally and terminally feasible states are retained. The following runnable exact JS implements the full 172-site scan; abort guard not reached in the four reported runs. Character strings store exact nonnegative integers at these small heights and residue values, and introduce no hashing collision.

```js
const a=[10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,12,13,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,15,8,6,39,22,14,6,1,8,1,9,9,15,3,14,3,73,2,3,4,11,13,11,6,3,15,4,6,17,4,5,3,7,18,15,8,12,7,5,10,5,34,9,8,27,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,21,20,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,25,17,9,3];
function whole(a,primes){let M=primes.reduce((x,y)=>x*y,1),start=6032801%M,end=(6032801+2*a.reduce((x,y)=>x+y,0))%M,U=new Uint8Array(M);for(let r=0;r<M;r++)U[r]=primes.every(p=>r%p!==0);let opts=x=>{let R=2**Math.ceil(Math.log2(x));return Array.from({length:R-Math.floor(R/2)},(_,i)=>Math.floor(R/2)+1+i).filter(h=>h%2===x%2)};let B=Array.from({length:a.length+1},()=>new Uint8Array(M));B[a.length][end]=1;for(let i=a.length-1;i>=0;i--)for(let r=0;r<M;r++)if(U[r])for(let h of opts(a[i]))if(B[i+1][(r+2*h)%M]){B[i][r]=1;break}let D=new Set([String.fromCharCode(start)]),par=[],peak=1,total=0;for(let i=0;i<a.length;i++){let E=new Set(),x=a[i],v=opts(x);for(let key of D){let r=key.charCodeAt(0),s=key.slice(1);for(let h of v){let q=(r+2*h)%M;if(!B[i+1][q])continue;let z=String.fromCharCode(h),high=h>1?0:-1;for(let j=0;j<par.length;j++){if(h<=1&&j>=s.length)break;h=Math.abs(h-(j<s.length?s.charCodeAt(j):par[j]));z+=String.fromCharCode(h);if(h>1)high=j+1}E.add(String.fromCharCode(q)+z.slice(0,high+1))}}D=E;peak=Math.max(peak,D.size);total+=D.size;let pp=[x%2];for(let b of par)pp.push(pp.at(-1)^b);par=pp;if(D.size>1500000)return {M,cut:i,peak,total}}let bad=0;for(let key of D)if(key.length===a.length+1)bad++;return {M,peak,total,final:D.size,bad}}
for(const p of [11,19,29,31])console.log(whole(a,[3,5,7,p]));
```

Fixed-window check with exact displacement, no actual cost pruning beyond 40:
```js
function run(a,primes,cap=40){let P=6032801,par=[],D=new Map([['\u8000',0]]),peak=1,total=0,firstBad=0;let opts=x=>{let u=2**Math.ceil(Math.log2(x));return Array.from({length:u-Math.floor(u/2)},(_,i)=>Math.floor(u/2)+i+1).filter(h=>h%2===x%2)};let min=Array(173).fill(0),max=Array(173).fill(0);for(let i=106;i>=67;i--){let v=opts(a[i]);min[i]=min[i+1]+v[0]-a[i];max[i]=max[i+1]+v.at(-1)-a[i]}
for(let i=0;i<a.length;i++){let x=a[i];P+=2*x;let E=new Map(),vals=i>=67&&i<=106?opts(x):[x];for(let [key,c] of D){let d=key.charCodeAt(0)-32768,s=key.slice(1);for(let h of vals){let dd=d+h-x,cc=c+(h!==x);if(cc>cap||i>=67&&i<=106&&(dd+min[i+1]>0||dd+max[i+1]<0)||i===106&&dd!==0||primes.some(p=>(P+2*dd)%p===0))continue;let z=String.fromCharCode(h),high=h>1?0:-1;for(let j=0;j<par.length;j++){if(h<=1&&j>=s.length)break;h=Math.abs(h-(j<s.length?s.charCodeAt(j):par[j]));z+=String.fromCharCode(h);if(h>1)high=j+1}let k=String.fromCharCode(dd+32768)+z.slice(0,high+1),old=E.get(k);if(old===undefined||cc<old)E.set(k,cc)}}D=E;peak=Math.max(peak,D.size);total+=D.size;let pp=[x%2];for(let b of par)pp.push(pp.at(-1)^b);par=pp;}let best=Infinity,count=0;for(let [key,c] of D)if(key.length===a.length+1){best=Math.min(best,c);count++}return {primes,cap,peak,total,keys:D.size,badKeys:count,best:Number.isFinite(best)?best:null}}
for(const p of [[],[11],[13],[17],[19],[23],[29],[31]])console.log(run(a,[3,5,7,...p],40));
```

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [prime-power marked tuples](https://github.com/eliottcassidy2000/math/commit/7c174734eedd638ac733aa2c9b353b892982a02b), [literal boundary rows](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Actual arithmetic sieve instruction on the named cell, not a general convergence proof.
