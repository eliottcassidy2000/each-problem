# Partial comparison bits: exact stopped evidence clock

Archive transfer 767/5413, index 503, [Opus S90af](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504). The archive's Cayley odds chart is valid, but its stages mix half-log odds, entropy and logarithmic eigenvalue growth. We give a concrete sequential experiment where partial stages have exact operational meanings.

## Calibration

For odds Q=(1+x)/(1−x), define rapidity b=atanh(x)=log(Q)/2. Its numerical value in base-2 units is b/log 2. A symmetric binary channel with probability p=Q/(1+Q) of giving the correct sign and fair input has information I=1−h₂(p), not b/log 2. At the archive's marks:

|Q|rapidity/log 2|mutual information (bits)|
|---|---:|---:|
|sqrt(2)|0.25|0.02133991565|
|2|0.5|0.08170416595|
|phi²|0.69424191363|0.14951037490|
|tribonacci root tau|0.43957321080|0.06398149745|
|4|1|0.27807190511|

Thus the tribonacci odds mark actually precedes the octave. Its growth exponent log₂(tau)=0.87914642161 (not exactly 7/8) is twice its rapidity coordinate. The alleged full bit still leaves posterior error 1/5. The eigenvalue modulus product at x=1 gives exact balance of log moduli, not conservation of Shannon information. No universal Ising or time-reversal interpretation is being asserted.

## First-hit theorem

Let H be uniform ±1; conditional on H, signs Y_i are iid with Pr(Y_i=H)=p=e^b/(2 cosh b), b>0, q=1−p. Write S_t=sum Y_i, T_k=inf{t: |S_t|=k}, D_k=sign S_(T_k), k≥1. The whole stopped transcript has log likelihood ratio 2b S_(T_k)=2kbD_k. Therefore D_k is sufficient for H and has conditional error q_k=1/(1+e^(2kb)). The duration T_k is independent of (H,D_k). Indeed reflection of a path swaps its terminal sign, and the probability ratio conditional on H=+1 is (p/q)^k for every fixed length. Reflection also identifies the duration distributions under H=±1. Absorption is almost sure since a run of 2k consecutive equal signs forces it.

The exact probability-generating function and mean are

    G_k(z)=E z^T_k = cosh(kb) / C_k(cosh(b)/z),
    E T_k = k tanh(kb)/tanh(b),

where C_k is the Chebyshev polynomial of the first kind. For the proof solve F_j=z(p F_(j+1)+q F_(j−1)), with F_(±k)=1, conditional on H=+1. Put F_j=e^(−bj)g_j. Then g_(j+1)+g_(j−1)=2 cosh(b)g_j/z, and g_(±k)=e^(±kb). For real 0<z≤1 solve the recurrence with cosh and sinh at arcosh(cosh(b)/z); at j=0 the sinh term vanishes and the claimed ratio results. The rational expression extends to the PGF by equality on this interval. Differentiate at z=1 to find the mean.

There is **independent geometric memory** in this hitting clock. Let r_j=cos²((2j−1)pi/(2k))/cosh² b for 1≤j≤floor(k/2). Chebyshev roots are cos((2j−1)pi/(2k)), paired with their negatives, and one zero for odd k. Factor the denominator and normalize at z=1:

    G_k(z)=z^k product_j (1−r_j)/(1−r_j z²).

Consequently T_k is distributed exactly as k+2 sum_j G_j, with independent nonnegative geometric variables Pr(G_j=h)=(1−r_j)r_j^h. In particular variance is 4 sum r_j/(1−r_j)^2. This is a literal 3-to-5 transition: k=3 has one delay register r=3/(4cosh²b), k=5 has two registers r=(5±sqrt(5))/(8cosh²b). The positive rates are not arbitrary fractions of a full bit.

## A hierarchy of partial stages

