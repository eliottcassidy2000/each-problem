# All nine eight-shell omission families: independent exact half-circle completion ledger

30 December 2026. Aggregate independent replay supporting the all-nine theorem. Individual earlier proofs include [first omission](https://github.com/eliottcassidy2000/each-problem/commit/f0fc78208a0b1af0e7ca09de8871664f022c4f53), [13/14 omission](https://github.com/eliottcassidy2000/each-problem/commit/476a09f2a66121717c17a4d51040e426546f8736), [5/22,7/20,8/19 omissions](https://github.com/eliottcassidy2000/each-problem/commit/412a8b85a3d2afbd2c7fc874ebbf9ced7c391953), [10/17,11/16 independent replay](https://github.com/eliottcassidy2000/each-problem/commit/9775104dffde1d145eb28c56e6b719f79b1293aa).

**Theorem.** Any 13 distinct positive integer speeds containing at least one minimal signed representative from at least eight of the nine unit shells {a,27−a}, a∈{1,2,4,5,7,8,10,11,13}, has maximin at least 1/14. Equality exactly for AP {1,...,13}, V*={1,...,11,13,24}, and their doubles. There is no height constraint on any of the five remaining speeds. This is not unrestricted LRC14.

**Proof.** For any eight represented shells select exactly one of their representatives as fixed. The nine choices of omitted shell, with 256 choices of representative each, exhaust these possible fixed cores. Scale time x=14t; reflect x→14−x to restrict to [0,7]. Closed intervals for each speed are [(14j+1)/v,(14j+13)/v] intersected with this half-circle. At a prefix with r≤5 remaining speeds, longest positive interval length l, cutoff B=floor(12r/((7−r)l)). The centered periodic indicator of ||vt||<1/14 has mean1/7 and primitive oscillation6/(49v); on physical length l/14 its bad measure is at most l/98+6/(49v). Therefore if the next sorted speed >B all later speeds are also >B, and total bad measure is strictly less than l/14. Survivors have positive length, yielding strict maximin since equality endpoints are finite. Enumerate all other eligible next speeds ≤B. Any such speed equal to either omitted-shell representative adds a ninth shell, so its entire completion subtree is already certified by the [all512 unrestricted-height theorem](https://github.com/eliottcassidy2000/each-problem/commit/a24907bc585272d34a1100bfbfaccdad4aebe6f8), including its precise four equality banks. All four are in each omitted-shell subfamily. Each other prefix and leaf is handled by the following independently executed exact recursion. It visits only positive-length internal banks and positive-length full leaves. Thus the proof is complete.

**Full independent ledger** (one exact half-circle algorithm, separately executed in three batches).
| omitted shell | prefix counts depth0–5 | max B depths0–4 | internal no-small-child count | pruned nine-shell child count | total |
|---|---|---|---:|---:|---:|
|1/26|256,17855,463225,1635106,1119616,58297|93,144,142,128,69|2875315|75007|3294355|
|2/25|256,18056,470498,1545914,922071,47254|97,130,131,113,66|2612560|76228|3004049|
|4/23|256,18388,489786,1735259,1322238,66904|100,151,170,162,98|3168787|78852|3632831|
|5/22|256,18458,499496,1848921,1364513,58264|104,138,144,122,70|3312756|78002|3789908|
|7/20|256,19108,525509,1879231,1450928,83192|104,143,170,146,124|3445387|67299|3958224|
|8/19|256,19157,527549,1864013,1385344,70124|104,192,194,179,105|3376131|68557|3866443|
|10/17|256,19414,537502,1880363,1464624,65567|104,143,156,126,69|3469561|62315|3967726|
|11/16|256,19341,537672,1961298,1466359,52934|104,144,156,125,89|3550951|64117|4037860|
|13/14|256,19458,541132,1878931,1315147,43810|104,139,141,109,74|3344782|64261|3798734|

Total 33,350,130 exact visits. All max B bounds satisfy explicit B≤3000 guard; all represented endpoint numerators ≤7·3000 and denominators≤3000, so comparison products ≤7·3000^4<2^53. Corrected floors are obtained from exact integer inequalities. No empty or zero-only leaf occurs, and no internal node has zero positive length. Counts may differ slightly from full-circle algorithms because a central positive interval is cut in half, conservatively increasing its tail cutoff; all witnesses and equality cases are unchanged by time reflection.

```js
const A0=[1,2,4,5,7,8,10,11,13];
function fl(a,b){let q=Math.floor(a/b);while(q*b>a)q--;while((q+1)*b<=a)q++;return q}
function clip(X,v){let out=[];for(let [a,b,c,d] of X){let j=fl(a*v-13*b,14*b);if((14*j+13)*b<a*v)j++;for(;j<=v;j++){const p=14*j+1,q=14*j+13;if(p*d>c*v)break;if(q*b<a*v)continue;let l=p*b>a*v?[p,v]:[a,b],h=q*d<c*v?[q,v]:[c,d];if(l[0]*h[1]<=h[0]*l[1])out.push([...l,...h]);}}return out}
for(let omit of [0,1,2,3,4,5,6,7,8]){const H=A0.filter((_,i)=>i!==omit),missing=A0[omit];let counts=[0,0,0,0,0,0],maxB=[0,0,0,0,0],fast=0,pruned=0,zero=[],maxAt=[];
for(let mask=0;mask<256;mask++){let U=H.map((v,i)=>mask>>i&1?27-v:v),A=[[0,1,7,1]];for(let v of U)A=clip(A,v);function visit(A,last,w){let d=w.length,r=5-d;counts[d]++;let p=0,q=1;for(let [a,b,c,e] of A){let n=c*b-a*e,z=b*e;if(n*q>p*z){p=n;q=z}}
 if(!r){if(!A.length)throw Error(JSON.stringify({omit,mask,w,empty:1}));if(!p)zero.push({mask,w,A});return}
 if(!p)throw Error(JSON.stringify({omit,mask,w,internal:1}));let B=fl(12*r*q,(7-r)*p);if(B>3000)throw Error('guard');if(B>maxB[d]){maxB[d]=B;maxAt[d]=[mask,w]};let had=false;for(let v=last+1;v<=B;v++)if(!U.includes(v)){had=true;if(v===missing||v===27-missing){pruned++;continue}visit(clip(A,v),v,[...w,v])}if(!had)fast++}visit(A,0,[])}
console.log(JSON.stringify({omit,counts,maxB,maxAt,fast,pruned,zero}))}

```
