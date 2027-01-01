# Every finite-height tree-grid has a finite Ramsey cutoff: the strong Specker route is impossible

Actual [kind-pasteur June 16 S4, THM-521/HYP-2558](https://github.com/eliottcassidy2000/math/commit/08e63acfb924cd1c955d0fab49e817feac332b03) says the non-invariant strong Specker witness remains possible unless the conjectured linear bound R(n,2)=2n+1 is proved. An elementary neighborhood bound and randomized subtree-selection argument close the strong-witness question **unconditionally**, with a much larger explicit finite bound. No valuation or invariance hypothesis enters.

Use the exact [THM-453 definition](https://github.com/eliottcassidy2000/math/blob/574f839fc173fc7a7baaaa608e0a544d5c4ba88e/01-canon/theorems/THM-453-erdos-592-triangle-free-reframe-and-tile-dictionary.md): a binary subgrid in [t]^n chooses two children at every node of the original height-n tree (choices may depend on prefix). Q(n,t) is existence of a triangle-free graph on these leaves meeting every binary subgrid; R(n,2) is the least t where no such graph exists. These grids are adaptive branching trees, not necessarily Cartesian products.

## 1. Exact leaf extremal lemma

For t≥b≥2, the maximum number of leaves in a set containing no full b-branching height-n subgrid is
  **M(n,t,b)=t^n−(t−b+1)^n.**
Indeed at most b−1 first-level branches can themselves contain a b-subgrid of height n−1. Saturate those b−1 branches and optimize the other t−b+1 recursively:
  M_n=(b−1)t^(n−1)+(t−b+1) M_(n−1), M_0=0.
This recurrence solves to the displayed expression and is sharp by the recursive construction. In particular M(n,t,2)≤n t^(n−1) by the binomial/mean-value bound.

## 2. Explicit finite cutoff for triangle-free graphs

Let T_1=3 and choose
  **T_n = n T_(n−1)^(2(n−1)) + 2**, n≥2.
Then every triangle-free graph on [t]^n with t≥T_n has an independent binary subgrid. In particular R(n,2)≤T_n<∞ for every n.

Proof by induction. Base n=1: any triangle-free graph on three vertices has a nonedge. Suppose a counterexample G on [t]^n, n≥2, contains no independent binary subgrid. Each vertex-neighborhood is an independent set by triangle-freeness, so by the leaf extremal lemma its degree is at most M(n,t,2)≤n t^(n−1). Denote the t first-level branches by B_i, each of size t^(n−1). Counting all cross edges using the degree bound, the average cross-edge density over branch pairs is at most
  t^n M(n,t,2) / [t(t−1)·t^(2n−2)]
  ≤ n/(t−1).
Choose a pair of branches with density no larger than this average.

In each of those two branches, independently choose a uniformly random embedded branching-T_(n−1) tree of height n−1, by sampling exactly T_(n−1) children without replacement at every selected prefix. Each physical leaf is included with probability exactly (T_(n−1)/t)^(n−1), by multiplying the conditional inclusion probabilities along its address. By induction the sampled subtree contains an independent binary subgrid; choose one by any deterministic tie-breaking rule. Every leaf's chance of belonging to that chosen binary subgrid is at most its chance of belonging to the sample. Choices in the two branches are independent of each other (the graph itself is fixed, with no stochastic independence assumption on its edges).

Let X count red cross edges between the two chosen independent binary subgrids. By linearity of expectation and the marginal bounds,
  E X ≤ [n/(t−1)]·t^(2n−2)·(T_(n−1)/t)^(2(n−1))
      = n T_(n−1)^(2(n−1))/(t−1) < 1.
X is a nonnegative integer, so some choice gives X=0. The two subgrids then combine to a full independent binary subgrid of height n, contradiction.

Thus the cutoff is unconditional. If one uses the archive's exact R(2,2)=5 as the induction seed instead of T_2=20, one obtains the explicit R(3,2)≤3·5^4+2=1877. This is very far from the conjectural 7, and is not advertised as sharp.

## 3. General clique versus branching recursion

The same proof gives explicit finite tree-grid Ramsey bounds for every fixed excluded clique K_r and every branching b≥2. Define T(2,n,b)=b (an edge-free graph), and T(r,0,b)=1 (one leaf, no branching constraints). For r≥3,n≥1 set
  q=T(r−1,n,b), u=T(r,n−1,b),
  **T(r,n,b)=max{b,q,u, 2+binom(b,2)n(q−1)u^(2(n−1))}.**
This nested recursion is well-founded on (r+n,r). If a K_r-free graph contains no independent b-branching subgrid, each vertex-neighborhood is K_(r−1)-free and cannot contain a full branching-q subgrid of height n. Hence its size is at most M(n,t,q)≤n(q−1)t^(n−1), provided t≥q. The mean cross density over first-level pairs is ≤n(q−1)/(t−1). Pick b root branches whose sum of pair densities is at most binom(b,2) times the mean (uniform b-subset averaging). In each choose independent successful binary-now-b subgrids via the random u-branch sample as above. The total expected red edges between them is <1 by the displayed recursion. Combining them gives the contradiction. The n=1 case is handled by u=1 and the same argument with each branch just a leaf.

## 4. Implication and limits for Erdős #592

This proves HYP-2363's strong-witness obstruction in the precise sense used by the cited finite calculus: for every fixed finite n, NO triangle-free graph on the infinite full t-ladder can hit every adaptive binary subgrid, because its restriction to [T_n]^n would violate the theorem. This includes non-invariant or partial-sum-dependent graphs; refining the valuation feature cannot rescue a strong witness at finite height n. HYP-2396's exact linear value 2n+1 is still open in this argument.

It does **not** prove or disprove the ordinary negative relation ω^n↛(ω^n,3)^2. As THM-453 already emphasizes, a negative ordinal witness may kill all full-type independent sets while allowing finite binary subgrids. Nor does this settle the ω^(ω³) problem or the stacked-tower shapes in the higher ordinal grammar: their allowed order-separated limit pieces are not fixed finite-height b-branching subgrids. The new result closes the strong finite-height route, not the ordinal conjecture.

This deliberately uses literal prefix branching and an exact neighborhood obstruction, complementary to the [weighted-sum valuation seam classification](https://github.com/eliottcassidy2000/each-problem/commit/cbde982ee8050089a4068e9985a5fb1a372449b9). The earlier archive's Kővári–Sós–Turán density intuition was suggestive, but the decisive bound here is the exact extremal size t^n−(t−b+1)^n and independent sample selection, rather than an unproved linear threshold.
