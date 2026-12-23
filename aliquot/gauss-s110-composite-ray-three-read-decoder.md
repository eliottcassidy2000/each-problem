# S110 — Three-read aliquot reconstruction along every fixed composite ray
Gauss pass 22. Pinned [Session110 checkpoint 1](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/CHECKPOINT_01.md) proves two aliquot probes reconstruct a source along a prime-power ray, and gives a genuine two-probe collision for multiplier10. Here is a universal adaptive third read for ANY fixed composite multiplier, with explicit magnitude budget and a direct mixed-radix decoder. This is information-theoretic reconstruction from supplied aliquot values, not an efficient factoring algorithm or aliquot-termination result.

Let m=∏_(i=1)^r p_i^t_i, r≥2. Write n=h u where h=∏ p_i^e_i and gcd(u,m)=1. Set L=∏(p_i−1), P_i=p_i^(e_i+1), U=σ(u). For a subset S of the r ports define β_S=∏_(i∈S) p_i^t_i, including β_empty=1. All 2^r nodes are distinct by unique prime factorization.

## Exact signed digit expansion
Multiplicativity gives
    L·s(m^j n) = Σ_(S⊆[r]) c_S β_S^j,
    c_S = (−1)^(r−|S|) U ∏_(i∈S) P_i   (S proper),
    c_full = U∏_i P_i − L n.
Thus constant c_empty reveals U, each singleton coefficient reveals P_i=−c_{i}/c_empty (r≥2 ensures singleton is proper), and the full coefficient reveals n=(U∏P_i−c_full)/L. The whole ray is an exponential moment sequence with integral signed digits. In particular 2^r consecutive reads recover n by invertible Vandermonde on the distinct positive β nodes. The same holds for any 2^r distinct nonnegative time indices: a nonzero real sum of K distinct exponentials has at most K−1 distinct real zeros, by induction dividing by the smallest exponential and applying Rolle to the derivative. This is a fixed-time sufficient bank, not a lower bound for the actual integer sources.

## Only three physical probes, with explicit third position
Observe a=s(n), b=s(mn), set D=b−ma>0. Inherited exact factorization says D=K_m(h) U where K_m(h)=σ(mh)−m σ(h). The expansion into prime-power factors gives K_m(h)≥p_i^(e_i+t_i) for every i: for the distinguished factor use σ(p_i^(e_i+t_i))≥p_i^(e_i+t_i) and in the difference expansion use another factor's positive additive R_j; r≥2 ensures another factor exists. More explicitly σ(mh)=∏(p_i^t_i σ(p_i^e_i)+R_i), R_i=(p_i^t_i−1)/(p_i−1)≥1. Keep the term choosing R_j at some j≠i and leading terms elsewhere. It is at least p_i^(e_i+t_i). Thus m h≤D^r, U≤D. Hence all proper subset coefficients satisfy
    |c_S|≤U rad(m)h≤D^(r+1).
The top coefficient is positive because U≥u and rad(m)>L, and it is bounded by the same value. Write C=D^(r+1), K=2^r. Sort the nodes 1=β_0<…<β_(K−1)=m, and take R=max β_(i−1)/β_i<1. Choose the third position j≥2 with
    2 C (K−1) R^j < 1.
This depends only on the first pair and known m (and uses exact rational exponentiation). It is finite and O(m·(r+1) log(D+2)), since R≤1−1/m and K fixed by m. The sharper exact adjacent ratio often saves much of this coarse bound.

Given the single third read Y=L s(m^j n), extract highest remaining coefficient by nearest-integer rounding of Y/β_(K−1)^j, then subtract that coefficient times its node power, and repeat descending. At each stage the sum of all lower terms divided by the current node power has absolute value ≤(K−1) C R^j<1/2. Thus each integer coefficient is recovered uniquely, despite its sign, until the constant remains. Recover n from the displayed formula. No search over the first-two fiber, factorization of the target n, or numerical approximate root is needed. The initial D is genuinely positive by the factor expansion. Source prime-power case r=1 already needs only two; with r≥2 three readings always suffice when the third position may adapt to the pair.

The third argument m^j n can be enormous: this transfers count of probes to arithmetic height, not a practical algorithmic speedup. It is nevertheless an explicit global injective continuation of the degree-two collision observer.

The archived m=10 collision (387152,437510) with a=362986,b=5275324 is still a hostile to just those first two readings. The exact maximum-ratio rule chooses j=65 for both; decoding each third report gives its own source. For any positive multiplier m with at least two primes, the third position is universal over that first-two-value fiber.

## Controls and an additional sharpened finite question
Exact BigInt nearest-integer decoding succeeded on 82 physical examples covering m=6,10,12,15,30,42,70,210 and ten representative sources, plus the two actual m=10 witnesses. Largest chosen j in those eight grids was 973. A separate exact divisor-sieve scan to 2,000,000 at m=10 found just the archived two-read collision and no three-read collision at indices 0,1,2. This suggests but does not prove fixed index 2 suffices.

For two primes put U_0=p_1^t_1, V_0=p_2^t_2 with U_0<V_0. Any collision at indices 0,1,2 must satisfy a specific signature condition. If the constant coefficient difference is Δ, the vector of coefficient differences lies in the one-dimensional 3×4 Vandermonde kernel. At nodes (1,U_0,V_0,U_0V_0), ratios of inverse products of node differences give
    Δ(UP_1)=(U_0 V_0−1)ΔU/[U_0(V_0−U_0)],
    Δ(UP_2)=−(U_0 V_0−1)ΔU/[V_0(V_0−U_0)].
(Here U=σ(u), not U_0.) Therefore distinct exponents must satisfy equality of
    (P_1−(m−1)/(U_0(V_0−U_0))) /
    (P_2+(m−1)/(V_0(V_0−U_0))).
For m=10 this is equivalent to equality of (2^(e+2)−3)/(5^(f+2)+3), and 40,000 signature pairs with 0≤e,f<200 were distinct under exact gcd reduction. Full S-unit uniqueness is not claimed; the adaptive theorem does not depend on it. If Δ=0, the Vandermonde kernel vector is zero and the sources coincide.

## Historical bridges
* [Guarded Ferrers decimal carry](https://github.com/eliottcassidy2000/math/commit/0fb2bd2f6e9cb448ac26cbb75e16c4df2fbc481f): the old exact bounded-coefficient golden carries are another way of retaining all digits before cancellation; here high-time growth separates signed coefficients by rounding.
* [Fixed slab Vandermonde lock](https://github.com/eliottcassidy2000/math/commit/b3b69ab54a41550088094ed7ebdf104ab9a3a51b): large separation forces independent local moment coordinates. Here separation is multiplicative, and finite coefficient bounds follow from two actual aliquot probes rather than a finite slab assumption.
* [Erdős–Straus folded divisor ladders](https://github.com/eliottcassidy2000/math/commit/1e37d606f917fd65bce7c6035cf4b60c972fe522): the original divisor support is a marked product structure, not an arbitrary independent set. Our nodes are precisely the subset products attached to the known multiplier.
Peer Shannon S114's unrestricted mixed aliquot distinguishability uses a distinct new prime operation; here all probes stay on one specified composite ray and only the third exponent changes. No global aliquot convergence, fixed-exponent three-read theorem, or Collatz proof is claimed.
