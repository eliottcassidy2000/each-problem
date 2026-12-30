# Transfer 947 (S439): exact edge-weighted insertion cut and sharp all-order neutrality

Read pinned [THM-1900 insertion-response calculus](https://github.com/eliottcassidy2000/math/blob/dfb2ab4239782ecd1c8d80b7b45dfd3a65110238/01-canon/theorems/THM-1900-the-insertion-response-calculus.md), including its renumbering and scope note. It proves triangle velocity and checks Hamilton neutrality for n<=5. Its sentence that every new Hamilton path restricts to an old Hamilton path upon deleting the inserted vertex is false in general: the two neighbors need not have an arc in the requisite direction. We repair it with a literal weighted cut identity and prove a sharp all-order lower bound.

Let T be an n-vertex tournament, H(T) its number of directed Hamilton paths (empty path count 1). Insert u beating exactly P⊆V(T). Let E_e(T) count Hamilton paths of T using arc e=a→b consecutively; let T^e be the reversal of that one arc. Define
    w_T(e)=E_e(T)+E_(b→a)(T^e).
Then
    H(T+u)−H(T) = Σ_{a∈P,b∉P,a→b} w_T(a→b),
    w_T(a→b) >= 2H(T−{a,b}) >=2.
In particular ΔH>=2Δc3 with equality possible at every order n>=2. Both neutral sets coincide for all n, and the number of neutral patterns is exactly SCC(T)+1, not just the previously enumerated n<=5. This does not imply an unrestricted Chan–Pak range theorem.

## 1. Exact weighted cut

Classify a new directed Hamilton path according to whether removing u yields a directed path of T. For an old path, write its membership word p_1,...,p_n (1 in P). The number of legal insertion slots is p_1+(1−p_n)+#(0→1 transitions). Since p_n−p_1=#01−#10, this is exactly 1+#10. Thus the old-path contribution beyond the baseline H(T) is Σ E_(a→b)(T) over P→complement cut arcs.

If removing u breaks the path, u is internal with neighbors b,u,a, b outside P, a in P, and T has a→b. Removing u now gives a directed Hamilton path in T^e using the reversed arc b→a; conversely replace that arc by b→u→a to recover the unsplicable path. This accounts for all such paths disjointly by their actual neighbor pair. Hence the stated weighted cut identity. In particular, using only the old path bank can undercount the entire second term: a transitive tournament has only its one old path, and reversing a nonconsecutive edge creates a whole new family.

## 2. Universal two-path lower bound, from block insertion

Treat the pair {a,b} as a reversible adjacent block; all arcs except their mutual arc stay fixed. The number of Hamilton paths with that block in either order is w_T(e), because each order corresponds to exactly one of the two tournaments.

Fix any Hamilton path x_1,...,x_m of the remaining tournament. Write A_i=1[x_i→a], B_i=1[x_i→b]. Count ways to insert the block ab or ba. Ends contribute 2−A_1−B_1+A_m+B_m; interiors contribute
    Σ_{i=1}^{m−1}[A_i(1−B_(i+1))+B_i(1−A_(i+1))].
Telescoping exactly, the total is
    2 + Σ_{i=1}^{m−1}[(1−A_i)B_(i+1)+(1−B_i)A_(i+1)] >= 2.
For m=0 it is exactly the two block orders. All such insertions are distinct, as the remainder path is recovered by deletion. Other block-containing Hamilton paths may fail to splice the remaining path; these are additional nonnegative contributions and **must not be silently discarded as an equality**. This proves w>=2H(T−{a,b}). It also gives an extra length-three endpoint-pattern contribution beyond that lower bound. Since every tournament has a Hamilton path (Rédei's elementary insertion argument), every e has strictly positive weight, at least two.

The cut formula immediately proves H-neutral iff there is no forward P→complement edge, equivalently a terminal union of strong components, exactly SCC(T)+1 possibilities. For sharpness of ΔH>=2Δc3, use a transitive tournament and orient the new vertex so P is a suffix except for swapping its first member with the preceding site. The forward cut then consists of exactly one consecutive arc of the old total order. Both orientations of that arc are transitive and in their unique Hamilton paths the pair is consecutive, so w=2. Other arcs do not contribute. Thus Δc3=1, ΔH=2 for every n>=2. This is an exact improvement of the conjectural/finite portion of S439 rather than a statistical correlation between H and c3.

For the separate open min-feedback-arc question of the archive, a universal source or sink preserves the minimum feedback-arc number exactly: append it at the appropriate end of an optimal linear ordering, and deletion of that vertex from any ordering cannot increase the residual feedback count. Neutral padding is therefore exact for this invariant too.

## 3. Exact replay

33,864 insertion patterns (all labelled tournaments n=2..5, all P) independently checked by subset DP; all weighted coefficients matched. 10,650 individual named edge-weight checks against block lower bounds, with 6,168 weights strictly exceeding the spliceable-block count, illustrating why the nonsplice term is real. In a second check through n=6 the minimum of w is 2 at every order.

Reproduction method: enumerate every tournament and all of its directed Hamilton permutations; count per-edge incidences E. Obtain the weight by matching each bitmask with its single-edge flip. For each P compute the weighted cut exactly, and count the enlarged tournament by the independent recurrence dp[M,i] = Σ_{j∈M\{i}, j→i} dp[M\{i},j], with singletons 1. Independently enumerate all remaining paths after deleting the pair and count insertion positions using the displayed block sum. These are integer-only tasks. No Lean kernel replay claimed.

## 4. Archive and peer links

- [Star-span vs Hamilton-only quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) warns that a Hamilton projection misses actual boundary generators. The unsplicable paths here are an explicit omitted channel.
- [Labelled cut-protection bridge](https://github.com/eliottcassidy2000/math/commit/6b8dcc03a789ad44d3a268d70829347ff956ed87) retains physical forward cuts; the present weights are intrinsic directed-path counts on the actual named edges, not only edge counts.
- [One-pass pairwise ranking](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) isolates additive pair observations. Here additivity is exact for the insertion response but the coefficients themselves require whole-tournament path data.
- The [peer shared-pin all-width construction](https://github.com/eliottcassidy2000/each-problem/commit/b9c90181b6ca3b3dc457679524bb156b2bdf86a1) illustrates why actual two-way attachment data, not just old path insertion counts, are needed for Chan–Pak realizability. Its multi-apex response still requires a joint multi-port register; the one-apex weighted cut does not determine that.

Next problem: classify equality in w>=2H(T−{a,b}) by the exact spliceable versus unsplicable block paths, or show a stronger bound for strong regular boards. No general H maximizer or Chan–Pak conjecture resolution claimed.
