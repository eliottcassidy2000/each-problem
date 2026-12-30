# Finite clock-orbit pivot: an exact pigeonhole reduction at the natural width

Source [claude S606, HYP-2156](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68945-L68950). The archive's signed subset pivot correctly cancels redundant intersections but does not justify a reduction of LRC@14 to 64 unsigned tournament classes. Here is an exact physical pivot where a whole orbit, not merely one subset, has a computable defect.

Let V be positive integer speeds, bad arcs F_v={t:||vt||<θ}, 0<θ<1/2. For integer q≥2 let E be the speeds divisible by q and O the others, and let S_E be the common safe set of E. For all t outside finitely many endpoints define the subset of forbidden clock slots
[
D_v(t)=\{j\in\mathbb Z/q: t+j/q\in F_v\},\quad
M(t)=\sum_{v\in O}|D_v(t)|,\quad
R(t)=M(t)-|\cup_{v\in O}D_v(t)|.
]
The union loss R≥0 counts the multiplicity beyond the first at every occupied slot. Because S_E is invariant under t→t+j/q, Haar averaging gives the exact scalar identity
[
p_0(V)=\int_{S_E}\frac{q-M(t)+R(t)}q\,dt.
]
For each v let g=gcd(v,q). The q sampling points repeat q/g uniform phase positions g times. Consequently |D_v| is either g floor(2θ q/g) or g ceil(2θ q/g). In particular if C=Σ_{v∈O}g ceil(2θ q/g)<q,
[
p_0(V)\ge (1-C/q)p_0(E).
]
This is a strict multiplicative reduction of the true safe mass, with all actual speed names and gcd's retained. It can be iterated on E after dividing its speeds by their gcd; the width must remain fixed. Any nested chain of such pivots ending in a safe subproblem certifies the original, multiplying the positive factors. At threshold 1/(k+1) one may finish whenever the remainder has fewer runners with an established LRC bound at its stronger natural threshold.

## Sharp saturation and the fourteen-site phase

If q is prime and 2θ=1/q, every removed speed occupies exactly one slot outside endpoints. Write m=|O|, and R=m−(# distinct slots). Then
[
p_0(V)=(1-m/q)p_0(E)+q^{-1}\int_{S_E}R(t)dt.
]
For m<q the bound above is automatic. For m=q the *entire* safe mass is the redundancy integral. It is positive iff some pair of removed runners has simultaneous bad events on a positive-measure subset of S_E. Indeed R>0 iff two forbidden slots coincide, and utilizing invariance of S_E turns a collision at any slot j into simultaneous bad events at t. In particular p_0(V)≥q^{-1} meas(S_E∩F_u∩F_v) for any pair u,v (a conservative bound sufficient here). For m>q, the exact condition is positive measure of R>m−q; merely finding one collision is insufficient.

At θ=1/14 and q=7, thirteen speeds with at least seven multiples of 7 (at most six other speeds) reduce to the safe-mass question for the remaining 7..12 speeds after dividing by 7. Use any proved smaller-runner LRC result only in its valid range, or prove their specific safe mass independently. The reduction itself requires p_0(E)>0 and does not assume an unestablished smaller-runner bound. At exactly seven nonmultiples, six multiples, the remainder has six speeds and a stronger target, and a positive simultaneous pair collision within that remainder suffices. This is a named residual test, not a statement that all such tuples have the collision.

The same result at q=2 gives the parity pivot for a single odd runner, and q-fold grid averaging is the engine of the [full independence valuation-chain theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/50ca49e7390b53e5b8a3f0f2899e69761384f932). It is also a physical analogue of the [Fejér full-mask coupling](https://github.com/eliottcassidy2000/proven-conjectures/commit/934ca4dea3e3822b61249444f0584d942e903fa3) without replacing actual correlations by a count of abstract nerve faces. In contrast to the archive's unsupported universal finite cube claim, the pivot only removes groups with a specific common arithmetic denominator, and the collision term still depends on absolute speeds.