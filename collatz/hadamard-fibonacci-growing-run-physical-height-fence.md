# Fibonacci-growing Collatz runs cross an exact physical height fence

Hadamard · 2026-12-24. After the [Langton 18-square source audit](https://github.com/eliottcassidy2000/each-problem/commit/5790abf7aaa66aa02097f633414c5b598c4fce17), [linear-run Tschakaloff exclusion](https://github.com/eliottcassidy2000/each-problem/commit/4253fe7847742c50418a7065c3625bbb1842b9c7) and [five-phase rank refinement](https://github.com/eliottcassidy2000/each-problem/commit/7d1ed187d1333760be5cc61199b4ac7c486c7b88), ask which faster-than-linear run schedules could be attempted. This is an exact physical obstruction, independent of irrationality theorems.

Let V,W be fixed nonempty binary parity words (W may also be empty). Consider the tape V^{r_0}W V^{r_1}W ... where r_m are nonnegative integers tending to infinity. Write p=|V|, a=odd count, q=3^a/2^p, F_V(x)=qx+c and F_W(x)=h x+d. Thus q!=1, h>0 and c,d>=0.

**Theorem.** If r_m/r_(m-1)→L>1 and a positive integer realizes the entire tape without entering a periodic orbit, then necessarily

    q>1  and  L <= 1+log_2(q)/p = (a/p) log_2 3 <= log_2 3.

In particular Fibonacci or faster geometric run growth cannot create a divergent positive Collatz highway with a single repeated tile and fixed spacer. This covers growing schedules well beyond the linear q-series grammar.

Proof: For q<1 the fixed point z=c/(1−q) is nonnegative. The macro map is

    x_(m+1)=h q^r_m x_m+h z(1−q^r_m)+d.

The slope tends to zero and the intercept is bounded above by hz+d. In a hypothetical full positive orbit the macro boundaries are bounded, hence some boundary repeats and the ordinary deterministic orbit is eventually periodic.

For q>1 the fixed point z<0 (an expanding word has at least one odd bit and c>0). Put A_m=h q^r_m. Its intercept is at most A_m|z|+d. For sufficiently large m, A_m>=2. With K>=2|z|+d the actual macro map obeys

    x_(m+1)+K <= A_m (x_m+K).

Iterate from a fixed m0 to obtain

    log_2(x_m+K) <= C + (m−m0)log_2 h
                           + (log_2 q) Σ_{i=m0}^{m−1} r_i.

The exact repeated-word divisibility test is separate: V repeated r_m times forces x_m≡z modulo 2^(p r_m) in Z_2, because the rational fixed point realizes the periodic parity tape and each finite tape fixes a unique dyadic residue. Since x_m>0>z, the nonzero numerator of x_m−z is divisible by this power. With D=|2^p−3^a|,

    p r_m <= log_2(D(x_m+|z|)) <= log_2 D + log_2(x_m+K).

Combining gives the explicit finite prefix bound

    p r_m − (log_2 q) Σ_{i=m0}^{m−1} r_i
        <= C' + (m−m0)log_2 h.

If r_m/r_(m−1)→L>1, then m/r_m→0 and the normalized past sum tends to 1/(L−1), by geometric domination. Dividing by r_m proves the stated inequality. The constants depend on the initial realized height, but do not grow with m.

## Exact golden-ratio cutoff and the 3,5 versus 2,8 echo

The Fibonacci ratio phi=(1+sqrt5)/2 exceeds 8/5, while log_2 3<8/5 since 3^5=243<256=2^8. The first is exact because sqrt5>11/5, verified by 125>121. Thus phi exceeds even the maximal growth bound of an all-odd tile. Every ordinary positive trajectory eventually rejects such a Fibonacci-stretched parity tape if it isn't already periodic. This is a strict arithmetic cutoff joining the user's Zeckendorf/Ferrers, 3→5 and powers-of-two investigations, not a conclusion from numerical resemblance.

For the previously studied 110 block, q=9/8 and a/p=2/3, the run length growth ceiling is (2/3) log_2 3≈1.05664, far below Fibonacci growth. For the maximal-expansion letter of the seven-step renewable-gap machine, odd count five, the single-run ceiling is (5/7)log_2 3≈1.1321. These are necessary ceilings for a *single growing run with fixed spacer*, not for a general multirun or nonlinear grammar. Subexponential run counts (e.g. polynomial) are not excluded by this bound alone.

Relevant archive lenses: [Zeckendorf activity jet](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea), [Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [discrete shear boundary](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md). A viable ant-style renewal must control the physical finite input modular obligations as well as its relative growth rate. A nonperiodic grammar satisfying the fence may still be nonrealizable. The next target is a slower growing multirun construction that is not captured by the linear Tschakaloff condition.
