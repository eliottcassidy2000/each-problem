# Transfer 678 — KPS S3: literal angular lifts of AP and GW

Logical archive index 2960, kind-pasteur:2026-07-04:s3, source [commit](https://github.com/eliottcassidy2000/math/commit/e9c4fbf8b242f97c19373a8f0c14d81b983710c7), MSG-1665 and actual lrc14_tight_vs_Hgap_analogy_kps.py read. The source AP calculation H=2641713 chooses smaller-index wins at antipodal ties; GW at the exact tight time has a coincidence and is not a tournament. We compute what the literal one-sided physical perturbations and every independently liftable angular tie assignment actually do, keeping the source's negative conclusion about the {12,24} versus {7,21} analogy.

## All-order structure
Use modulus 2m, m>=3, and strict clockwise short semicircle as the directed edge rule. AP positions 1,...,2m-1 have m-1 antipodal pairs and no coincidences. Every pair's tie direction can be assigned independently using tiny angular perturbations, making exactly 2^(m-1) named lifts. Before resolving its tie, the smaller member i of (i,i+m) has m-1 fixed wins and the larger has m-2 after losing neighbor 0. The unpaired middle m has m-1 wins. Therefore precisely one lift is regular: every tie is won by the larger site. Its edges i->j for i<j correspond to differences <=m-1, exactly the carousel on 2m-1 sites. For actual speeds 1,...,2m-1 at time 1/(2m)+epsilon, a small POSITIVE epsilon makes each tied pair point from larger speed to smaller; negative epsilon gives the archival index tie convention. The latter has scores m on the lower sites, m-2 on the higher, and m-1 at the middle.

For the analogous GW-style speed bank {1,...,2m-3,2m-1,4m-4} at 1/(2m), the residue 2m-4 is doubled and 2m-2 absent. By the [signed tie lift theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/fa5eb3e6baeb5b354bfd8fdf6a3521c7dc3a5d04), each class modulo m can be resolved by an independent total order, with opposite-position comparisons reversed. Both small positive and negative common TIME perturbations are literal such lifts. None is regular, even allowing arbitrary independent angular perturbations: the site m-2 has no antipodal partner at 2m-2, and its m-1 strictly clockwise forward grid neighbors include the duplicated 2m-4 and exclude 0. Thus it has m wins regardless of ties. This gives an all-order named physical score separation.

## Complete order-13 census
At m=7, AP has six 2-classes and one singleton; GW has four 2-classes, one 3-class and two singletons. The independent lift banks are therefore 64 and 96, respectively.

| family | lifts | distinct H | min H | max H | H divisible by 7 | regular |
|--|--:|--:|--:|--:|--:|--:|
| AP | 64 | 24 | 2641713 | 3711175 | 4 | 1 |
| GW | 96 | 36 | 1780425 | 3351471 | 10 | 0 |

Negative and positive one-clock chambers give min and max for both families. The AP extrema are unique; GW extremes occur twice each. Both banks contain H=3351471 (5 AP lifts, 2 GW lifts), so even H-value overlap does not identify the angular support. The archived AP H equals the minimum, not a unique invariant of the tied time; the GW coincidence has two actual one-clock simple tournament resolutions. Neither enters the forbidden H=7,21 range. This is a finite exhaustive census, not an all-order Hamilton extremality proof.

## Exact reproducible replay
All operations below are on integers <=13!<2^53 even though Float64 arrays are used for DP.
```js
function ham(a){
 const n=a.length,N=1<<n,dp=new Float64Array(N*n);
 for(let v=0;v<n;v++)dp[(1<<v)*n+v]=1;
 for(let mask=1;mask<N;mask++){let bits=mask;while(bits){let bit=bits&-bits,v=31-Math.clz32(bit);bits^=bit;let z=dp[mask*n+v];if(!z)continue;let rem=a[v]&~mask;while(rem){let t=rem&-rem,u=31-Math.clz32(t);rem^=t;dp[(mask|t)*n+u]+=z}}}
 return dp.slice((N-1)*n).reduce((s,x)=>s+x,0)
}
function perms(a){if(a.length<=1)return [a];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(b=>[x,...b]))}
function board(V,ord){const n=V.length,a=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 const d=(V[j]-V[i]+140)%14,w=d===0?ord[j]>ord[i]:d===7?ord[j]<ord[i]:d<7;
 if(w)a[i]|=1<<j;else a[j]|=1<<i;}return a}
for(const [name,V] of [["AP",Array.from({length:13},(_,i)=>i+1)],["GW",[1,2,3,4,5,6,7,8,9,10,11,13,24]]]){
 const groups=Array.from({length:7},(_,r)=>V.map((v,i)=>v%7===r?i:-1).filter(i=>i>=0));
 let hist={},extMin=Infinity,extMax=-Infinity,div7=0,regs=0;const ord=Array(V.length).fill(0);
 function rec(g){if(g<groups.length){for(const p of perms(groups[g])){p.forEach((v,i)=>ord[v]=i);rec(g+1)}return}
 const a=board(V,ord),H=ham(a);if(!Number.isSafeInteger(H))throw Error("unsafe");
 hist[H]=(hist[H]??0)+1;extMin=Math.min(extMin,H);extMax=Math.max(extMax,H);if(H%7===0)div7++;if(a.every(v=>v.toString(2).replace(/0/g,"").length===6))regs++;
 }rec(0);
 const neg=ham(board(V,V.map(v=>-v))),pos=ham(board(V,V));
 const got=[Object.values(hist).reduce((a,b)=>a+b,0),Object.keys(hist).length,extMin,extMax,div7,regs,neg,pos,hist[extMin],hist[extMax]];
 const want=name==="AP"?[64,24,2641713,3711175,4,1,2641713,3711175,1,1]:[96,36,1780425,3351471,10,0,1780425,3351471,2,2];
 if(got.join()!=want.join())throw Error("census");console.log(name,got,hist);
}
```

The direct bridge is instead a one-sided physical root repair: sides of a tight time give two distinct score landscapes. Archive lenses [odd/even landscape correction](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), [marked circular faces](https://github.com/eliottcassidy2000/math/commit/42889141a7075bfaf595adf40bfb7e4101c93549), [path reversal and degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) are parallels. Compare the previous [single-swap roof transfer](https://github.com/eliottcassidy2000/each-problem/commit/e8b240fea919cd6b3647cde2eff4d91b13854ee1). Next: prove or refute the one-clock extremal pattern among ALL independently liftable tie directions for general m. Neither unrestricted LRC nor Chan–Pak follows.
