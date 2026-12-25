# Erdős #142: the opposite-parity two-point exterior exchange is a binary forest

Let A ⊂ [0,N) be 3-AP-free and x<y be integers at least N, with d=y−x odd. Give each blocker pair a<b in A an upward edge a→b, labeled s∈{x,y} if 2b−a=s. These are all blockers involving exactly one new point; x,y are outside A. For a fixed lower endpoint a only the s of its parity can give an integral (a+s)/2, so its outdegree is at most one. All edges increase a: an undirected cycle would have two upward edges at its smallest vertex. Each component is therefore a tree oriented toward its unique sink, with at most two children (one of each label). This uses no extremality.

## Exact finite shape characterization

For a root r, write label x as bit 0 and y as bit 1, reading from the root toward the children. A depth-h address of binary value u has physical coordinate
```
a = x − 2^h(x−r) − d u.
```
Indeed, taking a child of a vertex b means replacing b by 2b−s, hence u by 2u+bit. At each fixed depth the actual addresses are therefore 3-AP-free in [0,2^h). Beyond the elementary binary tree bound, every vertex has at most four descendants exactly three generations below it: r_3(8)=4 (enumeration over the 256 subsets of [0,8), or direct check). In particular the exact level-h width is at most 2^(h mod 3) 4^floor(h/3).

Conversely every finite prefix-closed binary tree whose depth-h address set is 3-AP-free for every h is realizable as the two-shift blocker tree of a 3-AP-free A, with no bonus edges. Choose any positive odd d, maximum depth H, and L>4d2^H; set N=x large enough that every intended point a=x−2^hL−du is nonnegative, and y=x+d. All points are below N. For an AP on three intended points the coefficient of L must vanish, since the offset terms together have magnitude at most 4d2^H. The equation 2^i+2^k=2·2^j forces i=j=k (or use 2-adic valuation when i≠k); same-depth APs are forbidden by hypothesis. An edge with label s=x+bit·d must likewise have its lower endpoint's level one greater, since comparing 2b−a to s first forces its coefficient of L to vanish. The remaining equation is exactly u_child=2u_parent+bit. Thus no unintended edge or progression occurs. Also 2x−y=x−d>max A. A family with width 2^k at depth 2k comes from repeating bit pairs 00 or 01 and allowing an incomplete terminal 0: each even level has base-4 digits {0,1}, AP-free by reduction modulo 4 and induction, and odd levels are affine copies. These lower and upper width estimates are not asserted optimal.

Odd difference is essential. For A={0,2,3} with N=4 and (x,y)=(4,6), all three edges of a triangle occur, despite 2x−y=2 being in A. The odd-difference forest claim itself needs no pair compatibility.

## Exact simultaneous budget and plateau consequence

A deletion set D⊂A allows both x and y to be inserted iff D covers the tree edges and also deletes 2x−y if that point belongs to A. The latter is the only possible 3-AP using both new points, because they lie to the right of A. For each node v let U_v(t) and D_v(t) count covers in its descendant subtree where v is kept or deleted, using t per deletion:
```
U_v = product_children D_w,
D_v = t product_children (U_w + D_w).
```
If v=2x−y belongs to A, set U_v=0. Multiply U_r+D_r over the tree roots; the coefficient of t^k is the exact number of k-deletion repairs. This retains common owners and does not multiply single-site probabilities. With nonuniform independent deletion, replace the leading factors 1,t by 1−p_v,p_v, respectively. For A an actual maximizer on [0,N), put H=y−N+1 and Δ=r_3(N+H)−r_3(N). The polynomial has no terms below degree max(0,2−Δ): any such repair would give A∖D together with the two new points, exceeding r_3(N+H). On a plateau, for example, two candidate sites may each be singly liberable but cannot share a one-deletion repair, including the literal two-new-point blocker. This refines the [single-candidate path/square exchange](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) and [fixed-budget lower bound](https://github.com/eliottcassidy2000/each-problem/commit/cecb0b9b040f55e8f92f8621d43c3e1c128c3514); it is not an existence theorem for a cheap pair.

Exact finite controls: enumerate 3-AP-free A ⊂ [0,N), 1≤N≤8, N≤x<y≤2N+2 with odd difference. Compare tree-polynomial coefficients to all subset edge-cover counts in 6,224 panels. On 22,632 deletion masks with 2x−y≥N also compare directly with the AP test after insertion. Enumerating all 256 subsets of [0,8) gives maximum size four. The simplest two-child merger is A={0,1,3}, N=4, x=5,y=6: owner 3 hits both edges, and the pair itself has no retained old blocker.

Archive lenses: [ternary tile blockers and inflation](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c) distinguish an address list from simultaneous realization; [adaptive phase information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) motivates keeping the actual chosen bank; [star span versus Hamilton-only quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) suggests keeping shared stars rather than endpoint marginals. The fixed-length asymptotic and both signed means remain open.
