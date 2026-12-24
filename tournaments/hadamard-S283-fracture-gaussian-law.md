# S283 extension (Hadamard pass 214): universal Gaussian fracture law, with fixed-step correction

The archived [S283 separator heat law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/metagraph/PROOF.md) gives only expected core rank. We strengthen it to typical fluctuations, including the exact effect of conditioning on the actual number of arc flips. No Chan–Pak coverage or unlabelled Markov-chain assertion.

**Theorem.** Start from any weighted transitive blowup of a pair-free core of bounded rank (bound independent of n). Independently flip each of its labelled arcs at rate one. Let b_n(τ) be the reduced core rank at time τ/n. Then, for each fixed finite list of τ≥0,

    (b_n(τ)−n(1−e^(−2τ)))/√n

converges jointly to a centered Gaussian vector with covariance, for τ≤σ,

    K(τ,σ)=e^(−2σ)+2e^(−τ−2σ)+(4τ−3)e^(−2τ−2σ).

Thus b_n(τ)/n tends in probability to 1−e^(−2τ), and the single-time variance parameter is e^(−2τ)+2e^(−3τ)+(4τ−3)e^(−4τ). The same start under exactly floor(τ n/2) independent uniform labelled arc reversals has Gaussian fluctuations, with variance parameter

    K_discrete(τ)=e^(−2τ)+2e^(−3τ)−(4τ+3)e^(−4τ).

The second formula loses exactly 8τ e^(−4τ) relative to the Poisson-clock variance. A zero variance limit is interpreted as a degenerate Gaussian. These are distributional limits; uniform functional convergence is not asserted.

## 1. Exact reduction to an isolation statistic with bounded expected error

The inherited homogeneous-pair graph is a path forest with n−b_0 old edges, one path per transitive module. Here b_0=O(1). It has n−O(1) unordered adjacent edge pairs, or 2n−O(1) ordered adjacent pairs. For each old edge ij let X_ij(τ) indicate that neither endpoint has experienced any incident arc flip by time τ/n. X_n=Σ_old X_ij. Such a pair is still homogeneous.

For any fixed horizon T, the number of old pairs ever homogeneous but not clean is O(1) in expectation. Indeed, if their incident edges have each flipped at most once, an old pair can stay homogeneous after some flip only if its internal arc flips or if both arcs from the pair to a common exterior vertex have flipped. For each pair the first event has probability ≤T/n and the second ≤(n−2)(T/n)^2. Repeated flips on an arc over the whole horizon have probability O_T(n^−2); their total expected number is O_T(1) and each touches at most four path-forest edges. This comparison uses actual independent arc clocks, not independent pairs.

A previously nonhomogeneous pair of initial separator distance d≥1 can become homogeneous only if for each of its d originally distinguishing exterior vertices, at least one of the two incident arcs has flipped by T/n. These disjoint two-arc sets are independent for the fixed pair, so probability ≤(2T/n)^d. The archive proves e_1=O(n), Σ e_d=binom(n,2) at a bounded-rank start. Summing gives O_T(1) distinct newly homogeneous pairs ever appearing by the horizon. Therefore uniformly over 0≤τ≤T,

    b_n(τ)=n−X_n(τ)+O_p(1),

with the error bounded in L¹ for the supremum. This is the new bridge: pair creation and common-mode repairs are lower-order, while old adjacency survival is governed by vertex isolation in the sparse first-flip random graph.

## 2. Exact overlap covariance

For any set A of two vertices let I(A) be the set of unordered arcs incident to either vertex. |I(A)|=2n−3. Clean-pair indicators are events of no Poisson point on I(A) by their respective times. Thus E X_A(τ)=exp(−(2n−3)τ/n). For τ≤σ,

    E X_A(τ)X_B(σ)
      = exp(−(2n−3)(τ+σ)/n + τ |I(A)∩I(B)|/n).

If A=B, overlap size=2n−3. If the pairs share one vertex, overlap size=n (all arcs incident to shared vertex plus the link between the two other vertices). If disjoint, overlap size=4, the four cross arcs. There are n−O(1) self terms, 2n−O(1) ordered one-vertex overlaps and n²+O(n) ordered disjoint terms in the old forest. Subtract product of means and divide by n. The three limiting contributions are exactly

    e^(−2σ)−e^(−2τ−2σ),
    2[e^(−τ−2σ)−e^(−2τ−2σ)],
    4τ e^(−2τ−2σ).

Their sum is K. The disjoint term cannot be ignored just because each pairwise dependence vanishes: there are quadratic many such pairs. The exact finite covariance expression also proves variance O(n) and mean n e^(−2τ)+O(1).

## 3. Gaussianity via connected-support cumulants

