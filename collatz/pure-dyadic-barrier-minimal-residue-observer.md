# Pure-dyadic inverse filter: integer transfer and exact minimal residue observer

Follow Hadamard's least-counterexample pure-dyadic filter, and [Euler's independent aggregated transfer](https://github.com/eliottcassidy2000/each-problem/commit/3c1bc482c544088d256061de59ff6c26efe31a8d). This is a fixed-rank strict-multiplier exclusion for sufficiently large potential least counterexamples, not a Collatz proof.

Let Q=3^R. The shortcut parity prefix carries odd count a, time j and residue z=c 2^(−j) mod Q. Its two updates are (a,z/2) and (a+1,(3z+1)/2). For each r≤R let D_r(y) be minimal total halving cost of an r-odd inverse word feasible on y mod3^r, with each odd inverse step (2^e y−1)/3 and e≥1; use infinity if impossible. The strict inverse test excludes when 2^D 3^(a−r)<2^j. Since bitLength(3^k)=floor(log₂3^k)+1, all comparisons are exactly
```
D_r(z mod3^r) <= j - bitLength(3^(a-r)).
```
The pure multiplier test is the r=0 case D_0=0. Aggregate counts at (a,z), discarding any excluded transition. At fixed R this is O(B² R3^R) state updates through depth B and O(B3^R) storage; integer bit length O(B). For a≥R a single precomputed minimizing pair (r,D_r) for ratio 2^D_r/3^r suffices, so the per-transition factor R can be removed. Uniqueness of ratios holds by coprimality except the same pair.

The inverse-cost table itself needs only two passes per level across the doubling cycle on units. From a unit z, either first take one inverse-even move to 2z, then continue, or take the first inverse odd move immediately when 2z≡1 mod3. Its charge is
```
D_r(z)=min(1+D_r(2z), 1+D_(r-1)((2z−1)/3)).
```
The second term is absent unless the numerator is divisible by 3; all arithmetic for the second term is modulo 3^(r−1). On nonunits D_r=∞ for r≥1. Doubling is one cycle on units modulo 3^r. Every minimal wait to first inverse odd move occurs within one revolution (an extra revolution costs more), so two backwards passes starting at infinity compute the exact cyclic minimum. Precomputation O(3^R).

## Exact no-compression theorem for the formal residue barrier

Define the output G_R(z)=max_{0≤r≤R}(r log₂3−D_r(z mod3^r)). Equivalently output the minimizing pair for 2^D_r/3^r, with (0,0) allowed. A lossless residue observer must preserve this output under every subsequent formal word in the two residue updates, before imposing a particular finite-horizon survival condition.

For every R≥2 the exact minimal number of states of this observer is **7·3^(R−2)**. On units, no two distinct residues can be merged: D_r≥r, and the global maximum R(log₂3−1) occurs only at z=−1 (mod3^R), where the unique r=R all-one-halving inverse word is feasible. Indeed an inverse step with e=1 satisfies x+1=(2/3)(y+1), so R such steps are feasible precisely at z=−1 mod3^R. Since repeated halving cyclically permutes all 2·3^(R−1) unit residues (2 is primitive modulo 3^R), some finite all-zero word sends either of two distinct units, but not both, to this unique output maximum. All unit states are distinguishable.

All nonunits have G_R=0. Two nonunits congruent modulo 3^(R−1) have identical images under the odd update, and their even updates remain nonunits congruent at that precision. Hence they have identical outputs under arbitrary words. If two nonunits are not congruent modulo 3^(R−1), their next odd images are distinct units, which have just been shown distinguishable. A unit never shares an observer class with a nonunit, because a sequence of halvings reaches the positive output maximum from the unit and never from a nonunit. Therefore there are 2·3^(R−1)+3^(R−2) classes; R=1 has 3 classes. The same reduction preserves every truncated-depth output G_{min(a,R)}, since the unit states are kept exactly and nonunits always have output zero. At R=12 this is 413343 instead of 531441. After the first odd bit the actual strict-survivor transfer only visits units (the initial nonunit is 0 and the all-even branch dies); thus its reachable residue bank of 354294 units cannot be losslessly compressed by any equivalence preserving the full formal barrier under every word. This is NOT a lower bound for a specialized finite-horizon accepting automaton, which may merge histories that can never continue or can no longer hit the boundary.

A safe finite-horizon compression in the latter direction is to declare all continuations of a surviving state free once 3^(a−R)≥2^(B−R) (with a≥R): even steps consume at most one bit of excess each, while the absolute inverse barrier is ≤R(log₂3−1). The future minimum margin at time B is then still above every barrier. Such a state contributes exactly 2^(B−j) descendants without further residue processing.

## Independent replication and extension

R=12 exact integer tests reproduce 606507 words / 149339 states at B=26, 6984381 / 398463 at B=30, and at B=34 give 85830064 words in 821777 occupied (a,z)-states. These are counts of parity cylinders before physical affine intercept equalities, not trajectory convergence. The raw finite bound n>2^B3^B remains sufficient for the strict coefficient tests; no global counterexample upper bound follows.

```js
console.log((function(){
const R=12,B=34,INF=30000,Ds=[Int16Array.of(0)],Qs=[1];for(let r=1;r<=R;r++){let Q=Qs[r-1]*3;Qs.push(Q);let D=new Int16Array(Q);D.fill(INF);let M=2*Q/3,C=new Int32Array(M),z=1;for(let i=0;i<M;i++){C[i]=z;z=2*z%Q;if(i&&z===1&&i!==M-1)throw Error("orbit");}let v=INF;for(let j=2*M-1;j>=0;j--){let z=C[j%M],w=2*z%Q,stop=w%3===1?1+Ds[r-1][(w-1)/3]:INF;v=Math.min(INF,1+v,stop);if(j<M)D[z]=v;}Ds.push(D);}let Q=Qs[R],bl=Array.from({length:B+1},(_,a)=>(3n**BigInt(a)).toString(2).length),h0=new Int32Array(Q),h1=new Int32Array(Q);for(let z=0;z<Q;z++){h0[z]=(z+(z%2?Q:0))/2;let u=(3*z+1)%Q;h1[z]=(u+(u%2?Q:0))/2;}let lo=new Int16Array(Q),states=new Map([[0,1]]),summary=[];for(let j=1;j<=B;j++){let N=new Map();for(let [key,v] of states){let a=Math.floor(key/Q),z=key-a*Q;for(let bit=0;bit<2;bit++){let b=a+bit;if(bl[b]<=j)continue;let y=bit?h1[z]:h0[z],ok=true;for(let r=1;r<=Math.min(b,R);r++)if(Ds[r][y%Qs[r]]<=j-bl[b-r]){ok=false;break;}if(!ok)continue;let k=b*Q+y;N.set(k,(N.get(k)||0)+v);}}states=N;let total=0;for(let v of states.values())total+=v;summary.push([j,total,states.size]);}return summary;
})());
```
