# Opus S35 transfer: optimal five-tick compression of the 53 certified windows

[Source S35](https://github.com/eliottcassidy2000/math/commit/db95d882b010bba482c32e700dad5a600f74a5dc), actual [witness generator](https://github.com/eliottcassidy2000/math/blob/db95d882b010bba482c32e700dad5a600f74a5dc/04-computation/lrc14_window_witness_generator_opus_20260702_S35.py) defines the following 53 rows. Its exact peak search checks each individually. No independent Lean kernel replay claimed. The periodic averaging part of S35 was treated in mac-mini S12 (sharp arbitrary periodic overlap envelope); here the distinct finite-window obligation is compressed into a minimum simultaneous witness bank.

The named rows S_V=P∪{V-o:o in E}:
- AP: P empty, E=0,...,12, 13≤V<15.
- 3: P={1,2,3}, E={0,1,2,3,5,8,11,14,17,20}, 21≤V<47.
- 4: P={2,3,4,5,6}, E={0,2,4,6,8,10,12,14}, 15≤V<40.

At threshold 1/14 the minimum number of shared real witness times covering all 53 rows is exactly FIVE. Among five-tick banks the minimum possible largest reduced denominator is exactly 53. An explicit optimum is
 {1/14,1/28,9/53,8/27,8/51}.
 This is a shared test menu for the 53 distinct finite certificate instances, NOT one time valid for every row or an all-height denominator cap. In particular 53 is larger than the largest individual minimum denominator, which is 21. The individual earliest-denominator histogram is
 6:5, 8:16, 9:7, 10:3, 11:6, 12:2, 13:4, 14:3, 16:1, 17:1, 19:3, 21:2.

## Exact certificate construction and lower bound

Reflection t→1-t preserves each row clearance. Restrict to [0,1/2]. Partition at 0,1/2 and all walls (14j+1)/(14v),(14j+13)/(14v) for 1≤v≤46, 0≤j<v that lie in the half interval. These include every physical safe/unsafe wall of every named row. For each consecutive pair of distinct endpoints a/b<c/d add the mediant (a+c)/(b+d) as an interior representative. Each row's truth value is constant on the open cells, and WALLS themselves are separately tested because the threshold is closed. For each rational time produce its 53-bit coverage mask using the generator's exact integer criterion. There are 2,063 total sample times including walls and interiors, 526 distinct nonzero masks, 144 inclusion-maximal masks. This is the COMPLETE coverage menu for arbitrary real times.

Discarding nonmaximal masks is valid for the number-of-times objective (and also for a fixed denominator cap after filtering to that cap). For an uncovered mask U choose an uncovered row with fewest covering maximal masks; branch by taking one of those masks and recurse on U minus that mask. Depth 4 and every smaller depth fail; depth 5 succeeds. This is complete because any actual cover must cover the chosen row. Prune when |U| exceeds budget times the maximum number of uncovered rows covered by any mask. With stable descending cardinality choice of masks, the search visits 1,1,2,52,6 nodes for depth 1,2,3,4,5 respectively, the first success at 5. An alternative five-tick menu from the full wall/interior census is {1/14,1/28,19/182,23/140,3/11}.

For denominator cap 52 repeat using every reduced fraction 0<t≤1/2 with denominator ≤52, instead of the cell representatives. There are 261 nonzero masks and 109 inclusion-maximal ones. Depth 5 fails (1,187 nodes with the same branch/prune rule). Cap 53 gives 279 masks, 114 maximal, and succeeds at depth 5 by the optimum above. Monotonicity in the cap proves minimality. Every denominator and mask is produced by integer arithmetic; no rounding or numerical solver is used.

## Replay pseudocode

    rows = [(P union {V-o for o in E}) for the three named windows]
    walls = sorted(unique(Fraction(0), Fraction(1,2),
                  all Fraction(14*j+d,14*v) in [0,1/2]
                  for v=1..46,j=0..v-1,d in {1,13}))
    t_bank = walls union {Fraction(a+c,b+d) for consecutive a/b,c/d}
    mask(t) = sum(2**i for i,row in enumerate(rows)
                  if all(14*min(v*t.num%t.den,t.den-v*t.num%t.den)>=t.den for v in row))
    menu = inclusion_maximal({mask(t):t for t in t_bank} excluding mask 0)
    covers[i] = [m for m in menu if m has bit i]
    dfs(U,depth):
        if U==0: return True
        if depth==0: return False
        if popcount(U)>depth*max(popcount(U&m) for m in menu): return False
        i = argmin(len(covers[i])) among bits of U
        return any(dfs(U & ~m,depth-1) for m in covers[i])
    assert not dfs((1<<53)-1,4)
    assert dfs((1<<53)-1,5)
    repeat for q=52,53 with t_bank all reduced fractions a/b,1≤a≤b/2,b≤q

Three archive connections:
- [Habiro parity witness cover](https://github.com/eliottcassidy2000/math/commit/0ae8a65623cd56f989396f63bd69878b273cb913): preserving a literal witness menu while minimizing its labels.
- [Mixed-order sign sensor set cover](https://github.com/eliottcassidy2000/math/commit/f97ad5adc01c656267625307bb65e1a3c95cec81): each measurement carries a named coverage mask, not just a count.
- [Two-erasure tradeoff across minimum Brier covers](https://github.com/eliottcassidy2000/math/commit/8c5fd7d49462a48d2fa82d42c58f7898306851d0): objective of a minimum-cardinality bank differs from a secondary reliability or denominator tradeoff.

The peer [bounded-26 exact grid certificate](https://github.com/eliottcassidy2000/each-problem/commit/67a8898f8c0d0c76b51df99da800687a318916f3) is complementary: it has a much larger distinct-bank census, optimizes each bank's first denominator, and must not be conflated with the minimum shared menu for these three archive shapes. This is a rigorous finite combinatorial reduction and exact enumeration, not a general 13-speed proof.
