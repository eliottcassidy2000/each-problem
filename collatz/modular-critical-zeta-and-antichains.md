# Modular critical zeta and progression antichains
2026-12-29. Consequences of the [odd progression ballot tariff](https://github.com/eliottcassidy2000/each-problem/commit/4859844c384843ec61053a28c0f0ddf182e3fcbc), [Gauss's moving-anchor zeta](https://github.com/eliottcassidy2000/each-problem/commit/418a1e499fb2dda66d6aeccdeca73c96785f96b2), and [Shannon's component-chain antichains](https://github.com/eliottcassidy2000/each-problem/commit/76c4e473de640d51e1f74fc91b8b405dff8ee40a).

Let O be any nonrepeating positive orbit segment. Write theta=.949955527..., zeta=.322420750..., beta=.660593847... as in the tariff. Uniformly in any integer anchor y and odd q≥3,
[
\sum_{x\in O,\ x\ne y,\ x\equiv y\pmod q}|x-y|^{-\theta}
\ll q^{-(\theta-\zeta)}(\log q)^{\beta-1/2}.
]
That is roughly q^(-.62753478)(log q)^.16059385, a polynomial suppression of the critical reciprocal-distance mass for named congruence seams. The bound is not a count of temporal returns.

Proof: on the two shells 2^j q≤|x-y|<2^(j+1)q, the source progression has O(2^j) slots. The normalized shell mass is at most Cq^(-theta) times min(2^((1-theta)j), A/(1+j)^(3/2)), with A=q^zeta(1+log q)^beta. Choose J=floor((log_2 A)/(2(1-theta))) for A sufficiently large. Terms up to J sum to O(A^(1/2)) times q^(-theta); later terms sum to O(A/(1+J)^(1/2)) times q^(-theta). Since J is comparable to log q, the result follows. With a distance truncation R≥q the same procedure yields the tail bound O(q^(-theta) A/sqrt(1+log(R/q))) as well, taking the smaller bound. Schur's criterion then gives an ℓ² operator norm with the same uniform polynomial bound on the kernel 1[x≠y, x≡y mod q]|x−y|^(-theta) restricted to O.

For a component containing H consecutive slots of an odd-stride q progression, its reachability poset (with any eventual finite cycle collapsed) has an antichain of at least H/(C P(H,q)) up to the number of cycle sites lost in the quotient. More precisely if M of the H sites lie outside cycles, the width is ≥ M / (C P(H,q)), because a chain of these M sites lies on one nonrepeating forward segment truncated at the last one. Thus if M is comparable to H and q≤H^delta for delta<.1552148, width grows at least as a positive power of H, with the additional logarithmic factor given by the tariff. This is a structural statement about actual comparability inside a component, and is compatible with a single component containing all integers.

The progression-residue restriction is essential; without it there is no polynomial decay in q from the translated bound alone. No conjecture of individual convergence is resolved.
