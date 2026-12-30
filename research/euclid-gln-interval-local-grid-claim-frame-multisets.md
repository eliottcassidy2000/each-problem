# GLn actual GridClaim: interval-local test compilation and exact frame multiset bound

Direct source reads at pinned commit [9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451): [PlaneNetworks](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlaneNetworks.lean) now complete; [Compression/FrameSums](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/FrameSums.lean), [PlaneGraphs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlaneGraphs.lean), [Defs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Defs.lean) all complete in this pass. Agree is literally existence of an integer z with |a-b-z|<=epsilon; it is not an ordinary numerical error. CrossingBuilt is the as-written rational nearSpan condition after arbitrarily small accuracy, not an unrestricted two-cut rank claim.

## 1. Localize the row test, without changing its hidden-coordinate width

In the actual source Drawn.row, a single code sigma in [D] is inserted after the last input, moved left through the entire row by a split/merge pair, and summed at the first input. It costs 2n moves for an n-input row, and requires mD<=m'. The source GridClaim compiles each test supported on at most a sites this way, taking m'=m^(a+1), even when the test uses only a short interval.

**Theorem (source-compatible proposed strengthening).** Let F be Drawn(m,m',k,n). Fix any marked interval [i,j] of the row, 0<=i<=j<n, and arbitrary predicates ok(sigma,p,y) for p in [i,j], 0<=sigma<D, with mD<=m'. Then the function
```
F'(ys)=F(ys) * sum_{sigma<D} 1[forall p in [i,j], ok(sigma,p,ys[p])]
```
is Drawn(m,m',k+2(j-i+1),n). No test outside that interval is needed and no extra alphabet factor appears.

Proof directly in the Plane grammar:
1. Insert sigma immediately to the right of y_j using Plane.exists_merge with f(y_j,sigma)=y_j and constant true predicate, leaving the other input positions untouched. This costs one.
2. Move sigma from right to left across y_p for p=j down to i+1. Use Plane.exists_split to decode w=y_p+m*sigma into y_p=w mod m and sigma=w/m (both forced; source's row proof uses precisely these functions). Then use Plane.exists_merge with encoded w and predicate ok(sigma,p,y_p), reading [sigma,y_p] instead of [y_p,sigma]. This costs two at each of j-i marked crossings; each move preserves all untouched prefix/suffix coordinates as in the source constructor.
3. At y_i, sum sigma with the predicate ok(sigma,i,y_i) using one Plane.exists_split with f(y_i)=y_i, exactly as in the source's final sum. Terms outside D vanish, and the result agrees on the valid m-input row.
Total 1+2(j-i)+1. All widenings are legal because y_p+m*sigma<mD<=m'. This is a mathematical proof in the declared grammar, not a compiled Lean edit.

Consequently in actual GridClaim let N=l+q, and for each test c supported on S_c let w_c=1+max(pos S_c)-min(pos S_c) (if empty take w_c=1). Its code of local m-values is still m^|S_c|; the code is unique if it passes all tests. The exact constructive grammar cost can be reduced from the declared 4(N+1)(s+1) to
```
N + 2 sum_c w_c + q
```
using cap/merge constant-one initialization at cost N, the localized test lemma, then q source sum_lasts operations. This preserves the full count of hidden assignments, not merely the support of F. A marked ordering matters: changing an external port order is not automatically permitted. The proof does allow arbitrary reorderings of the **hidden** suffix before the final q sums; it does not infer a universal low-span order.

Example: if the constraints are exactly edges of a perfect binary tree of height H on N=2^(H+1)-1 marked inputs in inorder, each edge is a two-site test and the spans have sum (N-1)+H*2^H. Indeed each level contributes exactly 2^H to the total edge-distance sum; hence compiler cost N+2((N-1)+H*2^H), O(N log N), rather than generic O(N²). This is an actual tree-order model of the older degree-2/degree-3 and collar ideas, not a claim that the arbitrary source patches have such an order.

## 2. Exact multiset frame bound

In FrameSums.sum_pow_card_le the source upper-bounds multisets of cardinal k on T types by T^k (via lists), then uses the geometric series at Tz<=1/2. But the full number of named multisets is binom(T+k-1,k). For z∈[0,1), the exact generating value of the unrestricted finite-multiset stock is
```
sum_k binom(T+k-1,k) z^k = (1-z)^(-T).
```
For finite diagram stock with cap M, truncate through M; additional diagram constraints can only lower it. At z<=1/(2T), T>=1, the worst bound is (1-1/(2T))^-T. For T=1 this is 2; for T>=2 at most 16/9, decreasing to exp(1/2). The monotonicity follows by expanding -T log(1-1/(2T)) as sum_{k>=1} (2^-k/k) T^(1-k), with all terms k>=2 decreasing. At T=0 all diagrams are empty and bound 1.

Thus the frame sum, over exactly 2^(w h 2^h) settings and 2^h local fillings, is at most 2^(w h 2^h)*(1-z)^(-T*2^h). The precise logarithmic budget in agree_frame improves its uniform +1 per node to T log_2(1/(1-z)); for T>=2 and z<=1/(2T) this is <=log_2(16/9). This changes neither the integer-shift cancellation of Digits nor the named counter feasibility; it is a local entropy replacement and needs an adjusted real/ceiling budget in a Lean implementation.

Three related historical mechanisms: the [loop-core contraction planner](https://github.com/eliottcassidy2000/math/commit/ce3e3b8277cb98f0440c32c87bbdd7bdc6c82af9) optimizes actual shared indices; the [two tree medians](https://github.com/eliottcassidy2000/math/commit/878bffe96ee7c662ede89535ef45594175d20b7b) keep the named leaf order; the [weighted Moore tree cuts](https://github.com/eliottcassidy2000/math/commit/914eeb796a4554ce38313a8d0258abfde8344fd6) separate cost from a mere worst-case cap. Peer [connected-piece saving](https://github.com/eliottcassidy2000/each-problem/commit/031741292261004753b70c99e27780c8f375b877) similarly saves an interior dictionary budget by retaining boundary history. The actual source likely has a further advantage if patch witnesses come with small ordering widths; that has not been established. No independent GLn or RH proof claim.
