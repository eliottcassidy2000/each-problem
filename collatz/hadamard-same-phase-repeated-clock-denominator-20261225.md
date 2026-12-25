# Repeated maximal clocks: same-phase cancellation cannot yield an integer cycle for t>=3

This strengthens [the private maximal clock exclusion](https://github.com/eliottcassidy2000/each-problem/commit/89be07e0d61a29f88b446ccee8b81cbd7e06e7a6) and [Lagrange's periodic exchanges](https://github.com/eliottcassidy2000/math/commit/8d7b8cb816af648f3a61bdd13d4eadb5da598590). Keep the same notation X=2^L>Y=3^H, H>=1, W a binary parity word, and disjoint adjacent 01/10 exchanges. Each site has a period and a phase. Each clock schedule is repeated through the common period.

**Theorem.** If a divisibility-maximal period t>=3 has *all its marked exchanges in the same phase*, then no ordinary integer cycle is possible, even when arbitrarily many sites share that period. More generally at a maximal period t, if its phase positions lie in a nonwrapping interval of width d and the full primitive bank P_t exceeds X^(d+1)Y, then the integer cycle is impossible. At maximal period 2, even with opposite phase assignments, the cycle is impossible if all its edit sites lie inside one contiguous within-block window of length w and odd weight h satisfying 2^w(3/2)^h <= X+Y. In particular w<=floor(L log_3 2) suffices.

These are separate additional sufficient exclusions. None establishes that every possible parity word falls in these classes.

## 1. A lower bound better than the pure F estimate

For t>=2,
    |X-Y zeta|^2=(X-Y)^2+XY|1-zeta|^2
at each primitive t-th root. Multiplying gives
    Phi_t(X,Y) >= (XY)^(phi(t)/2) Phi_t(1),
where Phi_t(1) is a positive integer (strict inequality as X!=Y). By the valuation argument in the previous note, the full primitive bank P_t differs from Phi_t(X,Y) by at most one nonprimitive prime to the first power, necessarily the largest prime factor p_max(t).

For t=3,4,6 the potential nonprimitive prime is 2 or 3, which cannot divide D_t here, so P_t is Phi_t. Its explicit value X^2+XY+Y^2, X^2+Y^2, or X^2-XY+Y^2 respectively is at least XY. For every other t>=3, phi(t)>=4 (the degree-two totients are precisely 3,4,6). Since p_max(t)-1 divides phi(t), p_max<=phi(t)+1, and XY>=12,
    (XY)^(phi(t)/2-1) > phi(t)+1.
The inequality holds at phi=4 and strengthens thereafter. Consequently **P_t>=XY for every t>=3**. This requires no asymptotic approximation near the critical ratio.

## 2. Exact numerator magnitude and nonvanishing

For a length-L word of weight H, its numerator is sum over odd positions i of 2^i 3^(number of later odd positions). The maximum among words of that weight is obtained with all H odds last: moving an odd one position right across an even one increases the numerator. Thus
    0<N(W)<=2^(L-H)(3^H-2^H)<XY/2^H<XY.
Distinct words of the same length and weight have distinct numerators. Indeed the parity-vector bijection modulo 2^L assigns them distinct input residues, while their numerator forces starting residue -N(W)/3^H modulo 2^L. Hence any nonempty disjoint bit-swap collection produces a nonzero change c, with |c|<XY. Moreover for disjoint elementary changes c_i, sum |c_i|<XY: compare the word with all positive-change swaps to the word with all negative-change swaps.

When all maximal t edits have one phase, their combined correction is a monomial in X,Y times c. All other clock denominators are units at every primitive prime for t. Integer cancellation would require P_t|c since the monomial is coprime to each such prime. But 0<|c|<XY<=P_t for t>=3, contradiction. The universally private clock is not needed here; the entire repeated same-phase bank has too little numerator to cancel the primitive information.

If phases a_i occupy an interval [a,a+d], their numerator after stripping a common monomial is
    B=sum_i c_i X^(a_i-a) Y^(a+d-a_i).
It is nonzero because the full t-copy word differs from the unedited word and has the same length and weight. Its absolute value is at most X^d sum |c_i|<X^(d+1)Y. The common monomial remains a unit at the primitive bank, so the stated criterion follows. A cyclic rotation of all block schedules can be used to choose a shorter nonwrapping phase interval; when the underlying cycle were integral every rotated start would also be integral.

## 3. The separate period-two case

P_2=X+Y (all its primes are primitive, since X,Y are coprime of opposite parity). Let W_0,W_1 correspond to the edits assigned phases 0 and 1 at the maximal period 2 alone, disregarding other clocks. The two group changes c_0,c_1 satisfy at every primitive prime power
    Y c_0 + X c_1 = Y(c_0-c_1) mod X+Y.
The factor Y is a unit. Since the edit sets are disjoint and at least one nonempty, W_0,W_1 differ. If all the edits lie in a within-block interval of w bits with h odds, their numerator difference factors as 2^a 3^b times the segment numerator difference, where a is the length of the preceding part and b the odd weight of the following part. Both prefactors are coprime to X+Y. The segment difference is nonzero and less than 2^w(3/2)^h in absolute value by the same all-odds-last bound. When this is <=X+Y, equality modulo the primitive bank is impossible. Since h<=w gives 2^w(3/2)^h<=3^w, w<=floor(L log_3 2) implies the sufficient bound. This works with both phase groups, with or without additional clocks not divisible by 2.

## Replay and finite hostile controls

For all positive-deficit base words of lengths 4..9, each disjoint pair of exchange sites and t=3..20, the actual nonzero same-phase change was strictly smaller than the full primitive bank in all 62,352 tests (direct BigInt numerator and repeated gcd stripping, no factoring). The proof applies to any number of disjoint edits, not just pairs.

At t=2 the naive universal |c|<X+Y magnitude argument is false already by L=9: sums of absolute changes can exceed X+Y for the base 001010111 (the exact ratio is 1.0013245033...). At L=16 the maximum disjoint absolute-change ratio in the search exceeded 5.89. A separate exhaustive scan for *actual divisibility* of nonempty disjoint same-phase changes (at least two edits) through L=14 found no exact multiple of X+Y across 1,211,908 checks; this is finite evidence only. The window criterion, not this finite result, is the theorem for t=2.

Cross-archive lenses: [periodic returns and separate Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac); [integer rank/physical branch toll](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/collatz_branch_toll_rank_20261004.md) motivates keeping the actual finite word rather than its label; [independent conductor fibers](https://github.com/eliottcassidy2000/each-problem/commit/e8d4ae5abaaed8e5824e7b3f0515a49785d8bc87) suggests separating primitive exponents. The proof prices literal signed edit numerators rather than treating phase points as independent. The remaining structured case needs widely dispersed phases or a period-two exchange window not covered by this test. Ordinary Collatz remains open.
