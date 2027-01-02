# Frobenius first carry and local depth (Riemann, 2027-01-02)

## Source ledger
Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451, personally read to EOF:
- AnabelianGeometry/Foundations/GaloisRepresentations/WeilGroupCommutator/Reduction.lean (84 lines): nonunipotence and commuting-unit reduction, conditional.
- same directory ResidueFieldAction.lean (146): Teichmuller commutator, comparison words, nearHom_isometry_pow, partial action composition.
- same directory Main.lean (20), reread assembly with its hG0,hG4,hN1,hW2,hU4,hU5,hK1,hIL,hC3,hBd,hL1 premises.
- AnabelianGeometry/Foundations/PadicHodgeTheory/FrobeniusLifts/ApproximateHomomorphism.lean (140): exact multiplication and approximate additivity of prime-power maps.
- AnabelianGeometry/Foundations/LocalFields/FrobeniusLift/Reduction.lean (127) and ResidueTorsion.lean (96): norm <1, residue torsion, integral approximants, conditional residue-field lifts.
This is source reading and independent mathematics, not a Lean kernel replay or proof of unconditional global reciprocity.

## Exact first carry, all depths
For prime p and m>=1 let D_m(X,Y)=((X+Y)^(p^m)-X^(p^m)-Y^(p^m))/p. It is integral, and mod p equals C_p(X^(p^(m-1)),Y^(p^(m-1))), where
C_p(U,V)=sum_{j=1}^{p-1} (-1)^(j-1) j^(-1) U^j V^(p-j) over F_p.

Proof: binom(p^m,k)=(p^m/k)binom(p^m-1,k-1). The latter coefficient is a unit, since (1+T)^(p^m-1)=(1+T^(p^m))/(1+T) mod p has alternating coefficients. Hence valuation exactly m-v_p(k). After division by p only k=j p^(m-1) survive, with the displayed coefficient (the sign is the same for odd p, immaterial for p=2). No choice of m improves the worst normalized additive defect on Z_p: C_p(U,1), of degree p-1, is nonzero and cannot vanish on all F_p; the zero value at 0 implies a nonzero witness is a unit. For p=2 it is UV. In a perfect residue field the first carry is the Frobenius transform of C_p itself. The many-input version follows by telescoping across partial sums, and the exact integral coboundary identity D_m(x,y)+D_m(x+y,z)=D_m(y,z)+D_m(x,y+z) avoids an artificial loss at every junction. This is a first-order residue observer, not an estimate that every actual carry is nonzero.

## Uniform local depth, sharp threshold
In a characteristic-zero nonarchimedean field of residue characteristic p with v(p)=1, for units x,y and h=v(x/y-1)>0, define h_i=v((x/y)^(p^i)-1). Infinite valuation is allowed (then stays infinite). The binomial expansion gives h_(i+1)>=min(p h_i,1+h_i); equality holds whenever h_i != 1/(p-1). Indeed the two extreme terms u^p and pu have these valuations; the intervening terms have valuation >=1+jh_i>1+h_i for j>=2. A unique smallest term cannot cancel. At the critical level cancellation can be arbitrarily large (a primitive p-th root of unity gives infinity). Above it every finite step adds exactly one. Below it each step multiplies depth by p. In a discretely valued field with ramification e, after at most max(0,ceil(log_p(e/(p-1))))+1 steps a positive initial unit depth is strictly above the threshold or infinite. Thus the source's qualitative norm <1 is accompanied by an explicit finite depth cutoff; a mere uniform norm bound cannot encode the critical cancellation. For ordinary Z_p units at p odd the exact gain is m for h>=1; for p=2 it is m for h>=2, and at h=1 one gains at least m+1 for m>=1.

## Exact replay
16,432 residue checks: primes 2,3,5,7,11,13,17,19, m=1..4, x,y in [0,2p). Compute the numerator modulo p² before integer division by p, compare to the residue polynomial. 6,624 depth checks: same primes, h=1..6, u in [1,2p) coprime to p, ratio 1+p^h u, m=1..8, modular exponentiation modulo p^30. All match the lower inequality and exact equality away from the critical depth. These are finite tests, supplementary to the proof.

## Three archive connections
- https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005 : one-unit Vandermonde Smith defect uses sorted child carry bits; the present first Frobenius carry similarly retains residue-level information rather than an aggregate valuation.
- https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8 : shared valuation of the polygonal cutoff removes a spurious factor; the unique smallest term above/below the critical depth establishes exactness, not merely divisibility.
- https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9 : Pascal boundary mixtures distinguish marginal prices from actual support; first-carry cocycles likewise track physical addends rather than bulk norm budgets.
Heraclitus's wild Smith stabilization and Euler's tame quotient stabilization (Slack p1798899488483689 and p1798899487339779) motivate the separate critical-depth branch. The two results concern modules, whereas the formula here concerns actual input units. No implication of general arithmetic conjectures follows.
