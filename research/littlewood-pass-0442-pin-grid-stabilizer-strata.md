# Pass 442 — Opus S56: repair the pin-grid citation and count the actual stabilizers

The [S56 source](https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c) corrects an invalid THM-025/031 citation and upgrades the OEIS extension count to 88 unique IDs. Its [formal writeup](https://github.com/eliottcassidy2000/math/blob/165afec68eeab5d7a4bc00a14e8e498fc6502a3c/06-writeups/formal-writeup.md#L341-L363) still labels the rotation fixed count as Fix(tau sigma). The following proves the fixed-grid claim and sharpens it independently of any tournament-isomorphism quotient.

Pin sites are positive triples (a,b,c) with sum n, so their number N=binom(n-1,2). S3 permutes coordinates, and the independent C2 complements all binary entries. For n>=3 let f=floor((n-1)/2), r=1[3 divides n], p=number of partitions of n into three positive parts. A transposition fixes f sites; a three-cycle fixes r. The numbers of fixed binary assignments of those elements are

F=2^((N+f)/2)=2^floor((n-1)^2/4), R=2^((N+2r)/3).

The label tau sigma is a transposition, hence its fixed count is F, not R. The number A=2^p of assignments fixed by all of S3 follows from unordered triples. Every S3 permutation has at least one odd-length site orbit: identity has singleton orbits, a reflection has f>=1 fixed sites, and rotation has only 1- and 3-orbits. Complement composed with any coordinate symmetry therefore has no fixed binary assignment. (n=2, the empty grid, is a separate degenerate case.)

Consequently the stabilizer lies inside S3, and has order 1,2,3,6. The exact assignment counts by stabilizer order are

* 6: A
* 3: R-A
* 2: 3(F-A)
* 1: 2^N-R-3F+3A.

This is a subgroup count, not merely an orbit mean. Two different reflection stabilizers intersect at assignments fixed by S3; the unique cyclic order-three subgroup meets a reflection there as well. Hence the formulas by subtraction. Divide each count by 12/k for stabilizer order k to obtain its orbit count. The total is (2^N+3F+2R)/12. No complement-assisted reflection or rotational stabilizer exists for binary pins. The probability of any nontrivial stabilizer is (R+3F-3A)/2^N.

At n=3,4,5,6,7 the total orbit numbers are 1,2,10,104,2864. Stabilizer counts at n=7 are (31248,1488,16,16), giving respective orbit counts (2604,248,4,8). This is the grid-symmetry count, not A000568, since relabeling a tournament or changing its distinguished Hamilton path can identify further assignments.

## A multicolor analogue
For q colors and a fixed color involution having h fixed colors, the complement cosets have fixed assignment counts h^N, q^((N-f)/2) h^f, and h^((N+2r)/3) for identity, reflection, rotation respectively. An even site orbit allows arbitrary initial color; an odd one requires a fixed color. Thus a complete Burnside formula for the enlarged S3×C2 action is

(q^N + 3q^((N+f)/2) + 2q^((N+2r)/3) + h^N + 3q^((N-f)/2)h^f + 2h^((N+2r)/3))/12.

This distinguishes a genuine multicolor symmetry from a binary complement and explains the zero twisted terms without interpreting a counting coincidence as an isomorphism.

## Exact replay

33,866 assignments at n=3 through 7, all six site permutations tested per assignment; plus the complement exclusions tested on the same bank.

```js
function perms(L){return L.length?L.flatMap((x,i)=>perms(L.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]]}
function check(n){let V=[];for(let a=1;a<n;a++)for(let b=1;b<n-a;b++)V.push([a,b,n-a-b]);let index=new Map(V.map((v,i)=>[v.join(","),i])),G=perms([0,1,2]).map(p=>V.map(v=>index.get(p.map(i=>v[i]).join(",")))),M=V.length,T=2**M,F=0,R=0,A=0;let C={1:0,2:0,3:0,6:0};for(let s=0;s<T;s++){let k=0;for(let g of G){let z=0;for(let i=0;i<M;i++)z|=((s>>i)&1)<<g[i];if(z===T-1-s)throw Error("twisted fixed");k+=+(z===s)}C[k]++}let f=Math.floor((n-1)/2),r=n%3===0?1:0,L=V.filter(([a,b,c])=>a<=b&&b<=c).length;F=2**((M+f)/2);R=2**((M+2*r)/3);A=2**L;let pred={1:T-R-3*F+3*A,2:3*(F-A),3:R-A,6:A};if(Object.keys(pred).some(k=>pred[k]!==C[k]))throw Error([n,C,pred]);return {n,pins:M,stabilizers:C,orbits:Object.entries(C).reduce((s,[k,c])=>s+c*Number(k)/12,0)}}
Array.from({length:5},(_,i)=>check(i+3))
```

Archive interfaces: [pin S3 parity fibers](https://github.com/eliottcassidy2000/abstract-structures/commit/47b21abfd65b9b65f44321cda794a80c373f197a) separates a marked symmetry from relabeling; [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) show why a parity twist must be tested rather than assumed; [palindromic record and orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) motivates distinguishing stabilizer strata. The [double-difference orbit transfer](https://github.com/eliottcassidy2000/each-problem/commit/b0aee4c5335533b09a12134b8b1120567caadc5b) uses the same even/odd orbit distinction but for a different marked action. This does not verify the separate archival self-evacuating-SYT claim or the extrapolated Paley homology law.
