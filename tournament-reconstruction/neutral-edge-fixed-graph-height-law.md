# Neutral-edge joint moments: fixed graphs and integer heights

In a uniform named n-vertex tournament, let I_e indicate that reversing
the named arc e preserves the sorted score multiset. Thus I_e=1 exactly
when the score of the winner exceeds that of the loser by one. This
extends [the exact one- and two-edge law](https://github.com/eliottcassidy2000/each-problem/commit/db5dd4d479a3029853a38fb1dd35e8dda02bfbbd)
and [the impossible neutral triangle](https://app.slack.com/archives/C0CR5PHT4LR/p1798260839062909).

Let F be any fixed simple marked graph with v vertices, e edges, and
component sizes v_1,…,v_c. Set r=v−c. Write L(F) for the number of
integer functions h on its vertices with one root in each component
pinned to zero and |h_i−h_j|=1 at every edge.

**Joint moment.** If F is not bipartite, the all-neutral probability
vanishes exactly, at every n. Otherwise it is
```
Pr(I_f=1 for all f∈E(F))
 = (L(F)/2^e) (2/(πn))^(r/2) / sqrt(∏_i v_i) · (1+o(1)).
```
For example, every tree orientation is admissible. The four-cycle has six
admissible orientations out of sixteen, so its all-neutral probability is
`(3√2/(8 π^(3/2)) + o(1)) n^(−3/2)`, not order n^(−2).

**Exact reduction and proof.** Condition on all arcs within the marked
v-set, including nonedges of F. Let a_i be the internal outdegrees.
The exterior outdegrees X_i are mutually independent Bin(n−v,1/2).
For each component the oriented edge equations must admit an integer
height h with h_i−h_j=1 on each oriented edge i→j. If not, the conditional
moment is zero. If so, each component of size k has exact factor
```
Σ_s ∏_{i in component} p_{n−v}(s+h_i−a_i),
p_m(t)=2^(−m) binom(m,t).
```
The shift is bounded uniformly over the finitely many internal boards.
Stirling's formula on a central interval |s−m/2|≤R√m gives
`p_m(s+O(1))=(1+o(1)) sqrt(2/(πm)) exp(−2(s−m/2)^2/m)`
uniformly for fixed R. The complementary sum is at most
`(max p_m)^(k−1) (2 exp(−Ω(R²)))`, by summing one factor as a binomial
tail. Hence the asymptotic factor is the Riemann integral
`(2/(πm))^((k−1)/2)/sqrt(k)`. Component exterior variables are
independent. Average over internal arcs, of which exactly an L(F)/2^e
fraction have congruent height increments on F: each such orientation
has a unique pinned height, and conversely. An odd cycle excludes
heights by parity; a bipartite graph admits the two-level height.

**Cumulant.** Suppose the graphic matroid of F is connected (equivalently
for this statement, every nontrivial edge bipartition has a simple cycle
using edges on both sides). Then for bipartite F the mixed joint cumulant
of its distinct indicators has *the very same leading term* as the joint
moment. Indeed every nontrivial partition E(F)=⊔E_j has
`Σ_j r(E_j)>r(E(F))`. A cycle crossing two blocks gives a nonzero
linear dependence among their incidence spans: its restriction to an
individual block is not itself a cycle because it is a proper nonempty
subset of a simple cycle. Thus the sum map from the span direct sum to
the union span has kernel, proving strict inequality. Products of block
moments in the cumulant identity are smaller by at least n^(−1/2).
In particular an even cycle C_(2k) has L=binom(2k,k), and its mixed
cumulant is positive at order n^(−(2k−1)/2). Every odd cycle C_(2k+1)
has full moment zero, and all of its proper edge subsets are forests;
the nontrivial partition terms are at most O(n^(−(2k+1)/2)).
This is local and does not give the cumulant of the total neutral edge
count, which also includes repeated edges and other overlap types.

## Three archival contrasts

- [Armstrong carry wheel](https://github.com/eliottcassidy2000/math/blob/2cf44411449af958cff90f788c4e32eb4f07a43b/research/riemann-armstrong-carry-wheel-product-law.md) separates
  exact local factors from a large-scale limit. Here the exterior has
  exactly independent component factors after internal conditioning.
- [Whitney graphic tile classification](https://github.com/eliottcassidy2000/math/blob/8ab66af6761c82f2880ac5d83ac995213890f335/05-knowledge/results/shannon_erdos40_graphic_bank_whitney_tile_classification_20261212.md)
  tracks dependencies rather than mere edge count. Here cycle rank is
  exactly the exponent that suppresses ordinary partition terms.
- [Petersen/Kneser odd-girth chart](https://github.com/eliottcassidy2000/math/blob/744cd2b3cb1065ce3ce29de674b9544f4bff9c17/05-knowledge/results/petersen_tricks_s116k.out)
  gives a falsifier with no triangle: the five-cycle stops the positive
  height coefficient just as completely.
