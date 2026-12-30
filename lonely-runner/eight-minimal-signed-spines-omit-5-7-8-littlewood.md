# Eight fixed minimal signed shells: omissions 5/22, 7/20, 8/19

30 December 2026. Extends the [eight-shell omission 1/26 proof](https://github.com/eliottcassidy2000/each-problem/commit/f0fc78208a0b1af0e7ca09de8871664f022c4f53) and [omission 13/14 proof](https://github.com/eliottcassidy2000/each-problem/commit/476a09f2a66121717c17a4d51040e426546f8736).

**Theorem.** Omit any one of the three indicated shells from the nine pairs {a,27−a}, a=1,2,4,5,7,8,10,11,13. Independently select one of the two entries from each of the remaining eight shells. Adjoin any five distinct positive integer speeds not already included, with no height bound. The resulting 13-speed bank has M≥1/14, equality precisely for the AP {1,...,13}, V*={1,...,11,13,24}, and their doubles.

**Proof.** Use scaled time x=14t. Each speed v admits the closed safe intervals [(14j+1)/v,(14j+13)/v]. Since integer-speed safety is invariant under x→14−x, restrict to [0,7]; this preserves all witnesses, including singleton midpoint x=7 if applicable. The longest surviving interval of positive length l gives cutoff B=floor(12r/[(7−r)l]) with r remaining speeds. As shown in the cited omission proof, the sum of bad measures in physical length l/14 is strictly smaller than l/14 when every remaining v>B: each individual bad measure is at most l/98+6/(49v). Thus any such tail has positive-measure survivors and strict maximin, since threshold endpoints are finite. Enumerate all remaining sorted extra speeds v≤B, excluding fixed and prior speeds. If v is either member of the omitted shell, the [proved all512 full-nine-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/a24907bc585272d34a1100bfbfaccdad4aebe6f8) certifies its entire subtree, including exact equality classification. All four equality banks belong to each of the claimed three eight-shell families. The remaining exact recursion described below gives positive length at every visited internal node and every full leaf, proving the claim. No additional equality arises.

**Executed exact replay** (all 256 choices per omission, independent half-circle clipping):
| omitted pair | counts by depth 0..5 | max B by depth 0..4 | no-small-child internals | pruned nine-shell children | total nodes |
|--|--|--|--:|--:|--:|
| 5/22 | 256,18458,499496,1848921,1364513,58264 | 104,138,144,122,70 | 3312756 | 78002 | 3789908 |
| 7/20 | 256,19108,525509,1879231,1450928,83192 | 104,143,170,146,124 | 3445387 | 67299 | 3958224 |
| 8/19 | 256,19157,527549,1864013,1385344,70124 | 104,192,194,179,105 | 3376131 | 68557 | 3866443 |

All 11,614,575 visits have no empty leaves, no zero-only leaves, and no zero-length internal bank. Counts reflect the independent half-circle algorithm rather than full-circle enumeration. The algorithm clips by exact integer endpoint comparison, with the initial candidate j obtained by exact corrected floor. All denominator sizes are ≤3000 by explicit bound guard, and x≤7, so length-comparison integer products are ≤7·3000^4<2^53. Floor correction checks integer inequalities rather than relying on approximate threshold comparisons. The execution used Node JIT with no approximation of the fractions.

```js
const A0=[1,2,4,5,7,8,10,11,13];
function fl(a,b){let q=Math.floor(a/b);while(q*b>a)q--;while((q+1)*b<=a)q++;return q}
function clip(X,v){let out=[];for(let [a,b,c,d] of X){let j=fl(a*v-13*b,14*b);if((14*j+13)*b<a*v)j++;for(;j<=v;j++){const p=14*j+1,q=14*j+13;if(p*d>c*v)break;if(q*b<a*v)continue;let l=p*b>a*v?[p,v]:[a,b],h=q*d<c*v?[q,v]:[c,d];if(l[0]*h[1]<=h[0]*l[1])out.push([...l,...h]);}}return out}
for(let omit of [3,4,5]){const H=A0.filter((_,i)=>i!==omit),missing=A0[omit];let counts=[0,0,0,0,0,0],maxB=[0,0,0,0,0],fast=0,pruned=0,zero=[],maxAt=[];
for(let mask=0;mask<256;mask++){let U=H.map((v,i)=>mask>>i&1?27-v:v),A=[[0,1,7,1]];for(let v of U)A=clip(A,v);function visit(A,last,w){let d=w.length,r=5-d;counts[d]++;let p=0,q=1;for(let [a,b,c,e] of A){let n=c*b-a*e,z=b*e;if(n*q>p*z){p=n;q=z}}
 if(!r){if(!A.length)throw Error(JSON.stringify({omit,mask,w,empty:1}));if(!p)zero.push({mask,w,A});return}
 if(!p)throw Error(JSON.stringify({omit,mask,w,internal:1}));let B=fl(12*r*q,(7-r)*p);if(B>3000)throw Error('guard');if(B>maxB[d]){maxB[d]=B;maxAt[d]=[mask,w]};let had=false;for(let v=last+1;v<=B;v++)if(!U.includes(v)){had=true;if(v===missing||v===27-missing){pruned++;continue}visit(clip(A,v),v,[...w,v])}if(!had)fast++}visit(A,0,[])}
console.log(JSON.stringify({omit,counts,maxB,maxAt,fast,pruned,zero}))}

```

This is a scoped arbitrary-height family theorem, not unrestricted LRC(14).
