# Transfer 457 — honest linear-in-size Hamilton counting for bounded feedback-set size

Source [Opus S49c](https://github.com/eliottcassidy2000/math/commit/73ef48638286e61cd4771edd1f97a9946befc708), the general-audience speedups writeup. Matrix traces count closed walks, not all simple long cycles, and the number of cycle packs can remain exponential. A small list of invariant types need not imply a small number of labelled Walsh monomials. Here is an explicit alternative parameterized algorithm with a proved complexity.

## The scan theorem
Suppose given F of k vertices such that T−F is transitive. Its unique topological order u_1,…,u_m can be obtained from the tournament scores in that induced board. For every permutation f_1,…,f_k of F, scan the transitive vertices in their topological order. Each Hamilton path using the chosen F order has exactly one decomposition

B_0 f_1 B_1 f_2 … f_k B_k,

where every B_j is a possibly empty increasing subsequence of the transitive order. The B_j partition the m remaining vertices. An assignment of every u_i to a block is valid iff each nonempty block has a legal entry from f_j (when present) and a legal exit to f_(j+1) (when present); an empty interior block requires f_j→f_(j+1). Interior edges within nonempty blocks are automatically correct.

For a fixed F permutation, store one ternary state per block: 0=empty, 1=nonempty but last site cannot exit, 2=nonempty and last site can exit. The first block has no entry condition and last block has no exit condition. On assigning the next u:
- if state 0 and the preceding f exists, require f→u;
- replace the block state by 2 if the following f is absent or u→f, otherwise 1;
- leave all other states unchanged.
Sum counts of all incoming transitions. At the end accept all states without a 1 and satisfying the empty interior block tests.

Each assignment and each F permutation corresponds to exactly one Hamilton path and vice versa; dynamic programming therefore gives the precise count. There are ≤3^(k+1) live states per permutation, ≤k+1 transitions per state and m scans. The number of arithmetic operations is O(k!(k+1)3^(k+1)n), with O(3^(k+1)) working counters, beyond the adjacency input and sorting. Integer bit size is at most O(n log n) (counts at most n!, including partial assignments bounded by (k+1)^n times permutations). The bound is linear in n for fixed k once the feedback set and order are supplied, and holds over arbitrary moduli too. Finding a minimum such set is a separate problem. For k=0 the transitive count is exactly 1.

The algorithm is an exact constructive compression by a physical separator, unlike assuming that a constant bank of unmarked cycle counts determines H. It can also compute the entire raw path polynomial: permit a scan vertex to be omitted, multiply a selected transition by z, and sum over all subsets of F and their permutations, multiplying each bank by z^#selected F. The complexity remains fixed-parameter polynomial in n (additional polynomial-coefficient operations and subset bank). This gives a localized path version of [Transfer 454](https://github.com/eliottcassidy2000/each-problem/commit/034bb80085cd37e765de999bb99f4714ff2ff077) without enumerating all simple cycles.

## Replay
On n=3,…,9, k=1,…,min(4,n−1), 50 random boards per pair with the complement forced transitive, the scan matched ordinary subset path DP in all 1,250 cases. Pseudocode:
```
for permutation p of F:
    dp = {all_zero_state: 1}
    for u in transitive_order:
        next = {}
        for s,w in dp:
            for j in 0..k:
                if s[j]==0 and j>0 and not arc(p[j-1],u): continue
                t = copy(s)
                t[j] = 2 if j==k or arc(u,p[j]) else 1
                next[t] += w
        dp = next
    for s,w in dp:
        if 1 not in s and all(empty interior blocks have legal f→f arc):
            answer += w
```

Three archive lenses: [LRC as pointed-metagraph walk](https://github.com/eliottcassidy2000/math/commit/c85c88e0e723e74da63dc0918d118c7f5fca0849) motivates a literal pointed state rather than an unmarked count; [covering rigidity / resonance shadow gaps](https://github.com/eliottcassidy2000/math/commit/a0419d22c1e0fe30e3d1b645ecdc5ad15b2c7b67) shows why a missing transition must be physically marked; [miss-count PGF zeros](https://github.com/eliottcassidy2000/math/commit/c94c0e38f82d1af44a234366395433076db854e2) suggests retaining the all-card polynomial rather than a single scalar. Peer [Neményi's translated endpoint DP](https://github.com/eliottcassidy2000/each-problem/commit/f20bc0e884ce647e0654e71bccb78128df6129f9) removes redundant endpoint coordinates; here a block's last-site name is replaced by exactly its relevant next-F predicate. Distinct structural hypotheses.
