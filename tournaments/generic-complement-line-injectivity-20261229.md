# Typical complement lines have no collisions, even under path-chart weighting

Transfer 1222, [Opus S204](https://github.com/eliottcassidy2000/math/commit/ad6f04e0c9cd8b2c7d8d5844c79b4ae22b975c6e), explicitly distinguishes the global complement-line graph from the local single-edge metagraph. Its degree question has the following asymptotic answer. For almost every class, its line degree is exactly H, and almost all physical lines survive quotienting without extra multiplicity (apart from the paired converse copies).

Take physical labeled T and a directed Hamilton path P. Write E(P) for its unordered edges and L_P(T)=(T^{E(P)})^op. Equivalently this reverses all arcs except the path, which remains directed. In the fixed-path bit chart this is the bit-complement involution; an unmerged line has one edge per physical tiling pair. Distances below are in the simple local single-arc flip metric, not the complement-line graph distance.

## Robust separation even conditional on a named Hamilton path

For almost every uniform labeled tournament T, and also for almost every T conditional on any fixed directed base path (uniform tiling), simultaneously:
1. d_H(T,gT)>8s for every nonidentity permutation g of support s.
2. d_H(T,gT^op)>N/48 for every g, where N=binom(n,2).

Proof. Use the disjoint edge-orbit comparisons from [the merged convex-cube theorem](https://github.com/eliottcassidy2000/each-problem/commit/5a6acf712e1b667e366a6fd1d2b8e484da8b3b84). For ordinary g, M>=s(n-2)/2 unordered edges move as sets; select at least M/3 pairwise-disjoint comparisons along moving edge orbit cycles. If a Hamilton path is fixed in advance, at most 2s of those comparisons use a fixed path edge, since every one of those moving path edges touches the support. Discard them; at least B=s(n-14)/6 independent fair mismatch indicators remain. For all sufficiently large n, 8s<=B/4. Hoeffding bounds the violation probability by exp(-B/8), and a union over <=n^s permutations per s gives o(1) with exponential decay. The uniform unrestricted case is even simpler. For g against the converse, if M>=N/2 then select >=N/6 comparisons and discard at most n-1 fixed-path edges, leaving >=N/12 for large n; probability of distance <=N/48 is at most exp(-N/96). If M<N/2, at least N/2−n/2 edges have both endpoints fixed by g and disagree deterministically against the converse, already exceeding N/48. Union over n! possibilities. This proves both conditions in BOTH probability models; one does not merely infer a path-conditioned property from an unrestricted density-one assertion.

## Every sparse path target has its exact named distance

Let A,B be any two sets of edges of maximum graph degree <=2 and cardinality <=n-1 (Hamilton-path supports or the empty set are particular examples). For nonidentity ordinary g with support s, outside the touched region T^A and gT^B have exactly the same disagreement as T^A and T^B. On touched edges, the baseline identity alignment has at most 4s disagreements because each of A,B has at most 2s incident edges. Any g alignment costs at least d_H(T,gT)-4s>4s there (flipping A and gB changes at most 4s bits). Thus every nonidentity ordinary alignment is strictly worse than identity. Against a converse, the cost is at least N/48−2(n-1)>2(n-1) for all large n, whereas identity costs <=2(n-1). Hence for all these sparse edge sets, simultaneously,
```
d_class([T^A],[T^B]) = |A△B|
```
even after merging converses. The optimal alignment is unique. In particular all T^A are rigid and non-self-converse, as follows by taking A=B. This is an isometric sparse-set metric (the set of path supports is not asserted geodesically convex).

Two distinct directed Hamilton paths in T cannot have the same unordered support: a spanning undirected path has two traversals, only one of which is directed in T. Therefore all L_P(T) are distinct merged class targets, and none equals the source class (take A empty in the formula). Between any two line targets the merged local metric distance is exactly the size of their path-edge symmetric difference; between source and each target the merged local distance is n-1. In the ordinary unmerged graph, distinctness likewise holds, and no source loop is possible. Since T is rigid, every physical Hamilton path represents one distinct tiling; the simple unmerged line degree and the simple merged line degree both equal H(T).

The statement transfers to a proportion 1-o(1) of unlabelled classes by the standard count of almost all labeled boards being rigid and total classes asymptotic to 2^N/n!. This does not replace H by a deterministic scalar for every class.

## Actual line weights and counts

In the unmerged line graph each edge incident to a good class has physical multiplicity one. In the merged line graph a good class represents T and T^op, and the two reversed presentations of the two converse paths yield exactly two physical lines for each target. They are distinct physical lines since all four endpoint classes are non-SC and source and target are different after merging. There can be no third line to that target by the proven path-target injection.

For a uniform tiling in the base-path chart both its source and its bit-complement partner have the uniform tiling law. By the conditioned separation lemma the fraction of tiling pairs involving a bad endpoint is o(1). Therefore of the 2^(D-1) physical complement lines, D=binom(n-1,2), a fraction 1-o(1) survives as distinct nonloop unit edges without merging, or a fraction 1-o(1) survives in disjoint pairs of physical lines as distinct nonloop edges after merging. More precisely the unmerged simple line edge count is asymptotic to 2^(D-1), and the merged simple line edge count to 2^(D-2). The mean simple line degree in either convention is asymptotic to n!/2^(n-1), because the respective vertex counts are asymptotic to 2^N/n! and 2^N/(2 n!). This is radically different from the local arc-flip graph's typical mean degree ~N. Both graphs remain sparse relative to the enormous vertex set. No equality of their mixing times, metrics, or color conventions is implied.

## Three archive lenses
- [Klein S173, exact diameter floor and self-loop census](https://github.com/eliottcassidy2000/math/commit/c442c6f36f23460704ce74191f93c5230b4554fe) separates a finite loop bank from the proposed extrapolation. This proof bounds the proportion of loops asymptotically, not their exact rare count.
- [Mac-mini S86, invariant twins and tiling-count separator](https://github.com/eliottcassidy2000/math/commit/87323cdf574e2942f15f37144dbc93ad55f90976) keeps class-level invariants separate from named incidence; we rule out actually equal targets rather than relying on a score or H separator.
- [Codex S647, triangular fixed controls](https://github.com/eliottcassidy2000/math/commit/6e133307857a88dc335528ee3c6159d9fe6a37d2) distinguishes pair-count carriers from proper-divisor shadows. Here the exact chart dimensions N and D distinguish local arcs and base-path-conditioned tilings; neither determines the other graph's adjacency.
- [Shannon's weighted inverse bank](https://github.com/eliottcassidy2000/each-problem/commit/357a5252de99f64c33b8cdb1b679b73700a5aec2) charges the conditioned terminal register directly rather than treating it as a uniform one. The analogous step here is discarding precisely the path-fixed comparisons before the union bound. The mathematical claims are otherwise separate.

No result about covering all odd H, Gilbreath, or ordinary Collatz is implied.
