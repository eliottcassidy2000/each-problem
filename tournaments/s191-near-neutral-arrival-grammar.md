# S191 continuation: exact +2 vertex-arrival grammar and finite bounded-increment compiler

**Proved:** complete labeled classification and exact enumeration of all induced extensions raising the Hamilton-path count by exactly two, for arbitrary numbers of new vertices. Also a bounded active-core compiler for every fixed additive budget. Not a global spectrum theorem and not an arc-flip operation.

Sources:
- [S191 neutral extensions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/NEUTRAL_EXTENSIONS.md), which counts singleton gaps at exactly zero increment.
- [S191 marked all-root bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/ALL_ROOTS.md), in particular Delta>=2 floor((n-1)/2) in a rooted strong tournament; the order-three/four census is retained there.
- [S191 OCF marked difference](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/PROOF.md), crediting the Grinberg–Stanley formula and archival THM-4114 presence-cube positivity.

## Complete +2 classification

Fix old named tournament T with n vertices, k ordered strong components, and h=H(T); H(empty)=1. Add m distinct named vertices, preserving every old arc. Let W be an extension with H(W)=h+2. By S191's odd-cycle collection formula, the difference sums 2^r over collections not wholly supported on old vertices (r number of cycles). There is **exactly one** collection supported partly on new vertices; it has weight two, hence is a single odd cycle.

Every new vertex in a nontrivial strong component lies in a directed triangle through itself, which is such a collection. There is at least one such vertex. Its strong component C has order at most four: the S191 marked bound gives Delta(C,v)>=4 for order>=5, whereas hereditary monotonicity bounds this by two. There can be no other nontrivial component of W, not even an all-old one: a triangle in it is vertex-disjoint from the new triangle and their joint collection would contribute another four. All vertices outside C are therefore singleton strong components.

The only strong tournament of order three has H=3; the only strong tournament type of order four has H=5. Thus precisely two cases:

1. **h=1:** T is transitive, C is a triangle with at least one new vertex. Its old vertices are a contiguous (possibly empty) interval of T's order. Any other new vertices are singleton gap insertions.
2. **h=3:** T consists of one C3 component and singleton components. C has four vertices and consists of the old C3 and exactly one new vertex with a nonconstant cut to the C3. Every other new vertex is a singleton gap insertion.

For h other than 1 or 3 there are no +2 extensions (including the empty set of new names). Note that H=1 iff no directed triangle, by OCF; H=3 iff exactly one triangle and no longer odd cycle or second triangle, hence only the C3 strong component, using the marked bound or unique order-four strong class.

## Exact counts for arbitrary m

Write N_2(T,m) for the number of labeled +2 extensions. If h=1,

```
N_2 = sum_(1<=s<=min(3,m), t=3-s<=n)
 (n-t+1) binom(m,s) c_t (m-s)! binom(m-s+n-t+1,n-t+1),
 c_2=1, c_1=c_0=2.
```

Here s counts chosen new triangle names, t old names; choose the old contiguous interval in n-t+1 ways (for t=0 choose a gap among the n+1 positions). The cyclic orientation has one choice when the old pair's direction is fixed, two otherwise. Collapse the triangle to one ordered anchor, giving n-t+1 anchors; distribute and order the remaining singleton new names by the historical neutral formula. The component partition is uniquely recovered, thus there is no overcount.

If h=3 and m>=1,
```
N_2 = 6m (m-1)! binom(m-1+k,k).
```
Choose the new core vertex and one of six nonconstant cuts to the C3 (all are strong, and give H=5). Then use the neutral count with k anchors, including the extended component. Otherwise N_2=0. Dividing either count by 2^(mn+binom(m,2)) gives the exact uniform-extension probability.

For one new vertex, T transitive gives n-1 ways (zero when n=0 or 1), precisely inserting a triangle against two consecutive old vertices; a C3 with arbitrary source/sink padding has six ways. This is very different from the fixed-order +/-2 arc-patch operation investigated in S190 and S191.

## General B-budget compiler

Let B>=0 and suppose H(W)-H(T)<=B. Call a W strong component active if it is nonsingleton and contains a new vertex. Any active component C with a new v has size at most B+2 by the S191 marked bound. More sharply let D_C=H(C)-H(C intersect T). The difference is an even positive integer, and the OCF gives D_C<=B. Distinct active components have disjoint nonold collections, so sum_C D_C<=B (the product also proves this by expanding H(W)-H(T)). Hence the union of active components has at most
```
sum_C (D_C+2) <= B+2 floor(B/2) <= 2B
```
vertices. Every other component either is an unchanged old strong component or a new singleton. This bounds total active physical sites independently of n,m.

An exact enumeration procedure at fixed B:
1. Read old SCCs in their unique linear order. Each active component intersects a consecutive interval of whole old SCCs, possibly empty, because strongly connected old components cannot split, and their order across larger components cannot invert. If two old SCCs in the same W component straddle a third, the third belongs there as well by reachability.
2. Enumerate all active blocks of size<=B+2, using at most B/2 blocks and at most 2B total active sites; each block orientation must be strong and agree with its prescribed old induced arcs. Assign disjoint named new subsets. Allow empty old blocks at gaps, with their own order retained.
3. Keep remaining old components unchanged, and insert remaining new singleton names in all gaps of the resulting ordered block list by the neutral formula.
4. Multiply the genuine internal H values; accept exactly when that product minus H(T) lies in the requested budget. The physical SCC partition is unique, so the construction is exhaustive and disjoint.

For fixed B the internal orientation enumeration is bounded independently of n,m, while the choice of at most 2B physical active sites has polynomial cost in n+m (up to output integer arithmetic and the closed neutral count). This is a finite polynomial-in-input-size counting grammar for fixed additive budget, not a general efficient Hamilton-count algorithm: the old component Hamilton counts may themselves be expensive to obtain. It shows why unlimited neutral growth can be accommodated without assuming indefinite strong +2 growth. Two active components already require increment at least eight: if their old factors are a,b>=1, their new factors are at least a+2,b+2, difference >=2a+2b+4>=8, even before other component factors.

## Reproducible check

Exact direct Hamilton-path subset DP enumerated all named old tournaments n=0,...,4 and all extensions m=0,...,5-n. Across 171 parent-size cases, 5,481 new-edge assignments, the formulas agree exactly with the direct counts. The proof itself is all-order.

Connections: the singleton-gap inheritance is the zero-budget boundary; S190 closed component-port transfer distinguishes ordered residual components from endpoint marginals; S188 square-sum omission coupling illustrates the distinct phenomenon that a small global defect forces a bounded active register. Peer S124 transitive-shore low-weight logarithmic cores motivate treating a physical core before pricing the unbounded transitive flanks. These are methodological bridges, not transfers of any of the underlying conjectures.
