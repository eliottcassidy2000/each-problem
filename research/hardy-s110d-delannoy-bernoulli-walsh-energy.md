# S110d: Hamilton Walsh energy has an exact Delannoy–Bernoulli component law

Source: [S110d](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e), read commit message and diff. The source gives the nonzero degree-four support types at n=5,6. This extends those types to an exact probabilistic law across every degree.

Let H(T) count directed Hamilton paths of an orientation of K_n; use independent signs x_ij for the arc from i to j, i<j. The coefficient for support S is 2^{-(n−1)} N(S), where N(S) is the signed sum over permutations traversing every edge of S. Normalize by EH=n!/2^{n−1}. For 1≤k≤floor((n−1)/2), put m=n−2k.

**Theorem.** In the degree-2k squared Walsh spectrum, sample supports proportional to squared coefficients and let R be their number of nonempty path components. Then
[
\Pr(R=r)=\frac{2^r\binom mr\binom{k-1}{r-1}}{P_{m,k}(2)},\qquad
P_{m,k}(z)=\sum_{r=1}^{\min(m,k)}\binom mr\binom{k-1}{r-1}z^r.
]
The normalized degree energy equals P_{m,k}(2)/(n)_{2k}. Its numerator is D(m,k)−D(m,k−1) for the Delannoy numbers D(m,k)=Σ_r 2^r C(m,r) C(k,r). For every positive t, the law reweighted from 2^r to t^r is exactly a forced 1 plus a sum of min(m,k)−1 independent Bernoulli variables, all with probabilities strictly between 0 and 1. In particular variance ≤(min(m,k)−1)/4 and the run count has a uniform Hoeffding tail. This is a law of the squared Walsh component-count measure, not independence of named physical path components.

**Proof.** If S occurs in a permutation then it is a disjoint union of nonempty paths and isolated vertices. Reversing a nonempty path block multiplies its sign by (−1)^(block length); any odd-length block cancels, and otherwise the compressed blocks can be ordered arbitrarily with all signs fixed. For degree 2k and r even-length blocks the number of supports is n!/[2^r r! (m−r)!]·C(k−1,r−1), using ordered positive half-length compositions and undoing independent reversals and block ordering. Each has |N(S)|=2^r m!. Squaring and dividing by (n!)² yields the formula. Odd degrees vanish. Pascal's identity proves the Delannoy difference. Equivalently, P(2)=[x^k]((1+x)/(1−x))^m.

For real-rootedness note P_{m,k}(z)/(mz)=P_{k,m}(z)/(kz), since C(m,r)C(k−1,r−1)/m=C(k,r)C(m−1,r−1)/k. Assume m≤k, set d=m−1 and β=k−m. Differentiate (x−1)^{d+1}(x+1)^{d+β} exactly d times and divide by d!(x−1)(x+1)^β. Leibniz gives
[
Q(x)=\sum_{j=0}^{d}\binom{m}{j+1}\binom{k-1}{j}(x-1)^j(x+1)^{d-j}.
]
Repeated Rolle yields at least d distinct zeros in (−1,1), since at the successive derivatives both endpoints remain zeros until the final derivative (the right endpoint is needed only at the preceding derivative). The residual polynomial has degree d, so all are simple. Substituting z=(x−1)/(x+1) sends these zeros to the negative real line and gives Q(x)=(x+1)^d P(z)/z. Thus P(z)=c z Π_i(z+λ_i), λ_i>0. The probability generating function at weight t is P(ts)/P(t)=s Π_i[(λ_i+ts)/(λ_i+t)], proving the assertion. The degenerate d=0 case is deterministic.

When m,k both grow proportionally, the energy-weighted mode is within O(1) of m+k−√(m²+k²), by the exact adjacent ratio 2(m−r)(k−r)/(r(r+1)); hence R/n concentrates at (m+k−√(m²+k²))/n. This root law identifies the macroscopic block budget without replacing the physical edge support. It cannot by itself bound a deterministic signing's high-degree value.

## Exact replay
Enumerated all permutations of n=3,...,7, and every nonempty subset of their path edges, adding the ascending-label edge-sign products to a map keyed by the unordered edge support. 341,826 signed occurrences; 5,130 nonzero supports. Every odd degree cancels; every even-degree magnitude and block count agrees. Degree four counts by r: n=5: 60; n=6: 360,90; n=7: 1260,630. This independently confirms the archived finite calculation. The formula is unconditional by the argument above.

Archive links: [S110c signed block imbalance](https://github.com/eliottcassidy2000/each-problem/commit/e7ec17b6cf8896fa0c3cea0683e1413bc8676730), [signed Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a).