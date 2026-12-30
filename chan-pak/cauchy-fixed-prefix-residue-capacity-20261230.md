# Fixed-prefix physical capacity is parity-split and residue-local

Extension of [Hardy's fixed-prefix capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/f1058546bad77b392a70704a1dbddb8a4e2c2d09) and [Fermat's modular image](https://github.com/eliottcassidy2000/each-problem/commit/2920e8a4b4e7675501d3227f970f0c352e53b113). Keep F(L)=h f(L-1)+RL-e(L mod2) with h,R>0 and the recurrence in those sources. For realized prefixes F is odd.

Define two capacities:
[
c_0={1\over h}\log{R+h/2\over R},\qquad
c_1={1\over h}\log{R+h\over R+h/2}.
]
Here subscript 0 means even L and subscript 1 means odd L. Then c0>c1 and c0+c1 is Hardy's capacity.

**Theorem.** Let q be any positive odd divisor of h, g=gcd(R,q), a a residue modulo q, b in {0,1}. With parameters counted with multiplicity,
[
\#\{L\ge1:F(L)\le X, L\equiv b\pmod2,F(L)\equiv a\pmod q\}
={g\over q}\mathbf1_{g\mid a+eb}\,c_b X+O_{h,R,e,q}(\sqrt X).
]
Consequently for a fixed finite bank of realized odd-height prefixes with q dividing every initial h_i, the relative upper density of attained odd integers **in each individual residue class a mod q** is at most
[
\min\left(1,2\sum_i g_i\sum_{b:\, g_i\mid a+e_i b}c_{i,b}\right).
]
Eventual odd coverage requires each of the q local capacities to be at least 1. This is a weighted residue Hall-style necessary condition, not sufficient: images can overlap and leave holes. When g=q, a branch contributes to just one physical residue; it pays its own c_b, not half of the total capacity.

**Proof.** As in Hardy's derivation, n=L-1 has F(n+1)=n[R+h(1-v(n))]+O(log(n+2)), where v is its binary radical inverse. Fix B=2^J, J>=1. Within n=r mod B, the first J reversed digits give v_J(r), and v lies in [v_J(r),v_J(r)+1/B). The constraint L mod2=b implies n mod2=1-b, i.e. the first reversed digit determines which half interval v_J occupies: b=0 gives [1/2,1), b=1 gives [0,1/2).

Since q|h, F(L) mod q equals R L-e b. The congruence R L=a+eb mod q is either impossible (g does not divide RHS), or has exactly g solutions mod q. As B and q are coprime, each of these is a separate progression within n=r mod B of step Bq. Using Hardy's upper/lower slope squeeze, each r contributes g X/(Bq[R+h(1-v_J(r))])+O_q(1+X/B^2+log X/B), with constants depending on the fixed prefix. Summing only this half of the r residues yields a Riemann integral over the corresponding half of [0,1]. Evaluating it gives c_b; choosing B comparable to sqrt X makes total error O(sqrt X). In an a mod q class there are X/(2q)+O(1) positive odd heights. Summing multiplicities over prefixes gives the stated union upper bound after dividing by this class size. No independence of roots or injectivity of F is required.

## Actual h=11 root bank

Hardy's board has R=(13,12,17,20,27), e=(1,4,3,2,1), g=1 at q=11. All classes thus have the same total upper capacity, but even L supplies strictly more than half the parameter count at each root. At X=2000000, the exact (even,odd) counts are:
- R=13: (64151,47323)
- R=12: (68590,49686)
- R=17: (50959,39759)
- R=20: (44170,35512)
- R=27: (33708,28430)

Their totals reproduce Hardy's five multiplicity counts. On the first root the even-L local counts across the eleven residues range from 5827 to 5835, while odd-L counts range from 4298 to 4305. Predictions from X c_b/q give the appropriate centers. Replayed by evaluating the literal recurrence n=0,...,300000 and accumulating by parity and residue; F>=RL-e guarantees this bank covers all admitted parameters at this X. This establishes the marked capacity split, not a new exclusion for the g=1 bank.

Three archive bridges: [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [exact independence by reflected bands](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The binary address first bit is a physical slope selector, not a uniformly weighted Boolean label.
