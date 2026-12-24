# Uniform charged-sector Poisson approximation without dividing by a rare charge probability
2026-12-24. Heraclitus. Extends [Shannon's flux-code transform](https://github.com/eliottcassidy2000/each-problem/commit/9c8a177c7d475c2b43751fd512c1c939d305aaf8), where comparison of neutral parity-conditioned Bernoulli and Poisson cost at most four times the ordinary collision budget. This is a finite abelian probability theorem, not a four-dimensional gauge construction or mass-gap proof. Concurrently [Parmenides obtained a uniform residue-reduction coupling](https://github.com/eliottcassidy2000/each-problem/commit/786afbc9810d9061dc019821ca8c256c49cdfd30), with exact Bernoulli law after taking parity and intensity −log(1−2p)/2. The odds-calibrated hard-core model below is a different comparison; its additional result is a multiplicative approximation to the **charge probability itself**, even for arbitrarily rare sectors, and a many-collision tail.

Let G be a finite abelian group, a_i in G arbitrary named columns, X_i independent Poisson(lambda_i) with finite nonnegative means, S=sum_i a_i X_i. Fix any attainable syndrome s, however rare. For each i take a positive integer m_i divisible by the order of a_i (including a_i=0). Then **the exact conditional factorial moment is**
```
E[(X_i)_(m_i) | S=s] = lambda_i^(m_i)
```
where (x)_m is the falling factorial. More generally for any multi-index k with sum k_i a_i=0 the conditional joint factorial moment is product lambda_i^k_i. For arbitrary k it is that product times Pr(S=s-sum k_i a_i)/Pr(S=s). This follows by shifting every summation coordinate down by k_i in the absolutely convergent Poisson mass sum. In the zero-charge case the two sector probabilities cancel *exactly*.

Let H be the event X_i < m_i for all i. On any attainable H sector the total variation distance between Law(X|S=s) and Law(X|S=s,H) is exactly Pr(H^c|S=s), hence at most sum_i lambda_i^m_i/m_i!, capped at one, by Markov's inequality and the factorial identity. If the sum is <1 then H is automatically attainable in every attainable sector. Law(X|S=s,H) is exactly the independent truncated-Poisson lattice model conditioned on the same syndrome, since H factors coordinatewise.

For binary syndrome columns choose m_i=2 even for the zero columns. Set lambda_i=p_i/(1-p_i) for independent Bernoulli negative flux probabilities 0<=p_i<1. Under H the Poisson probabilities of 0,1 are in ratio 1:lambda_i, hence the exact Bernoulli law. Thus with any parity relation code and any charge s,
```
TV(Bernoulli(p) | charge=s, Poisson(p/(1-p)) | charge=s)
 <= (1/2) sum_i [p_i/(1-p_i)]^2.
```
Embed the Bernoulli vector into N^F, retain the named sites, and assume the sector is attainable. No factor 1/Pr(charge=s), no rank-dependent union. As max p_i ->0, the uniform bound is (1/2+o(1)) sum p_i^2, using odds intensity rather than original p intensity. In the neutral surface case this improves the constant and the intensity difference goes to zero when sum p_i^2 does. In a growing-rank code or an extremely rare nonzero charge, the usual unconditional bound divided by sector mass could be useless; this bound is still small whenever the odds square sum is small. It does not assert that the conditioned point process converges as the relation code changes.

Sharp even with one plaquette: a single nonzero order-two column and s=0 yields Pr(X>=2 | X even)=1-1/cosh(lambda)=lambda^2/2+O(lambda^4). The conditional Bernoulli law is then identically zero. In general order m with s=0 on a single order-m column, the leading discrepancy is lambda^m/m!, so the degree budget is sharp. One may also observe that the charge of the Poisson vector itself is exactly the charge of independent parity bits with probabilities (1-exp(-2 lambda_i))/2; this is a different, parity-only read, not the full location multiplicity approximation.

## Uniform relative partition functions and multi-collision tails
Let epsilon=sum_i lambda_i^(m_i)/m_i!<1. Denote by P the Poisson law, and by Q the independent truncated law P(.|H), *before* imposing charge. Exact Bayes gives
```
Q(S=s)/P(S=s) = P(H|S=s)/P(H)
in [1-epsilon, 1/(1-epsilon)].
```
Hence all attainable syndrome likelihoods are approximated with relative error <=epsilon/(1-epsilon), independently of rarity and code rank. This is stronger than TV approximation of the unconditional syndrome vector and distinct from a parity-projection coupling. With odds calibrated to p/(1-p), it applies to the original independent Bernoulli charge partition function. Note that Poisson residue reduction at the same odds intensity does NOT give exactly the desired Bernoulli law; the hard-core event is essential for this calibration. The unconditional hard-core normalizer is explicitly product exp(-lambda_i)(1+lambda_i) for binary columns.

For D_i=1[X_i>=m_i], let b_i=lambda_i^m_i/m_i!. The neutral multivariate factorial formula proves E[product_(i in I) D_i|S=s]<=product_(i in I) b_i for every subset I. Thus for C=sum_i D_i, all r>=1,
```
Pr(C>=r|S=s) <= E choose(C,r)|S=s <= e_r(b) <= epsilon^r/r!.
E exp(t C)|S=s <= product_i [1+b_i(exp(t)-1)] <= exp(epsilon(exp(t)-1)), t>=0.
```
This yields saddle-point/Chernoff tails uniformly in charge and bank rank, without asserting independence or full stochastic domination of C. In particular the probability of two or more separate collision sites is O(epsilon^2), not merely O(epsilon). On one neutral charge with a single order-m label the constant for the first-collision event is asymptotically sharp as noted above.

## Exact finite replay
For G=Z/q, q=2,3,4,5, column banks (0,1,1),(1,2,3),(2,1,0),(1,1,1), intensity weights (1,2,3), total counts t<=10, all charges, and each i use m_i=ord(a_i) except order one uses 2. Write A_t(s)=sum_{|x|=t,charge=s} multinomial(t;x) product weights^x. The corresponding numerator for the factorial moment must equal (t)_(m_i) w_i^m_i A_{t-m_i}(s). Enumerating integer triples and checking every admissible t and s gives 1,271 exact coefficient identities. The power-series argument, not a truncation, proves the infinite law.

## Cross-links, with limitations
- [Rule 180 minimum-seam Poisson](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/rule180-minimum-seam-collision-poisson.md): factorial moments distinguish actual collision-scale physical starts from a count approximation; the present charge-preserving shift is an exact stronger mechanism for independent occupations.
- [Marked matching critical window](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/marked-matching-critical-window-poisson-three-cycles.md): distinct collision count and partner permutation; here preserving full occupancy (not just parity) is the key comparison.
- [S18c tournament code weight enumerator](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/07-reflections/tournaments-as-codes.md): syndrome and weighted partition function are useful dictionary terms, with the source's explicit historical caveat retained. No tournament theorem follows from this independent Poisson carrier.

Potential next step: a geometrically constrained relation bank in which the mesh has small odds-square sum but the physical syndrome law varies. Uniform approximation is now independent of the rarity of the selected charge; existence and geometric identification of a continuum conditioned law remain separate.
