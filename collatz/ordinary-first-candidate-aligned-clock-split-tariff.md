# First candidate: a strictly positive tariff for aligned-clock splitting

The [22-word separation theorem](https://github.com/eliottcassidy2000/each-problem/commit/19e8b34abd71ab96d4964b7220fd0403ed08e1c1), in addition to the eleven-global/twelve-strip bank and [joint dual](https://github.com/eliottcassidy2000/each-problem/commit/065fac405f84d893c4ecf5d6bfe70580faa3b42c), improves μ<1.193812 M to **μ<1.193811 M** without another physical seed test. The gain is deliberately small but is a new type of physical anti-coalescence tariff, not an arbitrary increase in high-count quota.

Set λ=(25·2^((11+.0164)/48)/768)^(1/3)∈(.3366840637,.337), β=log₂3−1, a=log₂(5/(8λ)), b=log₂(1/(2λ)). At true phase f, every high with f≥β+10^-9 is grouped with its actual high predecessor at phase f−β−ε, ε<10^-20. Pairs disjoint. A pair has minimum loss c(f)=(5/4)2^-f, a single s(f)=(1/2)2^-f. Any z≥2 contributes extra ≥(1/4)2^-f≥1/8. Discount reservoirs are
    p(f)=(2λ−c(f))_+,
    u(f)=1[f≤β+10^-9](λ−s(f))_+.
Their nonzero regions are endpoint (a,1), and single (b,β+10^-9]. The discounted pair predecessor lies in (a−β,1−β), up to ε. These three regions are pairwise disjoint. 

The loss of each used group minus its λ charge(s), plus its potential discount, is a nonnegative residual. Each unused potential has its own nonnegative residual, equal to that potential. Thus after subtracting the *whole* reservoir sum we may still charge any subset of these residuals. Reserve λ/48 for each high in the 1.15% near-minimum strip as in the compensated dual. Every group has at most one strip member; strip singles have cost>.49, strip pairs>.82. Their residual after strip credit remains >.13, so charging a tiny additional amount never spends the same credit twice.

## Price a phase column whose aligned octaves disagree
Discard columns with reference phase within circular distance .0009 of the six boundary phases {0,a,a−β,1−β,b,β}. Their number is ≤12·.0009 h+12 on the h-grid. All actual phases in a remaining column differ from the reference by <2.4·10^-11, and the predecessor/endpoint displacement error is <10^-20. Thus the relevant distance from price boundaries is >.0008999; the artificially extended single endpoint β+10^-9 is covered by the same margin. A split column provides one witness:

1. If two octave labels are different positive integers, select the high with z≥2. Its group residual contains ≥1/8 above the minimum loss.
2. If one is low and another high, and the column belongs to one of the three discounted regions, select the low. In the single interval it forces an unused u(f); in the pair endpoint interval it forces unused p(f). In the pair predecessor interval its successor lies in the endpoint interval and cannot be high, by the forced-pair rule, so the successor's p(f) is unused.
3. If one is low and another high outside those regions, select the high. Any single is at f<b by margin; a paired endpoint or corresponding endpoint of a paired predecessor has f<a by margin. Its group minimum price exceeds its baseline λ or 2λ by the price margin.

In cases 2 and 3 the residual is at least .00019: the derivative magnitude of c on its entire phase interval exceeds .625 ln2>.43; that of s on the allowed single interval exceeds (1/3)2^-10^-9 ln2>.23. Multiplying .23 by .0008999 exceeds .00019. This also handles the endpoint correspondence with the stated drift allowance. If a used group has a strip member, the independently bounded residual >.13 after strip reservation suffices. Each residual can witness at most **two** columns: a used pair, or a missing pair potential, has two named physical sites; a single has one. A column chooses only one witness. No assumption of independence or random phase.

Let H be total high fraction. If H≤.26, the physical separation theorem supplies at least (1−2H)h/22−207/66 split columns. After the boundary discard, the normalized extra residual over the 3h sites is at least
    .00019/6 * [.48/22−207/(66h)−.0108−12/h] > 3.48·10^-7.
If H>.26 the existing uncompensated dual has extra λ(.26−(11+.0164)/48)>.01 compared with the lower-density price, so the small uniform residual bound still holds.

Use the identical reservoir-to-integral approximation error 2·10^-8 from the previous joint dual; the new witness argument is on actual named phases before that approximation. Lower bound the integrated loss by
    (3·.3366840637−23/24)/.693147180560 −2·10^-8 +3.48·10^-7.
With unpenalized reciprocal mean ≤.72135 and required mean >.54174 μ/M, exact rational arithmetic gives μ/M<1.193811 (numerical upper 1.19381092846). The margin inequality and final rational comparison require no floating point. This only squeezes the first equal-clock candidate. The local quota computation and strong global conjecture remain separate; a sharper next test is simultaneous pricing of all charged near-neighbor words, rather than charging just one witness per split column.