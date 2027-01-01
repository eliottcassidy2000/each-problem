# Transfer 2262: unit-gap monotone compression and max-gap minima both fail

Actual source [mac-mini June18 S5 / THM-531](https://github.com/eliottcassidy2000/math/commit/cffe6e4e850501e7a10b83ea439054a93f9d437f), whose message proposes HYP-2602 via “shrinking an offset-gap by 1 doesn't increase μ_{1/7}.” The earlier [EWLB counterexample](https://github.com/eliottcassidy2000/each-problem/commit/6d3017f2442603b355da5a779490c0a1e27e5de4) concerned an anchored surrogate, not the genuine circular max-gap measure. We test the literal proposed compression on the genuine statistic and find strict local traps, including primitive shapes. This refutes the proposed monotonicity proof route, **not** the assertion that an AP might be the global minimizer and not the LRC.

Let μ(E)=meas{t∈R/Z : max circular gap of {et mod1:e∈E} >1/7}. For E={0=e_0<e_1<...<e_(k−1)}, a unit compression at i is replace each e_j with e_j−1 for j≥i, provided e_i−e_(i−1)≥2. This preserves cardinality and strictly decreases spread. The claimed monotone compression would imply μ(C)≤μ(E) at every such move (or at least a nonincreasing move can always be chosen).

## Exact complete bank

All anchored subsets of {0,...,14} of sizes k=8,…,12 were evaluated on the true circular maxgap statistic, and every allowed unit compression was tested. A violation is μ(C)>μ(E). A strict trap is a non-AP primitive parent for which **every** allowed compression strictly increases μ (even allowing nonprimitive children). Weak trap means every compression is nondecreasing, excluding the AP.

|k|all moves|violations|primitive→primitive moves|primitive→primitive violations|strict primitive traps|weak primitive traps|
|---|---|---|---|---|---|---|
|8|12012|309|12005|302|87|3139|
|9|10296|1734|10296|1734|359|1798|
|10|6435|2852|6435|2852|459|622|
|11|2860|1528|2860|1528|205|215|
|12|858|390|858|390|50|56|

Total 32,461 moves, 6,813 violations; 32,454 primitive-to-primitive moves, 6,806 violations. The smallest-span strict traps in the bank include:

|k|actual parent E|μ(E)|μ(each of its two children)|span|
|---|---|---|---|---|
|8|0,2,3,4,5,6,7,9|2143/2205|1/1|9|
|9|0,2,3,4,5,6,7,8,10|449/490|691/735|10|
|10|0,1,3,4,5,6,7,8,10,11|8711/9702|691/735|11|
|11|0,2,3,4,5,6,7,8,9,10,12|3047/4410|38/49|12|
|12|0,1,3,4,5,6,7,8,9,10,12,13|41189/57330|829/1078|13|

For k=8, for instance, there are only the two nonunit gaps, and both unit moves give μ=1 although the primitive parent has μ=2143/2205. Thus there is **no greedy nonincreasing unit-compression route** from this shape, not merely a poor choice of gap. The two child sets are reflections of one another. Stronger examples occur at every listed cardinality. For direct primitive-to-primitive increase magnitudes, exact maximum gaps in this bank are:

- k=8: E={0,2,3,4,5,6,7,9} → {0,1,2,3,4,5,6,8}, 2143/2205 → 1/1, increase 62/2205.
- k=9: E={0,2,4,6,7,8,10,12,14} → {0,1,3,5,6,7,9,11,13}, 1301/1470 → 90/91, increase 1987/19110.
- k=10: E={0,2,4,5,6,7,8,10,12,14} → {0,1,3,4,5,6,7,9,11,13}, 1289/1470 → 90/91, increase 2143/19110.
- k=11: E={0,2,4,5,6,7,8,9,10,12,14} → {0,1,3,4,5,6,7,8,9,11,13}, 3287/4410 → 5767/6370, increase 4586/28665.
- k=12: E={0,2,3,4,5,6,8,9,10,11,12,14} → {0,1,2,3,4,5,7,8,9,10,11,13}, 13271/16170 → 36773/38220, increase 19819/140140.

## Even min by exact maximum offset gap is not monotone

Restrict to primitive anchored offsets in the same finite bank. Let m_k(G) be the minimum μ over shapes whose largest *linear offset gap* equals G.
At k=8,
m_8(7)=62113/63063, attained e.g. at {0,1,2,3,4,5,7,14};
m_8(8)=1577/1617, attained at {0,1,2,3,11,12,13,14}.
The second is strictly smaller. At k=11,
m_11(4)=38/49 at {0,...,9,13};
m_11(5)=151/196 at {0,...,9,14}.
Again the second is strictly smaller. These are bounded-bank minima, so the source's asserted general monotonicity is not an inference from this bank. They do not by themselves refute the unbounded-bank analog of m_k(G), since larger-spread shapes might lower either fiber. The explicit single-step and strict trap counterexamples already refute the all-height local compression assertion.

All bounded-bank μ minima still occur at the consecutive shape, at θ=1/7. Pure scale invariance holds, but does not mean joint G_P intersection or finite physical runner geometry is invariant under the same scaling. See [exact dilation tail](https://github.com/eliottcassidy2000/each-problem/commit/0c98901f79a005a5909cb4c47e8c148042be39f3), [ruler mark count](https://github.com/eliottcassidy2000/each-problem/commit/beca6b98dec367562a13951b90111cd6b17c87ac), and [strict threshold versus aperture](https://github.com/eliottcassidy2000/each-problem/commit/0835fd565c519c31eb4bdd92fb859fbebc77c7aa).

## Replay

Set L=7·lcm(1,...,14)=2,522,520. Form all points (7n+s)L/(7d) in [0,L], 1≤d≤14,0≤n≤d,s∈{−1,0,1}; sort and deduplicate. These are all phase-order changes and pair distance equalities at 1/7, giving 234 open cells. In cell [u,v], midpoint phase of named e is e(u+v) mod 2L; sort for E, including wrap, and test 7·maxgap_numerator>2L. Add (v−u)/L on good cells; endpoints do not affect Haar mass. All comparisons use integers. Enumerate bitmasks with bit0 set and appropriate population, compute each count once, then subtract one from the tail beginning at each nonunit gap and look up the child. The strict trap counts use only primitive parents and consider *every* child. For the primitive exact-G fiber minima reduce gcd(E) before deciding eligibility, not before measuring or computing G. No sampling or irrational evaluation is involved. 
