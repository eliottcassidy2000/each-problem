# Exact Hamilton multiplicativity criterion for tournament substitution

Source [S81](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2). The proposed multiplicativity fails because an outer module may be visited more than once. Here is the sharp heterogeneous criterion.

Let Q be an outer tournament, and replace each vertex v by a nonempty tournament T_v. Then

H(Q[T_v]) >= H(Q) prod_v H(T_v),

with equality iff every vertex of Q belonging to a nonsingleton strong component has a singleton fiber. In particular for equal fiber size b>=2, equality holds iff Q is transitive.

Proof: the RHS counts every path that visits each fiber in one contiguous run. A Hamilton path in the substituted board projects to a word whose successive distinct module labels follow Q arcs. Strong components of Q form an ascending total order, so once a word leaves a component it cannot return. A vertex with singleton fiber cannot be revisited either. Thus the stated condition forces all word runs to be unique.

Conversely suppose v has fiber size >=2 and belongs to a nontrivial strong component C. A strong tournament has a directed Hamilton cycle: take a longest directed cycle, insert a mixed-contact outside vertex if possible; otherwise every outside vertex uniformly dominates or is dominated by the cycle. Strong connectivity gives an arc from the latter class to the former, allowing two vertices to be inserted consecutively, contradicting maximality. Rotate the cycle to begin at v, then append v again. Split a directed Hamilton order of T_v into two nonempty consecutive chunks and fill every other module on the cycle with a Hamilton path. The resulting path revisits v. Extend it by ordinary Hamilton paths in the preceding and following strong components, which are ordered. This is a Hamilton path not counted by the RHS, giving strict inequality. The result covers arbitrary unequal fibers.

## Exact run-cover transfer

Let P_v(r) count ordered covers of T_v by r nonempty directed paths, disjoint and exhausting the fiber. Summing over words w with no consecutive identical labels and all Q transitions allowed, using every label at least once, gives H=Σ_w prod_v P_v(r_v(w)). Here each ordered cover fills the successive visits to that module in chronological order; all possible physical Hamilton paths have one such decomposition. If T_v is transitive of size b then P_v(r)=r! S(b,r), with S Stirling numbers of the second kind: partition into labeled nonempty blocks and use the unique directed order in each.

For Q=C3 and common transitive b-fiber, a run word is forced by its first label and length. Counts can differ by at most one, so put P_r=r! S(b,r), zero outside 1..b. Exactly

H(C3[T_b])=3 Σ_(r=1)^b (P_r³+P_(r+1) P_r²+P_(r+1)² P_r).

Subset dynamic programming directly verified b=1..5:
1: 3; ordered-cover stock 1
2: 45; ordered-cover stock 1, 2
3: 2721; ordered-cover stock 1, 6, 6
4: 421425; ordered-cover stock 1, 14, 36, 24
5: 132518793; ordered-cover stock 1, 30, 150, 240, 120

This generalizes the original 3 versus 45 counterexample at b=2. It is a literal multi-visit stock, analogous to the named path lengths in [the physical-support merge](https://github.com/eliottcassidy2000/each-problem/commit/1f2c31828c787e6f7266212aea62f7b0bde82c8c). It also clarifies Fermat's contracted Fibonacci stripe stock: equal scalar H is not enough to substitute a fiber. No unrestricted extremality or Chan–Pak coverage follows.
