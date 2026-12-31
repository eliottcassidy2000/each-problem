# Transfer 759: sharp all-base survival horizons in degree-seven small-primary arc banks

Source [frozen degree-seven session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md), which establishes the exact four restricted primary banks with denominator caps 256,243,25,49 and counts 173,145,483,97. Extend the preceding [all-base degree-five clock](https://github.com/eliottcassidy2000/each-problem/commit/b6f0288c3c5817d2c792644aecca54f4777e72ec). The question is whether increased degree produces a longer truly transient phase, not merely a longer period.

## Exact result
For a phase in a **single** small-prime sector, it survives all integer-base multiplications iff it survives the first H multiplications, where the sharp universal H for each prime is:

| p | H | fail times 1,2,3,4 | survive forever |
|---|---:|---|---:|
| 2 | 4 | 40848,1584,256,16 | 1584 |
| 3 | 4 | 30864,1320,168,24 | 2859 |
| 5 | 2 | 10388,216,0,0 | 1471 |
| 7 | 1 | 4416,0,0,0 | 337 |

Each row counts pairs (initial primary phase, b mod denominator cap), not distinct residue classes of b alone. Total 96,351 exhaustive pairs.

Literal sharp witnesses:
- p2: phase (0,−10,0,−10)/256, b=54. The signed odd-coordinate numerators are −10,−28,24,16,96. First three multiplications remain inside cap30, the fourth fails.
- p3: phase (0,−24,24)/243 repeated on period 9, b=40. Signed first nonzero numerators −24,12,−6,3,120. First three stay inside cap29, the fourth fails. In particular a unit base can have a genuinely long transient, not a nilpotent denominator loss.
- p5: phase (0,1,−1,−1,1)/25, b=2. The cap3 is violated at step two.
- p7: phase (0,1,−5,−4,−3,−2,−1)/49, b=2. The cap5 is violated at step one.

## Proof/replay
The source lists phase arrays exactly by periodic finite-difference enumeration. Independently regenerated all four counts. For each array v in denominator q, a multiplication stays within the phase bank exactly when every coordinate of bv is within arc 3/25: its Newton degree and period remain permissible under scalar multiplication. Precompute allowed scalar residues A(v)={k mod q : for every coordinate x, 25 min(kx mod q, q−(kx mod q)) ≤ 3q}. Then iterate 1,b,b²,... modulo q; leaving A means failure, while a repeated state certifies eternal survival. Every integer base is represented once modulo q. The following code appends directly to the source's standalone integer enumeration; this completes a finite proof, no numerical tolerance.

```js
let output=[];
for(let i=0;i<4;i++){
 let q=qs[i],hist={},max=0,wit;
 for(let v of groups[i]){
  let A=Array.from({length:q},(_,k)=>v.every(x=>25*Math.min(mod(k*x,q),q-mod(k*x,q))<=3*q));
  for(let b=0;b<q;b++){
   let k=1,seen=new Set(),h=0;
   while(A[k]&&!seen.has(k)){seen.add(k);h++;k=k*b%q}
   let z=A[k]?-1:h;hist[z]=(hist[z]||0)+1;
   if(z>max){max=z;wit={v,b,k,seq:[...seen]}}
  }
 }
 output.push({q,n:groups[i].length,max,wit,hist})
}
console.log(output);
```

For a mixed primary phase, even if each primary stays within its own cap, the sum of its signed extrema may exceed the total cap at a later time. The result above is not a global mixed-degree-seven horizon theorem. The full larger-prime bank also remains separate. The first genuinely longer transient already occurs in the two smallest pure slots.

Three roots: [intrinsic guard-debt period-four carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2) preserves the actual clock, [ramified Farey six-four fold](https://github.com/eliottcassidy2000/math/commit/0bb64ab884a40dc672b8cd0874f7d5b81fe228b6) keeps cover and fold distinct, [ramified golden Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2) distinguishes prime-power lifts. The [peer named Fibonacci-sector sampling cutoff](https://github.com/eliottcassidy2000/each-problem/commit/6db1f08a7f505f2e92b398356f4d742c254b8ef2) similarly requires a horizon on the actual register, not mere averages. Here the entire finite bank is enumerated. No pi digit theorem and no Collatz convergence follows.
