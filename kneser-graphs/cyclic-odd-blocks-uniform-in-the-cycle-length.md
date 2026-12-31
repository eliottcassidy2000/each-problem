# Odd alternating blocks remove the cycle-length restriction in the Kneser product

Write M=binom(n−1,k−1), B=binom(n−2,k−2), C=binom(n−3,k−3) (C=0 at k=2), D=binom(n−k−1,k−1)−1.
For k≥2, n>2k, assume

    2D ≥ 5B−2C,    M ≥ 4B−2C,    5 binom(n−4,k−2) ≥ 3B−2C.

Then **simultaneously for every odd m≥3**,

    α(C_m □ KG(n,k)) = mM − (m+3)B/2 + C.

No relation between m and n is required. For example n≥k²+2k suffices. Indeed D≥M−kB−1 by a union bound on hitting a fixed k-set inside n−1 points, and M/B=(n−1)/(k−1)≥k+3+2/(k−1). For k≥3 use B≥k−1; k=2 is immediate. Also binom(n−4,k−2)≥B−2C and B≥4C. Correction: this explicit range uses Hilton–Milner. Without that theorem, the elementary nonstar bound k²B suffices instead when M/B≥k²+3 (for instance n≥1+(k−1)(k²+3)): fix a row member S, and for each i in S fix a member avoiding i; any member hitting S at i must also hit that second member.

This sharpens the [guarded theorem](https://github.com/eliottcassidy2000/each-problem/commit/41e2655836ff6f57a0c3571539d022fc939f74b1). It bypasses the [counterexample to the stronger XOR bound](https://github.com/eliottcassidy2000/each-problem/commit/2ded57f589a253dc548776b84cc2520d502e2be2), not by improving the XOR bound but by counting separate paths.

## Reduction to proper centre words

Rows are intersecting k-families with no common member between neighbours. For row losses d_i=M−|F_i|, every adjacent sum is ≥B: two stars overlap in at least B, while a nonstar alone loses ≥D by [Hilton–Milner](https://www.renyi.hu/~pfrankl/FP_Hilton_Milner170818.pdf). For a nonstar the two incident sums are ≥D, paying the full extra 3B−2C above mB in twice the total loss. Equal adjacent centres give ≥M at one edge, also enough. So take a proper cyclic word of centres c_i; each row lies in the corresponding full star.

For each k-set S, mark exactly the positions c_i∈S. Its row deletions cover all e_S edges with two marked ends. A path of j edges needs ceil(j/2) deletions. Hence twice the loss is ≥Σ e_S=mB, **plus one for each path component with an odd number of edges**, and one for each completely marked odd cycle. Even the weaker excess e_S mod 2 always holds.

## Two cases

Keep the centre pairs traversed oddly. Their simple graph is Eulerian with odd edge count. If a triangle, the weaker excess is already 3(B−C)+C=3B−2C by counting sets containing precisely two or all three of its vertices.

Otherwise choose five distinct oddly traversed pairs. For each ab, break the occurrences of this unordered pair of consecutive letters into maximal cyclic blocks of edges. They cannot fill the cycle since m is odd. Some block has odd length. Its vertices alternate a,b; the centre just outside each end lies outside {a,b}, by properness and maximality. Every S containing a,b but neither outside centre therefore marks this exact path component. There are at least binom(n−4,k−2) such S. Components counted for distinct pairs cannot coincide since their edges have different labels. **The same S may pay repeatedly**, once per component. Thus the excess is at least 5 binom(n−4,k−2). The argument works even when every ground element is used as a centre.

## Equality construction

Use (a,b)^((m−1)/2),c and for each S retain a maximum independent subset of its eligible positions. For sets meeting the three centres in exactly ab, ac, bc the respective losses are (m−1)/2, 1, 1. All three costs (m+1)/2, at most one costs zero. This gives the displayed optimum. For even m the ordinary adjacent bound mB/2 on loss is attained with alternating a,b under the same guards.
