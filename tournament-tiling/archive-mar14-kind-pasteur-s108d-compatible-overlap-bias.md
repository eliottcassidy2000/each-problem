# Conditioning on compatibility increases the mean number of shared forward links

Source: [March 14 S108d](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723), which distinguishes directed successions from forbidden reverse ones. Write A,B for the same- and reverse-direction adjacencies shared by two independent random vertex orders. Then

    P(B=0)=e^(−1)(1+1/n)+O(n⁻²),
    E[(1+u)^A | B=0]=e^u (1+u/n)+O_R(n⁻²),   |u|≤R fixed.

In particular E[A|B=0]=1+1/n+O(n⁻²), whereas E[A]=1−1/n exactly. Mere marginal Poisson approximation misses even the sign of this finite correction.

To justify substituting v=−1 in S108c, upgrade its fixed-degree proof to uniform compact error. With |u|,|v|≤R, the total absolute contribution of degree d in the marked-run sum is at most binom(n−1,d)(2R)^d/(n)_d≤(2R)^d/d!, because every marked subset has at most 2^d coherent orientations. For d≤n^(1/8), the log expansion for the all-singleton falling-factorial ratio has error O(d³/n²), and exponentiation gives O(d⁴/n²) relative error. The one-double-run factor has a relative O(d²/n) error by the same product comparison. For every other shape there are at least two adjacent collisions among the d marked positions on the reference spine, meaning it contains two specified consecutive pairs of marked positions. Two disjoint such pairs can be chosen in O(n²) ways and the other d−4 marks in at most binom(n,d−4) ways; two overlapping such pairs use a triple, with O(n) choices and at most binom(n,d−3) completions. For d≤n^(1/8), division by (n)_d gives a bound O(d⁴/n²) times (2R)^d/d!. The factorial tail beyond that cutoff is o(n⁻²) uniformly, for both the exact sum and the approximating exponential. Thus J_n=e^(u+v)[1−(u+v+2uv)/n]+O_R(n⁻²) on compact sets. Substituting v=−1 and dividing by J_n(0,−1) gives the claims; the derivative at zero is controlled by the same uniform estimate via Cauchy's formula.

Roots S105g distinct visibility knobs, S107f marked-run generating polynomial, S108 anti-succession count. Sylvester S6025 likewise conditions on the actual residual constraints before replacing a large dependent system by its simpler limit.
