# §33: T–T joint end sets have a local quantitative graph structure

Source [HN manuscript §33 pp175–181](https://github.com/openai/math/blob/a2bbc6fd79ca59f067fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), complete personal text read, Fig.24 inspected. Lemma33.1 rules out the K-pair at an S joint and a common live triple. Alignment uses Persistence to force a third-color contact on the joint line, then the Dust Lemma pairs hypothetical continua with fixed palettes and uses reflection/vertical order to contradict exceptionality. Remark33.4 gives a local quantitative reflected-contact inequality. Synchronization constructs compatible closed classes of near/far prescriptions, extends via clopen partitions of the token quotient, and localizes residual non-special conflict to the sanctuary while retaining all firm comparisons. These are source deductions, not a new cover certificate.

## Exact two-sided tangent-balls consequence

On a sufficiently small patch of T–T joints with fixed respective palettes, write y=x+n, y'=x'+n', d=x'−x. Remark33.4 gives

|n−n'|²+2|d·(n+n')|≤|d|².

Put a=|d|, b=|n−n'|≤a. Then
|d·n| ≤ (a²−b²)/4 + ab/2 = a²/2 − (a−b)²/4 ≤ a²/2.
Thus |d±n|²≥1: both open unit balls centered at x+n and x−n exclude every other first end in that patch. This is a literal quadratic tangency on the end set, not only a Lipschitz partner correspondence.

Fix an end x0 with normal n0 and shrink the patch inside B(x0,ρ), ρ<1/4, so the source's two-joint inequality is uniform. Each normal differs from n0 by at most ρ. For any two first ends, |d|≤2ρ and consequently
|d·n0|≤ a²/2+ρa≤2ρa.
Projection onto n0-perpendicular therefore satisfies
sqrt(1−4ρ²)|d| ≤ |proj(d)| ≤ |d|.
So the first end set is a graph of Lipschitz constant at most 2ρ/sqrt(1−4ρ²) over an arbitrary subset of a real interval. Swapping the ends gives the same result for the second end set. Each local δ-separated first-end bank has at most 1+floor(2ρ/[δ sqrt(1−4ρ²)]) elements (projected separation and interval length). By countably many patches and the finite palette choices, all T–T joint ends form a countably 1-rectifiable set of planar measure zero, not merely a topological dust assertion for exceptional ends. In particular the exceptional T–T subset inherits this quantitative local packing bound.

More is available in the same frame: write x=(s,F(s)), n=(n_x,n_y) with n_y>0. The proposed slope m(s)=−n_x/n_y is Lipschitz on the projected set by the source's normal Lipschitz bound and the positive lower vertical component. The quadratic tangency gives
|F(t)−F(s)−m(s)(t−s)|≤ |d|²/(2 n_y)=O(|t−s|²).
These are the one-dimensional Whitney C^{1,1} extension conditions, so on a compact patch one can extend the graph across complementary gaps by cubic Hermite interpolation with bounded second derivative (the displayed estimates bound the scaled endpoint slope mismatch and value residual). This is a local geometric carrier, not an assertion that all extension points are actual joints or that a T–S joint obeys the same inequality. S ends may have other phenomena and are not covered by this argument.

The prior finite component-pair gauge from §32 is relevant to the source's choice of clopen comparison; geometric distance and prescribed live-pair synchrony can anchor particular gauge coordinates, but this graph argument does not assert that every remaining coordinate has a physical independent probe.
