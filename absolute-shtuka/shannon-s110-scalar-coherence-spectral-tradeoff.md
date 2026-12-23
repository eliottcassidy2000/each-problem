# S110: scalar coherence has an exact spectral price, but need not destroy primeness

2026-12-23. Proved conditional only on the already established S110 discrepancy construction and its ideal-module criterion; all reductions below are elementary. No absolute shtuka reconstruction is claimed.

Historical source: [S110 log-free prime tournaments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/LOGFREE_PRIME_TOURNAMENTS.md), especially §§2,5–7. Extend [S109 two clocks](../absolute-shtuka/shannon-s109-ramified-two-clock-coherence.md).

## Result

Let O be the simply ramified quadratic DVR of the source, delta its uniformizer, R_k=O/(p^k), p>=5, g=mu^4, h=1+p. Set s=min(t,k-1) for an integer t>=0. Require a Cayley tournament's skew sign to be invariant under H=<g,h^(p^t)>. Its skew matrix K satisfies

    ||K|| >= sqrt(p) p^(2k-1-s).

There exists such a tournament with ||K|| <=200 sqrt(p) p^(2k-1-s). For k>=2 and t>=1 it can additionally be made prime with

    ||K|| <=210 sqrt(p) p^(2k-1-s).

For t=0 no tournament in this bank is prime when k>=1. In particular the loss from retaining a second clock is a precise multiplicative scale p^(k-1-s), not the logarithm from the old random estimate. Unlike perfect coherence, partial scalar coherence t>=1 does not forbid prime tournaments.

## Lower bound

At valuation d and remaining depth R=2k-d the H orbit size is
p^(floor(R/2)+max(0,floor((R-1)/2)-t)).
This is the S109 valuation-pair rule: the two generators have displacement valuations 1+2v_p(i) and 2+2t+2v_p(j), so the smaller determines the combined displacement. At each nonzero residue a mod delta, the unit fiber contains p^(2k-1) points, each orbit of size L=p^(2k-1-s). Its charge is L times an odd integer T_a; T_{-a}=-T_a and T_0=0. Each residue fiber has odd cardinality and odd orbit count. By Parseval on F_p, the sum of squared eigenvalues over the p-1 nontrivial residue characters is p L^2 sum_{a!=0}T_a^2 >= p(p-1)L^2. Some eigenvalue has modulus >=sqrt(p)L.

## Upper bound

Let l=min(k,t+1). The source S110 constructs g-invariant Cayley tournaments of every length l with norm <=200 sqrt(p) p^l. On R_l the scalar h^(p^t) is identity because its displacement has valuation >=2l. Use this tournament on differences nonzero modulo p^l; then recurse on differences in the kernel p^l R_k, isomorphic as additive H-module to R_(k-l). This is a lexicographic Cayley substitution, not balanced descent. Its Fourier spectrum consists of p^(2(k-l)) times the nontrivial base eigenvalues, plus the nontrivial kernel eigenvalues (with repeated multiplicities). The trivial eigenvalue of each skew regular Cayley tournament is zero. Iteration gives the stated upper bound because the largest factor is the first, p^(2(k-l)+l)=L. If l=k, use the base directly.

This uses only S110's proved bound, not the asserted absence of a logarithm for an unrelated group.

## Prime surgery

For t>=1, fix every d=0,...,2k-3 in turn. Choose x=delta^d, y=x(1+delta^2). They agree modulo delta^(d+2) but belong to different H orbits, since a nonidentity g^i h^(p^t j) can never have displacement valuation exactly 2 (odd g depth versus even h depth >=4). They are not in antipodal orbits, since their leading residues agree and p is odd. If the signs already differ, do nothing. If equal, flip exactly the antipodal pair containing y. These edits occur at distinct valuations and cannot undo a prior witness.

For every potential ideal cut delta^r, 2<=r<2k, use d=r-2. Both x and y lie outside the ideal and in the same coset, with different signs. For r=1 use d=0 again. Therefore no proper ideal can be a module. The source S110 proves that a composite g-invariant Cayley tournament must have such an ideal module, so the repaired tournament is prime.

At depth d, one edit changes any Fourier eigenvalue by at most 4L_d with
L_d=p^(floor((2k-d)/2)+max(0,floor((2k-d-1)/2)-t)).
The exponent is nonincreasing in d and drops at least once every two steps; hence sum_d L_d <= 2p/(p-1)L <=2.5L. The entire repair costs <=10L; triangle inequality gives <=210 sqrt(p)L as asserted. This is explicit, local, and independent of the number of depths.

For t=0 the H action on each valuation layer is transitive on each leading-residue class: its orbit length p^(R-1) equals that fiber's size. Every sign therefore depends only on valuation and leading residue; in particular the nontrivial ideal delta R_k is a module (R_k has >=p^2 elements). These are necessarily iterated p-vertex circular substitutions.

## Exact balanced-gluing price

On reduction R_k to R_(k-1), a nonzero parent of residual depth R'=2(k-1)-d has p child g-pairs. The H orbit increases in scalar quotient size by p precisely when R'>=2t+1. The stabilizer of that parent in the scalar clock cycles all p children, forcing their signs equal. Each such parent block has absolute sum p instead of the desired parent sign 1 in magnitude: minimum absolute defect p-1 even when coherently oriented. At residual depth R' the number of g-antipodal parent pairs is (p-1)/2 * p^(ceil(R'/2)-1). Summing gives exactly p^(k-1)-p^s forced blocks (zero if s=k-1). In the other blocks the scalar stabilizer does not permute children: assign any signed sum equal to the parent sign and transport along its scalar orbit, assuming the parent is H-invariant. No cross-block conflict. Thus the minimum total absolute block-sum error for any H-invariant parent is exactly (p-1)(p^(k-1)-p^s). This is a literal local overlap cost, not an arithmetic global-section bound.

## Distinct archive bridges

- S110 [quinary carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/QUINARY_CARRIERS.md): the rooted 65,536 subset/endpoint states cannot be replaced by child cardinalities; here the named scalar orbit is equally essential.
- S110 [module enumeration, §6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/MODULE_ENUMERATION.md): six J1 lines at p=5 have quotient prime counts 4000,0,0,0,0,0; the embedding, not simply type, sets the admissible repair.
- Same source §7: formal q=1 Hall inverse yields alternating signs instead of literal object counts. Here the exact signed child defect must similarly be retained rather than interpreted as a nonnegative count of compatible sections.
- Hadamard's S126 Rule90/Rule150 two-clock glue preserves both named defects by Bezout. In this ramified bank they have distinct parity and can be read separately, but a scalar-fixed parent cannot always admit a balanced lift: the explicit defect counts the lost freedom.

## Scope

This is an all-depth asymptotic optimal spectral scale and constructive prime repair, not a sharp constant, nor a claim that orientation symmetry forces RH. The source's S110 discrepancy and ideal-module results are the only non-elementary inherited ingredients.

Finite audit: 76 exact modular orbit-size and distinct-antipodal-witness checks in p=5 (depths 1–3) and p=13 (depths 1–2), over t=0,...,k. Multiply (x,y)(u,v)=(xu+D yv,xv+yu) modulo p^k; breadth-first orbit of delta^d under g and h^(p^t); compare cardinality to L_d and check delta^d(1+D) outside both orbit shores when eligible. These are supplementary checks, not the proof.