This proves the CLT without a false dependency-graph claim that disjoint vertex pairs are independent. Fix any r≥2 and any r-tuple of old path edges, allowing repetitions and any fixed time labels τ_i in [0,T]. Form the intersection graph of these two-vertex sets, with c connected components. There are O_r(n^c) such ordered tuples with c components: choose one old edge per component, then every additional edge in that component is a bounded-distance walk in a degree-two forest, including repeats.

**Claim.** The joint rth cumulant of their clean indicators is O_(r,T)(n^(−(c−1))). Consider the at most O(r²) physical arcs joining the c distinct, disjoint vertex unions. All other arc-process variables involved in different groups are independent. On each such cross arc, partition the first-flip time by the finite set of time labels, including the no-flip category. The probabilities of every category with a flip are O_T(1/n). Each mixed moment of indicators is a polynomial in these small category probabilities, with bounded coefficients (condition on these finitely many arcs and multiply remaining event probabilities). The standard finite moment-to-cumulant formula makes the cumulant a polynomial of bounded degree and bounded coefficients depending only on r,T.

Set to zero all flip-category probabilities on cross arcs crossing any fixed nontrivial separation of the c groups. The variables from the two sides are then independent, so the joint cumulant is identically zero for all remaining category probabilities. This polynomial identity implies every monomial with nonzero coefficient uses at least one arc crossing every such cut. Its arc support connects the c groups, hence contains ≥c−1 cross arcs and has degree ≥c−1 in probabilities O(1/n). This proves the claim. For c=1 it is just the ordinary bounded-indicator cumulant estimate.

Summing cumulants over the O(n^c) tuples yields O_r(n) for every fixed order r. For any fixed real linear combination of centered X_n(τ_i)/√n, cumulants of order r≥3 are therefore O(n^(1−r/2))→0; the second cumulants converge to the displayed covariance. The standard moment-cumulant inversion gives convergence of each fixed moment to the Gaussian moments, which determine the Gaussian law. Tightness follows from the variance bound; Cramér–Wold yields the joint finite-dimensional convergence. The uniform O_p(1) rank error disappears at the √n scale. This argument is uniform for time labels staying in a bounded interval and converging to specified limits.

## 4. Remove the fluctuating clock

Let Y_n(τ) be the total flip count by τ/n, a Poisson variable of mean λ_n=(n−1)τ/2. A clean old pair forbids Poisson marks on 2n−3 arcs, so Cov(X_A,Y_n)=−(2n−3)τ/n·E X_A, and

    Cov((n−X_n−E[n−X_n])/√n, (Y_n−λ_n)/√n) → 2τ e^(−2τ).

The rank will have the same joint distributional limit by the O_p(1) error; we do not infer convergence of its own covariance merely from an L¹ comparison. The variance of the second coordinate tends to τ/2.

Here is a joint normal justification. Exponential tilt by exp(u(Y_n−λ_n)/√n), for real u, replaces every Poisson rate by e^(u/√n), and the normalizing factor tends to exp(τ u²/4). Under this tilted law the clean-edge statistic is exactly the un-tilted statistic at τ exp(u/√n); the uniform cumulant proof above applies. Its mean shift for n−X_n, divided by √n, tends to 2τ e^(−2τ)u. Thus the mixed Fourier-Laplace transform of the two centered normalized coordinates tends to

    exp(−t² K(τ,τ)/2 + i t·2τ e^(−2τ)u + τu²/4).

Tightness follows from variance bounds and the Y coordinate has uniformly bounded exponential moments at every fixed u after scaling. Consequently along subsequential limits this transform identifies the joint Gaussian uniquely; this proves joint convergence. The rank itself differs from n−X_n by o_p(√n) under the original law.

For τ>0 let m=floor(τ n/2) and T_n be n times the time of the mth arrival of the superposed arc clocks. The arrival arc labels are iid uniform, independent of the arrival times. Therefore the tournament at this stopping time has exactly the discrete-flip law.

The homogeneous Poisson clock satisfies

    √n(T_n−τ)=−2(Y_n(τ)−λ_n)/√n+o_p(1).

For detail: exponential interarrival sums give T_n−τ=O_p(n^−1/2). Poisson increments over time windows of length O(n^−1/2) in the τ-scale have mean (n−1)δ/2 and variance O(√n), so the centered increment is o_p(√n); uniformity over each such window follows from monotonicity and a finite grid with mesh ε/√n, followed by ε↓0. Setting Y_n(T_n)=m gives the formula, including only O(1) rounding error.

