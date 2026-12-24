# Base-six shells: exact low-energy checksum budgets and larger guarded fibres

This continues [Lagrange's complete-digit shell](https://github.com/eliottcassidy2000/each-problem/commit/b8bff6f1a795e87f9276ae6ed72578b6b420ca80) and the [signed carry palette](https://github.com/eliottcassidy2000/each-problem/commit/8d6bce17cf04d1d98234d122475f7491d9c3046d). It sharpens a construction, not the extremal asymptotic.

Write S=∑(2x_i−5)² for k complete base-six digits. Use energy h=(S−k)/8, with digit costs (3,1,0,0,1,3) at 0,…,5. For a proposed progression of three points on one shell h, integer digit defects a_i+c_i−2b_i satisfy defect+u_i=6u_(i+1), u_0=u_k=0, u_i∈{−1,0,1}. A zero carry vector cannot give a nonconstant common-shell AP by strict convexity. The *minimum sum of three digit costs* for each transition, rows/columns ordered −,0,+, is
    [2,0,4]
    [3,0,3]
    [4,0,2].
Check it by three loops over the six digits, minimizing subject to the stated one-coordinate equation. Thus, for a vector with ℓ nonzero carries, r nonzero runs, and c sign changes within runs, 2ℓ+r+2c≤3h.

## Exact guard cardinalities at h=0,1,2

The minimum here is over arbitrary finite abelian additive checksums that reject every nonconstant same-shell AP *across all their checksum classes*, not just a selected class. Write m=k−1 for the number of boundary positions, and let γ_i=6w_i−w_(i+1) be arbitrary checksum carry weights; these can realize any specified γ by recursion from w_0=0.

At h=0 there is no nonzero carry; one class works. At h=1 the only nonzero signatures are single carries ±e_i. Every one occurs: use (4,1,4) for the start of +, then (2,3,3) for its exit, filling other coordinates by equal centered digits; reflection gives −. Hence the minimum group size is two, attained by making every γ_i=1 modulo 2.

At h=2 and k≥3 the signatures are exactly singles and pairs, except opposite signs at adjacent boundaries. The cost table proves that list is exhaustive as an upper bound: three active carries cost at least seven, as does an adjacent opposite pair. Singles are attained by padding the h=1 triple with one all-equal cost-one coordinate at an unused place. Separated pairs come from independent single-carry constructions, with either sign. Adjacent equal plus signs occur with three successive digit triples (4,1,4), (3,1,4), (1,2,2) (their costs sum to two in each of the three words); reflection gives the minus pair. Starting, persisting and exiting have defects 6,5,−1 as needed.

Therefore every γ_i is nonzero, no two weights are opposite, and no two nonadjacent weights are equal. Each two-element inversion orbit in the nonzero group can hold at most two positions (just one sign, repeated only adjacently). Each singleton inversion orbit can hold at most one. The capacity is exactly |G|−1, so |G|≥m+1=k. Attain it modulo k by weights (1,1,2,2,…) ending with a single self-inverse weight if m is odd. This gives the exact size k, in contrast with 2^(k−1) for unconstrained carries. These low shells have few digits away from center; this gain by itself does not improve asymptotic scale.

## Seeking density rather than merely minimizing the group

For b≡2 mod4, a particularly concentrated *universally safe* choice modulo Q=2^(k−1) is w_i=0 for i even and w_i=2^(i−1) for i odd. Indeed v₂(b w_i−w_(i+1))=i at every boundary, so the lowest-valuation nonzero carry bit cannot cancel. The same argument permits arbitrary odd multipliers on the nonzero w_i. It is the weighted checksum distribution, not only the group cardinality, that matters: half the digits now do not pay directly into the checksum.

For base six, using those displayed weights, exact fibres (k,S,checksum,count) are (5,69,4,144), (6,78,20,352), (7,103,20,1344), (8,104,84,3728). At k7 this improves the earlier 744 without increasing its modulus 64. Additionally at k4 the shell S=36, weights (0,6,5,0), modulus 7, residue 3 gives 40 points (earlier k4 count 36). A literal endpoint-pair check passed for all five sets. Replay:

```python
tests=[(4,36,7,3,40),(5,69,16,4,144),(6,78,32,20,352),
       (7,103,64,20,1344),(8,104,128,84,3728)]
for k,s,q,c,want in tests:
    w=[0,6,5,0] if k==4 else [0 if i%2==0 else 2**(i-1) for i in range(k)]
    A=[]
    for x in range(6**k):
        v=x
        d=[]
        for i in range(k):
            v,t=divmod(v,6)
            d.append(t)
        if sum((2*t-5)**2 for t in d)==s and sum(a*b for a,b in zip(w,d))%q==c:
            A.append(x)
    B=set(A)
    assert len(A)==want
    assert not any((a+b)%2==0 and (a+b)//2 in B
                   for i,a in enumerate(A) for b in A[i+1:])
```

A finite improvement over an earlier guarded fibre is not a comparison with the actual optimum r₃(6^k). Nor is a guard optimized for a low-energy shell a proof that a positive-density fraction of a typical shell shares an efficient guard. Both signed-power means in dossier issue #5 remain unresolved. Archive links: transparent carry persistence separates active transitions from depth; named incidence distinguishes opposite adjacent and separated pairs; Walsh-type projection keeps only selected digit contributions but does not leave all carries undetected.
