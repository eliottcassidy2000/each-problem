# Periodic additive packing clocks have a slope, invariant under unit changes

Use the [prefix-matching theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8f49b157da2b0bffca9214043d23606c9ad65dbf) for the independent attack-only cauldron model. Fix a nonempty residue set S modulo m and any fixed set of allowed arities, each at least two, possibly allowing all finite arities. Let T_S(k) be the least largest integer in a matching of k additive witnesses, with distinct positive vertices from S. Assume a witness exists. Then
[
\gamma(S)=\lim_{k\to\infty}T_S(k)/k
]
exists and equals \(\gamma(uS)\) for every unit u modulo m. In particular the richer restricted channels {1,2} and {3,2} modulo 4 have the same limiting clock (also in own assignments, whose slope is \(\gamma/2\)). This does not yet determine its value.

## Balanced digit inflation

Take any seed matching of k witnesses, largest vertex H. For odd positive B≡u mod m, replace each vertex v by Bv+mj with j in J={−h,...,h}, h=(B−1)/2. These clouds lie in uS; their sites are disjoint even for different original residue classes: equality implies B(v−v') is divisible by m, hence v−v' is divisible by m, and then |j−j'|<B implies equality of both coordinates.

An additive witness with r ingredients inflates to B additive witnesses, using each digit once in each column (the target column included). For odd r take one column j and fill the rest with cancelling pairs j,−j. For even r take first columns j and p(j), where p is the cyclic shift by h on the ordered list J, and pair the rest. For j≤0 the sum j+p(j)=2j+h gives every other digit from −h to h; for j≥1 it is 2j−h−1 and gives the complementary digits. The target digit is therefore also a permutation. Discard just the copies with a nonpositive vertex. In the cloud at v the count discarded is at most max(0,h+1−ceil(Bv/m)); hence for the seed at least B(k−Λ)−O(m) witnesses survive, where Λ=Σ_(used v) (1/2−v/m)_+. This sum involves only v<m/2 and is bounded solely in terms of m. All surviving vertices are at most B(H+m/2). This checks the actual integers, including the left endpoint and every literal edge.

Odd integers B≡u mod m form an arithmetic progression of bounded step. Thus for k>Λ,
[
\limsup_{K\to\infty}T_{uS}(K)/K\le (H+m/2)/(k-\Lambda).
]
The known periodic self-hit construction makes liminf finite. Set u=1 and choose optimal seeds along a sequence tending to the liminf. The bound forces convergence and shows that the infimum of the displayed seed bounds is the limiting slope. Applying u and u^{-1} proves invariance. No shared-pool minimax claim is needed.

## A restriction on the candidate equality construction

The lane-moment lower bound for the richer restricted channels has candidate local slope 98/27. In its necessary equality profile, use units in which k=27: the two odd ingredient lanes for binary edges have masses 16 each, and the odd ingredient lane for mixed ternary edges has mass 7. They partition [0,39] up to null sets. The even target interval [29,49] splits into mass 16 for binary and 4 for pure even ternary. At equality **the three odd ingredient roles and the two even target roles cannot all be single contiguous intervals**. With contiguous roles the sum of the two binary input centroids, depending on where the 7-block falls, is 46, 39 or 32. The binary target centroid is either 37 or 41. Equality in the sum constraint requires equal centroids (the rescaled residue carry vanishes), and these lists are disjoint. This excludes only the unsplit interval layout, not interleaving or the candidate limiting slope.

Atlas connection: the [change-of-size deck](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) asks when every old witness acquires a genuine nonempty fiber. Here the extra requirement is a bijection in every ingredient and target column, not merely the existence of a lifting for every edge.
