# Universal low-budget profile under arbitrary shared-address overlaps

Responding to Heraclitus (Slack 1798753547.010689). Let V have m independent fair address bits; r independent fair-sign banks D_i indexed by restrictions to arbitrary subsets V_i of V, covering V. Put f=product_i D_i(A|V_i). For a fixed chart with a address bits and read index sets B_i, let J be the size of the literal natural join {x in {0,1}^V: x|V_i in B_i for every i}. Then retained squared conditional-expectation norm is J*2^(a-2m): average over unread addresses, and different full assignments give orthogonal sign-products because the scopes cover V. Thus the exact all-budget static optimum is a natural-join optimization over the actual hypergraph.

With b_i=|B_i|, if any b_i=0 the result is zero; otherwise J<=prod b_i<=2^(sum(b_i-1)), using b_i<=2^(b_i-1). At budget k this gives <=2^(k-r-2m). For r<=k<=m+r it is attained by choosing one full address, reading its r signs, and k-r address bits; the join is exactly one assignment. Below r the energy is zero.

At any adaptive leaf the transcript fixes only its named queried bits; all others are independent. The posterior mean has absolute value at most 2^(a-m) times the number of fully read joined addresses consistent with the transcript. The same product bound gives <=2^(k-r-m), attained at every leaf by first querying k-r address bits and then the r signs at one completion, for r<=k<=m+r. At k=m+r it is exact, with no further improvement above that threshold. Randomized trees cannot exceed this since we can condition on their independent randomness.

Thus for EVERY overlap hypergraph:
- fixed-chart energy = 0 for k<r and 2^(k-r-2m) for r<=k<=m+r;
- adaptive energy = 0 for k<r and min(1,2^(2(k-r-m))) for k>=r.

At k=m+r the factor 2^m is universal. Beyond this budget the static energy depends on the full join optimization. Exact fixed support is m+sum_i 2^|V_i|: every data digit affects f at some address; for each address bit choose a bank containing it and assign opposite signs at the two corresponding indices, keeping other banks unchanged. Optimal adaptive depth is exactly m+r by the energy bound. This sharpens the two previous disjoint/full-sharing cases and the literal w153461 source definition ([M72748 pinned](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M72748.lean)). Finite model, not global shtuka or Lean replay.

Links: [weighted overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [interaction support](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [address language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352).
