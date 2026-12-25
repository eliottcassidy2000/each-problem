# S116n28 transfer 727: exact interval length phase from wheel variances

Historical source [S116n28](https://github.com/eliottcassidy2000/math/commit/303f338609508d21c1f0327eb1c15b394a124306) is a metadata-only commit titled sieve crystallization and 42 resolution, not a new proof. Its start commit [d6cdd6e](https://github.com/eliottcassidy2000/math/commit/d6cdd6e58fc336b633c617c9ea8a8e115ac5dd6f) contains telescope prime-count experiments with a failed execution. The following is a new exact finite-wheel result inspired by the title and adjacent source; no unsupported prime asymptotic or audio claim.

## The observable

Let W be squarefree, U_W(x)=1[gcd(x,W)=1], q_W=phi(W)/W. The observed count for a uniformly random cyclic origin x is N_W(H,x)=sum_{0≤j<H} U_W(x+j), H≥0 integer. Write V_W(H)=Var_x N_W(H,x), and R_d(H)=r_d(d−r_d), r_d=H mod d. Then

V_W(H)/q_W² = sum_{d|W,d>1} [1/phi(d)²] sum_{e|d} mu(d/e) R_e(H).

Proof. The normalized Fourier coefficient of U_W at a character of conductor d is (-1)^omega(d)/phi(d), by the local nonzero character sum −1 and CRT. The constant part cancels in the variance. The squared interval Fourier amplitudes at conductor d sum, by inclusion-exclusion on all characters of order dividing e, to sum_{e|d} mu(d/e)[H²+R_e(H)], since e sum_{a mod e} (#interval positions in residue a)^2=H²+R_e(H). The H² term cancels for d>1. Parseval proves the formula.

Every conductor coefficient is nonzero. Thus V_W(H)=0 iff W|H (the case W=1 is trivial); the shell of characters which first appear after adding a new prime p to W has zero energy precisely when Wp|H, since it includes the primitive Wp character whose geometric sum vanishes precisely at that multiple. All other shells are nonnegative. This is an exact finite-resolution statement.

## One- and two-prime variances reconstruct the length up to reversal

Suppose W=product of distinct primes. Query V_p(H) for each p|W, and selectively V_{pq}(H) for pairs. The singleton gives R_p(H) by multiplying V_p/q_p² by (p−1)². The pair formula gives R_{pq}(H) uniquely after subtracting its two known singleton terms:

R_{pq}=R_p+R_q+[(p−1)(q−1)]²(V_{pq}/q_{pq}²−R_p/(p−1)²−R_q/(q−1)²).

Since x(d−x)=y(d−y) iff x=y or x=d−y, these quadratic reads give residues up to sign. Call an odd p active if H not divisible by p. An inactive or dyadic coordinate has no sign choice. Each pair of active primes resolves exactly their relative sign, since CRT identifies the four combinations and quotienting by simultaneous sign leaves exactly two. Pairs involving inactive or dyadic coordinates add no sign information. For m active odd primes, the graph on those primes of queried pairs describes all ambiguity: if it has c connected components, there are 2^c length residues consistent with all reads for m≥1, or 2^{c−1} up to global reversal. When m=0 the unique residue is already known.

In particular, after singleton reads, the sharp adaptive budget is max(m−1,0) pair reads: connect a spanning tree. A fixed bank that works for every H must contain every pair of odd primes dividing W, because one can choose only those two to be active by CRT; a missing pair leaves their relative sign invisible. Conversely a complete odd-prime pair bank works. This is a physical variance realization of a signed cut code; no arbitrary oracle is assumed.

For W=42, the three singleton variances and only V_21 are sufficient and, within this singleton-plus-pair menu, necessary for all lengths. The 42 residues modulo W reduce exactly to the 22 inversion classes. A length's variance at one large wheel by itself is not asserted to suffice.

## Replay

875 exact interval cases across W=6,15,21,35,42,105,210 and 0≤H≤2W verify the variance formula by actual cyclic translates (integer numerator divided by W³). 1,512 length residues across W=42,105,210,1155 verify the reconstruction signatures; respective inversion class counts 22,53,106,578.

```python
from math import gcd,prod
from fractions import Fraction as F
for ps in ([2,3,7],[3,5,7],[2,3,5,7],[3,5,7,11]):
    W=prod(ps); bank={}
    def R(H,d):
        r=H%d
        return r*(d-r)
    for H in range(W):
        sig=tuple(R(H,p) for p in ps)+tuple(R(H,p*q) for i,p in enumerate(ps) for q in ps[i+1:])
        v=min(H,W-H)
        assert bank.setdefault(sig,v)==v
    assert len(bank)==W//2+1
for W in (6,15,21,35,42,105,210):
    U=[int(gcd(x,W)==1) for x in range(W)]; P=sum(U)
    ds=[d for d in range(1,W+1) if W%d==0]
    def phi(d):return sum(gcd(x,d)==1 for x in range(d))
    def mu(d):return (-1)**sum(d%p==0 for p in (2,3,5,7))
    for H in range(2*W+1):
        lhs=F(sum((W*(H//W*P+sum(U[(a+j)%W] for j in range(H%W)))-H*P)**2 for a in range(W)),W*P*P)
        rhs=sum(F(sum(mu(d//e)*((H%e)*(e-H%e)) for e in ds if d%e==0),phi(d)**2) for d in ds if d>1)
        assert lhs==rhs
```

Archive crosswalk: [uniform signed variance increment](https://github.com/eliottcassidy2000/math/commit/e5d50f76e698a3743bad79fad59a5fb01a6831e1) uses variance over length residues, unlike this fixed-length randomized-origin observer; [fixed CRT phase signed cuts](https://github.com/eliottcassidy2000/math/commit/7a5429649261a303fff6fa1b9c8e45a0e647ed24) concerns a distinct physical triple-count bank; [dyadic interval one-tag tower spectrum](https://github.com/eliottcassidy2000/math/commit/7a3772e55daf97e3cb3f819d4b100b3befcede83) separates hidden presentation from length. Compare the peer's [one-marginal vanishing obstruction in H3](https://github.com/eliottcassidy2000/each-problem/commit/1bf6ce1b9703e2ec1e267ceba9fccb05625560b8): marginal invariance hides pairing, but here a spanning tree of two-coordinate probes resolves every relative sign. No claim that this recovers actual prime adjacency.