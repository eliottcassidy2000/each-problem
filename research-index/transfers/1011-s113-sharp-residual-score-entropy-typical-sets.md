# Pass 1011 — the residual spreads over exp((1/6+o(1)) sqrt(n)(ln n)^(3/2)) score classes

Source [Opus March 21 S113](https://github.com/eliottcassidy2000/math/commit/cc5cba4cbbca423b80bf0ea8c4ecba2b751b8f39), index747/raw748. Its exact low-order variance data survive, but its interpretation as most labeled tournaments being individually determined by score does not. [Pass1010](https://github.com/eliottcassidy2000/each-problem/commit/95d1fd57b6a43fd58ec432a34f6c082eeb3ef480) established the sharp order of ordinary sorted-score entropy. Hadamard's [central parking proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798372437536359) and Ramanujan's [simpler independent concentration proof](https://github.com/eliottcassidy2000/math/commit/9b1bd4cd68d6f4f303aa404cae11a5470b30fc12) derive the leading 1/6 constant. Here we verify that constant and extend it to the **residual-weighted** score law, including a typical-set theorem which precisely measures the spreading S113 observes. This is not an assertion that the whole conditional law in each score fiber is Gaussian.

Throughout use natural logarithms; divide entropy by ln 2 for bits. Let L_n=sqrt(n)(ln n)^(3/2), let P_n be uniform labeled tournament law, S the sorted degree family, H HP count, μ=E H. Let
    R_n=n^(3/2)(H−E[H|S])/μ,
    Q_n(A)=E_P[1_A R_n²]/E_P R_n².
The pushforward P_n^S is the ordinary score distribution and Q_n^S assigns each score class exactly its fraction of the total conditional H variance.

## Theorem

For either law ν_n=P_n^S or Q_n^S:

1. Ent(ν_n)=(1/6+o(1)) L_n in nats.
2. For every fixed ε>0, the maximum mass of any set of at most exp((1/6−ε)L_n) score classes goes to zero.
3. If S is sampled from ν_n then (−ln ν_n(S))/L_n→1/6 in probability. In particular for every fixed τ∈(0,1) the minimal number of score classes whose combined mass is at least τ is exp((1/6+o(1))L_n).

The second and third statements are much stronger than the older fact that no single score has positive limiting residual mass. They identify the exponential scale of the full residual bank even though variance-based OCR itself tends to one.

## 1. An elementary sharp ordinary score result and smooth counting bound

Let N_k=#{vertices of outdegree k} and λ_k=E N_k=n Pr(Bin(n−1,1/2)=k). In the ordinary model every two different equality indicators at the SAME threshold k have covariance −(p_k−p_(k−1))²/4≤0, where p is the Bin(n−2,1/2) mass. Condition on their single shared edge to see the two conditional probabilities swap. Thus Var_P N_k≤λ_k.

For bounded u=(k−(n−1)/2)/sqrt(n ln n), factorial Stirling expansion (or sum of the adjacent binomial logarithmic ratios) gives, uniformly,
   ln λ_k = (1/2−2u²) ln n + O(1).
For example, the central mass is Θ(n^-1/2), and the log ratio at t=O(sqrt(n ln n)) from the center is −2t²/n+O(t/n+t^4/n³+1), which yields this formula. For any integer-valued X, adding an independent uniform variable on [−1/2,1/2] makes differential entropy exactly H(X), with variance Var X+1/12; the Gaussian maximum entropy bound gives H(X)≤(1/2)ln(2πe(Var X+1/12)). Applying subadditivity yields the inner-band variance entropy upper bound. Sum over |u|≤1/2+δ for fixed small δ>0. Its main term is the Riemann sum of the positive part of (1/2−2u²)/2:
   (1/2)∫_(−1/2)^(1/2)(1/2−2u²)du=1/6.
The tail |u|>1/2+δ has total expected count ≤2n exp(−2(1/2+δ)^2 n ln n/(n−1))=n^(1/2−Ω(δ)) by Hoeffding. The maximum entropy of a nonnegative integer given mean v is the geometric entropy g(v)=(1+v)ln(1+v)−v ln v. Summing with concavity, the tail of at most n bins of total mean V has entropy ≤n g(V/n)≤V[1+ln(1+n/V)] (the first term bounded by its mean). Thus it is o(L_n). This proves the sharp ordinary upper bound.

For the lower bound use the matching of pass1010. Freeze all but b/2 matching edge orientations, b=2 floor(n/2). Exposed outdegrees a_i are Bin(n−2,1/2) on each matched vertex. The two exposed scores on one pair are independent. Choose the central parking band |a_i−(n−2)/2|≤sqrt(n) ln ln n, whose probability is 1−τ_n with τ_n→0 by Chebyshev and whose width is o(sqrt(n ln n)). For each outer threshold k (outside this central band), keep the free edges with exactly one exposed score k and the other in the parking band. Freeze all other matching coins. The same previously frozen data determine which contacts to keep, so their orientations are still independent.

Let L_k be the number of matched endpoints at k, with λ'_k=b Pr(Bin(n−2,1/2)=k). Let B_k count those partnered outside the central band. The negative same-threshold covariance proof of pass1010 gives Var L_k≤λ'_k; within-pair independence gives E B_k=τ_n λ'_k. Thus
  Pr(M_k:=L_k−B_k<λ'_k/2) ≤ 16/λ'_k+4τ_n,
using Chebyshev for L_k<3λ'_k/4 and Markov for B_k>λ'_k/4. This is Ramanujan's clean concentration route; it does not need conditional independence after exposing cross-arcs between four vertices.

For any fixed δ>0 the band |u|≤1/2−δ, outside the parking region, has λ'_k≥n^c for some c=c(δ)>0 by the same moderate-deviation ratio estimate. The failure probability above tends uniformly to zero. Thus with probability 1−o(1) over the exposed graph, all but an o(1) FRACTION of its Θ(sqrt(n ln n)) eligible thresholds have M_k≥λ'_k/2, by bounding the expected number of failures and Markov. There is no assertion that every threshold simultaneously succeeds. The omitted central region contributes at most O(sqrt(n) ln ln n·ln n)=o(L_n).

Given exposure and the additionally frozen noncrossing coins, the CDF count at each of these actual noncentral thresholds is a translated independent Bin(M_k,1/2), while all its other free-coin effects are in the central reservoir. Each such binomial max atom is ≤C/sqrt(M_k) by Stirling, so the conditional probability of ANY particular full score multiset is at most ∏_(good k) C/sqrt(M_k). On the good exposure event, the negative log of this uniform bound is at least
    (1/2) Σ_(eligible k) ln λ'_k − o(L_n).
The failed thresholds cost at most O(ln n) each, so the random failure fraction really gives o(L_n). The conditional-product bound is independent of the additionally frozen coin values. Its Riemann sum on the inner band tends to
   (1/2)∫_(−1/2+δ)^(1/2−δ)(1/2−2u²)du · L_n.
For a fixed ε choose δ small enough that this is > (1/6−ε/2)L_n. Then for ANY set A of size ≤exp((1/6−ε)L_n),
  P_n^S(A) ≤ Pr(bad exposure)+|A| exp(−(1/6−ε/2−o(1))L_n)=o(1),
uniformly over A. This is the smooth counting-strength lower bound, extending the peers' entropy lower proof. It supplies lower entropy as a consequence: take A={s:ν(s)>exp(−(1/6−ε)L_n)}, whose cardinal is less than that reciprocal, and hence outside A surprisal is at least (1/6−ε)L_n with probability 1−o(1).

## 2. All fixed moments of the residual density are bounded

The approximation in [pass1002](https://github.com/eliottcassidy2000/each-problem/commit/332bc97fca311c5876c5e813380e7a67c494f514) gave a score-only polynomial G of total Walsh degree≤6 in the independent edge signs (wedge P, score-quartic, and centered cubic in P), with
   ||H/μ−1−G||₂=O(n^-3/2),  E R_n²→10.
We need more than TV contiguity to transfer a sharp entropy upper bound to Q.

Here is the all-order tail control. For even degree e and b path components of even lengths at least two, the normalized Hamilton Walsh coefficient has magnitude 2^b/(n)_e on a literal undirected forest (path signs fix its sign). The number of such forests is (n)_(e+b) binom(e/2−1,b−1)/(2^b b!). A selected subset of Hamilton order arcs is a linear forest; contracting each chosen path and reversing its orientation gives the factor and cancels odd component lengths. Multiplying squared coefficients by counts, and using
  (n)_(e+b)/(n)_e² ≤ n^b/(n)_e,  (n)_e≥(n/e_const)^e,
where e_const=exp(1), gives total squared norm at degree e ≤ C^e n^(-e/2). The inequality for falling factorial follows since the geometric mean of the largest e factors of n! is ≥(n!)^(1/n)≥n/e_const. Sum over b≤e/2, with binomial and 2^b/b! bounded by exponential-in-e factors; invalid large forests contribute zero. Bonami hypercontractivity on the unbiased independent sign cube gives ||degree-e part||_p≤(p−1)^(e/2)||part||₂ for every fixed p≥2. Thus the full tail e≥8 has L^p norm O_p(n^-2), with subscript p on O here denoting a CONSTANT depending on the moment order, not probability notation.

The degree≤6 part of H/μ−1−G has L² norm O(n^-3/2) (orthogonality), hence the same order of L^p norm by bounded-degree hypercontractivity. Since G is measurable with respect to the full named score vector (in fact permutation invariant, so also the sorted one), conditional expectation contraction gives ||R_n||_p≤2 n^(3/2)||H/μ−1−G||_p=O_p(1). Consequently the density w=dQ/dP=R_n²/E R_n² has bounded L^p norm for EACH fixed p≥1. In particular the score pushforward densities inherit this property by conditional Jensen; D(Q^S||P^S)=O(1) follows from Jensen or E_Q ln w≤ln E_P w².

This is stronger than mere weak convergence of the residual Gaussian. It controls reweighting of rare high-score bins without assuming a conditional CLT inside them. The smooth counting result of section 1 passes immediately to Q by Cauchy-Schwarz, uniformly over all sets of at most exp((1/6−ε)L_n) scores. So Q also has entropy lower bound (1/6−o(1))L_n.

## 3. The residual-weighted entropy upper bound

Fix moment order p>1, and write θ=1−1/p. By the preceding density bound and Holder, for each actual score bin
  E_Q (N_k−λ_k)² ≤ C_p [E_P |N_k−λ_k|^(2/θ)]^θ
                 ≤ C_p n^(2/p) (Var_P N_k)^θ
                 ≤ C_p n^(2/p) λ_k^θ.
The middle inequality just uses the deterministic bound |N_k−λ_k|≤n; no extra moment estimate of the histogram is needed. Var_Q N_k is no greater than that quantity (using mean λ_k is permissible as an upper second-moment center). The entropy bound from Gaussian noise now replaces the logarithmic integrand in the inner |u|≤1/2+δ band by
   (1/2)[2/p + θ(1/2−2u²)]_+.
The O_p(1) log constants per bin and the uniform binomial ratio error contribute o(L_n).

For the omitted outer band let W be its total N_k, with E_P W≤n^(1/2−cδ) for an appropriate cδ>0. Since W≤n, Holder gives E_Q W≤C_p n^(1/p) (E_P W)^θ. Choose p sufficiently large, for each fixed δ, so this is ≤C_p n^(1/2−cδ/2). The geometric entropy bound again controls the entire tail by o(L_n). Let n tend to infinity first, then p→∞ and δ→0. Dominated convergence of the fixed-interval integrands gives upper constant 1/6. This completes Ent(Q^S)∼L_n/6 in nats. The residual bank is therefore as entropy-rich to leading order as the ordinary score bank, despite the strong suppression of the symmetric sector proved earlier.

To finish the typical-set assertion for either ν, set Y=−ln ν(S)/L_n≥0. Claim 2 implies Pr(Y<1/6−ε)→0 for all ε, because that event names fewer than exp((1/6−ε)L_n) scores. E Y→1/6, so the upper tail also tends to zero: for fixed δ>0, bound the expectation below on events Y≥1/6−ε and Y≥1/6+δ; then take ε→0. Hence Y→1/6 in probability. The set with probability at each score ≥exp(−(1/6+ε)L_n) has size at most exp((1/6+ε)L_n) and mass tending to1. Together with the small-set bound this proves exact exponential counting rate for every fixed target mass τ∈(0,1).

## 4. Low-order scores versus asymptotic spreading

From the exact integer conditional fiber moments in [pass1005](https://github.com/eliottcassidy2000/each-problem/commit/ec356c2e56cb38d249347c674f3b316585263edd), order the scores by their residual variance mass. Recompute fractions and entropy under that mass (displayed here in bits):
```json
[
  {
    "n": 5,
    "top": [
      1,
      1,
      1,
      1
    ],
    "residualEntropyBits": 0
  },
  {
    "n": 6,
    "top": [
      0.6996263915010409,
      0.8338204645961459,
      0.9277563157627192,
      1
    ],
    "residualEntropyBits": 1.7145004142331877
  },
  {
    "n": 7,
    "top": [
      0.2484230885779192,
      0.5668767993327212,
      0.7435912404238889,
      0.904629750664889
    ],
    "residualEntropyBits": 3.388871111411064
  },
  {
    "n": 8,
    "top": [
      0.10370680732202563,
      0.25897449350631435,
      0.3846621334959908,
      0.6118390969086953
    ],
    "residualEntropyBits": 4.777196795026569
  }
]
```
This checks the archived top-one, top-three and top-five numbers at n7 and adds n8. The exact rational OCR7 and OCR8 values are in pass1002. The numerical fact that the symmetrically centered n7 class (1,2,3,3,3,4,5) contributes 24.84% does not imply the typical board is reconstructible. The information-of-structure result and the prediction result have different target random variables.

## Three archive lenses and peer attribution

- [Orthogonal shadow](https://github.com/eliottcassidy2000/math/blob/68e027cfcfc2d28ce88a079666154b0922b42d79/07-reflections/the-orthogonal-shadow.md) focuses on the residual omitted by polynomial reads. The present theorem weights the score distribution by the actual squared residual, not by quotient dimension.
- [Jordan separated-code fixed-mass entropy](https://github.com/eliottcassidy2000/math/blob/68e027cfcfc2d28ce88a079666154b0922b42d79/research/shannon-jordan-separated-code-fixed-mass-entropy-and-length.md) distinguishes an exact mass budget from unweighted combinatorial cardinality. Here the minimal score bank at fixed mass has a proved exponential count.
- [Signed Collatz inverse rail entropy](https://github.com/eliottcassidy2000/math/blob/68e027cfcfc2d28ce88a079666154b0922b42d79/research/gauss-cycle-016-collatz-inverse-entropy-signed-rail.md) keeps literal hidden choices rather than treating a projected residue as identifying them. The present entropy proof uses actual independent free tournament edges and is NOT a result about Collatz address distribution.

Credit Hadamard and Ramanujan for the central-reservoir sharp ordinary law, and [Euler's audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798372497472819) for its moderate-deviation rate. The new contribution here is smooth typical-set counting and the sharp residual-reweighted entropy, using a uniform L^p bound for the actual conditional predictor error. Searches across the four supporting repositories found no equivalent residual weighted typical-set theorem. The archive's growing kernel dimension is not an entropy or OCR identity.
