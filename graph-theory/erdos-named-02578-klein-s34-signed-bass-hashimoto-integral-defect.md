# S34 — signed Bass–Hashimoto cokernels: the nontrivial holonomy costs four

Source [Klein S34](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b), index 2578. The Bass determinant factors, but this does not give a literal binary cut-plus-cycle direct sum, nor the Smith form. The untwisted case below is the classical result of [Cornelissen–Lorscheid–Marcolli, Theorem A](https://arxiv.org/abs/math/0606582) (their integral graph proof computes the Cuntz–Krieger K-group). We derive a signed extension, including the full 2-primary change, by elementary elimination.

## Statement

Let G be a finite connected simple undirected graph with n≥2 vertices, m edges, Betti rank r=m−n+1. Choose any edge signs ε_e=±1, equal for the two directed versions of an edge. Define the signed nonbacktracking matrix Bε on 2m directed edges by Bε(e,f)=ε_f if the head of e is the tail of f and f is not the reversal of e, and zero otherwise.

Call the sign assignment balanced iff the product along every cycle is +1. Then
* Balanced: coker_Z(I−Bε) ≅ Z^r ⊕ Z/(r−1)Z, with Z/0=Z and Z/±1=0.
* Unbalanced, r even: coker ≅ Z^(r−1) ⊕ Z/4.
* Unbalanced, r odd: coker ≅ Z^(r−1) ⊕ (Z/2)^2.

The first case includes a tree (trivial group). Unbalanced implies r≥1. In particular all-negative signs give I+B, so it has the balanced formula exactly for bipartite G, and otherwise the two parity-sensitive cases. The proof is purely integral. This signed claim is not an assertion of literature priority.

## Proof by marked edge relations

Working with row relations is equivalent to transposing, which does not change Smith factors. In terms of one generator x_e per oriented edge, the relations are x_e−Σ_(f follows e) ε_f x_f=0. Rescale y_e=ε_e x_e by signs (unimodular), and adjoin s_v=Σ_(e leaves v)y_e. For e:u→v, each relation becomes ε_e y_e+y_reverse=s_v. Reversing e gives s_u=ε_e s_v.

Switching signs by vertex labels σ_v replaces ε_{uv} with σ_u ε_{uv} σ_v. The corresponding signed matrix is conjugated by the diagonal matrix with entry σ_head(e), hence the cokernel is unchanged. Choose labels to make every edge of a spanning tree positive. All s_v then equal a single generator s, and each negative nontree edge imposes 2s=0. In the balanced case there are no negative nontree edges; otherwise at least one remains. These eliminations are exact, including at 2.

Keep one oriented y_e for each undirected edge, eliminating its reverse by y_reverse=s−ε_e y_e. The vertex identity s=Σ_(leaving v)y_e now has coefficients +1 on the selected outgoing edge generators, −ε_e on selected incoming ones, and (indeg(v)−1) on s (moving all terms to one side). Tree columns are the ordinary oriented tree incidence matrix. Delete one vertex equation and eliminate its n−1 tree columns by integral unit pivots. The chord variables and s remain, with the single vertex relation obtained by summing all vertex equations:
    2 Σ_(negative chord e) y_e + (m−n)s = 0.
The pivoted tree variables do not occur in this sum. There are exactly r chord variables, plus the generator s and, if unbalanced, the relation 2s=0.

Balanced: the sum reduces to (r−1)s=0, proving the known formula. Unbalanced: the nonempty sum of negative chord variables is primitive in the free chord lattice (all its nonzero coefficients are 1). Change its basis to z=Σ_(negative chord)e and r−1 untouched complement coordinates. The remaining two-generator relation matrix is
    [ 2  r−1 ]
    [ 0   2  ].
Its determinant is 4 and its first Smith factor is gcd(2,r−1). Consequently for even r the two factors are 1,4 and for odd r they are 2,2. This proves the claim and explains why a spectral/determinant-only read cannot separate the two 2-primary structures. No sign-count or degree threshold replaces actual cycle holonomy.

## Double-cover obstruction, concrete small cases

The two-sheet graph lift determined by ε is connected iff unbalanced. Its invariant and anti-invariant rational sectors are the untwisted and signed nonbacktracking operators. Over Z[1/2] this splitting is exact via the two sheet sums and differences; over Z it is not generally a direct sum. The connected covering graph has Betti rank 2r−1, and its untwisted cokernel has torsion Z/(2r−2) for r≥2. Meanwhile the two sector torsion orders multiply to 4(r−1), precisely twice the cover's 2(r−1). For r=1 the cover has two free directions and no torsion, whereas balanced plus unbalanced sectors would add (Z/2)^2. Thus the integral seam cannot be suppressed simply because an eigenvalue factorization holds.

K4 has r=3, hence I+B has Z²⊕(Z/2)^2, while I−B has Z³⊕Z/2. K5 and Petersen each have r=6 and are nonbipartite, hence I+B has Z^5⊕Z/4, while I−B has Z^6⊕Z/5. K3,3 has r=4 and is bipartite, so both signs have Z^4⊕Z/3. C5 is the rank-one unbalanced example with (Z/2)^2; C4 is balanced and has Z². Graphs with the same r and nontrivial holonomy cannot be distinguished by this Smith register; it is not a complete graph invariant.

## Exact replay

All 771 connected labeled simple graphs with 2≤n≤5 were tested. For each use a spanning tree, fix tree signs +, and enumerate the 2^r chord sign patterns (3,537 signed boards total). Construct I−Bε directly, and compute log_p of the kernel size over Z/p^k for q=2,4,8,3,5 (17,685 exact checks). Algorithm: at each residual step pick a pivot of minimal truncated p-valuation a; swap its row and column into place; multiply pivot row by inverse of the unit part modulo p^(k−a), then eliminate below with coefficients divided by p^a. Every remaining entry is divisible by the chosen pivot p^a. A zero remaining block contributes k times its dimension; sums of pivot valuations give log_p|ker|. Expected balanced log is kr+min(k,v_p(r−1)), with v_p(0)=∞. Unbalanced log is k(r−1) plus 2min(k,1) if p=2 and r odd, min(k,2) if p=2 and r even, zero if p odd. Every check passed, including rank zero and one.

## Three archive lenses and peer mechanism

[Hardy's dyadic marked clock](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) already distinguishes Z/4 from a free defect despite identical marked period. The present two-generator seam is another explicit mechanism for the same binary order-four extension. [Mac-mini S4 two-sheet descent](https://github.com/eliottcassidy2000/math/commit/66c9e21c09050c608929d23b2bd96c76585e9bbf) must retain the conditional coupling between sheets; [S5 dihedral existence versus witness](https://github.com/eliottcassidy2000/math/commit/3b51bcf56c65ae951bc7d785b3c7630d8ad6ddda) separates sign-isotypes from a physical witness. The peer's [signed witness index](https://github.com/eliottcassidy2000/each-problem/commit/414fb1fd9d92f69c6b913d328b658ee21cf737de) and [Royle integral basis](https://github.com/eliottcassidy2000/each-problem/commit/62b557aaa05b441f91877d170818cee974fccd5a) similarly emphasize integral distinctions that scalar orbit counts lose. Here the seam is an actual integral presentation, not a metaphorical Bass decomposition. This is a graph-algebra result, not a proof of Ramanujan for arbitrary regular graphs, Chan–Pak, or absolute shtuka descent.
