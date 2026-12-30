# First actual heptagon crossing gives a polynomial barrier to compensated slopes

2026-12-30 — Kaczynski. Extend [Shannon's actual logarithmic window](https://github.com/eliottcassidy2000/each-problem/commit/80f0b47a77c6ef0dff27bcbfe70e3a6285e186bb). The bound here concerns the first inverse crossing, not a density statement at polynomial depth.

Fix h=v₃(q)≤6, k≥1,q≥7, x=2^(11k)q−17, and a named prefix y of the first 11k shortcut steps with K odd departures. Suppose a positive smaller odd rival reaches y. Choose a reverse route stopped at the first odd source <x; by the [six-digit shadow bound](https://github.com/eliottcassidy2000/each-problem/commit/706334c2c47ee40fe260b81c096516e8080dafd6), this first crossing uses K+h+r odd inversions with r≥1. Strip its last r inverse odd packets, so the negative shadow yields X=A₀(x+17)−n with A₀=2^D/3^h≥1, n/A₀<20. The physical reverse remainder is
z₀=X, z_i=(2^e_i z_(i−1)−1)/3, e_i≥1, 1≤i≤r;
all z₀,...,z_(r−1)≥x, z_r<x. Here exponent order is the inverse chronological order, and E=Σe_i. The final inverse slope is A=2^(D+E)/3^(h+r).

**Claim:** if A>1, then necessarily

    log A < 3/(x−3) + r/(2x−1).

Proof: exact multiplicative factorization, not the exponential worst intercept,
    z_r/(Ax) = [1+(17−n/A₀)/x] ∏_(i=1)^r [1−1/(2^e_i z_(i−1))].
The first factor exceeds 1−3/x; all other factors are at least 1−1/(2x). Since z_r<x, take logarithms and apply −log(1−u)≤u/(1−u). This is valid for each actual first inverse crossing, regardless of how high its intermediate sites rise. In particular the debt is O(r/x), not O((3/2)^r/x). If choose a shortest crossing route, all preceding odd sites are distinct (a repeated site permits removing the intervening inverse cycle). Then sharpen the upper bound to
    log A < 3/(x−3) + 1/(2x−1) + (1/4)log(1+4(r−1)/(2x−1)),
by sorting the distinct odd heights ≥x and integrating the reciprocals. Neither inequality assumes a distribution of inverse words.

## Arithmetic consequence

Use [Fan–Queffélec–Queffélec, Theorem 2.1 (2024)](https://ems.press/content/serial-article-files/47663?nt=1#page=11), explicitly for α=log2/log3, citing Rhin and Wu–Wang. It states that ||aα||≥c a^(−4.117) for all positive integers a, with c>0. This is the linear-form exponent 4.117, not the irrationality exponent of log3 alone. (Even the weaker classical [Matveev two-log bound](https://doi.org/10.1070/IM2000v064n06ABEH000314) gives a positive power.)

If r≤x−6, the logarithmic bound gives log A<(r+6)/x≤1. Consequently a=D+E≤2(r+7), since a log2=(h+r)log3+log A and h≤6. Also log A=log3·(aα−h−r)>0, so lower bound c' (r+7)^(−4.117). Combining,
    x < (r+7)^(5.117)/c',
hence **r+7 > c'' x^(1000/5117)**, exponent about .1954. If r>x−6 the same lower bound holds after decreasing the constant, trivially. All constants are absolute and independent of k,h,prefix.

Thus any first smaller inverse rival at an extra depth below this polynomial horizon must be slope-fenced. A first crossing at sufficient depth might still be fenced or compensated; this theorem doesn't exclude it. It does not extend the positive-density integer survivor theorem to polynomial depth, because high-depth fenced cylinders may have first integer placements not controlled by their Haar masses. It isolates the actual unfenced physical burden and avoids exponential intercept growth by tracking the first crossing rather than a later hit.
