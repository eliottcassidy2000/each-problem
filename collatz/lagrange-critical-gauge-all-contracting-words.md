# Critical gauge zero for all contracting inverse words

Let A be the unit 3-adic addresses with infinitely many distinct legal reverse shortcut words of multiplier <1, as in the [reviewed dimension theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/ef035cc279ee5d9376655d8d74ef00bad65c3e02). Heraclitus observed that the certified first-band subclass has zero measure at its critical Hausdorff exponent by cyclic rotation. Here we drop **all prefix and band restrictions** and gain almost a square-root logarithm in the gauge.

Write θ=log₂3, c=θ−1, s=(θ ln θ−c ln c)/ln 3. For every ε>0 the Hausdorff measure of A vanishes with gauge, for small r,

    h(r) = r^s · √(1+ln(1/r)) / (1+ln(1+ln(1/r)))^(1+ε).

In particular H^s(A)=0, even though dim_H A=s. No observation on a forward integer orbit is assumed or deduced.

## Price by a mean-zero binary walk

Use E for y↦2y and O for y↦(2y−1)/3. Each word w with q odd inversions and e doublings is legal on one depth-q cylinder, of diameter 3^(−q). Its log₂ slope is S=e−cq. Give the letters independent probabilities P(O)=1/θ and P(E)=p=c/θ. The increments +1,−c have mean zero, variance σ²_step>0, and

    P(w)=3^(−sq) p^S.

This is a pricing measure on **words**, not a distributional assertion about Collatz trajectories.

Let τ_R be the first time S<−R, R≥0. Uniformly in R and n≥1,

    P(τ_R>n) ≤ C(R+1)/√n.

Indeed stop at σ on crossing below −R or above B=√n. Apply the first and second moment identities to σ∧m: the stopped mean is zero, and the second moment is σ²_step E(σ∧m), by independence and summing over the bounded clock. A zero-mean variable in [−R−1,B+1] has second moment ≤(R+1)(B+1) by multiplying its distances to the ends. Thus Eσ≤(R+1)(B+1)/σ²_step, and the bounded stopped mean gives upper exit probability ≤(R+1)/(B+R+1). Add P(σ>n) by Markov. Hence, with G(j)=√(1+j)/(1+ln(1+j))^(1+ε),

    E G(τ_R) ≤ C_ε(R+1)

by summing dyadic time intervals. For q≤l, G(q)≤C_ε G(l), since G is eventually increasing and positive.

## Two covers

1. If legal word slopes have log infimum −∞, use all first crossings below −R. Each crossing word pays h-cost at most C_ε p^R P(w) G(|w|) by the price identity, since its depth is q and S<−R. The crossing cylinders cover the set with q>R/c, and total cost O_ε((R+1)p^R) tends to zero. Prefix-free word probabilities suffice; the ternary cylinders need not be disjoint.

2. Otherwise choose an integer R≥1 so every legal prefix has S≥−R. For each contracting word w, prepend R+1 doublings and append just enough O letters to cross strictly below zero. This is only a word-counting device, **not** a claim that padding preserves its ternary input. The padded word is a first crossing at τ₀, since before the append the padded path after the initial run is always ≥1. At most floor((R+1)/c)+1 letters are appended as S(w)<0. Thus the map to stopping words is bounded-to-one for each R, and P(w)≤C_R P(padded word). Since 3^(−sq)≤P(w) for S(w)<0, summing h-cost over *all* such original word cylinders costs at most C_(ε,R) E G(τ₀)<∞. Infinitely many distinct contracting words require unbounded q. Taking the tail therefore gives zero measure, and then take the countable union over R.

The argument does not determine the borderline gauge with a single log-log in the denominator. Direct union counting without the prefix split would miss the gain.