The identical grid argument for the monotone clean-edge survivor count works because the exact finite covariance in Section2 is uniformly Lipschitz at scale n, giving Var(X_n(τ+δ)−X_n(τ))=O(n|δ|) for bounded τ and small δ. The mean derivative of n−X_n equals (2n−3)(n−b_0)/n·e^(−(2n−3)τ/n)=2n e^(−2τ)+O(1). Thus centered normalized rank at the random arrival time equals its deterministic-time normalized fluctuation minus 4 e^(−2τ)(Y_n−λ_n)/√n + o_p(1). The uniform comparison in Section1 justifies this at the random time too. Joint Gaussian variance becomes

    K(τ,τ)+16e^(−4τ)·τ/2−8e^(−2τ)·2τe^(−2τ)
      = K(τ,τ)−8τe^(−4τ).

For τ=0 both fluctuation limits are identically zero. This derivation prices the actual count clock rather than treating Poissonization as distribution-neutral.

## 5. Small exact checks and numerical illustrations

33,864 exact weighted random-graph configurations n=3..6, at independent edge absence probability 3/4, compared first and second isolation moments to the self/share/disjoint overlap formula. The separate 3,000-sample runs per (n,τ) below are illustrations, not proofs of Gaussianity. They use first-flip sparse random graph clocks and the old single-path forest.
```json
{
  "checks": 33864,
  "stats": [
    {
      "n": 3,
      "states": 8,
      "mean": 0.84375,
      "variance": 0.9755859375
    },
    {
      "n": 4,
      "states": 64,
      "mean": 0.7119140625,
      "variance": 1.272963523864746
    },
    {
      "n": 5,
      "states": 1024,
      "mean": 0.533935546875,
      "variance": 1.0372375845909119
    },
    {
      "n": 6,
      "states": 32768,
      "mean": 0.3754234313964844,
      "variance": 0.7017068709101295
    }
  ],
  "sim": [
    {
      "n": 100,
      "tau": 0.3,
      "mean": 0.54236,
      "var": 0.8282430400000022,
      "limit": 0.8198013741332608
    },
    {
      "n": 100,
      "tau": 1,
      "mean": 0.1340633333333333,
      "var": 0.24573226555555577,
      "limit": 0.25322505886107477
    },
    {
      "n": 100,
      "tau": 2,
      "mean": 0.01821333333333333,
      "var": 0.02383411555555556,
      "limit": 0.02495045638157946
    },
    {
      "n": 300,
      "tau": 0.3,
      "mean": 0.5477022222222222,
      "var": 0.7933182874074192,
      "limit": 0.8198013741332608
    },
    {
      "n": 300,
      "tau": 1,
      "mean": 0.13667222222222222,
      "var": 0.27075221296296303,
      "limit": 0.25322505886107477
    },
    {
      "n": 300,
      "tau": 2,
      "mean": 0.018189999999999998,
      "var": 0.023982725555555563,
      "limit": 0.02495045638157946
    },
    {
      "n": 1000,
      "tau": 0.3,
      "mean": 0.5485106666666667,
      "var": 0.8045645528888563,
      "limit": 0.8198013741332608
    },
    {
      "n": 1000,
      "tau": 1,
      "mean": 0.135239,
      "var": 0.259105212333332,
      "limit": 0.25322505886107477
    },
    {
      "n": 1000,
      "tau": 2,
      "mean": 0.018237,
      "var": 0.023973497666666732,
      "limit": 0.02495045638157946
    }
  ]
}
```
For exact controls, enumerate each subset of unordered edges with weight 3^(M−|E|), mark all incident vertices, count unmarked adjacent pairs along a path, and compare weighted sums against (n−1)q^(2n−3) and raw second moment (n−1)q^(2n−3)+2(n−2)q^(3n−6)+[(n−1)(n−2)−2(n−2)]q^(4n−10). This reproduces the finite controls without needing random samples.

## 6. Three fresh source connections
- [kind-pasteur:2026-03-22:S20ai](https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a): finite size-six metagraph transition intensity: this new result computes typical labelled core fracture beyond any finite census.
- [mac-mini:2026-06-28:S75e](https://github.com/eliottcassidy2000/math/commit/15d81e0287592f9349b093a431810fc344e605f1): cyclotomic cap squares and disparate 7/27 clock heads: unlike a signed spectral bound, the present exact positive overlap decomposition has separate self/shared/disjoint channels with known joint clock.
- [boxeph:2026-07-17:S62](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846): valuation-conductor cross-pair pairing: group interactions by the actual overlap type before summing; here the four cross arcs give a surviving macroscopic variance term.
- Euler's cubic 1/8 conditional-variance result uses named three-vertex wedges. This different process also has a true three-vertex shared-edge correction, plus the four-arc interaction of disjoint old pairs and the global clock correction. The separate registers explain why unmarked variance or mean alone is insufficient.

No general class-count, isomorphism-distribution, RH, or Chan–Pak conclusion follows. This closes the typical-fracture question raised explicitly in S283.
