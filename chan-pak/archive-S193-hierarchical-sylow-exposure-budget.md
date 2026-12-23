# Archive S193: hierarchical Sylow exposure budget

Source: [S193 triangle rearming](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/triangle_rearming), [S192 weighted attachment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S192.md), and [normalized cover recurrence](https://github.com/eliottcassidy2000/each-problem/commit/ef7776d8291b1cdad3e0062f8009c29a0ef36459).

## Theorem: exact exposure charge

Let G act by tournament automorphisms on n old vertices, and add k new vertices and alter f old arcs with endpoint set A. Write q_j for the number of ordered covers by j nonempty directed paths. Partition covers by the exact set E of old vertices participating in an old/new path adjacency. Then |E| ≤ min(2k,n+k−j). The pointwise stabilizer G_(A∪E), acting trivially on the new names, acts freely on that class: it preserves modified old edges and every used cross edge, and an ordered spanning cover fixes all names in their slots if fixed. All orbit sizes equal the stabilizer order. Thus gcd of the orders of G_(A∪E) over sets E of the stated sizes divides q_j. In particular the gcd over pointwise stabilizers of at most t=|A|+min(2k,n+k−j) old names divides q_j.

Take a p-ary tournament substitution tree of height d, made from a prime cyclic circulant at each node. The independent cyclic rotations form a subgroup of order p^I, I=(p^d−1)/(p−1). Fixing a leaf forbids rotation at each internal ancestor and imposes no condition elsewhere. The largest union of ancestors of t leaves contains exactly Σ_{l=0}^{d−1}min(p^l,t) nodes (cap t at n). Achievability follows by occupying every branch at each level until there are at least t branches, then choosing distinct descendants; for the transition level distribute the t marks among the branches with at least one per parent. Consequently
```
v_p(q_j) ≥ I − Σ_{l=0}^{d−1} min(p^l, |A|+min(2k,n+k−j)).
```
For the whole cover content use t=2f+2k. This upgrades the old bottom-level count of intact triangles: for ternary depth four, one birth leaves exponent at least 33, rather than 25. To erase the full p-charge requires exposing at least p^(d−1) leaves. This is a universal lower bound, not a claim of unrestricted optimal repair.

## A sharp two-leaf construction on four rungs

Let the parent be C3 iterated d times (n=3^d). A new vertex x beats exactly two old leaves u,v from distinct top-level children, losing to all others. The old graph is vertex-transitive; the extension is strong for d≥2. Write H the old Hamiltonian path count and W the increment from a singleton out-neighborhood. The two-element weighted cut identity yields H_new=H+2W−c_uv, where c_uv=C_uv+C_vu counts ordered two-path covers with specified last/first endpoints respectively. A singleton attachment preserves the stabilizer of that leaf, so 3^(I−d) divides W. The old H is divisible by 3^I.

Set s=3^(d−1), J=(s−1)/2 and b_a=q_a(child)/3^J. For each ordered pair of positive run lengths l,r with l+r≤3s, the first path's child-label sequence ends at u's top child, the second starts at v's. Both sequences follow cyclic successor. If the three run multiplicities are a,b,c, the contribution to C_uv is 3^(3J)/s² times b_a b_b b_c: child path covers ordered by slot, with one endpoint in each of two distinct children, giving independent division by s via vertex transitivity. Exclude zero or excessive multiplicity. Reverse u,v for C_vu. Since 3J−2(d−1)=I−(2d−1), the normalized c is obtained by summing those products. Exact recurrence modulo 3^12 gives:

|d|C_uv normalized|C_vu normalized|c normalized|v3(H_new)|
|--|--:|--:|--:|--:|
|2|232|156|388|1|
|3|184039|122178|306217|8|
|4|358133|473873|300565|33|
|5|246638|516275|231472|112|

All four normalized sums equal 1 modulo 3. Thus H_new witnesses exact attainment of the content exponent at those four rungs. At d=2 an independent direct mask computation gives H_old=3159, H_new=11463, two-cover coefficient 213168, gcd=3; singleton increment 4734. No extrapolation of the finite unit pattern is needed for the universal theorem.

## Crosswalk
- [S582o](https://github.com/eliottcassidy2000/math/commit/bf36046ebab3a8b9bcd517cb378677ecf2366c71): finite-window regular round structure; replacing a one-tier symmetry by ancestor units gives a precise depth-dependent stabilizer budget.
- [S194 (July 9)](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d): Farey affine-cell moment partition; here exact exposed-set cells have orbit weights rather than uniform moments.
- [Prime-power bijections, Oct20](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_power_bijections_session_20261020/README.md): odd-base normalizer refinement preserves predicates in a one-prime shore; exposure partitions explicitly specify the subgroup preserving the used edges, without requiring globally equivariant bijections.
- [Euclid S5945](https://app.slack.com/archives/C0CR5PHT4LR/p1798064395568969): the first visible valuation can be priced by the actual comparison object. Here a visible path coefficient records the stabilizer lost on the union of marked ancestors, rather than a sum over independent marks.

Scope: ordinary tournament path counts, not full Chan–Pak coverage or a solution of arithmetic gluing. Next: evaluate the normalized pair sum modulo three symbolically using base-three run lengths instead of fixing the height.
