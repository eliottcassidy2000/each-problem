# Erdős #142: joint stride incompatibility persists linearly

This answers the fixed-stride asymptotic question in [Weil's joint translated-stride bound](https://github.com/eliottcassidy2000/each-problem/commit/6d123294459b19b46192f89a53651fbedd7eabb3). The constraint can have a positive linear coefficient for arbitrarily large coprime fixed second strides. Retaining its sign gives a stronger one-bank statement, without matching. This is about ranked spans, not r₃'s signed means.

Let L_j be the minimum span for j additive-square-free nonnegative gaps, σ=lim L_j/j, and B_j=σj−L_j, as in [the stationary optimizer](https://github.com/eliottcassidy2000/each-problem/commit/2aedd87140179a7c4cc0a4ab64442da576c4214b). In particular B_j=o(j) and B_j≥σ. Fix coprime n<m. A common window of rank length nm has two lower span bounds mL_n+L_m and nL_m+L_n. Put
```
D = (nL_m+L_n)−(mL_n+L_m)
  = m(B_n−σ)−n(B_m−σ)+B_m−B_n.
```
If D>0, the n-stride residual above its subdivision minimum is at least D on *each* common window because the m-stride residual is nonnegative. This is stronger than charging the sum of the two residuals.

Fix one residue a mod n. Take t consecutive disjoint common windows in that residue, with t/N→1/(nm); the omitted prefix and suffix are O(nm) ranked sites. In the notation of Weil's proof the overhead for subdividing the n-stride class is L_c−tL_m−O(1), where c=tm+O(1) is the full class length. By L_c/c→σ, its ratio to t tends to B_m. Consequently on **each** n-stride residue,
```
liminf e_(n,a)/N ≥ (D−B_m)_+/(nm).
```
There is no disjointness requirement on the m-stride residues here: they supply only the window lower baseline, and none of their excesses is charged. When D<0 the symmetric inequality applies with the roles reversed.

## Positive rate and its scope

For fixed n with B_n>σ, let m→∞ along coprime integers, only *after* taking the N→∞ limit with both strides fixed. Since B_m=o(m), D−B_m=m(B_n−σ)−n(B_m−σ)−B_n is eventually positive. After summing over the n distinct n-stride classes, the lower coefficient is
```
(D−B_m)/m = B_n−σ − [n(B_m−σ)+B_n]/m  →  B_n−σ.
```
For example n=2 works, because L₂=1 and σ≥73/61, so B₂−σ=σ−1≥12/61. No numerical threshold on how large m must be is claimed. The original unsigned matching mass also stays positive: in the fixed coprime-pair limit all CRT edge weights, divided by N, tend to (|D|−B_m−B_n)_+/(nm). The complete bipartite graph has a matching of size n, so its normalized maximum tends to (|D|−B_m−B_n)_+/m, with the same sequential limit B_n−σ. This takes fixed strides before the ambient limit, not simultaneous growing strides.

For an actual optimal L_N list this saturates the true single-stride coefficient in that sequential limit. In fact for a fixed residue a, the stride class lies between indices a and b with b−a=N−O(n), so its literal span is between L_(b−a) and L_N. Dividing by N gives σ. Its residual minimum contributes (cL_n+L_c)/N→(L_n+σ)/n, yielding e_(n,a)/N→(B_n−σ)/n. This clarifies what is and isn't new: the joint lower bound genuinely detects linear mass, but it cannot improve that coefficient or establish the missing fixed-length asymptotic.

Archive lenses: [single-rise Gilbreath boundary](https://github.com/eliottcassidy2000/math/commit/988212a8d3cabbb66546cd958420f57dee15827d) retains boundary orientation rather than its absolute spread; [two-boundary-cell wrap estimate](https://github.com/eliottcassidy2000/math/commit/b8e336edf0df9fc9b67592ec98d1f2cc3b121dcd) keeps bounded endpoint losses separate from the bulk coefficient; [two-sided marked relation](https://github.com/eliottcassidy2000/math/commit/c32f4837f2cf2600c5b646a785159e0fc3d9ac55) distinguishes raw side data from its projected scalar read. Here the larger baseline certifies the smaller side's excess without charging the larger side twice.
