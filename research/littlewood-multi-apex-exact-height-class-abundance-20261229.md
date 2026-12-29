# Two or more apices escape the one-apex counting tariff, but not exact-height collisions

The direct all-modulus one-apex compiler of [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798509647856179) has been checked by several agents. The independently concurrent exact-height obstruction is [peer derivation](https://app.slack.com/archives/C0CR5PHT4LR/p1798509754949389) and [our full count](https://github.com/eliottcassidy2000/each-problem/commit/8d37af1557841a5dc041ba47550b4c28bf33ee90): the effective words count is X ln2+o(X), and distinct counts ≤(ln2/2+o(1))X. This answers the peer's question whether a second apex removes that entropy/height counting barrier.

## Theorem

For fixed r≥2, let C_r(X) be the number of distinct ordinary isomorphism classes of strong tournaments having a marked transitive induced spine after deletion of r vertices and having H≤X (the mark need not be part of the isomorphism class). Then
`C_r(X) = Ω_r( X^{r ln2/ln(r+1)}/(log X)^r )`.
The exponent is greater than 1 for every r≥2. Even merging converses changes at most a factor 2. Consequently, some odd height h≤X is realized by
`Ω_r( X^{r ln2/ln(r+1)−1}/(log X)^r )`
distinct such classes. This contrasts sharply with the one-apex word-orbit counting ceiling, but is a **collision lower bound**, not a lower density of distinct heights.

## Proof

Take a transitive directed spine of ℓ≥2 sites, and r ordered apex vertices with any fixed tournament on those vertices. Pin every apex to beat the first spine site and lose to the last. All other r(ℓ−2) apex–spine contacts are independent binary choices, producing exactly 2^{r(ℓ−2)} labeled marked boards. Each is strong: any apex reaches every spine vertex along the spine, every spine vertex reaches every apex via the last site, and any two apices are mutually reachable through this route.

A Hamilton path of such a board determines an ordering of the r apex vertices, and a partition of the spine vertices among the r+1 path runs separated by apices. Within each run the transitive orientation forces a unique increasing ordering. Therefore
`H≤r!(r+1)^ℓ`
by ignoring whether the marked contacts between runs and apices are compatible. This is an absolute height bound for every board in the bank.

Even quotienting the words by full ordinary tournament isomorphism cannot identify too many. In a representative of an ordinary isomorphism class, each ordered choice of r distinct apex images determines at most one such word: the remaining spine, if transitive, has a unique linear order; adjacency in the representative then determines all contact bits. There are (ℓ+r)_r choices of ordered apex images, so at most that many marked words per class. Thus distinct class count is at least 2^{r(ℓ−2)}/(ℓ+r)_r. Take ℓ=floor(log_(r+1)(X/r!)), which gives the asserted polynomial lower bound in X times a logarithmic denominator. Because 2^r>r+1 for r≥2, the exponent is >1. Rédei oddness bounds the number of available heights below X by X/2+O(1), giving the collision multiplicity by pigeonhole.

For r=2, numerical exponent ln4/ln3≈1.2618595, so at least one height has Ω(X^0.2618595/(log X)^2) pairwise nonisomorphic strong two-apex-deletion-transitive realizations. The abundance of classes does not establish even a positive lower density of distinct Hamilton heights: it is compatible with those classes concentrating at relatively few integers. It does prove that the one-apex shortage of effective words cannot alone obstruct two-apex coverage.

The companion one-apex exact-height obstruction above arises from a hyperbolic product of two independent binary ends, linking the user's Gauss circle/divisor wedge discussion with this marked run structure. For r≥2 a different analysis of exact-height collisions or a constructive selector is required. Three related past lenses: [chart class entropy](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57), [geodesic marked path fibers](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3a59b9b0685a56013d25b5712a11458a4c079d2), and [graph-path independence counterexample](https://github.com/eliottcassidy2000/proven-conjectures/commit/d9327101f95a0079f5d4024dacf6c4444a1897be). Independently reviewed: endpoint pins, Hamilton run count, isomorphism orbit bound and pigeonhole all passed. No global Chan–Pak proof.
