# S44: exact limiting Euler-curvature law, full support and no recurrence coincidences in density

Source [mac-mini S44 actual close](https://github.com/eliottcassidy2000/math/commit/487e05468287cdfbb0ab8d55e7e6d0944b10d866), manifest receipt [f5d90f5](https://github.com/eliottcassidy2000/math/commit/f5d90f542ff92d78219f5fd23d8503fa7fb64d37). The slot sizes were already pinned later by [HYP-2900/S113](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/lrc-totient-curvature-and-tournament-recursion-modes-codex-s113.md): full offsets (1,2,3), even half (1,2), odd half (1,2,3,4). They are cell recurrences, not totient identities. We now give the distribution of their *normalized totient residuals*, not just a finite residual at n=14.

Put f(n)=φ(n)/n. For the three signed slot residuals:
```
R_F = f(n)−3f(n−1)+3f(n−2)−f(n−3),
R_E = f(n)−2f(n−1)+f(n−2) (n even),
R_O = f(n)−2f(n−1)+2f(n−3)−f(n−4) (n odd).
```
Exact period packets are multiplicative and their additive recurrence has nontrivial entropy. **The distribution theorem is more general:** for any distinct integer offsets h_i and nonzero real coefficients c_i, Σ c_i φ(n−h_i)/(n−h_i), along any fixed residue class n mod m0, converges in distribution to a compactly supported atomless law. Its support can be computed by finitely many CRT choices at small primes, and in particular every such nonzero signed relation is exactly zero on a set of natural density zero in that progression. This does not say every particular n has nonzero residual, nor that a residual controls archimedean LRC.

### Prime model and proof of convergence
For each prime p not dividing the progression modulus m0, take independent uniform residue Z_p mod p; at p|m0 fix the required residue. The limiting vector is
```
F_i=∏_p (1−1/p)^[Z_p=h_i mod p].
```
For any finite bank CRT gives exactly its limiting residue distribution on n≡a mod m0. For the random tail, Σ_{p>K} (1/p) P(hit i)=Σ_{p>K}1/p²→0; products converge positive a.s. For the integer tail, the average over the progression of Σ_{p>K,p|n−h_i}1/p is bounded by Σ_{p>K}1/p²+o(1) since #n in the progression divisible by p coprime to m0 is length/p+O(1); fixed p dividing m0 are taken into the first bank. Tail size in either product is bounded by the sum of omitted 1/p. This yields convergence in distribution to the stated model by bounded Lipschitz approximation, not a conjectural independence of actual fixed integers.

### Atomless proof: one hidden prime coordinate
Choose one index i with c_i≠0. For all sufficiently large p (larger than number of shifts and their pairwise differences, and not dividing m0), the hit options are either no hit or exactly one of the named h_j. Reveal which large primes hit any *other* index j≠i and the identity of that index, plus all small-prime choices. At the other primes (the available set), the event of hitting i is conditionally independent across p with probability 1/(p−k+1), k=#shifts. The unavailable reciprocal sum is finite a.s. since expectation is (k−1)Σ 1/p²<∞. Since Σ_p1/p diverges, the available reciprocal sum diverges a.s. For a finite subset of available primes, all products ∏(1−1/p)^[hit] are distinct: after cancelling common factors, take the largest differing prime, whose negative valuation cannot be offset by the smaller primes' numerators. Consequently the maximal conditional atom on that finite product is ≤∏ max(1−1/(p−k+1),1/(p−k+1)), tending to zero along expanding available banks. Conditioning on all other factors and using their almost-sure positivity proves that F_i has no atom under the revealed model, while every other F_j is fixed. The linear combination with c_i≠0 is atomless. Integrate over the revelation. Distributional convergence and Portmanteau now give zero limiting frequency at any specified scalar value, including zero.

### Full support and exact endpoints
Fix primes p≤K and all divisors of m0, where K exceeds shift differences and k. On any consistent finite residue assignment, let u_i be the product of the fixed factors in F_i. The support of the remaining vector is the ENTIRE cube [0,1]^k multiplied coordinatewise by u_i: powers log(1−1/p) tend to zero with divergent negative sum, so assign disjoint finite large-prime sets to desired coordinate hits to approximate independently any specified product in (0,1], or arbitrarily small positive product to approximate zero. Prescribe no hits at other finitely many primes (possible because p>k); each prescription has positive probability. The unrestricted tail has arbitrarily small expected loss as the finite prefix grows; a positive-probability event realizes all remaining coordinates near 1 by Markov and union bound. Hence the full conditional support cube. To get exact global support it is enough to fix only primes ≤max(k,max|h_i−h_j|) and p|m0, since every larger prime has this freely assignable property. For each such finite CRT assignment the scalar support is interval [Σ_(c_i<0)c_i u_i, Σ_(c_i>0)c_i u_i]; each contains zero, so the union is one interval with extreme endpoints attained among finite assignments. Every open subinterval of support has positive probability. This proves both signs occur with positive density for mixed signs, however rare they may be in a bounded sample.

### Three curvature modes: exact moments and support
Let U=∏_(p>2)(1−p^-2)=8/π², L=∏_(p>2)(1−2p^-2), B=∏_(p>2)(1−2p^-2+p^-3), and L3=(22/21)L. For the odd-prime part of f, its pair second moment at displacement h is B if h=0, L3 if |h|=3, otherwise L for nonzero |h|≤4. Proof: at one p the two hit residues coincide iff p|h; local moment is 1−2p^-2+[p|h]p^-3. At p2 multiply each weight by 1/2 for even label, 1 for odd label (as archive parity modes require).

The resulting limiting means and second moments conditional on stated parity:
```
full even:  mean −2U, E R²=(50B−30L−4L3)/4, support [−4,2]
full odd:   mean +2U, E R²=(50B−30L−4L3)/4, support [−2,4]
even half:  mean −U,  E R²=(18B−14L)/4, support [−2,1]
odd half:   mean 0,   E R²=(16B−32L+16L3)/4, support [−2,2].
```
For these supports only p2,p3 are fixed small primes; residue classes mod3 allow both extrema in the corresponding weighted cube. For odd half, reflection n→4−n preserves odd parity in the limiting prime model and reverses the coefficient vector, hence symmetric residual law. Atomlessness gives exact limiting positive and negative frequencies 1/2 each. In particular the full mode's two parity biases are strictly nonzero, while the odd half has zero mean but no atom at zero. Both signs have positive density for all four modes; the full even positive sign is rare enough not to appear through100,000.

### Finite arithmetic checks
Totient sieve through100,000; exact BigInt common-denominator signed residual tests. Values:
{"out":[{"mode":"full_even","count":49998,"pos":0,"neg":49998,"zero":0,"mean":-1.621116959293297,"second":3.0493891530403503},{"mode":"full_odd","count":49998,"pos":49998,"neg":0,"zero":0,"mean":1.621115705450622,"second":3.049380592702373},{"mode":"even_half","count":49998,"pos":768,"neg":49230,"zero":0,"mean":-0.8105592930773297,"second":0.8249337076694699},{"mode":"odd_half","count":49998,"pos":24988,"neg":25010,"zero":0,"mean":-0.0000014938971109302733,"second":0.2826054863513427}],"U":0.8105701194175238,"L":0.6452692332108647,"B":0.6852003084821562}
Zero counts all 0 in these finite panels, but the theorem proves only density zero, not no individual zeros. Numeric moment display from exact rational signs and truncated Euler products; the limiting identities are analytic. Note especially that full-even empirical sign is always negative in this range, whereas the support result forces a positive-density sign reversal in the infinite distribution; finite census cannot elevate this to a pointwise sign law.

### Historical provenance and peer bridge
- [S113 totient curvature](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/lrc-totient-curvature-and-tournament-recursion-modes-codex-s113.md) already pinned exact slot sizes and the residual −296/273 at n14. The new theorem prices *all* sizes statistically and proves zero-density equality, not a replacement recurrence.
- [HYP-2899 product Möbius packet ledger](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2899-lrc-product-mobius-packet-ledger.md): carry prime exponent labels through signed slot operators. Our finite CRT assignments determine literal support endpoints instead of a decorative sign character.
- [THM-2628/2629 exact-period packet bookkeeping via S113](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/lrc-totient-curvature-and-tournament-recursion-modes-codex-s113.md): n=Σφ(d) counts period packets, not archimedean safe arcs. The independent-prime model exists only in a density limit.
- Peer [Hardy S213 opposite-end Bernoulli convolution](https://github.com/eliottcassidy2000/each-problem/commit/6e52fb8f26b9f472e5f1bf25f22378c6722fa692) shows why marked source-address distributions differ from distinct output counts; here the named shared prime choices set the support and correlations. [Nemenyi's ternary decorated wreath distribution](https://github.com/eliottcassidy2000/each-problem/commit/77894442964175e73286f91e4b65cfddcbed704) likewise distinguishes actual marked law and scalar moments.

No normalized totient law by itself resolves the LRC: the source's 3/π² unrestricted floor was corrected in S32. The statistical obstruction does show precisely why these cell-address recurrences cannot persist as additive normalized-totient laws, even after parity conditioning.
