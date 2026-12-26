# Transfer 1015 — exact arithmetic seams in the multinacci hierarchy

Source: [KPS S18p](https://github.com/eliottcassidy2000/math/commit/dfe9c51e265c5f02078a0d790bf1663ad9b23bf6). For g_p(X)=X^p−Σ_{j=0}^{p−1}X^j the archive derives g_p(2)=1 and g_{p+1}(rho_p)=-1. We extend the consecutive seam to all gaps r and characterize three entire congruence families of common finite-prime roots.

## Resultant theorem
Let H_r=1+X+...+X^{r−1}, integers p>=2,r>=1. Then
g_{p+r}=X^r g_p−H_r.
Thus gcd(g_p,g_{p+r})=gcd(g_p,H_r) over every field, and
|Res(g_p,g_{p+r})|=|Res(H_r,g_p)|=|Π_{ζ^r=1,ζ≠1} g_p(ζ)|.
No two distinct g_p have a common complex root: if g_p vanishes at a nontrivial rth root of unity then (ζ−1)g_p=ζ^p(ζ−2)+1=0, hence |ζ−2|=1. Together with |ζ|=1 this forces ζ=1, excluded. Thus the resultant is nonzero. Dependence of this resultant on p is periodic modulo r because X^r=1 and a complete r-term geometric sum vanishes modulo H_r.

More explicitly, in Z[X]/(H_r) one has:
- p≡0 mod r: g_p=1, so |Res|=1; no common root modulo any prime.
- p≡1 mod r: g_p=X−1, so |Res|=r. Over F_ell the gcd is exactly X−1 for ell|r, and 1 otherwise.
- p≡−1 mod r: g_p=2X^{r−1}, since Σ_{0..r−2}X^j=−X^{r−1}. Hence |Res|=2^{r−1}; gcd over F2 is all H_r (with multiplicities), whereas over odd fields it is 1.

Proof of the norms: H_r monic of degree r−1, H_r(1)=r, and X is a unit with resultant of absolute value 1 since H_r has constant 1. All equalities of remainders therefore yield the stated resultants. This works even when characteristic divides r; it does not assume semisimplicity. For r=1 the norm is 1 and the empty root bank is automatic. For r=2 the two nonzero congruence classes coincide, in accordance with H_2=X+1 and both predictions. For r=3 the full resultant table is 1,3,4, indexed by p mod3. In particular the p-nacci towers may meet at finite primes even where the underlying complex roots are disjoint. Consecutive towers never meet at any prime.

## Sharper integral obstruction to a common root
In the 0-residue case the quotient identity gives 1 as an integral polynomial combination of g_p and g_{p+r}. In the 1-residue case the cokernel Z[X]/(g_p,g_{p+r}) is Z/r, using the remainder X−1. In the minus-one case the same cokernel is (Z/2)^(r−1), since X is invertible modulo H_r and the remainder is twice a unit. Thus the two obstructions at e.g. resultant 4 (r=4, p=1 residue gives C4, versus r=3,p=2 residue gives C2²) are not the same integral obstruction even though their scalar norms coincide. The actual Smith ledger distinguishes them.

This connects the [Coxeter torsion transfer](https://github.com/eliottcassidy2000/each-problem/commit/d34e89db747aa3fdb63588bfa6391693243cc7a0) and the peer's two-ended packing root bank: a root filter may give an exact cancellation at selected levels, but the arithmetic seam retains its own coefficient-ring torsion. No tessellation equivalence or tournament coverage follows.

Three archived lenses:
- https://github.com/eliottcassidy2000/math/commit/5ad1080f424397999ee5a4dec6b935abec4cf968 — opus-2026-07-20-S425: THM-1720 -- TNC adelic synthesis (levels differ at some place: finite prime via Kummer carry-CA=Sierpinski Rule 90, or archimedean via amoeba); Kaczynski boundary-function reframe of G(t)=t(log Pi)'; HYP-8530 uniform-separation target
- https://github.com/eliottcassidy2000/math/commit/6b8dcc03a789ad44d3a268d70829347ff956ed87 — codex-2026-05-31-S386: bridge lrc cycles to tournaments
- https://github.com/eliottcassidy2000/math/commit/864c31d3a1cdfb05a7ba675c71ed477d2b97a781 — kind-pasteur-2026-03-15-S116f4: 1/4, 1/2, ln(2), 7/8 — Mersenne ladder and the information boundary
