# Weak-B parity seam: two matching repairs and the connected permanent receiver

Chronological rotation 27/5413, opus:2026-10-31:S69. Source: [archived S69](https://github.com/eliottcassidy2000/math/blob/a3cac9ae22056e8c667ed1a8e74e9aa456e59520/05-knowledge/results/ninja_pairs_square_sum_number_system_20261031.md). Its sharp threshold 42, base-49 construction, terminal spectrum and pre-existing threshold42 theorem are credited, not new here. New: a two-matching exact relaxation, its connected weighted correction, and finite phase-cost measurements. No new all-order Hamilton path assertion.

## 1. The two endpoint debts

For a fixed Hamilton path P on [n], starting 1,3 and ending at 8 if even or 10 if odd, color the vertices by position parity (position zero is shore A). The new vertex z=n+1 is forced onto shore n mod 2 for a compatible path on [n+1]. Let M0 contain edges in positions (0,1),(2,3),..., M1 in positions (1,2),(3,4),... . These are matchings on the opposite-shore square-sum graph. M0 must retain 1–3; M1 leaves 1 unmatched. For the target larger path the set of unmatched vertices of M0 either is {10} (if n+1 odd) or empty; the M1 unmatched set either is {1} (if n+1 odd) or {1,8} (if n+1 even).

**Exact theorem.** In phase j, the minimum number of deleted old matching edges needed for the prescribed larger matching equals the smallest removal count along an alternating path from z to t_j, where t_0=10, t_1=8. Infinity means no matching. Exclude the locked edge 1–3 and its endpoints in phase 0 and exclude vertex 1 in phase 1. The two paths need not be disjoint from each other. For each matching separately the symmetric difference of any target and Mj consists of a distinguished path with endpoints z,t_j, and even alternating cycles. Removing the cycles can only increase overlap with Mj; conversely flipping the distinguished path yields exactly the desired matching. At each step from an even-distance state x, use a new edge x–y and, if y is old-matched, remove y–Mj(y) and advance to Mj(y). Stop at t_j following a deletion if it is old-matched, or after an addition otherwise. Other old-unmatched endpoints are forbidden. All intermediate states are on one bipartition shore, so a shortest simple state path cannot repeat an intermediate matched pair. This is an ordinary finite shortest-path problem with cost one per old deletion, zero for the final addition if present.

Sum the two minima L(P). This is the **exact relaxed minimum** without the requirement that the union of the resulting two matchings is connected. Any actual compatible longer Hamilton path has phase-deletion count D≥L(P). D counts an edge moved from M0 to M1 as deleted in its original phase, unlike uncolored edit distance.

## 2. Exact connected correction

On any subset U of the larger vertex set, keep the global parity shores and the two prescribed unmatched sets (intersected with U). Define Z(U;t) as the product of the two weighted permanents of the corresponding bipartite matching boards, zero when sizes mismatch and 1 for an empty board. Each allowed entry weighs t if it is an old edge of that phase and 1 otherwise. To enforce locked 1–3 in phase 0 set other entries incident to those two vertices to zero, and require them to be present together whenever either is present (otherwise set Z(U)=0). The matching union is a degree-2 multigraph except for endpoints 1 and the new final vertex, which have degree 1 whenever present. A doubled edge counts as a two-edge cycle. Every selected union uniquely partitions into connected components, each of which has the same local matching constraints. Consequently the rooted connected polynomial satisfies

    C(U;t) = Z(U;t) - sum_{V proper subset U, root in V} C(V;t) Z(U\V;t)

where the root is 1 for all recursive subsets containing 1. This follows by separating the unique component containing 1; no division, no spurious signs. In the complete U containing both endpoints, a connected union is exactly the path starting 1,3; its order is unique. Thus C counts all compatible larger paths, weighted by retained phased edges. The true minimum edit cost is n−1−deg_t C (infinity if C=0). This replaces a missing global condition by an exact connected correction to the two local permanents. It is exponential as written, not an efficient all-order solver.

## 3. Gate at 40/41, two different obstructions

Use the unique odd-order gate P41 recorded in S69 (also directly enumerated below). In one-based positions, 41 is at position 20, on the even shore. Removing it leaves shore sizes 21 and 19, whereas a 40-path requires 20 and 20. Thus P41 cannot be a compatible longer partner at 40 purely by cardinality. At 41, the new vertex 42 must be on the even-position shore, but its only opposite-shore neighbor is 7, which is not an endpoint of the demanded 42-path. Hence 42 has degree 1 in the parity-restricted graph and cannot occur internally. This proves the two gate failures without comparing any of the candidate partner paths, given the archived uniqueness of P41.

## 4. Finite exact test

Exhaustive DFS with prefix 1,3 and required endpoint, pruning if an unused vertex has fewer than two available neighbors (one for the final endpoint), enumerated orders 40 through 46. Counts: 11,1,139,136,946,1129,3864 respectively. This independently matches source S69. For each shorter P, color by positional parity and compute L(P) above; group longer paths by their restricted parity mask. Results:

| n | shorter with finite L | shorter with connected mate | actual pairs | min L among actual pairs | min D | pairs D=L |
|---|---:|---:|---:|---:|---:|---:|
| 40 | 0 | 0 | 0 | — | — | 0 |
| 41 | 0 | 0 | 0 | — | — | 0 |
| 42 | 41 | 10 | 20 | 2 | 9 | 0 |
| 43 | 73 | 4 | 13 | 5 | 6 | 1 |
| 44 | 373 | 45 | 221 | 3 | 6 | 0 |
| 45 | 383 | 3 | 3 | 6 | 15 | 0 |

Here minima are conditioned on actual pairs, not just relaxed masks. For the minimum D=9 witness at n=42:

    P = 1,3,22,27,37,12,24,40,9,16,33,31,18,7,42,39,25,11,38,26,10,6,30,19,17,32,4,5,20,29,35,14,2,34,15,21,28,36,13,23,41,8
    Q = 1,3,13,36,28,8,41,23,2,34,15,21,43,6,30,19,17,32,4,5,20,29,35,14,22,27,37,12,24,40,9,16,33,31,18,7,42,39,25,11,38,26,10

The phase-0 minimum repair is 43–6–10 (one deletion), and phase-1 is 43–21–28–8 (one deletion). Their union has three components of sizes 21,16,6, rather than a single 43-path. Thus the relaxed cost is 2 even on this physical source with a legal compatible destination; the exact global minimum over all matched sources at this order is 9. The actual Q above attains 9. The degree-1 gate, unlike this new debt, is already visible locally.

Replay pseudocode:
```
for n in 40..46:
  DFS([1,3], used={1,3}):
    reject if endpoint reached too early
    reject if unused y has fewer than (1 if y=end else 2)
      neighbors in remaining vertices union {last}
    extend by each unused square-sum neighbor
    record only full paths ending at end
for n in 40..45:
  group paths[n+1] by odd-position-set restricted to [n]
  for P in paths[n]:
    L = alternating_shortest(P,0,10) + alternating_shortest(P,1,8)
    for Q in matching group:
      D = sum over j=0,1 of |Mj(P) minus Mj(Q)|
      assert D >= L
```
There were 257 actual pairs in the four nonempty windows; the displayed counts and distance statistics are exact, not random.

## 5. Archive bridges

- [Ordered path-union Ferrers capacity](https://github.com/eliottcassidy2000/math/commit/05f9e577449c6edfe82773d490541bf46b55c931): exact interval cut capacity assumes arbitrary forward connectors. Here shortest alternating states provide genuinely available connectors rather than imaginary edges.
- [Signed matching visibility vs physical deletion](https://github.com/eliottcassidy2000/math/commit/d8c1d84ea33233871274efae60ec66bc92afba00): complementary-minor constraints distinguish formal rank from allowed edits. Here the two permanents determine local repair while the rooted-component subtraction detects exactly the disconnected residue.
- [Three-port receiver cycles with matching chords](https://github.com/eliottcassidy2000/math/commit/a8b702f78f65dff0b5eaa5ee4dc956b7427be3c2): disjoint chord endpoints admit independent phase repair; our two named phases can overlap physically, so the matching union must retain its component partition.
- Peer S162 (https://github.com/eliottcassidy2000/each-problem/commit/49179cf80767fed1e81e28a9efadd313044398c6) prices a module eraser by a permanent and its one-slack minors. Here the analogous permanent receiver is a product of two boards; connected extraction, not another scalar, closes the exact Hamilton path count.

The source's base-49 numeration remains a construction for existence, not a literal one-vertex local edit scheme. This matching gluing theorem explains why a positional parity register is useful but not sufficient to quantify the successor transformation. The connected correction is a finite combinatorial gluing model, not an absolute shtuka.
