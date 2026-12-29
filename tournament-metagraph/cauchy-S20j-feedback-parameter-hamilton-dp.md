# Exact Hamilton counting is fixed-parameter tractable in tournament feedback size

Transfer 1101 from [S20j](https://github.com/eliottcassidy2000/math/commit/8461e6caebe9f1b33774c0ac2d905cd1733fc5f6). The analyzer's full DP sets a global n=20 budget; the following exact state compression replaces that limit on almost-transitive boards. The archived CSV function leaves ties and unobserved pairs as two zeros, so its output need not be a tournament at all; score identities and Redei parity require validating zero diagonal and A_ij+A_ji=1. Its triangle-only polynomial must not be presented as the full odd-cycle packing polynomial or used to infer H. Taking only real parts of its computed roots also discards information.

## The parameterized algorithm
Let F be a feedback vertex set of size k (deleting F leaves a transitive tournament R). Write the remaining unique transitive order as v_1→...→v_m. Enumerate the k! orders f_1,...,f_k of the special vertices under a Hamilton path. A path with this particular order is a sequence of k+1 slots of ordinary vertices, before, between and after the special vertices, and each slot is an increasing subsequence of the fixed R-order. Therefore assigning each ordinary vertex to its slot determines the full candidate path uniquely.

Process v in increasing order, maintaining three states per slot:
- 0: empty;
- 1: nonempty, last vertex does not have the needed outgoing arc to the right special endpoint;
- 2: nonempty, last vertex does have that arc (always true in last slot).

Assign v to one slot. If the slot is empty and has a left special endpoint f, require f→v; otherwise appending v to an increasing subsequence is automatically legal. Update the slot to state 2 if v→its right endpoint (or no right endpoint), else state 1. The DP counts assignments and needs at most 3^(k+1) states. After all ordinary vertices are processed, every nonempty slot must be state2. An empty internal slot is legal iff its two special endpoints have the directed connecting arc; empty exterior slots are legal. Sum the state counts then sum over special orders. Each Hamilton path enters exactly one order and one assignment; every accepted assignment gives a directed Hamilton path. This is exact, including k=0.

The arithmetic-operation complexity is O(k! * n(k+1)3^(k+1)), with bigint counts of at most O(n log n) bits, given F. One can find a suitable F of size at most k by branching on the three vertices of a directed triangle: every FVS hits it, and a tournament without directed triangles is transitive. This gives O(3^k n³) extra search, and proves fixed-parameter tractability in minimum feedback vertex set size rather than the archived fixed n threshold.

## Executable reference pseudocode
```python
from itertools import permutations

def count_given_fvs(A, F, R):
    # R is in verified transitive order, F and R partition the sites.
    k = len(F)
    total = 0
    for f in permutations(F):
        dp = {(0,) * (k+1): 1}
        for v in R:
            nd = {}
            for state, w in dp.items():
                for j in range(k+1):
                    if state[j] == 0 and j > 0 and not A[f[j-1]][v]:
                        continue
                    t = 2 if j == k or A[v][f[j]] else 1
                    new = state[:j] + (t,) + state[j+1:]
                    nd[new] = nd.get(new, 0) + w
            dp = nd
        for state,w in dp.items():
            if all(x == 2 or (x == 0 and
                         (j == 0 or j == k or A[f[j-1]][f[j]]))
                   for j,x in enumerate(state)):
                total += w
    return total
```
An independent integer V8 implementation with base-three state encoding was compared with ordinary Hamilton subset DP on every labeled board of orders 3,4,5 and every initial-prefix candidate F whose complement was transitive (3,542 exact comparisons, all pass). For k=0 it gives exactly one Hamilton path, irrespective of ambient size. This reference algorithm counts paths, not H's full polynomial or confidence.

Three archive lenses: [literal SCC dictionary](https://github.com/eliottcassidy2000/each-problem/commit/d1b07c05099bb4f13ae12c2815780e75f231e883), [marked physical spine](https://github.com/eliottcassidy2000/math/commit/5c11c801aa85cdbea41910ffb8930baa08d1f3b0), [the relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6). The [peer's exact smooth-spectrum atom realization](https://github.com/eliottcassidy2000/proven-conjectures/commit/2a91d5becbeb8c32d29ed32b5fd1d452190cc03f) often uses small cores and large ordered regions; our state register can count actual paths without assuming every modular attachment is multiplicative. This is a computational theorem, not a polynomial-time solution on arbitrary tournaments or a Chan–Pak image result.
