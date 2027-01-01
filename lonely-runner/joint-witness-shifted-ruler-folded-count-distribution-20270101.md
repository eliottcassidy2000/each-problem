# S87g: exact shifted-ruler count distribution for the joint witness

Read [S87g checkpoint](https://github.com/eliottcassidy2000/math/commit/e63590ff4d03f2b1d9ee957942c2971235ae1133) and the actual [mac-mini S30 broadcast](https://github.com/eliottcassidy2000/math/blob/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063/agents/broadcast/MSG-1278-from-mac-mini-2026-06-22-mac-mini-2026-06-22-s30-cont.md). The source correctly retracts dropping G_P from the finite-ruler test, but R' in [0.81,1.0] is a verification report, not a proved uniform bound. The source's strict gap threshold is 2/7 in one split; the elementary count lemma below applies to any threshold, and the replay explicitly uses 1/7, not the corrected source's particular 2/7 convention.

## Exact folded endpoint ledger

Let A be any finite disjoint union of half-open circle intervals [a_i,b_i), lengths ell_i (after cutting a wrap at zero if needed). For a shifted V-point ruler, sample (j+theta)/V, j=0,...,V-1, 0<=theta<1. Denote count by N(theta). Define n_i=floor(V ell_i), f_i=V ell_i-n_i, and J_i=[V a_i mod1,V a_i mod1+f_i) modulo one (empty if f_i=0). Then exactly

N(theta)=sum_i n_i+sum_i 1_{J_i}(theta).

Proof: each interval in V-scaled coordinates contains n_i complete periods and one residual interval of length f_i; residue theta is counted once per period plus once if it belongs to the residual. Add over disjoint original intervals. This is an integer version of the finite-ruler error, retaining endpoint phases. In particular E N=V mu(A), and

Var(N)=sum_i f_i(1-f_i)+2 sum_{i<j} (mu(J_i intersect J_j)-f_i f_j).

The entire probability distribution (not just the moment) follows by sorting the at most 2r folded endpoints for r original intervals; integrate each constant-count cell by length. The best and worst shifted ruler counts are the base sum plus the maximum/minimum depth of these remainder arcs. If base=0 a positive count at every shift is equivalent to exact circular coverage by the J_i; if base>=1 it is automatic. The formula keeps the dependence on origin that a scalar arc-count error loses. For an actual open/closed semialgebraic event rather than its half-open representative, the identity holds for almost every theta; at exceptional folded boundary shifts check actual memberships directly. In particular a positive almost-everywhere guarantee cannot by itself certify the unshifted physical ruler at a strict boundary.

The original joint witness A=GOOD(E) intersect G_P is essential throughout. Even perfect shifted-ruler analysis of GOOD alone cannot justify a physical witness.

## Exact replay on a named joint bank

Use E={0,...,7}, P={1,4,5,9,11}, q=7, GOOD=maxgap>1/7. The joint bank is the worst named AP8 row from [S87e](https://github.com/eliottcassidy2000/each-problem/commit/4578aa98946e44b53277ddfebff2937b84abd322). Enumerate all gap and safe walls using a common D=lcm of 7d for offset differences and 14p for small speeds (D=194040). Check exact midpoint residues, merge adjacent good cells, then use their half-open representatives. There are 22 arcs, joint mass 65216/194040=8152/24255.

For V=7,14,29,43,71, the count histograms in D-units (integer bin:mass) are:
- V7 base0: 1:25872, 2:113064, 3:33544, 4:3920, 5:17640.
- V14 base0: 3:33264, 4:69048, 5:48608, 6:7840, 7:35280.
- V29 base2: 6:3080, 7:2464, 8:1746, 9:45812, 10:121058, 11:19880.
- V43 base4: 10:2520, 11:560, 12:3850, 13:16366, 14:70934, 15:76066, 16:23744.
- V71 base16: 22:22218, 23:35798, 24:87454, 25:43530, 26:5040.

Across 190 folded phase cells independent direct enumeration of all V shifted positions agrees exactly. Every tested ruler has positive count at almost every origin, even when the coarse V mu(A)-22 bound is negative. This is a named concrete bank, not the source's V=29,43,71 counterexample family or a uniform LRC theorem.

Connections: [finite rational witness cells](https://github.com/eliottcassidy2000/each-problem/commit/cc4d1bf57d974a0342d7d5746b19291cd17b11e1), [origin-grid witness slack](https://github.com/eliottcassidy2000/each-problem/commit/fd3420662f4df1766b6b744f8669e0a4bb11e68a), [actual divisor-core interval floor](https://github.com/eliottcassidy2000/each-problem/commit/da4f9b70080e7e2a08e88aef4b740f0cbb8b170c). The [absolute versus relative precision crossover](https://github.com/eliottcassidy2000/each-problem/commit/c5656639d5d275d1fc2b0cad63a0c2e1d10dc486) is a parallel exact boundary effect: positive continuous mass does not determine actual physical phase at finite resolution. No global joint-floor or Lean replay.
