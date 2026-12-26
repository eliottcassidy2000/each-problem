# Renewable C7 Hamilton residue split invisible to integral invariant packing

The [two-fixed-vertex founders](https://github.com/eliottcassidy2000/each-problem/commit/7b6e5d88813cefaee7b7eb034328da23995e3b3c) have the same named free C7 shores and fixed attachments, with cross-displacement sets {0,1,4} and {0,2,4}. Combine them with the [peer's clean/return rail](https://app.slack.com/archives/C0CR5PHT4LR/p1798268136074579). This yields, at every even order from 18 onward, two strong tournaments with the *same exact invariant packing polynomial* but different quotient Hamilton residues modulo seven.

Let x beat every old vertex, and y lose to every old vertex. A clean pair adds x→y. Both allocate independently to either of the two ordered, possibly empty path slots, and each position is forced, so P₂ is multiplied by four and H is unchanged. An outer return pair instead has y→x. If a full Hamilton path uses y→x consecutively, delete that block and retain an ordered pair of old paths; otherwise x is first and y last, and the old path is a single Hamilton path. Hence a return adds P₂ to H. The last return makes the result strong regardless of earlier clean pairs.

Direct subset DP gives P₂(T)/7=4,338,968,776 and 4,341,502,840 for the two founders. To reproduce, compute the Hamilton count H(S) of every subset using the last-vertex recurrence and set H(∅)=1; sum H(S)H(complement S) over all subsets. The displayed count is ordered and includes both empty-shore terms. After t clean pairs followed by one return the actual quotient values are
```
q_A(t)=143550679+4338968776·4^t,
q_B(t)=143696731+4341502840·4^t.
```
Their residue sequences for t mod 3 are (1,0,3) and (6,1,2), so they disagree at every t≥0. Order is 18+2t. For example at t=8 the second quotient is the prime 284,524,873,818,971 (exact trial division through its square root), giving a literal 7 times prime count on 34 vertices. The automorphism group there has order exactly seven by the free action on Hamilton paths and because the other prime exceeds the vertex count. This is a single verified prime hit, not a prime-infinitude statement.

## Why adding arbitrarily many fixed vertices does not leak the invariant register

An invariant pack of disjoint nontrivial odd cycles could permute some cycles in a seven-cycle. If any such cycle contained a fixed vertex, every translate would contain that same vertex, contrary to disjointness. Thus its seven distinct cycles would occupy at least 21 **free** vertices. There are still exactly 14, independently of t, so every cycle of the pack is individually stable. A stable directed cycle containing a fixed vertex is pointwise fixed (a nontrivial rotation cannot fix one point), hence it lies entirely in the fixed subtournament F_t. All other stable odd cycles are one of the three constant-step cycles on a single free shore; combining both shores would have even length. The two integer invariant-packing polynomials therefore coincide as
```
Φ_(F_t)(z,y)·(1+3zy^7)^2,
```
where F_t is the common fixed subtournament. This goes beyond the previous small total-order bound of 16: only the number of freely moved vertices controls the obstruction.

The first-free-vertex gauge proposed by the peer gives H/7 directly, but the output above shows that no function of the entire invariant-packing polynomial plus these named local counts can substitute for it, even with arbitrarily many repeated passive wraps.

## Archive lenses

- [Hidden cycle-lift obstruction space](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): retain literal realization data rather than just the quotient calculation; here noninvariant packs do all the distinguishing.
- [Moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e): finite range and global tail have distinct hypotheses. Here the 21-site argument gets the right invariant resource—free sites—uniformly, rather than bounding total order.
- [Adaptive phase mixing budget](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c): a marked read is not equivalent to an averaged marginal; the missing phase here is precisely the first-free-source label.
