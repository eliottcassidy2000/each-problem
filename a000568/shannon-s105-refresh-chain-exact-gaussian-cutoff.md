# S105 continuation: exact worst-case Gaussian cutoff for the vertex-refresh tournament chain

Source [S105 up/down growth and refresh spectrum](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029), which proves the gap 3/n and the stationary weight 1/|Aut(T)| on ordinary classes. The following determines actual total variation mixing, not just the spectral gap. It involves the full vertex-refresh operation, NOT the native path-complement-only graph.

Let K_n choose one vertex uniformly, delete and independently reinsert all its incident arc orientations. Equivalently on labeled tournaments retain the vertex label and resample its incident edges fairly. The stationary distribution on labeled tournaments is uniform; its pushforward π_n on classes has the stated reciprocal automorphism weights. Put L=log₂ n and

    t_n = n log(n/(2L)),     w_n=n/√L,

where log in t_n is natural. For every fixed real c,

    lim_(n→∞) max_T ||K_n^(floor(t_n+c w_n))(T,·) − π_n||_TV
         = Φ(−√2 c),

where Φ is the standard normal cumulative distribution. A transitive starting tournament attains this limit on the **unlabeled class chain itself**. Hence the exact worst-case cutoff time is n log(n/(2log₂ n)), with Gaussian window of order n/√log₂ n. For every fixed ε∈(0,1), t_mix(ε)=t_n−(Φ^−1(ε)/√2) w_n+o(w_n).

## 1. The untouched vertex set is the complete conditional memory

After t labeled refreshes, let S be the set of vertices never refreshed. Conditional on S, *only* edges internal to S retain their initial orientation. All other edges are independently fair: their last generating draws are independent even when several were refreshed in one vertex step. Conditional on |S|=k, S is a uniform k-subset. This gives an exact conditional mixture P_{T,k}, where a uniform k-set forces the initial tournament on it and every other edge is fair.

Let U_n denote uniform labeled tournaments. The conditional likelihood ratio for a particular S is 2^binom(k,2) times the indicator that the sample agrees with the initial T on S. For independent uniform k-sets S,S', the two forced sets of edges agree on the overlap because they come from the same T. Therefore exactly

    1+χ²(P_{T,k},U_n) = E[2^binom(|S∩S'|,2)],

independent of the initial T. This is a second-moment identity for the actual physical marked memory, not a bound deduced from the gap.

## 2. Uniform upper threshold and a matching lower observation

For n≫k and R=|S∩S'|,

    Pr(R=r) ≤ binom(k,r)(k/(n−k))^r ≤ (k²/(n−k))^r.

For 2≤r≤k, 2^binom(r,2)≤(2^((k−1)/2))^r. Set k_-=floor(2L−6log₂ L). For every k≤k_- the geometric bound base k²2^((k−1)/2)/(n−k)=O(1/L) tends to zero. Terms r=0,1 make no contribution to χ². Thus χ²=o(1) uniformly in T and k≤k_-, and the standard Cauchy–Schwarz total variation bound yields

    max_T TV(P_t(T,·),U_n) ≤ Pr(|S|>k_-)+o(1).

It also holds after forgetting labels.

For the lower bound start with a transitive T. The untouched set always induces a transitive tournament. Let k_+=ceil(2L+6log₂ L). Under uniform random orientations the probability of any transitive k_+-subset is at most

    binom(n,k_+) k_+! / 2^binom(k_+,2) ≤ n^k_+/2^binom(k_+,2)=o(1).

Thus the event of containing a transitive subtournament of size ≥k_+ is an unlabeled test, giving TV of this initial class at least Pr(|S|≥k_+)−o(1). The upper and lower test scales differ by only O(log L), much smaller than the √L fluctuations of |S| in the cutoff window.

## 3. Coupon-clock Gaussian profile with de-Poissonization

Poissonize the number of refresh steps to mean t=t_n+c w_n, using independent Poisson vertex clocks of mean t/n. Then |S| is Bin(n,e^(-t/n)) and its mean

    λ= 2L exp(−c/√L)=2L−2c√L+O(1).

Its variance is asymptotic 2L, and the elementary binomial central limit theorem gives Pr(|S|>2L+O(log L))→Φ(−√2 c).

For the actual discrete number floor(t), couple the Poisson and fixed runs using one common iid vertex sequence. A Poisson(t) variable differs from floor(t) by more than n^(3/4) with probability O(n log n/n^(3/2))=o(1). Over the deterministic envelope of ±n^(3/4) updates, expected change of untouched count is bounded by

    n(1−1/n)^(floor(t)-n^(3/4)) · 2n^(3/4)/n = O(L n^(-1/4))=o(1).

Hence with probability 1−o(1) both coupled untouched counts are equal. The binomial limit transfers to the discrete chain. Since both k_- and k_+ are 2L+O(log L), inserting this limit in the upper/lower TV bounds proves the claimed exact profile, including the projection to the unlabelled chain. Monotonicity in time and continuity/strict monotonicity of Φ give the mixing-time expansion.

## 4. Archive crosswalk and scope

* [Weighted native recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029/metagraph/WEIGHTED_NATIVE_RECURSION.md): the native path proposal conditioned on acceptance has a different stationary measure. The cutoff is for the actual refresh chain, not that walk.
* [Up/down harmonic audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029/updown/UPDOWN_HARMONIC_AUDIT.md): the first surviving signed triple mode gives gap 3/n, but the cutoff requires control of a growing hidden marked substructure. The sharp time is shorter than waiting to refresh every last vertex.
* [Transport-seeded bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029/generator/TRANSPORT_SEEDED_BANK.md): unlabeled output still needs the correct orbit weights. Our lower test is preserved under relabeling, and the upper contraction is exact under the reciprocal-automorphism stationary law.
* S98's rare cyclic-three module law concerns the random equilibrium symmetry group. The refresh cutoff instead identifies a planted larger transitive substructure as the surviving memory; the underlying distinction is named subsets vs aggregate orbits.

Next: the source's lazy hybrid native/refresh operation admits a lower bound on its gap but not its exact mixing; the exponentially rare native proposals may be controlled by a coupling. Arbitrary state-dependent path selection changes the stationary weight and is outside this theorem.
