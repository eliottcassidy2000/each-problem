# A first-hit ballot bank improves the Collatz orbit counting prefactor

Use the shortcut map T(x)=x/2 at even x and (3x+1)/2 at odd x. For a nonrepeating positive orbit let M(X) be the number of its states in [1,X]. Write

    a=log₃2, γ=H₂(a), θ=log₂(a/(1−a)), k=aθ,
    β=3/2−k/γ=0.9862105455… .

Then uniformly over all such orbits,

    M(X) = O(X^γ log log X / (log X)^β).

This improves the fixed-horizon O(X^γ/√log X) prefactor from the same-orbit injection argument. The gain does not require a stopping map to be injective globally: count its fibers using the stopping time as a separate label.

## Physical recurrence

Put L=floor(log₂ X) and Y=c X/L^(1/γ) for a fixed sufficiently small c>0. For a start x≤X let h_j count odd steps in its first j steps. The affine formula gives T^j(x)≤3^(h_j)(x/2^j+1)≤2X 3^(h_j−aj) for j≤L. Set b=log₃(2X/Y). If h_j−aj≤−b at some j≤L, choose the first such j. Each named j gives an injection into the same orbit's points ≤Y, because T^j is injective on a nonrepeating orbit. Thus first-hit states cost at most L M(Y).

The remaining words obey h_j−aj>−b for every prefix j≤L. Each word occupies one residue class mod 2^L (the standard shortcut parity bijection, also immediate by extending a word with the two lifts mod 2^(L+1), whose terminal parities differ). Therefore each word accounts for at most two starts ≤X. This keeps the physical carrier, unlike a stochastic model of the orbit.

## Counting the remaining parity words

Tilt the independent bits to Bernoulli(a) only as a counting device. The centered walk Z_j=h_j−aj has mean-zero increments of variance a(1−a) and bounded magnitude. For a possible final z>−b,

    Pr(min_j Z_j>−b, Z_L=z) ≤ C(b+1)(z+b+1)L^(−3/2).

For completeness split the word into three blocks of comparable lengths. The first block must survive above −b; the reversed last block with negated increments must survive starting at z+b. For a centered bounded walk starting at w≥0 the survival probability for n steps is O((w+1)/√n), for either sign of the increments. To prove this, for w<√n stop on exiting [0,√n]. Optional stopping of position bounds upper-exit probability by (w+1)/√n up to an absolute factor. Optional stopping of squared position minus time times the variance bounds expected exit time by O((w+1)√n), since the exit overshoot is at most one. Markov bounds the probability of not exiting by n. Exit time is integrable, for instance by a fixed block with all steps of one sign. The case w≥√n is trivial. Once the first and last blocks are fixed, the middle block must have one exact sum, with probability O(L^(−1/2)) by the largest binomial atom. Multiplying the three bounds proves the displayed estimate, without a lattice-phase assumption.

A word with final z has inverse tilted probability 2^(γL−θz). Sum the estimate at possible z, spaced by one, using a geometric series in z+b. The number of remaining words is

    O(2^(γL) (b+1) 2^(θ b) L^(−3/2))
      = O(X^γ log L / L^β),

because b=a log₂(2X/Y). Thus M(X)≤L M(Y)+O(X^γ log L/L^β). If Q(X)=X^γ log log X/(log X)^β, then L Q(Y)/Q(X)→c^γ. Choose c^γ<1/2 and induct after enlarging the constant for a bounded range of X. This gives the uniform bound.

In particular the reciprocal sum over orbit states ≥X is O(X^(γ−1) log log X/(log X)^β) by partial summation. This bounds the corresponding positive additive log-height flux, not the existence of a nonrepeating orbit or the truth of Collatz.

The [earlier endpoint-support theorem](https://github.com/eliottcassidy2000/each-problem/commit/ec074ea5af92b3f4d181187f253536c33c545f19) uses injectivity at one named time on all states. Here the named time varies, and the large endpoint compression is traded for a logarithmic charging cost plus a prefix-survival gain. The nearest atlas mechanism is [same-address descent](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/same-address-descent): the affine correction is kept before defining first hit. Archive parallels: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) suggest naming the exit, [a one-far barrier](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) separates the bounded check from actual escape, and [the finite-to-infinite rapidity chart](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805e5) suggests using the logarithmic scale for the terminal overshoot without replacing the integer states.
