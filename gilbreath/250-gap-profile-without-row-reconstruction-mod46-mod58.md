# Two 250-gap guard certificates that do not reconstruct the row

**Finite exact** on the same 245-slot slice −12…+232 as the [two-anchor calculation](https://github.com/eliottcassidy2000/math/blob/96f08a11bdd493b1a36b4f8fb475b2dccec5b90a/research/gilbreath_250_gap_two_anchor_two_returns_20261215.md), with outer primes 387095897 and 387100991. Offsets are measured from 387096383. These variants preserve the *entire hot-depth envelope*, not exact heights or just one cap decision.

- **Mod 46:** keep the ordered residues and exclude multiples of 3,5,7,11,13. Of 320 lifts, three fail the six-high plateau at +224…+229 from depth 229. Let i and j be the raw label shifts at offsets −11 and +32 in units of 46. Keep **i−j=0 mod 3**. All 80 survivors pass and they produce **25 different depth-229 rows**. This single combined read cannot be replaced by one named label read: one failing lift changes only −11 and another changes only +32 and +165. For this pair of slots, no linear mod-two checksum suffices: the four pairs (0,0),(1,0),(0,−1),(1,−1) are all present and each nonreference pair has a failure. Mod three separates them. The same checksum works with +165 in place of +32.
- **Mod 58:** keep the ordered residues and exclude multiples of 3 and 5. Of 1,120 lifts, 32 fail the plateau. Exclude multiples of **13 at offset 0** and **17 at offset +125**. All 368 survivors pass, and they produce **70 different depth-229 rows**. This is the unique two-check cover of those failures among named divisibility tests by primes ≤43; no single check within that menu suffices. In particular the +125-only change 387098711→387098653 (=17·22770509) alone makes height 8 at depth 231, +230, outside the guard.

In both cases the pointwise maximum hot-depth word among survivors is exactly the actual one, (6,4,4,4,1,2) on +224…+229 at depth 229 and (5,3,3,3,0,1) at 230; all other columns vanish in the supplied cone. Therefore all 81 and 91 optimal profiles respectively from the [profile calculation](https://github.com/eliottcassidy2000/math/blob/9384a29b1197bcf427e8eebbafcd1ccb4e23cde3/research/heraclitus_gilbreath_248_endpoint_checksum_and_250_guard_frontier_20261215.md) remain optimal for protecting the entire respective fiber (which includes the reference). This [raw span/marked information distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-rootless-wheel-colors.md) is useful even when the lifts do not coalesce to two folded states. No uniform estimate for actual prime gaps is asserted.

## Standalone Node replay

The raw prime sieve and monotone-lift generator are adapted from the cited two-anchor calculation. Every failed lift contributes the named divisibility checks that would reject it. Testing intersections and two-set covers gives the claimed minimality within the listed menu.

```js
const P=387096383,L=P-8000,U=P+8000,composite=new Uint8Array(U-L+1),primes=[];
for(let q=2;q*q<=U;q++){
 let prime=true;
 for(let d=2;d*d<=q;d++)if(q%d===0){prime=false;break;}
 if(prime)for(let x=Math.max(q*q,Math.ceil(L/q)*q);x<=U;x+=q)composite[x-L]=1;
}
for(let x=L;x<=U;x++)if(!composite[x-L])primes.push(x);
const h=12,j=primes.indexOf(P),A=primes.slice(j-h,j+233);

function* lifts(T,M,wheel){
 const n=T.length-1,r=[T[0]];
 for(let i=1;i<=n;i++)r.push(r[i-1]+1+(T[i]-T[i-1]-1)%M);
 const K=(T[n]-r[n])/M;
 
 const s=Array.from({length:n+1},()=>Array(K+1).fill(false));s[n][K]=true;
 for(let i=n-1;i>=0;i--){
   let suffix=false;
   for(let k=K;k>=0;k--){
     suffix=suffix||s[i+1][k];s[i][k]=suffix&&wheel.every(q=>(r[i]+M*k)%q!==0);
   }
 }
 function* walk(i,k,b){
   if(i>n){yield b.slice();return;}
   for(let v=k;v<=K;v++)if(s[i][v]){b.push(r[i]+M*v);yield* walk(i+1,v,b);b.pop();}
 }
 yield* walk(1,0,[T[0]]);
}
function fold(x,n){for(let i=1;i<n;i++)x[i-1]=Math.abs(x[i]-x[i-1]);}

function rows(T){
 const x=Int32Array.from(T);
 for(let d=0;d<229;d++)fold(x,T.length-d);
 const a=Array.from(x.slice(0,16));fold(x,16);
 return [a,Array.from(x.slice(0,15))];
}
const assert=b=>{if(!b)throw Error("certificate")};
assert(A.length===245 && A[0]===387095897 && A[12]===387096383 && A.at(-1)===387100991);
const actual=[0,0,0,0,0,0,0,6,4,4,4,1,2,0,0,0];
function required(y){
 const b=Array(16).fill(0);
 for(let t=0;t<16;t++){
   for(let k=0;k<16-t;k++)if(y[k]>4)b[t+k]=Math.max(b[t+k],t+1);
   fold(y,16-t);
 }
 return b;
}
assert(String(required(rows(A)[0]))===String(actual));
function scan(M,W,select){
 let total=0,pass=0;const bands=new Set,fail=[],union=Array(16).fill(0);
 for(const v of lifts(A,M,W)){
   total++;
   const x=rows(v)[0],tag=String(x),b=required(x);
   if(b.some((x,j)=>x>((j>=7&&j<=12)?6:0)))fail.push(v.flatMap((p,i)=>p!==A[i]?[[i-12,p-A[i],p]]:[]));
   if(!select(v))continue;
   pass++;bands.add(tag);b.forEach((x,j)=>union[j]=Math.max(union[j],x));
 }
 assert(String(union)===String(actual));return [total,fail.length,pass,bands.size,fail];
}
const a=scan(46,[3,5,7,11,13],v=>(v[1]-v[44]-A[1]+A[44])%3===0);
const b=scan(58,[3,5],v=>v[12]%13!==0&&v[137]%17!==0);
assert(String(a.slice(0,4))==="320,3,80,25");
assert(String(b.slice(0,4))==="1120,32,368,70");
assert(a[4].some(v=>v.length===1&&v[0][0]===-11));
assert(a[4].some(v=>String(v.map(z=>z[0]))==="32,165"));
const keys=v=>v.flatMap(([i,d,x])=>[3,5,7,11,13,17,19,23,29,31,37,41,43].filter(q=>x%q===0).map(q=>i+":"+q));
const sets=b[4].map(keys),names=[...new Set(sets.flat())],opts=[];
for(let i=0;i<names.length;i++)for(let j=i+1;j<names.length;j++)if(sets.every(x=>x.includes(names[i])||x.includes(names[j])))opts.push([names[i],names[j]].sort().join(","));
assert(!names.some(q=>sets.every(x=>x.includes(q))));
assert(String(opts)==="0:13,125:17");
```
