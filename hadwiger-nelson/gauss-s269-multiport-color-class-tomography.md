# S269: geometric multiport tomography recovers the complete colour-class-size histogram

Status: all-order constructive existence and exact interpolation proof, with 613 finite histogram reconstructions. No improved chromatic bound or five/six-colour equality gadget is claimed.

Inherited [S269 two-ear suspension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session269_centres_ports_switches_20261111/hadwiger/PROOF.md). It shows that middle-core interactions do not delete unequal-port support and that the diagonal/off-diagonal Gram response sees a colour-class imbalance. We retain the entire distribution, rather than just this two-port projection.

## Physical carrier with arbitrarily many ports
Let a finite induced unit-distance core H on n points W lie in an open disk of radius 2. For any finite m, there exist m distinct ports A_i and nm distinct ear vertices e_(i,w), with induced edges exactly those of H plus A_i−e_(i,w)−w. Thus the carrier has n+m(n+1) vertices. Any subset of ports with its ears deleted gives the corresponding smaller carrier on the SAME core.

Proof: choose ports successively inside the nonempty open intersection of radius-two balls about W, avoiding W. The two circle-intersection branches for the ear at w are as in the inherited theorem. For a fixed port, the same-port forbidden incidences are a finite union of lower-dimensional semialgebraic conditions, as proved there. For the next port p, every previous point v distinct from the intended core w is fixed; unintended unit incidence with e_w(p) puts the ear in one of at most two intersections of the fixed unit circles around w and v, then puts p on finitely many circles. Coincidence similarly excludes circles or points. A unit incidence or coincidence involving p itself and a previous point is also a circle or point restriction. Thus each step has full-measure available choices. This proves the induction for every finite m and arbitrary specified ear branches. No new unit edges are left untested by the construction.

## Exact moment response
Fix q≥3. For proper labelled core colouring c let s_i(c)=number of vertices of colour i; s has nonnegative integer entries summing to n. Put x_j=(q−2)^(n−j)(q−1)^j, strictly increasing in j=0,...,n. A port fixed to colour i has exactly x_(s_i(c)) compatible independent ear-colour assignments. Thus a set of m ports with colours repeated according to alpha∈N^q, |alpha|=m, has response
    Z_alpha = Σ_s C_s ∏_i x_(s_i)^alpha_i,
where C_s is the number of core colourings of exact labelled size profile s. All summands nonnegative, and for q≥3 every port tuple extends iff the core is q-colourable. The extra ports give information but cannot force equal colours by this geometry.

## Complete tomography using at most n ports
Read Z_alpha for alpha_q=0 and alpha_1+...+alpha_(q−1)≤n, including alpha=0 (no ports): binom(n+q−1,q−1) moment reads. This is a single n-port geometric carrier with induced subcarriers of all needed sizes. These responses determine EVERY C_s over the rationals, then as exact integers.

Proof: omit last coordinate s_q=n−Σ_(i<q)s_i, and index remaining profile s on the lower integer simplex |s|≤n. For each a on that simplex form
    P_a(X)=∏_(i<q) ∏_(j=0)^(a_i−1)(X_i−x_j).
The degree is |a|≤n, so its moment is a known integer linear combination of the chosen monomial reads. Evaluating at x_(s_i) gives zero unless s_i≥a_i for all i. The diagonal at s=a is
    ∏_(i<q)∏_(j<a_i)(x_(a_i)−x_j) >0.
Descending total size |a| recovers C_a exactly: subtract already determined C_s P_a(x_s) for |s|>|a| and divide by the nonzero diagonal. On the equal total-size layer only s=a survives. No determinant search, negative graph counts, or generic real sampling is needed. This is a multivariate Newton triangle on the colour-size simplex.

The moment bank is minimal for unrestricted rational mass vectors on the named size simplex by elementary dimension (one scalar read per unknown). This is NOT a minimality claim for actual proper-colouring histograms, which have permutation symmetry and extra graph constraints. Nor does the histogram recover graph isomorphism or labelled partitions of the vertices. Port sensitivity is exactly size-profile sensitivity: every bigger port moment is a function of the recovered finite histogram. The source's two-port Gram equality is a low-order shadow of this entire completed read.

## Controls
For triangle, square and edgeless four-vertex core, q=3,...,6, enumerate proper colourings directly, construct every moment on the simplex, and recover by descending Newton inversion. 613 histogram entries compared exactly, including zero masses; all divisions integral and all masses correct. The geometry extension is by the analytic inductive argument, not numerical distance tolerance.

## Randomly sampled archive lenses
- [S181 physical multiport evaluator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S181.md): distinct named ports read more than one scalar boundary. Here their multiplicities are actual monomial exponents.
- [S60 K3 outer/hourglass ranks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S60.md): different geometric quotient data can share numerical carriers; the ear graph preserves literal incidence while its moment read loses spatial labelling.
- [S250 affine switching observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S250.md): an exact finite observer must retain the correct index before compression. Here the triangular index is the colour-size simplex.
- Peer [Parmenides' square-Vandermonde Smith pivot](https://github.com/eliottcassidy2000/each-problem/commit/6078e3808cf609b7742f0fdbeecacdf3a6b2eb03): Newton columns exploit actual named nodes. Our simplex nodes are x_j and their product pivots recover exact integer masses; no prime-power Smith classification is asserted.

Next: exploit permutation symmetry to reduce the bank to partitions of n, and find a genuinely connector-sensitive operation changing support. More ports on this same family alone cannot force equality. Hadwiger–Nelson remains open.
