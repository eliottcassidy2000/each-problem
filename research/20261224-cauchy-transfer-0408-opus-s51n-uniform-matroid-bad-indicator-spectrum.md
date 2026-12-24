# Transfer 408 — S51n: the exact bad-indicator family is uniform matroid U(3,n), even strongly for n≥6

Source [S51n compatibility subspace](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) found all 0/1 patterns of weight≤3 at orders5,6, and rejected a fixed 3D linear subspace. We strengthen this to every order n≥5 and give a strong construction for all n≥6.

The conditional upper bound is proved in [transfer386](https://github.com/eliottcassidy2000/each-problem/commit/2653689fb4025522cb7ab12d45c3eca827a1c6f8): H1(parent)=0 permits at most three positive child deletions. All permitted subsets actually arise.

## Twin-expansion lemma (integral)
Replace a vertex by any nonempty transitive fiber, all external arcs constant across the fiber. Integral H1 is unchanged. Indeed for two consecutive twins x→y, every outside z forms a transitive triple with them. Gauge-normalize any integral cocycle to f(x,y)=0; transitive triangle equations imply f(x,z)=f(y,z) for every outside z, so it descends to the collapsed tournament. Conversely any downstairs cocycle pulls back with the twin edge zero, and gradients are compatible. Iterate; since H1 is 0 or Z integrally, the cocycle isomorphism identifies their ranks and primitive classes. Strong connectivity is preserved under nonempty substitution in a strong tournament of order≥3.

If a parent has H1=0 and one NON-bad vertex is expanded into a fiber, the old bad singletons remain exactly bad: deleting any of them has the same H1 as the old deletion. Deleting a vertex inside the enlarged fiber leaves a nonempty fiber, hence H1=0. Old nonbad singletons likewise remain nonbad. Thus one can grow size arbitrarily without changing the literal bad subset outside the fiber.

## Exact seeds
For n=6 the following strong H1-zero seeds, using forward-arc lex bit convention, give every cardinality; vertex0 is nonbad in all:
 mask83: B=∅
 mask18: B={2}
 mask20: B={3,4}
 mask152: B={1,4,5}.
All four were checked by integral triangle-component presentation (strong via forward and reverse reachability). Expand vertex0 to size n−5 and relabel. This realizes every subset B of size≤3 on every n≥6, **within strong H1-zero tournaments**.

For n=5, transitive board gives ∅; a dominant source adjoined to any strong H1-positive 4-tournament gives singleton bad set; lex masks10 and41 give B={2,3} and {1,2,4}, respectively. Thus every subset of size≤3 also occurs at n5 without the strong requirement; the strong n5 census has only weights2,3 for H1-zero parents.

Replay: for each mask enumerate cyclic triples; connect those sharing two sites, and kill any triangle having a uniform outside apex. H1 is positive iff one connected component remains unmarked. Run this on parent and every single deletion. Use the same adjacency for forward and reverse reachability. This exact integer test uses no numerical rank thresholds.

## Exact family and geometry
For each n≥5,
 {d(T): H1(T)=0} = {x∈{0,1}^n: Σx_i≤3}.
Hence there are 1+n+binom(n,2)+binom(n,3) distinct indicator patterns; their Z-span is the entire Z^n (singletons already form the basis). Their convex hull is the independence polytope of the uniform matroid U_{3,n}, namely 0≤x_i≤1 and Σx_i≤3. It has dimension n, not 3. To see equality with the integer hull, a vertex with two fractional coordinates can be perturbed preserving their sum, and a vertex with just one fractional coordinate can be perturbed unless the sum hits the integer3, which would make that coordinate integer. The correct constraint is cardinality, not linear-subspace dimension. It persists strongly at every n≥6.

Three roots: S51n compat-subspace refutation; [S51m positive deletion spectrum](https://github.com/eliottcassidy2000/each-problem/commit/1a552c09acb68291b06a6fb1f0544546e84c16d0); [twin-edge collapse prism](https://github.com/eliottcassidy2000/each-problem/commit/75b994e70f390974bddc2eb88c9f294eaff5484f). This is a literal tournament-to-matroid dictionary, not just the observation that three bad vertices exist. It concerns families over tournaments, not arbitrary bad sets within a single fixed tournament. H2 remains open.
