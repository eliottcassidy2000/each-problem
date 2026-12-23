# S216 extension: root-run resilience and exact top coefficients at balanced shores

Source [S216 star normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/star/PROOF.md). With root v, write A=N⁺(v), B=N⁻(v), and M=(1[a→b])_{a∈A,b∈B}. S216 proves the root-module run polynomial has maximum degree ν(M)+1 (ν is maximum matching size). Here we retain both the actual deletion directions and the multiplicity of the topmost run coefficient c_j.

## Exact deletion resilience
For 0≤r≤ν, the minimum number of nonroot vertices to delete to force degree ≤r+1 is exactly ν−r. Moreover the optimal deletion sets are *precisely the (ν−r)-subsets of minimum vertex covers of M*.

A deletion destroys at most one edge of any chosen maximum matching, giving the lower bound. By König's theorem select a vertex cover of size ν and delete ν−r of its members. The remaining r vertices cover every surviving edge, giving the upper bound. Conversely if a size ν−r deletion set D attains the degree cutoff, take a minimum cover C of the remaining bipartite graph. Then |C|≤r and D∪C covers M, so |C|=r and D∪C is a minimum cover. This exhausts all optimal sets. The singleton-root S214 triangle-transversal transversal hypergraph is exactly this bipartite vertex cover: every root triangle v,a,b is represented by edge ab. For arbitrary initial X that reduction need not be bipartite, so the König certificate is specifically rooted.

## Exact multiplicity at almost balanced shores
Put q=min(|A|,|B|), and interpret c_(q+1)=0 when no matching saturates the smaller shore.

1. If |A|=|B|=q, then
   c_(q+1)=q! per(M).
   Each of q intervening nonempty paths must use one A-to-B edge, and all 2q outside vertices are consumed. Thus each separator is exactly one matched pair; its ordering is arbitrary, and there is no prefix or suffix.

2. If |A|=q+1, |B|=q, then
   c_(q+1)=q! Σ_(w∈A) (1+d⁺_A(w)) per(M with row w removed).
   Indeed there are q separators, necessarily each contains exactly one B, which is its final vertex. Every separator contains ≥1 A. Exactly one A is surplus. It either goes alone after the last v (one option) or precedes the matched a in an A,A,B separator (possible iff w→a). There are d⁺_A(w) of those choices, independent of the matching because it uses every other A. The surplus is uniquely identifiable in each skeleton, so no duplication occurs.

3. If |B|=q+1, |A|=q, conversely use
   c_(q+1)=q! Σ_(w∈B) (1+d⁻_B(w)) per(M with column w removed).

These are integral formulas, including q=0 with the empty permanent equal to one. The factorial counts ordering of the named matched separators; the permanent counts actual physical separator assignments. In particular when every cross arc is present, balanced top coefficient is (q!)²; one-surplus top coefficient is (q!)²(q+1)(q+2)/2 independent of either internal tournament, because sum of its outdegrees or indegrees is q(q+1)/2. For a missing-entry mask the majority internal score vector contracts against the permanent-minor vector. It is therefore not enough to retain just the matching number or the total cross-degree sum. This is a precise arithmetic interpretation of the two-port hidden-state issue.

## Controls
900 exact boards: q=1,2,3, each balance (q,q),(q+1,q),(q,q+1), 100 deterministic orientations (32-bit LCG seed 29013*trial+1234, step 1664525*x+1013904223, upper bit orients i<j). Independently count all words on the outside vertices with q+1 indistinguishable occurrences of v, no consecutive occurrences, using recursive directed-word enumeration. Compute the permanent by literal matching recursion and multiply by the displayed degree tariff. All 900 agree, including masks with vanishing top coefficient.

Historical links: S174's exact three-valuation cycle decomposition separates multiplicity from support, S172's integral wedge receiver keeps the named edge basis, and S211's physical gate ports distinguish feasible cuts from endpoint summaries. The peer S217 seam rank similarly distinguishes route ordering factorials from actual occupied positions. The formulas here prove why the factorial cannot simply be absorbed into a projection or replaced by the count of matchings. No unrestricted Chan–Pak coverage claim.
