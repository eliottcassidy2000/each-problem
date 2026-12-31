# S599h: multi-gate clock lift and exact bounded Farey census to n=14
2026-12-31. Pass 2009, actual1745/raw1746. Independently audited by arithmetic_bridges.
Pinned [S599h](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-975-from-opus-2026-06-03-opus-s599h-efficient-lrc-pipe.md), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-efficient-proof-pipeline-up-to-14-and-formalization-s599.md), [actual code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_prove_up_to_14_s599h.py). The no-multiple 1/n witness is elementary and valid. Its sharp-loose census n<=8 was bounded and selected worst candidates by floats, not global. The physical shell fold is not valid without lift controls (see S599g). This transfer supplies a genuinely exact multi-gate local bound and bounded-window minima through n=14, without invoking any uncertain global LRC status.

## All-clock multi-gate lifting
Let q>=2 be any integer, split a set of positive integer speeds V into gates W={v∈V:q divides v} and unmarked U=V\W. W'=W/q. Write p0(A,α) for Haar measure of simultaneous clearance at least α for speed set A, α∈[0,1/2].
At times t=(j+z)/q, j=0,...,q−1 and z∈[0,1), all gated phases depend only on z, not j. For an unmarked u, d=gcd(u,q); as j varies its phases are q/d equally spaced circle points (translated by uz/q), each repeated d times. An open bad arc of length 2α can contain at most ceil(2qα/d) of those distinct points. Thus with
C_q(α)=Σ_{u∈U} d ceil(2qα/d)
at least (q−C_q(α))_+ of the q lifts are good whenever z is good for W'. Integration dt=dz/q gives
p0(V,α) >= (1−C_q(α)/q)_+ p0(W',α).
For any weak gated witness, even an isolated one, C<q gives a weak witness for V. If gated mass is positive, C<q implies positive physical mass, hence a strict witness (equality times are finite). This is a simultaneous multiple-gate lift, independent of how large the unmarked speeds are. It complements [the directional single-gate lift](https://github.com/eliottcassidy2000/each-problem/commit/6e70934026012bdded2c614a77dea737eb73afc1).

For q=n, native floor α=1/n, each unmarked cost equals max(2,d). At α=2/(2n−1), d=1 costs3, d=2 costs4, d>=3 costs d. For prime n, with k>=1 unmarked and g=n−1−k gated, the native floor is certified whenever 2k<n and the gate subproblem has M(W')>=1/n. The Farey floor is certified whenever 3k<n and M(W')>=2/(2n−1); smaller-runner LRC(g+1), if available, gives M(W')>=1/(g+1)>=1/(n−1)>2/(2n−1), yielding strictly positive mass. No such induction is required if all W' are odd (then z=1/2 gives 1/2). More generally at prime q and k unmarked speeds, any α≤min(M(W'), floor((q−1)/k)/(2q)) is certified by this grid. For n=14 let a,b,c count unmarked speeds of gcd1,2,7 with14. Native gate cost is 2a+2b+7c; Farey cost 3a+4b+7c. Costs <14 and an admissible gated witness suffice. This is a genuine multi-gate criterion, not a closure of all C' configurations.

## Complete exact finite-window minima, n=9..14
For primitive n−1-element speed sets in [1,2n] containing n or 2n, the exact minimum values of M are as follows (B=2n):
| n | exact min M | witness V |
|---|---|---|
| 9 | 1/8 | 1,2,3,4,5,6,7,9 |
| 10 | 1/9 | 1,2,3,4,5,6,7,8,10 |
| 11 | 3/31 | 2,6,8,9,10,11,13,14,17,19 |
| 12 | 1/11 | 1,2,3,4,5,6,7,8,9,10,12 |
| 13 | 1/12 | 1,2,3,4,5,6,7,8,9,10,11,13 |
| 14 | 1/13 | 1,2,3,4,5,6,7,8,9,10,11,12,14 |

Each min is STRICTLY larger than 2/(2n−1). Thus the source's equality pattern through n=8 does not continue even in the same window. At n=14 this verifies all 27,041,546 primitive gate-containing banks in [1,28], without enumerating over millions of physical boards. There is no claim outside this bounded range.

### Proof of exact coverage search
All maxima of the lower envelope of the piecewise-linear distances occur either at a single-runner peak or an intersection of two affine pieces with opposite slopes. Thus the denominator divides 2v or v+w and is <=4n. (The larger bank of ALL fractions j/d, d<=4n, 0<=j<=d/2 suffices; reflection covers the other half.) All attained clearance values there have denominator <=4n.

For a target α, compute for each such fraction the **strict** safe mask on labels 1,...,2n, using only integer modular inequalities. Remove masks smaller than n−1 or missing both gate labels, and remove any mask contained in another mask. A candidate set without a strict witness must hit the complement of every maximal mask. It must also hit the gate set {n,2n} and the set of odd labels. The latter is exactly the primitive criterion here: for n>=4, there are <n−1 multiples of any prime>=3 in [1,2n]. Conversely a hitting set of size <=n−1 extends to a candidate of size exactly n−1, preserving both its gate and its primitivity.

Find such a hitting set by branching on the elements of an unhit constraint, memoizing selected labels. A family of pairwise disjoint unhit constraints lower bounds the remaining number of labels by its cardinality, allowing exact pruning. If all branches fail, EVERY candidate has M>α. Binary search the sorted fractions of denominator <=4n. At the first value with an uncovered board, prove its exact maximum by the same full clock scan. Because all possible maxima are in the fraction list, the immediately preceding strict-coverage certificate proves the matching lower bound. The predecessor values for n9..14 are 4/33,4/37,2/21,4/45,4/49,4/53 respectively. Lower certificate visits 389,620,671,1567,1901,3118 recursion calls; upper certificate visits 9,10,295,12,13,14. At the lower Farey target n14 there are 281 distinct eligible weak-safe masks, 99 maximal masks and a 1,637-call no-counterexample certificate. Primitive candidate count is binom(28,13)−binom(26,13)−14=27,041,546.

### Compact replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}
for(let n=9;n<=14;n++){
 let B=2*n,k=n-1,gm=(1<<(n-1))|(1<<(2*n-1)),odd=0;
 for(let a=1;a<=B;a+=2)odd|=1<<(a-1);
 let full=(1<<B)-1,pts=[];
 for(let d=1;d<=2*B;d++)for(let j=0;j<=Math.floor(d/2);j++)if(gcd(j,d)===1||j===0&&d===1)pts.push([j,d]);
 pts.sort(([a,b],[c,d])=>a*d-c*b);
 function check([num,den]){
   let masks=new Set();
   for(let [j,d] of pts){let mask=0;for(let v=1;v<=B;v++){let r=j*v%d;if(Math.min(r,d-r)*den>num*d)mask|=1<<(v-1)}if(pop(mask)>=k&&(mask&gm))masks.add(mask)}
   let max=[];for(let x of [...masks].sort((a,b)=>pop(b)-pop(a)))if(!max.some(y=>(x&y)===x))max.push(x);
   let cs=[gm,odd,...max.map(x=>full^x)].sort((a,b)=>pop(a)-pop(b)),seen=new Set(),calls=0;
   function go(x,d){calls++;if(seen.has(x))return null;seen.add(x);let miss=0,pack=0,used=0;
     for(let c of cs)if(!(x&c)){if(!miss)miss=c;if(!(used&c)){used|=c;pack++;if(d+pack>k)return null}}
     if(!miss)return x;if(d===k)return null;
     for(let z=miss;z;z&=z-1){let r=go(x|(z&-z),d+1);if(r!==null)return r}return null}
   let ans=go(0,0);if(ans!==null)for(let i=0;pop(ans)<k;i++)if(!(ans>>i&1))ans|=1<<i;
   return {V:ans===null?null:Array.from({length:B},(_,i)=>i+1).filter(i=>ans>>(i-1)&1),calls};
 }
 let lo=0,hi=pts.length-1;while(lo+1<hi){let mid=(lo+hi)>>1;if(check(pts[mid]).V)hi=mid;else lo=mid}
 let r=check(pts[hi]),prev=check(pts[lo]),bn=0,bd=1;
 for(let[j,d]of pts){let m=d;for(let a of r.V){let z=a*j%d;m=Math.min(m,z,d-z)}if(m*bd>bn*d){bn=m;bd=d}}
 if(bn*pts[hi][1]!==bd*pts[hi][0]||prev.V)throw Error("certificate");
 console.log(n,pts[hi],r.V,prev.calls,r.calls);
}
```
31,200 random exact phase-grid cost checks, 655,200 actual j-lifts, no violations. The bounded search is exhaustive by branching, not sampling. A separate submask coverage replay confirmed the Farey floor on all primitive gate banks n=3..13; at n14 the hitting-set method completed the exact certificate much faster. The C' conjecture and native LRC(14) outside [1,28] remain open in this work.

## Connections
- [Exact one-sided gate lift](https://github.com/eliottcassidy2000/each-problem/commit/6e70934026012bdded2c614a77dea737eb73afc1) now upgrades from one marked multiple to arbitrary simultaneous gates via conditional mass.
- [High-entry AP multiple tower](https://github.com/eliottcassidy2000/each-problem/commit/4f6956436398f49d9aad2af459a0836e75be4c55) is a separate all-height family, not extrapolation from the finite minima.
- [S599g lift obstruction](https://github.com/eliottcassidy2000/each-problem/commit/735aef4fa89a8d643bb48978008dfe959017c829): finite sample geometry alone never controls unrestricted lifted speeds.
