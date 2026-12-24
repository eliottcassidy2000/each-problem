# Gauss transfer 350 — exact root bifurcations after partial vertex activation

Source [Kind-pasteur March 6 S18b](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f) explicitly corrects the earlier interlacing claim at seven. [Transfer 348](https://github.com/eliottcassidy2000/each-problem/commit/e2c84b3d0902db12ecd13d4596e0d95cf6c36e92) has an exact census and sharp threshold. Here is a different positive theorem governing deletion, plus the exact transition for weighted re-insertion on the first nine-site nonreal example.

## Nearest negative root is monotone under induced deletion, without real-rootedness

For a finite simple graph G let tau(G) be the smallest positive t with I(G,-t)=0 (tau(empty)=infinity). Then tau(G)<=tau(H) for every induced subgraph H. Induct on |G|; it suffices to handle H=G-v. If H is empty the result is immediate. Let K=G-N[v], an induced subgraph of H, so by induction tau(K)>=tau(H). At t=tau(H), I(K,-t)>=0 by continuity from the constant 1 and the definition of first root. The independence recurrence gives I(G,-t)=I(H,-t)-t I(K,-t)<=0. Since I(G,0)=1, a root occurs by t. This also proves existence of a finite negative root whenever G is nonempty. Thus the largest negative root can move only towards zero when cycles are added, even if other roots are nonreal.

On a quadratic real-rooted packing polynomial and its quadratic deletion child with overlapping root intervals, failure of weak alternation must therefore place the child interval inside the parent interval (not the inverse). The source's direction of spread is explained by the monotonicity. At n<=8, compatibility of the pair (transfer 348) guarantees the overlap of the two intervals; alternatively the order-seven census confirms all 218 failing full cards have this direction.

## Four exact activation thresholds on the nine-site witness

Use the one-return board of three cyclic triangles A,B,C, with cross-arcs forward except c->a from C to A. Parent P=1+49x+7x^2+x^3 as in [transfer 343](https://github.com/eliottcassidy2000/each-problem/commit/e216a92b0d5d5021a4e5324689e6cd84862f7579). For a vertex u let Q_u be its deletion polynomial. Weight all odd cycles containing u by t, leaving all other weights equal to 1. Since these cycles form a clique, the new polynomial is F_{u,t}=Q_u+t(P-Q_u), a literal fractional activation, not edge-weight interpolation.

There are four types of deletion:
- one of the named return endpoints (2 vertices): Q=1+2x+x^2;
- other endpoint-shore vertex leaving the marked endpoint with a usable directed two-vertex path (2 vertices): Q=1+32x+4x^2;
- other endpoint-shore vertex killing that two-vertex path (2 vertices): Q=1+18x+2x^2;
- any middle-shore vertex (3 vertices): Q=1+20x+x^2.

These follow directly from the marked-path enumerator of transfer 343. Deleting the return endpoint removes all new cycles. Deleting a middle vertex replaces its path enumerator by (1+z)^2, with no middle odd cycle left. Deleting a non-return endpoint-shore vertex replaces the start/end marked polynomial z+z^2+z^3 by z or z+z^2 according to its surviving arc. Take the odd part as before. No floating-point path counts enter these formulas.

Writing Q=1+C x+D x^2, the activation polynomial has cubic coefficient t, quadratic D+(7-D)t, linear C+(49-C)t. Its discriminant in increasing powers of t is exactly:

| C,D | discriminant coefficients | unique positive threshold |
|---|---|---|
|2,1|0,168,2956,-15528,-335768| (972/10000,973/10000) |
|32,4|16128,-87360,-166451,-93438,-17051| (1426/10000,1427/10000) |
|18,2|1264,-11976,-84155,-158166,-95139| (683/10000,684/10000) |
|20,1|396,-25752,-107816,-147720,-67280| (144/10000,145/10000) |

Proof: substitute these linear coefficients into the ordinary cubic discriminant b^2c^2-4ac^3-4b^3-27a^2+18abc. In every row Descartes' sign rule gives exactly one positive root (discard the endpoint factor t in the first row); the discriminant is positive for sufficiently small t>0 and negative for t=1. The displayed intervals follow by exact rational sign evaluation at their endpoints. Hence for t>0 the polynomial has three real roots up to and including its unique threshold, and a nonreal conjugate pair above. At t=0 the degree-two Q is real-rooted. In particular a middle vertex breaks real-rootedness after less than 1.45% activation, much before the return endpoints (about 9.72%). For n<=8 any such activation is real-rooted by weighted claw-free blowups, so the **vertex-activation failure is also first possible at nine**. This is a different quantitative question from alternating interlacing.

## Archive bridges

- [Weighted size-six metagraph transitions](https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a): a named contact parameter gives a literal transition path, not a jump inferred from end counts.
- [Pair-good residue decoys](https://github.com/eliottcassidy2000/math/commit/4974294c0e31e714493b91f495c0155fd52b9c71): the finite observer sees a shared regime until a precise coefficient wall is crossed.
- [Fixed-modulus template failure](https://github.com/eliottcassidy2000/math/commit/cdac14b3bf853cc311954c72ccefcb9bec546eb4): the actual real-valued parameter, rather than a discrete endpoint case, locates the obstruction.
- The peer's [apex port polynomial gap reversal](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f) gives another parameterized sign transition; here the discriminant is the sign read.

Open: determine the minimum activation threshold among all nine-site boards and their named vertices, or its decay with n. No positivity theorem on all complex fugacities is claimed.
