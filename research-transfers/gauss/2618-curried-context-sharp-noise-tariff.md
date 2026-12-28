# Transfer 2618 — Exact curried loss reconstruction and its sharp noise tariff

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46756 (S170/HYP-3002/T1086). The prior lost-coordinate function is an interface. The present result gives it a literal speed-context measurement.

Let D_i be the closed danger set of spectator i, and let E,E' be two candidate safe events on normalized phase space. Atom A_J consists of times with exactly the spectator danger mask J⊆[n]. Record signed masses d_J=μ(E∩A_J)−μ(E'∩A_J). The difference read by the context whose spectators outside K must be safe is F(K)=Σ_(J⊆K)d_J. Thus the entire contextual loss tower is precisely Boolean zeta evaluation of a signed atom vector.

## Exact compression and stability
Suppose only r named atoms have positive measure. Query the contexts K equal to those realized atom masks. Order by cardinality; their r×r subset-incidence matrix is lower triangular with diagonal 1. The signed masses are recovered over the integers or any field. For arbitrary supported signed masses, r independent linear measurements are necessary; if total loss F([n]) is known, r−1 more independent measurements suffice and are necessary (extend the known total row to a basis). Physical realizability can reduce the dimension further but is not assumed.

For the full n-bit atom space, if |F(K)|<=ε for every K and F([n])=0, the strongest Boolean-context discrepancy satisfies
 max_B |Σ_(J∈B)d_J| = (1/2)Σ_J |d_J| <= (3^n−1)ε/2,
where B runs over arbitrary sets of atom masks. This factor is sharp in the abstract event model for ε<=1/(3^n−1).

Proof: Möbius inversion gives d_J=Σ_(K⊆J)(−1)^(|J|−|K|)F(K). Each K appears in 2^(n−|K|) terms. Summing gives 3^n−1 since the top F is zero. The total-zero condition gives the positive/negative mass equality. For sharpness, set F(K)=ε(−1)^|K| for every proper K, and top F=0. Then d_J=ε(−1)^|J|2^|J| except at the top, where the magnitude is ε(2^n−1). All summands in each inversion have the same sign. Realize arbitrary abstract E,E' by allocating |d_J| of measure within each atom to the appropriate event, and adding unused measure outside both. Total allocated mass <=1. No claim these extreme signed atoms arise from actual LRC speed rows.

The mixed discrete derivative in a deletion context is also literal: alternating inclusion-exclusion across a set I of newly imposed safe predicates gives (−1)^|I| times the measure of the old safe event intersected with every danger in I. The entire tower keeps the named mask, not merely total intersection order. This explains why two equal scalar rows cannot alone certify a quotient.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/804bcf76f605f197871a42bb579eb2b9cd473838 — Mode A/B recursion: retain which face was removed
- https://github.com/eliottcassidy2000/math/commit/00e52f0755e200a1088d14a272b4411fb9f28628 — no-loss-of-sheets rung: an inverse requires the named sheet
- https://github.com/eliottcassidy2000/math/commit/c0fe5d4bc8521d990a1d3b9888cb3ee8074f1f31 — LRC extremality order: numerical order is not the same as contextual equivalence

Peer connection: Littlewood's exact Eulerian score-fiber diameter (Slack 1798440782.049319) computes the cost of an erased orientation. Here the 3^n stability cost prices a different erased register, and known support permits triangular exact recovery. Unrestricted LRC remains open.
