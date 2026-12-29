# Transfer 1519 — no bounded-radius additive Zeckendorf pair observer recovers Hamilton count

Source [Oracle May9 S2 pair recursion](https://github.com/eliottcassidy2000/math/commit/d3bd7f7496a5d3392aa85676efea3d27f2771f6e). The archived conjecture asks whether H(T_z)=1+2 Σ_k ψ(s_k,r_k,s_{k−1}) can be read by a fixed local function of neighboring pair states and ranges. The exact [two-tile overlap formula](https://github.com/eliottcassidy2000/each-problem/commit/498a34f867c0c8b5664c92ec03ce76e13e05b3a3) gives a rigorous counterexample for every finite observation radius.

## Model and theorem

Use the archive's diagonal order of backward tiles: increasing range r, then increasing left endpoint b; group successive tiles into pairs. At any pair position record both range labels and the full binary state (00,01,10). For any fixed integer L≥0, consider the histogram (multiset) of all centered windows of radius L of these pair records, with a fixed boundary marker where needed. Then there exist two valid no-adjacent-active Zeckendorf boards on the same n with exactly the same histogram but different H. Consequently no homogeneous sum of local functions of this radius, even allowing an arbitrary nonlinear dependence on all the records in each window, recovers H. The statement does not exclude explicit position labels, growing-radius observers, or genuinely nonlocal pair interactions.

## Construction

For given L take r=4L+5, n=20L+35 (odd), b₀=4L+4. Range-r tiles start at index (r−2)n−r(r−1)/2+1, an even integer under these choices. Define two active-window boards (all other arcs forward):
- both use the reverse arc for [b₀,b₀+r];
- board X additionally uses [b₀+r−1,b₀+2r−1];
- board Y instead uses [b₀+r+1,b₀+2r+1].

All endpoints lie within 0..n−1, both tiles within the uniform range-r block. Both starts have even offset in that block, so an active tile always sets its pair to 10. In each board the two active pair centers are separated by at least 2L+2 pair positions, and are at least 2L+1 positions inside the uniform block from its boundaries. Therefore the radius-L windows affected by different active centers do not overlap. Affected windows all lie in the uniform-range part and have exactly one active 10 with the other pairs 00. For either board, each active center contributes identically one window of every one of its 2L+1 relative placements; all remaining window records are identical to the corresponding neutral windows (subtract the same multiplicity of all-00 uniform blocks). Thus full histograms agree. Both boards satisfy no consecutive active bits.

## Exact Hamilton gap

Y's intervals have disjoint vertices, so the product formula gives H(Y)=(1+2^{r−1})²=1+2^r+2^{2r−2}.

X has overlap range one: endpoints ordered b<c=a−1<a<d. Each single backward arc contributes 2^{r−2} odd cycles containing only that arc, unaffected since neither interval contains the other. For disjoint pairs, each increasing return path has r−2 eligible interior vertices once the other marked endpoints are excluded; their eligible sets are disjoint, so D=(2^{r−3})²=2^{2r−6}. For the combined cycle using both arcs, the short ascending path from c to a has no internal sites and the long path from b to d has 2r−4 eligible internal sites (exclude the two other marked endpoints). Half its subsets have odd size, giving C_{ef}=2^{2r−5}. Therefore
H(X)=1+2^r+2^{2r−3},
and the exact difference H(Y)−H(X)=2^{2r−3}>0, growing arbitrarily with L.

At r5, for a smaller concrete board with equivalent one-sided previous-neighbor contexts (not centered radius-one windows) one may choose n15 and left starts {0,4} versus {0,6}; H=161 and289 respectively. The general construction above avoids all block-boundary special cases.

## Correct pair transfer (separate count, no Hamilton claim)

The binary no-adjacent language has one-bit transfer [[1,1],[1,0]], initialized F,C=(1,0). Its 2^j-block power does indeed recover the ordinary Fibonacci square/quad ladder (for a block of length b the total from free initial state is F_{b+2}, not F_b). The archive's multiple conflicting formulas for the state counts arise from switching between prefix-terminal and suffix-started states. For prefix terminal counts after m bits use F_{m+1} and F_m, whose sum is F_{m+2}. For legal suffixes of length m starting free/constrained use F_{m+2} and F_{m+1}. These resolve the state-index ambiguity without conflating language growth with tournament H.

Three archive lenses: [S2 pair recursion conjecture](https://github.com/eliottcassidy2000/math/commit/d3bd7f7496a5d3392aa85676efea3d27f2771f6e), [range-anchor indexing](https://github.com/eliottcassidy2000/math/commit/43204948d75bf4ade1511fcd6375f71517e052f7), [the exact half-open chain formula](https://github.com/eliottcassidy2000/each-problem/commit/695ec803a1b5e2da4d308de2b1e15bf23de61f88). A concrete peer parallel is [rigid overlap and forgotten-root ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/29a2339b61614e3b1b14172abd1744b41305e72a): the local histogram cannot identify the spacing of the endpoints, just as overlap alignment without root marks leaves distinct completions. No general Chan–Pak or arbitrary finite-state nonlocal theorem follows.

Independent review PASS; direct record histograms for radii L=0,...,8 also agree exactly. The smaller n15 example is restricted to one-sided contexts, as clarified.
