# S140 transfer 742: signed multiplier coverage does not force AP rigidity

Source logical index 3024, klein:2026-07-05:S140, [actual close-out, scripts and reflection](https://github.com/eliottcassidy2000/math/commit/8757c59b33b690d48b38d05f206b46fa03609b94). The reported 12,093-family finite census is evidence for the gap, NOT a proof of global boundedness or of the rigidity conjecture. Its primary qcap is sufficient for its sampled heights via the merge-grid theorem; the assertion that the r=1 case "12 nonzero residues = 1..12" requires a missing distinctness argument. We supply that argument under the actual global-max premise, and test the stronger every-multiplier signed local-peak requirement at the first Farey candidates.

## Exact necessary modular condition (including signs)

Suppose a named positive integer bank has global min-distance maximum r/q in lowest terms, 0<r/q<1/2, attained at time a/q. The denominator of the reduced time need not coincide with the height denominator; this test is for the stated case where it does. More generally the same test works on any known time grid having a positive maximum of numerator r and denominator q; the coprimality condition is used below. Since gcd(a,q)=1, multiplication by a merely changes the residue bank. Work at t=1/q with signed residues R. All folded labels w=min(x mod q,q-x mod q) satisfy w>=r.

For EVERY integer multiplier k, 1<=k<q, either:
- SOME site has folded value strictly below r at k/q; or
- at least one site has signed residue +r and another has signed residue -r at k/q.

Indeed if no site is below r then the grid value must be exactly r/q. At an actual global maximum less than 1/2, the active sites must include BOTH distance slopes (positive speeds). Otherwise a short motion to one side increases the minimum. Conversely, the stated two conditions give exact grid maximum r/q at the first grid point, and make every equal-height grid point a strict local maximum of the actual piecewise-linear function. They do NOT assert that all other physical times stay below r/q.

For gcd(r,q)=1 the exact finite test has a small weighted set-cover form. Folded labels w=r,...,floor(q/2) give strict masks S_w={k:1<=k<=floor(q/2), ||wk/q||<r/q}, and equality masks E_w with equality. For nonunit k no equality can occur; for unit k the single possible equality folded class is w=fold(r k^{-1} mod q). A single label of either sign contributes S_w at cost one; a pair of opposite signs contributes S_w union E_w at cost two. The special half class q/2 can never bind at an interior coprime height, so needs only one option. Because all labels are >=r, k=1 needs the opposite pair at w=r. Thus the minimum number of runners passing this exact necessary signed test is a finite weighted covering number, forced pair included. Repeated equal-sign labels do not change the test. It can be enumerated by branching on an uncovered k and trying the options that cover it; choosing a single and double of the same w cannot improve a minimum because the double contains the single mask. Reflection gives the omitted k>q/2 checks.

## Corrected r=1 argument and its boundary

At r=1, q prime, and exactly q-1 runners, every unit multiplier must have both signed equality binders (strict hits cannot occur). For each w=1,...,(q-1)/2 this forces the two residues ±w. Therefore the q-1 residues occur exactly once each. In particular the source q=13 conclusion follows, but from global two-sided peak binding at EVERY nonzero k, not from nonzeroness at one k.

Even this full signed rigidity cannot force the physical AP. For any H divisible by 13, the 12 speeds H+1,...,H+12 have every nonzero residue exactly once and each t=k/13, 1<=k<=12, is a strict local maximum of height 1/13. Yet t=1/(2(H+12)) gives margin (H+1)/(2(H+12)), tending to 1/2. Thus all twelve actual two-sided local peaks and their complete residue deck can survive when the global maximum is large. This refutes the LOCAL-to-GLOBAL inference, not the conjectured AP rigidity under the true global-maximum premise.

## First candidate census: all survive the stronger modular test

Assuming the 12-runner lower bound 1/13, the source Farey window for reduced heights r/q in [1/13,2/25) is 12.5r<q<=13r. For each of the nine candidates through r=7 the signed multiplier minimum and one optimal choice are below. Notation w* means both +w and -w; unstarred means one sign (either is fine).

| r/q | min labels | optimal folded bank | branch nodes |
|--|--:|--|--:|
| 1/13 |12| 1*,2*,3*,4*,5*,6* |5|
| 3/38 |10| 3*,19,12,7*,5*,4,9 |131|
| 4/51 |10| 4*,24,17,13,16,10,7,9,18 |671|
| 5/63 |9| 5*,9,31,21,8,13,22,23 |163|
| 5/64 |8| 5*,32,20,12,29,30,28 |348|
| 6/77 |11| 6*,11,7,36,25,19,16,17,8,10 |3647|
| 7/88 |10| 7*,44,8,30,18,37*,10,38 |3278|
| 7/89 |10| 7*,43,8,29,18,38,37,25,33 |29830|
| 7/90 |9| 7*,30,45,25,32,24,12,18 |1744|

All eight non-AP candidates remain viable in the exact fixed-grid signed necessary test, even after adding the two-sided binding at EVERY equal-height multiplier. These are NOT global counterexamples: lift each bank to 12 distinct positive speeds using repeated r residues as needed, shift to near-equal large heights, and the actual true maximum again tends to 1/2. For r>1 arrange two copies of residue r consecutively at difference q; since gcd(r,q)=1 this makes the physical bank primitive. The r=1 example already primitive. Thus nonzero residues, all-grid upper bounds, and physical local slope signs are insufficient unless a mechanism controls off-grid times. The same issue applies to the source assertion of global boundedness inferred from the finite census.

## Exact replay

This is exhaustive only for the stated nine modular covering minima, not for infinite speed banks. Every final bank is independently checked at every literal multiplier (including nonunits), after padding to twelve labels. Bounded bitset search:
```js
function minBank(r,q){let K=Math.floor(q/2),all=(1n<<BigInt(K))-1n,opts=[];for(let w=r;w<=K;w++){let s=0n,e=0n;for(let k=1;k<=K;k++){let x=w*k%q,d=Math.min(x,q-x),b=1n<<BigInt(k-1);if(d<r)s|=b;else if(d===r)e|=b}opts.push({w,c:1,mask:s});if(2*w!==q&&e)opts.push({w,c:2,mask:s|e})}let start=opts.find(x=>x.w===r&&x.c===2),rest=opts.filter(x=>x.w!==r);let best=13,bestL=null,nodes=0,memo=new Map;function rec(mask,c,L){if(c>=best)return;if(mask===all){best=c;bestL=L;return}let old=memo.get(mask);if(old!==undefined&&old<=c)return;memo.set(mask,c);nodes++;let chosen=null;for(let k=0;k<K;k++){let bit=1n<<BigInt(k);if(mask&bit)continue;let choices=rest.filter(x=>x.mask&bit);if(!choices.length)return;if(!chosen||choices.length<chosen.length)chosen=choices}chosen.sort((a,b)=>{let z=x=>{let n=0;for(let s=x.mask&~mask;s;s&=s-1n)n++;return n/x.c};return z(b)-z(a)});for(let o of chosen)rec(mask|o.mask,c+o.c,[...L,[o.w,o.c]])}rec(start.mask,2,[[r,2]]);return {r,q,best,bestL,nodes}}
for(let [r,q] of [[1,13],[3,38],[4,51],[5,63],[5,64],[6,77],[7,88],[7,89],[7,90]]){let z=minBank(r,q),V=z.bestL.flatMap(([w,c])=>c===1?[w]:[w,q-w]);while(V.length<12)V.push(r);let checks=0;for(let k=1;k<q;k++){let v=V.map(w=>w*k%q),d=Math.min(...v.map(x=>Math.min(x,q-x)));if(d>r||d===r&&!(v.includes(r)&&v.includes(q-r)))throw Error("bad");checks++}console.log(z,checks)}
```

Fresh archive lenses:
- [Two-checksum signed pair covers](https://github.com/eliottcassidy2000/math/commit/48b846d76be930761c6678216c5e223d28248eac): sign-bearing constraints cannot be replaced by bare pair coverage.
- [Raw gap residues versus folded penultimate-rail read](https://github.com/eliottcassidy2000/math/commit/4371653d47abe329645b987c5ab8ecbc06b07305): a literal local read can be preserved while the full physical process changes.
- [Gilbreath peak checks under weaker wheels](https://github.com/eliottcassidy2000/math/commit/7fbb8112606f3ecb701df7b429b292189aed4d8b): actual marked corridor matters even when the final local witness agrees.

Peer [conductance twins with different primitive ratios](https://github.com/eliottcassidy2000/each-problem/commit/8e3363eb355ce1b6323a7a7f45a4ce6c1a0d5e38) similarly show that exact residue data and aggregate clock weights cannot reconstruct the relation lattice at arbitrary heights. Here even full signed multiplier local-max incidence loses the off-grid heights. A possible next ingredient is the smallest bank of additional rational grids that separates bounded lifts while preserving actual relations. No general LRC13 or LRC14 proof asserted.