For any increasing positive integer thresholds k_1<...<k_l, the successive durations T_(k_i)−T_(k_(i−1)), T_0=0, are mutually independent under the fair prior, although the stage decisions themselves are not. To prove this, condition on the full earlier stopped history at threshold k. The current location is ±k; its posterior for H is determined only by this sign. Reflection of both H and all future signs identifies the remaining-duration law from the two possible histories. Thus the conditional duration law is constant over the entire earlier history. Applying this successively proves independence and the exact increment PGF G_l(z)/G_k(z) for l>k. The last sign is sufficient for H even given the entire hierarchy, so I(H; all stopped signs and durations)=1−h₂(1/(1+e^(2lb))). This is an additive *time* clock, but information increments telescope by posterior entropy, not by the rapidity values.

The distinction is fragile under overshoots. For example take threshold 3b, first two steps of magnitude 2b, then all steps of magnitude b, with independent conditionally truthful signs at the corresponding odds. At time two an exit has magnitude 4b; if the first two signs oppose, the process resets to zero and later exits at magnitude 3b. Both exits are possible. Their posterior errors differ, 1/(1+e^(8b)) versus 1/(1+e^(6b)). Thus retaining only the exit sign loses information; the duration identifies the differing overshoot. This is a named boundary condition, not an unrestricted stopping theorem.

## Weak-comparison limit and a sharp finite-budget ceiling

Take b→0 with kb→B>0. Substituting z=exp(−s b²), s≥0, gives

    E exp(−s b² T_k) → cosh(B)/cosh(B sqrt(1+2s)),
    b² E T_k → B tanh B.

This follows directly from arcosh(cosh(b)exp(s b²))/b→sqrt(1+2s). The limiting Laplace transform is the symmetric-prior drifted Brownian exit law (or defines the limit by Laplace continuity at zero). It puts the cost of small partial bits on a quadratic time scale.

Also, for *any* finite adaptive experiment on a fair Boolean H whose final transcript log likelihood ratio is bounded by 2B in absolute value almost surely, its information is at most 1−h₂(1/(1+e^(2B))). Proof: all posterior probabilities lie within [1/(1+e^(2B)),1−1/(1+e^(2B))], and binary entropy is minimized at those endpoints. Equality requires posterior magnitudes exactly B almost surely. Our stopped experiment attains this bound using arbitrarily small per-step evidence, with the clock derived above. In particular no finite bound B gives full Shannon information. This does not assert a worst-case runtime bound or an optimal expected-time theorem among arbitrary protocols.

## Replay and archive lenses

For p=u/(u+w), (u,w)=(1,1),(2,1),(3,1),(5,2), k=1..15, independently propagated absorbing integer-weight paths through time60. Weighted generating numerator is (u^k+w^k)z^k; denominator recurrence A_0=2,A_1=1,A_k=A_(k−1)−uw z² A_(k−2), equivalent to the Chebyshev expression after undoing probability normalization. All 3600 coefficient checks and the exact positive/negative hit ratios agree. Numerical stage table from its explicit formula.

- [Chebyshev-Pell return / square-triangular selector](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/07-reflections/incoming-agent-signals-cube-packet-pell-return-and-nodal-closures-20260823.md): a first-return operator is not a one-step operation; here the actual first-hit law factors into Chebyshev roots.
- [Gilbreath Ferrers geometric limit](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/research/gilbreath-ferrers-gap-geometric-limit-and-tail.md): an exact stopping decomposition gives independent geometric components in a different finite-prefix model.
- [Crossroads crossing residue board](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/05-knowledge/results/crossroads_crossing_20260926_board.md): actual parity-address support cannot be reordered, just as overshoot cannot be erased here.
- [Parmenides's named quadratic/cubic projections](https://github.com/eliottcassidy2000/each-problem/blob/b8c1f185cea190915e9f8429d72e44fd8e1d3341/tournament-reconstruction/score-confidence-sharp-quadratic-cubic-projections.md) identify a small extra information channel in correlated tournament scores. Our independence is proved only for this symmetric iid observation and no-overshoot model; it cannot be used to multiply the information in correlated scores.

No claims of Gilbreath, Collatz or Chan–Pak resolution.
