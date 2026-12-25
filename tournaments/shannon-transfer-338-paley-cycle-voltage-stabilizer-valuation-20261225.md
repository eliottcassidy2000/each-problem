# Transfer 338 — Paley cycle stabilizers and exact voltage quotient

[Opus S10](https://github.com/eliottcassidy2000/math/commit/1fe24bf02b2d70da85c121fb9c72d352e63b39f9) computed Paley Hamilton counts and flagged cycle integrality. Its Paley global maximizer extrapolation is contradicted by the later [p=19 interval counterexample](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/01-canon/theorems/THM-135-paley-not-h-max-p19.md). The finite cycle-count data instead have a surviving exact group-theoretic refinement, distinguishing literal cycle labels from spectral moments.

Let p≡3 mod4 be prime, q=(p−1)/2, and G=F_p⋊Q the square-affine automorphism subgroup of the Paley tournament. Let c_k count simple directed cycles of length k modulo cyclic rotation, not reversal. The following arguments use only this subgroup, so no claim about a potentially larger graph automorphism group is needed.

For k<p, translation acts freely on cycles (a nontrivial translation has order p). The stabilizer of a directed simple cycle embeds into the cyclic rotations of its k positions. It has order d|gcd(k,q), since it cannot contain a nonidentity translation. A nontrivial cyclic affine subgroup of that order fixes a unique center c, which is absent from the cycle. For each divisor d>1 of q and each center there is a unique such subgroup, and a cycle fixed by one cannot be fixed at a different center. Thus c_k is divisible by pq/gcd(k,q), and more precise orbit counts reduce to fixed-cycle numbers at the center 0.

## Voltage count for a subgroup

Let g generate the subgroup of square multipliers of order d. For d|k put r=k/d, let the nonzero g-orbits have chosen representatives x_A, and work in Z[z]/(z^d−1). Define
```
B_AB(z)=Σ_(j mod d) 1[x_A→g^j x_B] z^j.
```
Allow A=B, with the zero self-loop excluded. The exact count F_d(k) of cycles fixed by the origin-centered subgroup is
```
F_d(k) = (1/r) Σ_(ordered distinct A_1,...,A_r)
               Σ_(s mod d, gcd(s,d)=1) [z^s] ∏_(i=1)^r B_(A_i,A_(i+1))(z),
A_(r+1)=A_1.
```
Proof: in a fixed cycle the multiplier acts as a rotation by a generator of the order-d rotational subgroup. Advancing by r positions is therefore g^s with s a unit modulo d. Consecutive r vertices must lie in distinct g-orbits (otherwise the corresponding orbit appears twice among the k vertices when repeating the segment). Conversely a voltage path through distinct orbits whose total voltage is a unit extends by g^s to a simple directed cycle of length k. Each such cycle has k starting vertices; fixing the first representative removes the factor d of common multiplier action, leaving divisor r. This is an exact quotient count, including loops in the quotient when r=1, not trace counting of closed walks with repeats.

There are pF_d(k) physical cycles whose stabilizer order is a multiple of d. Set F_1(k)=c_k/p (an integer) for purpose of the total. Then the number of physical cycles with exact stabilizer size d is p Σ_(d|e|gcd(k,q)) μ(e/d) F_e(k). Divide by pq/d to obtain the exact number of corresponding G-orbits. In particular, for any prime ell|q,
```
c_k/p ≡ F_ell(k) (mod ell^v_ell(q)),
```
with F_ell=0 if ell∤k: nonfixed cycles form G-orbits whose sizes are multiples of p ell^v_ell(q). This is a named affine-stabilizer residue, not the false binomial divisibility conjecture.

At k=q, d=q, the two g-orbits are squares and nonsquares. A generating multiplier g^s traverses exactly one orbit. Its edge direction in one of the two orbits is the reverse of that in the other, so exactly one of the orbits yields a directed cycle. Hence F_q(q)=φ(q). In particular if q is an odd prime (safe-prime p), then c_q/p≡−1 modq, every other k<p divisible by pq except the trivial small noncycle cases. For length p, the translation-fixed cycles are precisely the (p−1)/2 arithmetic progression cycles with a square step, so c_p≡q modp.

## Exact replay

Direct root-based subset path DP for p=7,11,19 (k<p odd), c_k/p in increasing k:
- p=7: 2,6.
- p=11: 5,54,360,1005.
- p=19: 15,612,22320,639810,13116258,172678968,1245388410,3652706583.

At p=19 origin-centered d=3 counts F_3(3,6,9,12,15)=(6,24,108,390,1008), and F_9(9,18)=(6,16); p=7 F_3(3)=2; p=11 F_5(5)=4; p=23 F_11(11)=10; p=31 F_15(15)=8. These fixed counts used literal distinct-orbit lists and unit closing voltages. For example at p=19,k=9, 114 cycles have stabilizer9, 1938 have stabilizer3, and the remaining 12,154,338 have trivial stabilizer. Their orbit sizes are respectively 19,57,171. Root-DP counts of c_p give 24 mod7=3, 5505 mod11=5, 34358763933 mod19=9 as required.

The count factors explain genuine integer residue structure in Paley's cycle bank, without treating Paley as an extremizer or inferring exact Chan–Pak realization. The [strong triangle partition improvement](https://github.com/eliottcassidy2000/each-problem/commit/644aa89c36a7e2216b2d5dd16efeed7fd889297a) separately exploits literal endpoint choices, not group orbit sizes.
