# Marked Poisson process of guarded SCC excursions (Cauchy transfer 1565)

Source [Opus May30 S1](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a), axiom-audited Boolean cube fixed-point-free pairing and row accounting. Extend the [growing guard entrance theorem](https://github.com/eliottcassidy2000/each-problem/commit/48f51311217bfc25decae45d440cbbc897e3900c) from first arrival to the marked process and its occupation. The new result keeps the named entrance and exit, not merely net half-line mass.

## Theorem

Let k=k(n)→∞, k≤floor(n/2). The stationary fair fixed-spine independent rate-one chord-flip process has guarded target: some cut i∈J={k,…,n−k} missing and every outside cut good. Set b_i=i(n−i)−1, b=b_k, r_i=b_i 2^−b_i, R=Σ_J r_i.

On any fixed rescaled interval [0,T], list all target entrances at times Rτ and their marks (i,bD), where i is the missing cut and D is the continuous duration of this guarded excursion. On a probability-o(1) exceptional event with simultaneous missing central cuts, use arbitrary labels. Then the **total variation distance** of this marked process to the following n-dependent marked Poisson process tends to zero:

* Poisson points at rate 1 on [0,T].
* At each point independently choose i with probability r_i/R.
* Given i, independently choose the mark bD with exponential rate b_i/b.

Thus after forgetting the labels, the marks converge to independent Exp(1). In particular the rescaled occupation

    b ∫_0^(T/R) 1_guarded(X_t) dt

converges to compound Poisson with Poisson(T) number of independent mean-one exponential jumps. Its Laplace transform tends to exp(−T s/(1+s)) for s≥0. One can also conclude finite-dimensional convergence of the integrated occupation process to the compound-Poisson subordinator; no claim of J1 convergence for continuous ramps to jumps is made.

If the balance deficit d=n−2k is fixed, the cut offset i−k has limiting probabilities 2^(−s(d−s))/F_d, F_d=Σ_{s=0}^d 2^(−s(d−s)), independently of mark duration. If d→∞, the two outer cuts have asymptotic mass 1/2 each and the rest vanish. Unlike the fixed-spine SCC-count covariance, the rare boundary occupation is neither Gaussian nor governed by the linear walk clock.

## 1. Honest excursions versus all-down runs

Use the previous private-residue proof, with b_i crossing bits in cut i. The probability of ever seeing two missing central cuts on [0,T/R] is o(1): the mass-plus-entrance bound for each joint all-down subcube is

    (1+(T/R)(b_i+u)) 2^(−b_i−u),

where u=b_j−|A_i∩A_j|≥k|i−j|−1. Sum first over distinct j for each i, using (1+u)2^−u decreasing for u≥1 and geometric summation. The rate term is O(T k2^−k), and the initial term is smaller. Similarly the probability of ever seeing a central missing cut coinciding with an outside missing cut is o(1), using u≥k−2 and at most 2(k−1) outside cuts. This proves the actual guarded indicator agrees throughout the fixed horizon with the disjoint union of central all-down runs, except on an event of probability o(1). The initial central all-down probability is at most R/b=o(1). For full marks at entrances right at the end extend the observation window by one original time unit; the probability of any relevant all-down run lasting that long is bounded in expectation by T exp(−b), tending to zero.

At a stationary entrance into cut i, all its b_i bits are down. The next jump among their independent clocks occurs after Exp(b_i), irrespective of the history or the identity of the entering clock. Thus the exact stationary first moment measure for named all-down entrance (time, duration) over any interval I is

    r_i dt × b_i exp(−b_i D) dD.

No claim that the complete sequence is independent is necessary for this identity. Overlaps and guard failures have already been charged.

## 2. Local marked Poisson approximation

Use stationary observation blocks of original length L=n⁴, and gaps G=n². The previous proof gives E N=LR, E[N(N−1)]=o(LR) for the number N of central cut entrances in one block. The distribution of an entire block's marked point configuration is within o(LR) in total variation of the law which has one point with probability LR and zero otherwise, with the point distributed uniformly in time, cut i chosen with probability r_i/R, duration Exp(b_i).

Indeed the intensity measure is exactly the single-point distribution multiplied by LR. Its discrepancy from the exactly-one-point measure is at most E[N;N≥2] ≤ E[N(N−1)]. The empty mass and the probability of multiple points differ from the Bernoulli law by at most that same order. To avoid dependence on clocks outside the block, discard entrances whose all-down run crosses its right edge. By stationarity and the exact duration marginal their expected number is at most
Σ_i r_i ∫_0^L exp(−b_i(L−t))dt ≤ R/b=o(LR).
Thus the law of the retained marked process is determined by the block path alone.

A genuine Poisson point process of original rate R with those independent marks has probability of two or more points O((LR)^2) per block, and its exactly-one distribution agrees with the Bernoulli mark law. Consequently the total variation distance between the stationary block's retained configuration and genuine Poisson block is o(LR).

## 3. Global coupling

At the start of each observation block after its gap, condition on all previously observed block paths. By uniform worst-start mixing, the distribution of the full state is within δ=M exp(−2G)/2 of stationary, so by the Markov property the whole next block path is within δ of a fresh independent stationary block. Iterating a maximal coupling bounds discrepancy for all K≤1+T/(R(L+G)) blocks by Kδ=o(1), since b_i≤n²/4.

Now independently couple each stationary block's point process to its corresponding independent Poisson block. The total error is K o(LR)=o(1), plus the probability of discarded cross-edge runs, O(KR/b)=o(1). The expected number of entrances in skipped gaps or an incomplete last block is at most R(KG+L+G)=o(1). The independent Poisson process over the same skipped intervals obeys the same bound. Restoring these intervals and multiplying times by R proves the claimed total variation approximation, including the continuous entrance locations and n-dependent duration labels. The actual guarded process differs only on the exceptional events estimated in §1.

## 4. Occupation and limit marks

A cut mark has rescaled duration Exp(b_i/b). Its entrance weight is proportional to b_i 2^−b_i. Therefore, for any fixed ε>0, the probability of selecting b_i≥(1+ε)b tends to zero: the numerator is bounded by O(n³ 2^−(1+ε)b) while R≥b2^−b, and b≥n−2. Thus b_i/b→1 in probability under the entrance law. Conditional exponential marks converge to Exp(1); their finite independent products have the same limit. The explicit balanced offset probabilities follow from b_{k+s}−b=s(d−s) and the preceding transfer.

On the fixed horizon every retained complete excursion contributes exactly bD to the occupation, with no multiple occupancy except the already removed probability-o(1) exceptional event. The probability of any excursion meeting the final horizon endpoint is ≤Σ_i2^−b_i=o(1) by stationarity. The initial case is handled similarly. Hence occupation equals the sum of marks with probability tending to one. For a Poisson(T) count the Laplace transform is exp(T(E[e^(−s E)]−1))=exp(−Ts/(1+s)), from E∼Exp(1). Disjoint rescaled time intervals give the finite-dimensional increment claim by the Poisson coupling and the same boundary estimates.

An especially useful caution: even while the ordinary occupation fraction tends to zero, its normalized nontrivial randomness is a finite collection of marked excursions; a mean alone does not certify contact. The independent-clock/private-residue argument here does not apply without proof to actual Collatz trajectories.

## Archive links

Three original lenses: [Boolean cube balance as checksum](https://github.com/eliottcassidy2000/math/blob/a61a03ea10bc5595dd0395610128b6428545cc0a/07-reflections/boolean-cube-balance-as-checksum.md), [involutive orbit pairing](https://github.com/eliottcassidy2000/math/commit/f24c5853162bd145f8d47f53eae742aabca6b3bb), [support residue](https://github.com/eliottcassidy2000/math/commit/6a85864a93ed70e41ce9d81d2297289bdba9005a). The [peer's OU/Walsh comparison](https://github.com/eliottcassidy2000/each-problem/commit/2696d7088144b7324f72ad9b6a8a57b389da2d01) concerns a different Hamilton observable; the [exact good-cut spectrum](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4) measures autocorrelation, not rare marked occupation. This is a proof for actual independent-clock finite cubes and a uniform asymptotic in growing n,k. No new Lean build or deterministic arithmetic result is asserted.
