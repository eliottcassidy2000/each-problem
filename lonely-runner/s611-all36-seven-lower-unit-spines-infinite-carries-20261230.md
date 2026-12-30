# S611: every seven lower unit-shell owner spine withstands six arbitrary lifts

Archive [S611 carry-fibre diagnostic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-976-from-mac-mini-2026-06-03-codex-s611-n14-carry-fiber-co.md) checked local Hamming-one/two +27 moves on AP and V*. This extends that literal carry statement to all magnitudes and unbounded extra speeds. Let L={1,2,4,5,7,8,10,11,13}. For each of the 36 seven-element subsets U⊂L, adjoin any six distinct positive integer speeds outside U. For the resulting bank V of thirteen speeds, write M(V)=max_t min_v||vt||.

**Theorem.** For every such V, M(V)≥1/14. Equality occurs only at AP={1,...,13} or V*={1,...,11,13,24}, which both contain every U. Every other bank has M≥1/14+10^-12.

This includes, after common positive scaling, arbitrary +27 carry magnitudes on at most two of the nine unit speeds in AP/V*, and on any of the other four speeds, provided all resulting speeds are positive distinct integers. It does not include arbitrary lifts that change seven or more owner representatives, nor all signed seven-spines.

Proof: use the exact infinite-height interval-tail recursion of the [reviewed S610 one-spine proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/704296f4ac68a121c81fe37df7f94f10a84d7983). With U fixed, in scaled x=14t on [0,7], intersect all closed safe intervals. If r of the six arbitrary speeds remain and the longest surviving interval has length l>0, choose B=floor(12r/((7−r)l)). If the next smallest speed is >B, the total bad mass of all r remaining speeds is strictly below the surviving interval length by the exact centered-primitive oscillation bound. Otherwise enumerate every possible next ascending speed ≤B. If a candidate is either antipodal minimal representative of either omitted shell, invoke the independently reviewed all-eight-shell theorem [here](https://github.com/eliottcassidy2000/each-problem/commit/a1270de9746bab7604685edb8997e0ddd741c9d7). No doubled equality bank can contain a seven-subset of L since only four entries of L are even. Thus every pruned branch has only the two permitted equality banks and the certified strict gap elsewhere.

The complete independent integer replay over all 36 U gives visits by depth:
    36,3483,329273,14669145,3712091,502949,7370
Total 19,224,347. Maximum B at depths 0..5:
    117,292,389,314,189,82.
There were 25,874 certified eight-shell prunes and 18,325,083 internal no-small-child live tails. There were no empty or zero-length internal nodes or nonpruned full leaves. In particular all 7,370 complete nonpruned leaves have positive interval length.

Uniform margin follows exactly as in S610, with H=389. The conservative rational lower bound on the strict tail surplus is 1/[686 H²(H+1)]; raising threshold by ε and trimming the interval reduces it by ≤22ε. The exact inequality 22·686·389²·390=890657247480<10^12 guarantees ε=10^-12. Fixed/full-leaf interval lengths are at least 1/(14H²) in physical time, and positive-length leaves survive the same trim. All pruned eight-shell subtrees already have the margin. AP and V* themselves attain M=1/14, with scaled half-circle safe points x=1,3,5.

**Replay.** Same literal intervals, integer comparisons, every cutoff guard ≤3000 ensures exact integer Number cross-product arithmetic:
```js
const L=[1,2,4,5,7,8,10,11,13];
function fl(a,b){let q=Math.floor(a/b);while(q*b>a)q--;while((q+1)*b<=a)q++;return q}
function clip(X,v){let out=[];for(let [a,b,c,d] of X){let j=fl(a*v-13*b,14*b);if((14*j+13)*b<a*v)j++;for(;j<=v;j++){const p=14*j+1,q=14*j+13;if(p*d>c*v)break;if(q*b<a*v)continue;let l=p*b>a*v?[p,v]:[a,b],h=q*d<c*v?[q,v]:[c,d];if(l[0]*h[1]<=h[0]*l[1])out.push([...l,...h]);}}return out}
let all=[];
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
 const U=L.filter((_,k)=>k!==i&&k!==j),omit=[L[i],27-L[i],L[j],27-L[j]];
 let A=[[0,1,7,1]];for(let v of U)A=clip(A,v);let counts=Array(7).fill(0),maxB=Array(6).fill(0),pruned=0,fast=0;
 function visit(A,last,w){let d=w.length,r=6-d;counts[d]++;let p=0,q=1;for(let [a,b,c,e] of A){let n=c*b-a*e,z=b*e;if(n*q>p*z){p=n;q=z}}
 if(!p)throw Error(JSON.stringify({i,j,w,zero:1}));if(!r)return;
 let B=fl(12*r*q,(7-r)*p);if(B>3000)throw Error('guard '+B);maxB[d]=Math.max(maxB[d],B);let had=false;for(let v=last+1;v<=B;v++)if(!U.includes(v)){had=true;if(omit.includes(v)){pruned++;continue}visit(clip(A,v),v,[...w,v])}if(!had)fast++}
 visit(A,0,[]);all.push({i,j,U,counts,maxB,pruned,fast})
}
console.log(all)
```
This is an infinite-height owner theorem covering every omitted pair of the *lower* minimal unit representatives. It does not make the whole Res27 quotient conservative: banks with no such seven literal speeds remain unproved.
