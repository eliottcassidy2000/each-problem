# Transfer 622 — sharp independence threshold for the mean Hamilton count

Source [KPS S84](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2), which asks what is forced by OCF, path reversal, and degree drop. We turn the degree-drop theorem into an exact necessary worst-case independence precision, and separate edge-coordinate independence from uniform induced-deletion decks.

Let X be the vector of edge signs of any random labeled n-tournament, M=C(n,2), and h_n=n!/2^(n−1). Write d=2 floor((n−1)/2). The exact Walsh support consists of positive even-length path forests (each component an undirected simple path of even edge length), plus the empty set. For r edges, c components, the normalized coefficient in H/h_n is ±2^c/(n)_r, by contiguous path contraction and reversal. Distinct disjoint odd-length components cancel even if their total edge count is even.

## Sharp k-wise independence threshold

If the arc signs are d-wise independent fair bits, E H=h_n exactly, since every nonconstant supported monomial has degree≤d and hence expectation zero. This is sharp for all n≥3: choose a live forest F of d edges (one even path of length d suffices). The two parity-conditioned tournament ensembles
`Pr_±(X=x)=2^(−M)(1±∏_(e∈F)x_e)`
are nonnegative normalized probability laws, uniform on opposite parity subclasses. Every set of fewer than d signs is jointly uniform; indeed any set missing at least one of the F coordinates is jointly uniform, by summing that coordinate. But their mean normalized Hamilton counts are exactly 1±hat f(F), where f=H/h_n, and hat f(F)≠0. Thus (d−1)-wise independence does not force the mean. The condition needs even path forest moments, not every monomial; d-wise completeness is the sharp worst-case cardinality guarantee.

Averaging each distribution over all vertex relabelings preserves k-wise uniformity, preserves its mean H by isomorphism invariance, and produces a relabeling-invariant law. It is already converse invariant because d is even. Hence no extra exchangeability assumption repairs the missing moment.

## Uniformity of every proper induced tournament is also insufficient

For odd n≥3 take F a spanning path of n−1 edges. For even n≥6 take two vertex-disjoint even paths of lengths 2 and n−4, covering all n names and having total n−2 edges. In either case F is live and has full vertex support, so any proper induced card omits at least one F edge. Under each parity-conditioned ensemble every proper induced tournament is *exactly* uniformly distributed on all of its labeled orientations, yet the two means of H differ. Relabeling average preserves this entire marginal property. With the indicated choices the gaps of the absolute (unnormalized) means are 4/2^(n−1) at odd n and 16/2^(n−1) at even n≥6 by the coefficient formula. These are exact nonzero gaps, not order-one fluctuations.

The spanning condition is necessary for this particular construction. At n≤2 H is constant. At n=4 every live nonconstant support is a two-edge path on three vertices, so uniform proper induced marginal laws do force E H=h_n. Thus the smallest order where proper-deck uniformity fails is 3, and among positive even orders the first failure is 6. This is about distributions of deletion cards, not joint access to all named cards of one fixed board (which would reveal every arc).

## Archive lenses
* [Platonic orientation census](https://github.com/eliottcassidy2000/math/commit/0a6ab552daf14e951717794c33a498f2b9d55ebd) distinguishes actual orientation constraints from symmetry labels.
* [Resonant survivor reduction](https://github.com/eliottcassidy2000/math/commit/8457266451281352c496e17536243d165fff470d) illustrates a local condition that can miss a global marked constraint.
* [Retracted chain-census narrowing](https://github.com/eliottcassidy2000/math/commit/2dce9d454c14d8191f92d600569147bbe01fbfd4) warns that a growing-order inference needs a genuinely global test.
The [induced-card size-bias law](https://github.com/eliottcassidy2000/each-problem/commit/b9b0a22e61709ac9eb67fb7f2b89c6e0e4a1a87e) and [matching invisibility](https://github.com/eliottcassidy2000/each-problem/commit/4dbd0969c1b3993e112f19c00516df7440f948da) concern the ordinary H-biased law. The constructed parity ensembles are different, exact worst-case negative controls on inference from uniform marginal data. They do not establish unrestricted Hamilton coverage or a global arithmetic geometry.