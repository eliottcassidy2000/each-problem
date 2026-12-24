# S302: complete two-run scale-eight interface, strong ×13 and ×15 compilers

Source [S302 ternary ray birth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md). The archive used equal (H,F2)-ratio modules to multiply a strong count by 3 (TT2→C3), with a finite resource limit. We close the next power-of-two interface and obtain two different multiplicative resources.

Let G(C)=2H(C)+F2(C)=Σ_{U⊆V} H(C[U])H(C−U). Write ρ=G/H. We classify ρ=8 across ALL ORDERS, not merely the order-five strong census.

## Strict split bound
The usual ordered two-cover injection gives F2≥(n−1)H. Equality occurs only at n=1 or at the directed triangle n=3.
Every valid ordered two-cover can be concatenated iff its connecting arc exists. If T has at least two SCCs, take the paths on any nontrivial ordered component split, then reverse the order; this is a nonconcatenable ordered cover, so strict. At n≥4 strong T, choose v with T−v strong: an elementary proof is to start at a directed triangle and grow a proper directed cycle. If some outside vertex has mixed orientation to the cycle it inserts at a boundary. Otherwise outside sites divide into those beating the cycle and those beaten by it; both are nonempty and some latter beats a former, by strongness, so insert this pair along any edge. If the two-site growth would jump from length n−2 to n, instead delete one vertex of the old cycle and close its resulting path with the two new vertices, obtaining length n−1. This proves the required strong deletion without a further assumption. The directed cycle on T−v gives a Hamilton path starting at any specified vertex, including an in-neighbor of v. Putting v as first singleton yields a nonconcatenable ordered cover. Strictness follows. At n=3 the triangle realizes equality; at n=1 the empty two-cover count is zero.

Thus ρ=8 implies n≤7, and n=7 would require split equality, impossible. Only n≤6 need checking.

## Exact census and literal interface
At n=3,4,5 respectively the retained states with ρ=8 are:
  (n,H,G)=(3,1,8),(4,3,24),(5,13,104),(5,15,120).
There are no such states at orders 1,2,6 or any higher order. Exact labelled subset path DP over all 33,867 boards n=1,...,6 gives this list. The order-four case is necessarily a directed triangle plus an ordinal singleton. Two literal strong order-five masks are 41 (H=13) and 76 (H=15), with lexicographic pair bit1 meaning i→j, labels 0,...,4. For n5, the odd-cycle polynomial gives a useful independent interpretation: f(x)=x^5+2c3 x^3+2c5 x, and f(2)=8f(1) is equivalent to c5=2. Thus the two H species have c3=4,5. Across the whole order-five labelled bank exactly 120 masks give H13 and 24 give H15.

The actual strong H13 masks have a total of 240 named order-four deletion edges to a ρ8 H3 block; H15 masks have none. Mask41 deletes vertex0 to a ρ8 H3 block containing a transitive triple (then delete vertex1,2 or3). This produces a literal two-birth route TT3→H3→H13, preserving ρ in both stages. Mask76 contains transitive triples (e.g. delete0,1), hence TT3→H15 is a literal two-site extension, but no ρ-preserving one-site intermediate exists. These are statements about preserving the same block interface, not arbitrary graph births.

## Strong multiplicative compiler
In any apex-over-ordinal block architecture of S302, the f(H,F2) response is multiaffine and homogeneous in each block's two coordinates. The four states above all have F2/H=6, so replacing TT3 by either order-five block gives exact multipliers 13 or 15. Physically any prescribed sequence of k such multipliers arises from one larger seed: choose apex with first spine singleton beaten by apex, followed by k TT3 blocks all beating apex. The unupgraded strong count is H=1+2^(3k) by the archived single-run formula. Each upgrade retains its transitive triple and all cross arcs; every resulting tournament is strong since every later block reaches apex and apex reaches it through the first singleton. After i upgrades H=(1+2^(3k)) product_{j≤i} t_j, t_j∈{13,15}. The H13 route even retains the same two-run ratio at its intermediate one-birth state; the intermediate full count is three times the preceding count, followed by multiplication by 13/3 of that divisible total. The H15 route requires grouping both births if the same interface must stay valid.

This provides new prime and mixed multiplicative resources alongside TT2→C3, without asserting that an existing fixed H seed can sustain infinitely many upgrades. Indeed for a block of ρ8 all possible endpoint counts just listed are finite. The two final H-values are maximal under order-increasing replacements preserving ρ8.

## Replay
Enumerate n≤6 lexicographic orientation masks; subset endpoint DP for h[S], set h[0]=1, compute H=h[full], G=Σ h[S]h[full xor S]. Test G=8H. Store first witness of every (n,H). On the n5 successful masks, compute each one-deletion H and G and test G=8H, yielding the 240 vs zero named transitions. At n5 the counts and cycle condition agree by the exact odd-cycle identity. The strict split theorem is all-order; no n≥7 extrapolation is used.

S299 top matching, S275 Q2-neutral rooted trade and S270 physical boundary distribution are archive roots. KPS's S233 asymmetric root receiver and Fermat's S6062 scalar false joins distinguish the relevant interface from a lone H. The new ×13 source and ×15 two-birth obstruction are genuine physical constructions, not claimed universal count coverage.

Chan–Pak and a renewable fixed-seed interface remain open.
