# Backward path forests control Hamilton growth under gap expansion

Fix k named vertices in order, with arbitrary tournament arcs among them. In each internal gap i insert floor(t a_i) ordinary vertices, with a_i>0 fixed. All arcs involving any ordinary vertex go forward in the full underlying order. Let H(t) count directed Hamilton paths. This is a leading-term counterpart to the [signed finite decoder](https://github.com/eliottcassidy2000/each-problem/commit/468a7d0fe795e93f36b1158c1cff5609bc90f800).

For any set F of backward arcs among the named vertices with indegree and outdegree <=1, let d_i(F) count the arcs crossing cut i. All such F are directed path forests, since backward arcs strictly decrease the order. The exact rate is
```
lim (log H(t))/t = max_F Σ_i a_i log(1+d_i(F)).
```
Let M be the maximizing forests and b(F) the number of orders of the named vertices whose consecutive downward arcs are exactly F and are present. For some c>0 independent of t,
```
H(t) = (1+O(exp(-ct))) Σ_{F in M} b(F) Π_i (1+d_i(F))^(floor(t a_i)).
```

Proof. Fix a named order and adjoin an artificial first vertex to the left of all vertices and an artificial last one to the right. If any named descent is an absent arc, the order contributes zero. Otherwise, descending gaps must be empty of ordinary vertices. Across any named cut the signed crossing count is one, because the padded path starts on its left and ends on its right. So exactly 1+d_i upward gaps can host each ordinary vertex in gap i. An independent assignment to these upward gaps determines a unique full ordering: sort the vertices within each gap. The only forbidden choices leave empty some upward gap whose direct named arc is absent. Such a gap spans at least one internal block of positive width. Under uniform independent choices, the probability that none of its floor(t a_i) vertices go into it is at most (1-1/(k+1))^(floor(t a_i)). A union bound over the finitely many gaps gives a uniform exponentially small relative loss; the leading and trailing sentinel gaps have no nonemptiness constraint. Thus each permissible order contributes the predicted product with this relative error.

Every backward path forest occurs: regard each descending chain or singleton as a run, sort the runs by their last (smallest) vertex, and concatenate. Each gap between runs rises, so the exact downward arcs are the selected ones. All such rises can take ordinary vertices for large t because every internal block has positive width. The finite set of profiles not maximizing the rate is separated by a positive rate gap when nonempty, so their contribution is exponentially small relative to the maximizing sum. Keeping the actual floors avoids claiming a t-independent prefactor in the presence of rounding.

This is not a formula for the unrestricted Hamilton spectrum or for zero-width gaps. The maximization is over backward-edge matchings in a split in/out graph, but the objective depends jointly on the named interval loads, not a sum of independent edge weights.
