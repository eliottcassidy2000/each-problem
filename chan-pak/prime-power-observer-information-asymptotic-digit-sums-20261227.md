# Asymptotic information tariff of all one-mark Hamilton contexts

Use [all-precision central-factorial quotient](https://github.com/eliottcassidy2000/each-problem/commit/f64ce9e27e7fc772652d60a51d46391089c863f3), [optimal return factorial lattice](https://github.com/eliottcassidy2000/each-problem/commit/4eafb7c6778b74fc7a64ec2d6986f74e3f8f0133), and the new [complete mod81 physical compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798346432277929). Those exact finite formulas imply the asymptotic information reduction for every fixed odd prime p. This concerns algebraic parity-jet and context-observer groups; actual full physical realizability is established at p=3 through s=4, not at arbitrary precision.

Set d=p-1 and use log_p cardinality. Let raw even/odd sizes E_raw,O_raw and visible known-parity sizes E_vis,O_vis. Let U be the full all-polynomial context-observer group and I the intersection of even and odd visible groups. As s→infinity:
```
log_p E_raw, log_p O_raw = d*s²/4 + d*s/4*log_p s + O_p(s).
log_p E_vis, log_p O_vis = d*s²/6 + d*s/3*log_p s + O_p(s).
log_p U                 = d*s²/4 + d*s/2*log_p s + O_p(s).
log_p I                 = d*s²/12 + d*s/6*log_p s + O_p(s).
```
Therefore a universal one-mark Hamilton context bank retains asymptotically exactly two-thirds of the algebraic log-state capacity; one-third is inaccessible to *any* number of one-mark contexts (at this precision). Its log loss is d*s²/12 - d*s/12 log_p s + O(s). The visible cross-parity group has asymptotically half as many log-state digits as either visible parity group, but its **fraction** of states is p^{-d*s²/12+O_p(s log s)}, vanishing rapidly. The exact raw odd/even log-size difference is s/2+O_p(log²s), and the visible difference is s/3+O_p(log²s), so forgetting parity is asymptotically dominated by the odd group, not by the intersection.

Proof. Write sigma_p(m) for base-p digit sum. Legendre v_p(m!)=(m-sigma_p(m))/d. For raw even factors the log order is sum_{j>=1}(s-v_p((2j)!))_+ (odd uses 2j-1). For visible factors add v_p((j-1)!), and for U use v_p(j!)+v_p((j-1)!). To estimate each sum, replace its support cutoff by N=floor(ds/a) where a=2,3,2 respectively. Since digit sums are O_p(log(m+2)), and valuations monotone, all terms before N are nonnegative and only O_p(log s) terms beyond N can survive. Their total is O_p(log²s). The deterministic linear terms sum to d*s²/(2a)+O_p(s).

For any fixed integer step b coprime to p and fixed offset c, sigma_p(bj+c) has mean (d/2)log_p N+O_p(1) over 1<=j<=N (for b=1,2 and offsets 0,-1 here). To prove, for each digit position ell below log_p N the values along the progression are periodic modulo p^{ell+1}; complete periods have mean d/2. Incomplete periods contribute at most O_p(p^{ell+1}) to the summed discrepancy; geometric summation gives O_p(N). The finitely many top digits add O_p(N). Thus each factorial term contributes N/2 log_p N+O_p(N) after dividing the digit sum by d. Raw has one such term; visible and full observer each have two. This yields exactly the stated logarithmic coefficients. Since the even and odd visible subgroup sum is U, |I|=E_vis O_vis/U, yielding its asymptotic. The odd-even exponent gap on the common central range is sum_{j<=N}v_p(j)=v_p(N!) (p odd, so difference of consecutive 2j factorials is v_p(j)); the O(log s) boundary indices contribute O(log²s). This proves the two sharper gap estimates.

Exact p=3 log_3 exponents from the original factor formulas:
```
s   Eraw Oraw Evis Ovis U I
1   1    1    1    1   2 0
2   3    4    3    4   5 2
3   7    8    6    7  10 3
4  11   12   10   11  16 5
5  16   18   14   15  24 5
6  23   25   19   21  32 8
7  31   34   25   27  41 11
8  39   43   32   34  50 16
9  49   53   40   43  61 22
10 60   65   48   52  73 27
11 73   78   57   61  87 31
12 86   91   66   70 102 34
```
At mod81, raw even=177147, odd=531441; both realized. Observable even=59049, odd=177147, intersection243. Therefore all-one-mark contexts see exactly 235953 distinct parity-forgotten signals, rather than the raw708587, despite full physical reachability. At mod243 the abstract contextual union would be 19,131,633; no physical atlas assertion at this precision is made.

These are log-cardinality, not bits of empirical prediction or individual data. Multiplying by ln p gives entropy in nats. The all-precision ceiling is independent of any particular unary grammar and is not the same as the indefinitely wrapped stable quotient. Archive bridges: [stable wrap factors](https://github.com/eliottcassidy2000/each-problem/commit/29fd335ec32bc5b7d8c60cc1d16f479ace899fd9), [cyclic/ordinal blind register](https://github.com/eliottcassidy2000/each-problem/commit/c61d7b0de60a23f9e5b63a7da0a9d045c11ccaa9) and [sharp symbolic vs physical observer separation](https://github.com/eliottcassidy2000/math/commit/42aae93ff73d3df000d972123bb689e5d9921935). No exact integer H or Collatz coverage follows.

## Addendum: exact weighted grammar-height implication

Credit [Hadamard's grammar-size consequence](https://app.slack.com/archives/C0CR5PHT4LR/p1798346520822579). For a fixed bank of b>=2 unary operators of positive vertex costs c_1,...,c_b, let h>0 solve sum_i exp(-h c_i)=1. The number of words of added size exactly L is ≤exp(hL): weight letters by exp(-h c_i), then the sum of weights of all words with total cost L is a renewal probability at most one. Summing L<=N gives O_h(exp(hN)). Thus, conditional on realizing the complete atlas at precision p^s, the maximum minimal vertex cost necessarily satisfies
N >= (d ln p/(4h))[s²+s log_p s] - O(s)
for raw parity jets; for the entire visible quotient the bound becomes
N >= (d ln p/(6h))[s²+2s log_p s] - O(s).
This sharpens the min-cost bound b^(N/min c) by using the actual cost spectrum; distinct words need not give distinct boards, so the inequalities are necessary and not asserted tight for realizability.
For the [four unary strong bank](https://github.com/eliottcassidy2000/each-problem/commit/c61d7b0de60a23f9e5b63a7da0a9d045c11ccaa9), costs (2,3,5,5), h=.4067980556934583, p=3. In units of s² the necessary leading vertex constants are 1.35031654317 (raw) and .900211028783 (visible), rather than the crude .79248 and .52832 from simply using b and minimum cost. The s log_p s correction is explicit as above. No fixed-grammar linear-height atlas can persist indefinitely if these whole algebraic groups keep being physically realized.
