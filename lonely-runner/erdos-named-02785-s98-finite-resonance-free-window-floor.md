# Transfer 503 S98 — rigorous finite-frequency free-phase anti-covering through thirteen

Source [mac-mini:2026-07-01:S98](https://github.com/eliottcassidy2000/math/commit/ec2c94cc71c49a88091a754b50b3bfb1f619a703), logical named index 2785. The archived S98 correctly observes the frozen near-equal seven-comb obstruction (also [independent S97 transfer](https://github.com/eliottcassidy2000/each-problem/commit/ddeb84fd494c0fedf77135efa2abbb42376f9317)). Its proposed Fourier window estimate requires care: the absolute 1/(3PQ) estimate is for ONE fixed coprime slope pattern, not a summable bound over all large PQ. The claim that interval mass is exactly density times length is also false for arbitrary endpoints. We prove a genuinely uniform *all-j* free-phase floor with an explicit finite signed-resonance test, not an unproved infinite-tail estimate. This is a sufficient separated-cluster condition, not the general hpartA.

Let j<=13, interval I of length L>0, and arbitrary real phases φ_i. Assume that for every nonzero integer vector m with |m_i|<=10000,
   L |Σ_i m_i w_i| >= 16·4^13.
Then the simultaneous safe set (all ||w_i t+φ_i||>=1/14) has fraction >1/20 inside I. The condition is very strong but nonvacuous; for example w_i=W(20001)^(i−1) and WL>=16·4^13 meet it by base expansion (largest nonzero digit dominates lower digits). It explicitly excludes all small higher-order resonances, not just small pair relations.

## Proof by absolutely convergent safe minorants

In phase space choose ε=1/100 and let f(x) be the convolution on the circle of the indicator of the centered interval |x−1/2|<=3/7−ε with the uniform probability measure on [−ε,ε]. Then 0<=f<=1_safe<=1, and its constant Fourier coefficient is c0=6/7−2ε=293/350. For k≠0 the coefficient is the product of the interval's sine coefficient (and a unit phase) with sinc(2πεk); hence
   |c_k| <= min(1/(π|k|), 1/(2π² ε k²)).
In particular the Fourier expansion is absolutely convergent. Write A=sum |c_k|. Split positive frequencies at16 and use π>3, H_16<17/5 to get
   A <= 1+(2/3)H_16+100/(9·16)<4.
For truncation at H=10000, sup_x |f(x)−f_H(x)| <= tail <= 100/(9H)=1/900=:η. Since f<=1, |f_H|<=1+η. Product telescoping gives
   |∏_i f_i − ∏_i (f_H)_i| <= j η(1+η)^(j−1).
Here f_i(t)=f(w_i t+φ_i); all phase choices are allowed.

The finite Fourier product's normalized integral on I has constant mode c0^j. Every other frequency is Σ m_i w_i with |m_i|<=H, and its normalized exponential integral has modulus at most 1/[π L |Σ m_i w_i|]. Therefore its total deviation is <=A^j/(π·16·4^13)<1/48. The phase factors have modulus one and do not change the absolute bound. Since ∏ f_i is pointwise below the simultaneous safe indicator, uniformly in phases and endpoints,
  safe fraction >= (293/350)^j − j·(1/900)(901/900)^(j−1) − 1/48
             >= (293/350)^13 − (13/900)(901/900)^12 − 1/48 > 1/20.
The last strict inequality is checked by multiplying positive integer denominators: it is the exact integer inequality
  20·48·293^13·900^13 − 20·48·13·901^12·350^13 − 20·350^13·900^13 > 48·350^13·900^13.
The lower bound is approximately .0637016851; no numerical approximation is needed. Hence this proves a real positive floor for up to thirteen free-offset lines even beyond the quadratic Bonferroni regime, at the cost of an explicit full low-frequency condition. The omitted high frequencies are controlled at the PRODUCT level by uniform approximation, not by assuming the sum over all primitive patterns converges with a pairwise constant.

## Scope for the frozen/resolved program

The actual LRC hpartA setup needs a theorem that every far cluster is either separated in this sense or reducible by its TRUE near-resonance lattice to a controlled lower-dimensional physical pattern. Distinct speeds do not imply this. The archived low pair-pattern cutoff PQ<=16 controls individual exact global-period correlations, but not arbitrary window higher-order correlations; simultaneously resolved pair phases may retain an additive triple relation. The present finite criterion isolates the precise finite set of frequencies one would need to retain in a local renormalization. It does not claim the actual far windows pass it. The arbitrary free-phase eight-comb counterexample remains valid.

Three archive roots: [Mordell–Tornheim absolute correlation tail](https://github.com/eliottcassidy2000/math/commit/57e308ca98ff96b1623afedd76bd88ac8d4098bc) motivates summing actual coefficients rather than pattern caps; [uniform cell lemma](https://github.com/eliottcassidy2000/math/commit/03b27528f9f18fc40775af617a3c35f666202d7c) preserves the window witness; [S97 multi-overlap resonance formula](https://github.com/eliottcassidy2000/math/commit/3e5d3feed67fcc1bd927655384aac55d85d43ab6) supplies the named missing higher-order directions. Peer [exact closed-safe-grid sidecar](https://github.com/eliottcassidy2000/each-problem/commit/91236b0c1aeb1e62033cc7d03d539c4220094186) distinguishes endpoint-only witnesses from positive measure; here we establish strictly positive mass directly. No unrestricted LRC proof.
