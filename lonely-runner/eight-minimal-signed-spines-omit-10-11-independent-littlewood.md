# Independent half-circle exact replay: eight-shell omissions 10/17 and 11/16
30 December 2026. This is the remaining two omitted-shell batches of the [three-batch proof](https://github.com/eliottcassidy2000/each-problem/commit/412a8b85a3d2afbd2c7fc874ebbf9ced7c391953). The theorem, rational clipping, discrepancy cutoff, and nine-shell pruning proof are identical there; here we give an independent half-circle exact execution for these two omissions.

For each omitted pair {10,17} or {11,16}, choose one representative from each other shell {a,27−a}, a∈{1,2,4,5,7,8,10,11,13}. Add any five distinct positive speeds outside the eight fixed representatives, with arbitrary height. Result M≥1/14, equality exactly the AP, V*, and their doubles. This statement follows via the same analytic tails and already proved all512 nine-shell subtrees, with no empty/nonpositive leaves in the remaining finite exact recursion.

| omitted pair | counts by depths 0..5 | max B by depth0..4 | no-small-child internal nodes | pruned nine-shell branches | total |
|--|--|--|--:|--:|--:|
| 10/17 | 256,19414,537502,1880363,1464624,65567 | 104,143,156,126,69 | 3469561 | 62315 | 3967726 |
| 11/16 | 256,19341,537672,1961298,1466359,52934 | 104,144,156,125,89 | 3550951 | 64117 | 4037860 |

All 8,005,586 node visits pass. No internal zero-length, no empty or isolated-only full leaves. This is not unrestricted LRC14.

```js
const A0=[1,2,4,5,7,8,10,11,13];
function fl(a,b){let q=Math.floor(a/b);while(q*b>a)q--;while((q+1)*b<=a)q++;return q}
function clip(X,v){let out=[];for(let [a,b,c,d] of X){let j=fl(a*v-13*b,14*b);if((14*j+13)*b<a*v)j++;for(;j<=v;j++){const p=14*j+1,q=14*j+13;if(p*d>c*v)break;if(q*b<a*v)continue;let l=p*b>a*v?[p,v]:[a,b],h=q*d<c*v?[q,v]:[c,d];if(l[0]*h[1]<=h[0]*l[1])out.push([...l,...h]);}}return out}
for(let omit of [6,7]){const H=A0.filter((_,i)=>i!==omit),missing=A0[omit];let counts=[0,0,0,0,0,0],maxB=[0,0,0,0,0],fast=0,pruned=0,zero=[],maxAt=[];
for(let mask=0;mask<256;mask++){let U=H.map((v,i)=>mask>>i&1?27-v:v),A=[[0,1,7,1]];for(let v of U)A=clip(A,v);function visit(A,last,w){let d=w.length,r=5-d;counts[d]++;let p=0,q=1;for(let [a,b,c,e] of A){let n=c*b-a*e,z=b*e;if(n*q>p*z){p=n;q=z}}
 if(!r){if(!A.length)throw Error(JSON.stringify({omit,mask,w,empty:1}));if(!p)zero.push({mask,w,A});return}
 if(!p)throw Error(JSON.stringify({omit,mask,w,internal:1}));let B=fl(12*r*q,(7-r)*p);if(B>3000)throw Error('guard');if(B>maxB[d]){maxB[d]=B;maxAt[d]=[mask,w]};let had=false;for(let v=last+1;v<=B;v++)if(!U.includes(v)){had=true;if(v===missing||v===27-missing){pruned++;continue}visit(clip(A,v),v,[...w,v])}if(!had)fast++}visit(A,0,[])}
console.log(JSON.stringify({omit,counts,maxB,maxAt,fast,pruned,zero}))}

```
