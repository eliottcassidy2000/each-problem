# Joint endpoint-score/repair-cover enumerator, and exact score-balanced repair as a circulation

Source: [oracle S5](https://github.com/eliottcassidy2000/math/commit/4b6d36c5d830e32d5b86160f1d2abe2f901055e1) adds the high endpoint score bound. This extends [S4's two-mark recurrence](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) and the live [protected-mark interval-cover question](https://app.slack.com/archives/C0CR5PHT4LR/p1798691265637119).

## A. Exact named bank, minimum-cover multiplicity
Fix any set of allowed non-spine chords between original SCCs; protected vertices have no incident allowed chord. For a composition s=(s1,...,sr) of n into successive SCC sizes, each admissible chord has an interval [i,j-1] of SCC cuts, where its endpoints lie in components i<j. Denote by w_s(l,t) the number of named available chords having interval [l,t]. These weights depend only on the composition and the named bank, not the internals of the SCCs.

The minimum edit number D_s and number M_s of minimum named repairs are computed by this forward DAG:
```
initial state p=0, dist[0]=0, count[0]=1; all other dist infinite
for p in 0,...,r-2:
  for l<=p+1 and t>p with w_s(l,t)>0:
    d=dist[p]+1
    relax dist[t] with d
    if shorter: count[t]=count[p]*w_s(l,t)
    if equal finite: add count[p]*w_s(l,t)
return D_s=dist[r-1], M_s=count[r-1]
```
For r=1 put D=0,M=1. Unreachable final state has D=infinity,M=0. Ordered by strictly increasing right ends, any minimum interval cover is a unique DAG path: if the next interval left a gap before its left end, some later interval would have to bridge that gap with a greater right end and would contain the earlier interval, contradicting minimality. Conversely every path covers all cuts; an optimum path cannot contain redundant intervals. Thus counts are exact, including named parallel intervals.

Let S_m(x), S_m(x,y) be the strong marked enumerators from S4. The full joint polynomial by endpoint outdegree d, top indegree e, minimum cost, AND number of minimum repairs is
```
S_n(x,y) u
+ sum_{s composition of n, r>=2}
  S_{s1}(x) S_{sr}(y) product_{1<i<r} S_{si}(1)
  * z^(D_s) u^(M_s).
```
The strong term counts the unique empty repair; for infeasible cases use a separate formal symbol instead of z^infinity. This is a finite exact composition law; any additional restriction on the named bank is carried through w_s. If only endpoint incident edits are forbidden and d,e>0, D_s=1 and M_s=(s1-1)(sr-1)-[r=2], as [Hadamard's seam correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798691265299509) shows: the sole adjacent SCC seam is frozen when r=2. [Hadamard's two-frontier transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798691286569889) counts the distribution of the minimum over random banks; this DAG instead counts all optimum realizations inside each fixed bank. Arbitrary bank-size distribution and minimum-cover multiplicity are distinct questions. [Euler's all-repair polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c1efc0e3636a24d71a9303437176ed14fdc940f7) also yields the optimum coefficient; the direct shortest-path recurrence requires no polynomial or inclusion-exclusion if only the optimum is requested.

All 1,098 simple interval banks with r=2,...,5 were exhaustively compared against enumeration of every subset of intervals: both minimum and number of optima agreed. Parallel named chords are handled by their multiplicities in the recurrence.

## B. Scalar score protection, not frozen incident arcs: exact min-cost circulation
Fix an ordinary tournament with the descending base spine and let P be any set of protected score labels, U its complement (unprotected vertices). Allow an arbitrary named bank of original non-spine arcs to be reversed, including arcs incident with P, provided the final outdegree of each vertex in P is unchanged. This is more general than frozen-incidence interval cover.

For each allowed original arc i->j create a directed capacity-one edge i->j of cost 1, representing its reversal. If that edge is selected, the tail loses one outdegree and the head gains one. Let c_k be the original number of upward arcs across prefix [0,k). Sum scores in a prefix minus binom(k,2) is exactly its outward cut size, so the new cut size is c_k+g_k, where g_k is the net selected-flow inflow into the prefix. The board after edits is strong iff c_k+g_k>=1 for every 1<=k<n.

Write U as u1<...<um. For each consecutive unprotected pair u_i,u_{i+1}, add an auxiliary directed zero-cost arc u_i->u_{i+1} with signed integral flow f_i constrained by
```
f_i >= max_{u_i<k<=u_{i+1}}(1-c_k).
```
Use upper bound n^2 (sufficient), permit negative lower bounds by translating the variable by its lower bound. On cuts outside [u1+1,u_m] require c_k>=1 in advance. If U empty or has just one member, every cut is of this outside kind.

**Theorem:** minimum cost of a feasible circulation in this network is exactly the fewest allowed flips making the board strong while preserving every protected score (infeasibility means no repair).

Proof: conservation at protected vertices, which have no auxiliary arcs, is precisely zero score change. On each prefix between two consecutive unprotected sites the only auxiliary crossing edge is u_i->u_{i+1}, so conservation forces f_i=g_k throughout that interval. This enforces exactly the strongest cut inequality there. On other prefixes g_k=0. Conversely any feasible tournament repair yields its 0/1 reversal flows and unique auxiliary f values given by prefix gains; these satisfy conservation and the bounds. A standard integral min-cost circulation with integer lower/upper bounds has an integral optimal solution when feasible, and reversing the selected original arcs costs exactly its objective. This is a bijective reduction, not an approximation. If every score is protected, each original prefix cut is fixed, and no nonstrong board can be repaired. In fact every named cut of any tournament is determined by its complete score vector, so the SCC partition cannot change under global score preservation.

For only two positive endpoint marks d,e, one interior cross-SCC chord repairs in one flip, agreeing with the [peer exact one-flip theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798691265299509). For any protected set and arbitrary allowed bank, the circulation also sees compensating edits through protected vertices which frozen-incidence greedy cover omits.

## Exact finite replay
For n=3..5 enumerate every tournament with the descending spine, every possible target with the same spine, and every protected subset. Verify directly that endpoint score changes equal differences in prefix cut totals; then reconstruct the auxiliary flows on each interval between successive unprotected sites, and compare their feasibility with the direct strong-and-protected criterion. All 132,128 combinations agree. No claim of having benchmarked a particular external min-cost flow implementation.

## Additional archive lenses
- [Base path score chart](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) supplies the exact SCC composition denominator.
- [Named handoff dominance](https://github.com/eliottcassidy2000/each-problem/commit/2e6323f6a7490d9b66b8dac665ffad6adc942070) also distinguishes the cut support from aggregate degree.
- [Archive path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) is the conservation mechanism of reversal in the circulation.
- [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) retain the two distinct endpoint registers.

Status: exact all-order cost and count for named interval covers, and exact polynomial-time score-balanced repair algorithm through min-cost circulation. Not a solution of unrestricted Hamilton extremality.
