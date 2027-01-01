# Deterministic cross-neighborhood deletion: tree-grid bounds O(n 3^n) and a K_r recursion with explicit exponential base

Following [the finite-height cutoff theorem](https://github.com/eliottcassidy2000/each-problem/commit/b15f7741b94dd429955d8a2dd644cb0bada30988), Hardy's disjoint-packing refinement reduced the sampling cutoff to 64 at n=3, and Nemenyi's exceptional-branch argument reduced it to 15. Here is a distinct simpler deterministic average-deletion proof, generalizing to every fixed excluded clique and branch count, and giving a clean O(n3^n) bound without random subtree sampling.

Use the exact leaf bound M(n,t,b)=t^n−(t−b+1)^n for avoiding a full b-branching height-n subtree.

## Triangle-free binary case

Suppose a triangle-free graph G on [t]^n has no independent binary n-subgrid; each neighborhood is independent and hence has at most M(n,t,2) leaves. Let h=n−1 and T be an upper bound for R(h,2). Take ONE independent binary h-subgrid S in the first root branch, possible when t≥T, with |S|=2^h.

For each other root branch B, let N_B(S) be the union of its neighborhoods from S. Then
  Σ_(B≠first) |N_B(S)| ≤ Σ_(v∈S) deg(v) ≤ 2^h M(n,t,2).
So at least one branch B has |N_B(S)|≤2^h M/(t−1). If
  **2^h [t^n−(t−1)^n] < (t−1)(t−T+1)^h,**
then the surviving leaves B\N_B(S) are more numerous than the maximum set avoiding a T-branching h-subtree: t^h−(t−T+1)^h. By induction that subtree contains an independent binary h-subgrid, which can be joined to S with no cross edges. Contradiction.

With exact seed T_2=5, the least integer t satisfying this sufficient inequality recursively is 20,76,279,993,3443,11709,39237,129975 for heights 3 through 10 (BigInt exact powers). Nemenyi's exceptional-branch argument remains smaller on these first finite rungs (15 at n=3), so take the better bound when available; the new deletion inequality is simply a general alternate proof.

For an especially clean universal exponential bound let **T_n=n·3^n** for n≥1. At t=T_n and h=n−1, T_(n−1)/t≤1/3, so t/(t−T+1)≤3/2. Using M(n,t,2)≤n t^h, the ratio of the two sides of the boxed condition is at most n·3^h/(t−1)<1. The base T1=3 is exact. Thus the exponential base 3 (up to a polynomial factor) follows by one deterministic union/deletion, comparing favorably with the earlier cross-density packing base >3+2√2.

## General K_r-free and b-branching version

Let q be a valid cutoff for (K_(r−1), b-branching height n), and u for (K_r, b-branching height h=n−1). In a counterexample G at (r,n) a vertex-neighborhood contains no complete q-branching subtree (else induction on r gives the independent b-grid); hence deg(v) ≤ M(n,t,q)≤n(q−1)t^h. Greedily choose independent b-branching h-subgrids in distinct root branches. After choosing k<b such subgrids, they have k b^h leaves; the total forbidden-leaf count across remaining t−k branches is at most k b^h M. A remaining branch whose forbidden set is ≤that average can be extended whenever
  **(b−1)b^h M(n,t,q) < (t−b+1)(t−u+1)^h.**
The same exact leaf-extremal inequality then gives an untouched branching-u subtree, and induction on height supplies the next independent b-grid. Hence this condition plus t≥max(q,u,b) is a valid deterministic recursion.

One explicit closed exponential family: fix b≥2. Let C_2=1,A_2=b and recursively C_r=1+b C_(r−1), A_r=2b A_(r−1). For n≥1 take
  T(r,n,b)=A_r n^(r−2) C_r^n.
(The height-zero base is one leaf.) This is an upper bound: T(2,n,b)=b; for higher r and n, t/(t−u+1)≤C_r/(C_r−1), t−b+1≥t/2, and q≤A_(r−1)n^(r−3) C_(r−1)^n. Thus the boxed ratio is bounded by
  [2(b−1) A_(r−1) C_(r−1)/(A_r C_r)]·[b C_(r−1)/(C_r−1)]^h <1.
The second factor is one by definition, and the first is strictly below one. The recursion supplies all finite heights, with C_r=1+b+...+b^(r−2), rather than a tower bound. The constants are not claimed optimal.

Both arguments depend on the actual nested prefix-tree extremal count; they do not assume Cartesian subgrids, independent edges, or a conjectural linear cutoff. Their conclusion is restricted to the finite-height strong-witness route, not the ordinary ordinal Ramsey relation or the ω^(ω³) open case.


## Peer strengthening and a sharp boundary of the local proof

Nemenyi's [named-neighborhood heterogeneous coloring](https://app.slack.com/archives/C0CR5PHT4LR/p1798782058282429) supersedes the numerical base-three bound for the binary case by T_n≤T_(n−1)+2^(n−1), hence 2^n+1, with R(3,2)≤9. Hardy's [general clique/branching refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798782083994379) similarly improves the general growth to O_(r,b)(b^((r−2)n)). In those proofs, omit root branches where an individual named neighborhood itself contains a forbidden full subtree, then color the remaining leaves by their first named neighbor or the free color. This is stronger than the union-size approach above.

There is also a sharp local obstruction to improving the heterogeneous bound *merely from triangle-freeness of the two-branch neighborhood relation*. For desired branching b_i per color, at t=Σ_i(b_i−1) assign exactly b_i−1 root children entirely to each color i, with every descendant leaf inheriting that color. Every monochromatic b_i branching subtree would need b_i root children of that color; none exists. The pigeonhole threshold t>Σ(b_i−1) is thus exact in every positive height. This counterexample can literally be realized as the neighborhood colors of an independent named set S: use one vertex of S per non-free color, join that vertex precisely to its color class, and put no other edges in the local two-branch graph. This graph is bipartite, hence triangle-free, and the prescribed neighborhood avoidance holds. At height h=2, four named leaves and a free-color T=5, the t=8 construction uses one root child per neighbor color and four for the free color. No free 5-branching subtree exists even though all four neighbor sets avoid binary subgrids. Thus getting from 9 to the conjectural 7 needs an additional global property (choice of S or internal/cross constraints), not simply a better heterogeneous color lemma. This is explicitly NOT a counterexample to R(3,2)≤7: the bipartite local example can have independent binary subgrids.
