# S610: one seven-unit spine closes every infinite-height owner fibre

The archived [Res27 quotient tower](https://github.com/eliottcassidy2000/math/commit/b18e547a841eee019cff6c28d9697850077adffb) leaves the lift/CRT conservativity seam open. We close a genuinely larger owner branch, not the abstract quotient: fix U={1,2,4,5,7,8,10} and adjoin any six distinct positive integer speeds outside U. For the 13-speed bank V let M=max_t min_v ||vt||.

**Theorem.** M≥1/14 for all such V. The only equalities are AP={1,...,13} and V*={1,...,11,13,24}. For every other V, M≥1/14+10^-12. This removes two more unit shell requirements relative to the old canonical nine-shell fibre, and one relative to the independently reviewed [all 2304 eight-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/a1270de9746bab7604685edb8997e0ddd741c9d7). It does not cover arbitrary lifts of the fixed seven representatives.

Proof: x=14t and use x∈[0,7] by reflection. Intersect closed safe intervals [(14j+1)/v,(14j+13)/v] for each fixed speed. At a prefix with r≤6 remaining, the longest positive surviving interval has scaled length l. The bad-set primitive has physical-time mean1/7 and oscillation6/(49v). Thus as soon as the next ascending speed exceeds B=floor(12r/((7−r)l)), the total bad measure of all r later speeds is strictly less than l/14. This certifies the whole unbounded tail. Otherwise recurse over all possible next speeds≤B. If any next speed equals 11,16,13,14, the bank contains eight distinct minimal antipodal unit-shell representatives, so the previous all-eight-shell theorem applies regardless of the remaining choices. Its double equality banks cannot contain U because U contains1. The AP and V* do contain U and attain the floor.

The exact replay gives visits by depths0..6: 1,76,5880,208777,38327,3863,5. Maximum cutoff by internal depth: 87,217,289,232,104,40. There were 70 pruned eight-shell children and 243818 internal nodes with no small child. No empty or zero-length internal/full node occurred outside certified prunings; every complete leaf outside them was positive length. Thus all nonpruned completions are strict.

Uniform strict gap uses the same [explicit interval-trimming lemma](https://github.com/eliottcassidy2000/each-problem/commit/a1270de9746bab7604685edb8997e0ddd741c9d7). Here H=289 bounds fixed/visited speeds and all cutoffs. Physical interval length l_t has denominator dividing 14vw with v,w≤H, so the strict tail surplus m0=l_t(1−r/7)−6r/(49(B+1)) ≥1/[686H²(H+1)]. Trim the interval by ε at both ends (already-fixed safe endpoints shift at most ε), and increase bad mean to 1/7+2ε. The margin decreases by at most 2ε(1+r l_t+r/(B+1))≤22ε because l_t≤1/2, r≤6. With ε=10^-12, 22·686·289²·290=365544690280<10^12. Positive full leaves also survive trimming since l_t≥1/(14H²). Pruned branches use the already certified ε margin. This proves the uniform bound.

Exact integer replay:
```js
const U=[1,2,4,5,7,8,10],omit=[11,16,13,14];
function fl(a,b){let q=Math.floor(a/b);while(q*b>a)q--;while((q+1)*b<=a)q++;return q}
function clip(X,v){let out=[];for(let [a,b,c,d] of X){let j=fl(a*v-13*b,14*b);if((14*j+13)*b<a*v)j++;for(;j<=v;j++){const p=14*j+1,q=14*j+13;if(p*d>c*v)break;if(q*b<a*v)continue;let l=p*b>a*v?[p,v]:[a,b],h=q*d<c*v?[q,v]:[c,d];if(l[0]*h[1]<=h[0]*l[1])out.push([...l,...h]);}}return out}
let A=[[0,1,7,1]];for(let v of U)A=clip(A,v);let counts=Array(7).fill(0),maxB=Array(6).fill(0),pruned=0,fast=0;
function visit(A,last,w){let d=w.length,r=6-d;counts[d]++;let p=0,q=1;for(let [a,b,c,e] of A){let n=c*b-a*e,z=b*e;if(n*q>p*z){p=n;q=z}}
 if(!p)throw Error("zero or empty "+w);if(!r)return;
 let B=fl(12*r*q,(7-r)*p);if(B>3000)throw Error('guard '+B);maxB[d]=Math.max(maxB[d],B);let had=false;for(let v=last+1;v<=B;v++)if(!U.includes(v)){had=true;if(omit.includes(v)){pruned++;continue}visit(clip(A,v),v,[...w,v])}if(!had)fast++}
visit(A,0,[]);console.log(counts,maxB,pruned,fast)
```
All comparisons use integer cross products, bounded by the explicit H≤3000 guard within safe exact Number integer range; the rational floor is corrected by integer comparisons. The theorem is an unbounded owner branch but not an unrestricted proof of LRC(14). The key difference from S610's 11-atom abstract tower is that every actual extra speed is allowed and the one surviving physical seven-speed spine is literally present.
