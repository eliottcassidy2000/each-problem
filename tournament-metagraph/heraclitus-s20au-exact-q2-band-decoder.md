# S20au: exact Q2 reconstruction and posterior decoder for the first cyclic omitted band

Chronological pass9/5413, index810/raw811. [S20au v2 codec and broadcast](https://github.com/eliottcassidy2000/math/commit/6a27631394d1c8de156086e8c6ab72cc196c13a2) explicitly says score-only Q1 passes but Q2 (scores + fixed long arcs) has a preservation bug at n≥10. Read actual code: it stores all arcs with j−i≥max(2,floor(n/3)), subtracts fixed wins, then tries the complete-graph greedy rule on an incomplete band. The broadcast calls the format binary, but the executable CLI actually uses json.dump; reported n−1 score values are not bit counts. The [S20at complete-graph exchange theorem](https://github.com/eliottcassidy2000/each-problem/commit/04e10e63019f58ac048dfca58198c5f4b02739be) does not apply to an arbitrary omitted graph. We give the exact smallest in-grammar failure, a direct two-state score decoder, its full posterior and a general bounded-band algorithm.

## 1. Locate the actual first error

Q2 frees path edges only at n≤8. The score vector on that path determines every omitted edge (forest). The specific v2 greedy rule (highest remaining residual wins, tie by smallest index; beat lower-score unassigned neighbors first) also works for every valid naturally ordered path. At any stage remaining graph is a union of path segments. If some vertex has residual score2, it has degree2 and must beat both neighbors, a forced step. Otherwise each nontrivial path component has precisely one zero-score sink (edge count = vertices−1) and all other scores1; its unique orientation points along the path towards the sink. Greedy chooses smallest-index residual1 among active vertices: in its segment it is either the left endpoint (forced one win) or the site immediately after a zero left endpoint (beats that zero site as guaranteed by sorting opponents). Therefore every chosen step preserves feasibility. This proves score preservation in the exact Q2 parametric range n≤8, not on arbitrary forests with arbitrary labeling.

At n=9 the omitted graph first becomes P_n². Label 0,...,8, use the short-edge list lexicographically by (i,j) with j−i≤2, bitmask62 (bit1 means forward). Set every long arc forward. The desired residual scores are (1,3,2,0,1,2,2,2,2); original full scores (7,8,6,3,3,3,2,2,2). V2 outputs residual (0,3,2,0,2,2,2,2,2), i.e. one wrong unit at0 and4, keeping the fixed arcs. Thus its first possible array-size failure is actually n9. Exhaustive residual orientations at width-two orders5 through10 had invalid-output counts 6,66,388,1939,9504,44279 out of 128,512,2048,8192,32768,131072 respectively. Orders5–8 in this last census are width-two test fixtures, not the archived quality schedule. All fixed long orientations cancel in score subtraction, so residual failure is independent of the chosen long arcs.

## 2. Direct exact score decoder (no original short orientation needed)

Use one-based indices for this derivation. After subtracting long-arc wins let s_i be desired short-arc scores. Write a_i=1 for i→i+1 and b_i=1 for i→i+2. Put b_0=b_(n−1)=0. The number of edges wholly within the first i sites of P_n² is
    e_i=max(0,i−1)+max(0,i−2).
Define t_i=Σ_(j≤i)s_j−e_i: it must be the number of rightward wins across cut i. The exact cut equation is
    a_i+b_(i−1)+b_i=t_i,    i=1,...,n−1.
All b_i are binary and a_i is then forced. Also check Σs=2n−3 (n≥2). Conversely if every cut equation holds, taking consecutive differences of prefix counts gives exactly the desired s_i, so there are no missing constraints.

Thus count and realize all completions by a TWO-STATE chain on b_prev,b_next. Its matrix at internal cut i is
    M_i(p,q)=1[ t_i−p−q∈{0,1} ].
Start and end at b=0. For t_i=0,1,2,3 the matrices are respectively E00, [[1,1],[1,0]], [[0,1],[1,1]], E11. Values outside 0..3 are impossible. Boundaries force b0=b_(n−1)=0. Backward suffix counts let us choose a nonzero successor deterministically (lexicographic first), or sample it with exact probability proportional to its suffix count, giving a uniform actual orientation of the score fiber. This fixes the codec rather than making a best-effort guess.

Further, each transition carries the literal triple (b_prev,b_next,a_i). Thus an additive weight on the omitted arcs (count each new b_i only once) can be optimized by replacing the sum/product counting recurrence with the max-plus recurrence on the same two states. Forward/backward exact counts also give each arc posterior by summing transition counts with its bit one and dividing by total fiber count. Hence the **S20as Hamming-Bayes decoder with mandatory scores AND fixed long arcs is exactly computable with O(n) small-state arithmetic operations in the first cyclic band**, including posterior weights themselves. Count integers can have O(n) bits, so this is not an O(n)-bit bound. This is different from arbitrary complete-graph posterior counting.

Minimal pseudocode for count and suffix reconstruction:
```python
def restore(s):
    n=len(s)
    if n<2 or sum(s)!=2*n-3: raise ValueError("infeasible")
    t=[]; P=0
    for i in range(1,n):
        P+=s[i-1]
        t.append(P-max(0,i-1)-max(0,i-2))
    # J[i][p]: ways from cut i+1, given b_i=p
    J=[[0,0] for _ in range(n)]
    J[n-1]=[1,0]
    for i in range(n-2,-1,-1):
        for p in (0,1):
            J[i][p]=sum(J[i+1][q] for q in (0,1) if t[i]-p-q in (0,1))
    if J[0][0]==0: raise ValueError("infeasible")
    a=[]; b=[]; p=0
    for i in range(n-1):
        q=next(q for q in (0,1) if t[i]-p-q in (0,1) and J[i+1][q])
        a.append(t[i]-p-q)
        if i<n-2: b.append(q)
        p=q
    return a,b,J[0][0]
```
For n=1 separately allow only score0. Reinsert stored long arcs and verify all output scores. Direct count check: grouped every orientation of P_n² through n10 into score fibers, compared count computed only from s by the cut transfer, all **53,805 distinct score fibers** correct. This independently validates the direct-from-header formula, rather than the earlier differences-from-original transfer.

## 3. General fixed band, and exact codec scope

If omitted range is k, process vertices in order. At each cut keep all values of crossing short edges already chosen (at most k(k+1)/2). At the next vertex the incoming older arcs determine the number of past wins; choose new outgoing edge bits to the at most k future neighbors with the required remaining number of wins. Shift the frontier, rejecting incompatible branches, and count/sample/reconstruct/optimize just as in width-two. This is at most O(n·2^(k(k+1)/2+k)) arithmetic work for fixed k. It is not polynomial in an increasing k, and the historical Q2 schedule k≈n/3 should use integral edge-to-winner flow for mere feasibility rather than enumeration. Q0 with all arcs remains trivially exact. On Q1, the complete-graph realization theorem applies. On Q2, count/quality depends on the actual omission graph; for arbitrary fixed long arcs, score feasibility is the standard unit supply/demand flow.

## 4. Three cross-archive connections

[Littlewood S329 Fourier/tomography](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/littlewood_archive_staircase_tomography_and_entropy_20261211.md) distinguishes a geometric row from literal outdegree; here actual prefix wins determine the two-state carry register. [Session56 forest count](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/session56_rmq_lca_connections_20261025/score-forest-counts/COROLLARIES.md) explains why the first omitted path is exact, the square has a genuine fiber. [S20ar renewal](https://github.com/eliottcassidy2000/each-problem/commit/6c7173037e08a6f4bed99af1a2b32ccc67eeef6a) counted alternative orientations given an original board; the new matrices depend solely on the received score header. Parmenides's [five-level actual Bayes cycle](https://github.com/eliottcassidy2000/each-problem/commit/881f2ae3e68a7d83d3543b79ccc2143827810b5e) motivates optimizing the full literal feasible space, not greedy local cycle improvements. This is an exact mathematical repair to the declared codec family, not an edit to the frozen math source.
