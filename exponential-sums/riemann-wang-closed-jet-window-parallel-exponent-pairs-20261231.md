# Closed jet window and same-slope improvement of Wang's exponent pairs

Source: [Xiangyu Wang, 2611.41762v2](https://arxiv.org/html/2611.41762v2), Proposition 2.1, Lemmas 2.2–2.3, Theorem 1.1 and Section 3.2. The independent fixed-gap aggregate idea was reported by [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798684012596359) and implemented in the integer-breakpoint convex hull by peers. Here we give a uniform **closed** derivative window, a genuine boundary collision, and coordinatewise improved exponent pairs at the *same* k as Wang's original family. All analytic deductions use the paper's cited small-cap estimate; no claim to independently re-prove decoupling.

## 1. Two-jet geometry, including both endpoints

Assume d>=4, (d+1)/2 <= t <= d, and the paper's uniform two-derivative hypotheses |f^(i)|~N^(t-i), i=d,d+1, on an interval I⊂[N,2N]. Put

    J=floor N^(1-t/(d+1)), D=N^(t-d), δ=J^(-(d-1)).
    A_i(n)=f^(i)(n)/i!.

Here J>=cN^(1/(d+1)), J<=sqrt(N), D<=1, and D J^(d-1)>=c_d>0. The latter inequality follows from its exponent (2t-d-1)/(d+1)>=0, with a fixed floor loss. Taylor remainder is controlled precisely as in Wang Lemma 2.3.

A close pair in the double large sieve must have 0<h=|n'-n|<=C J by the lifted dth derivative. Fix positive h. Put g_h(x)=A_(d-1)(x+h)-A_(d-1)(x). The derivative hypotheses imply

    c hD <= |g_h(x)| <= C hD,
    c hD/N <= |g'_h(x)| <= C hD/N.

The first follows by integrating f^(d), the second by integrating f^(d+1). Both derivatives have fixed sign on I. The important geometry is to take the **chord displacement at fixed horizontal gap**, not a vertical neighborhood of an individual n.

For the zero integer translate, |g_h|<=δ implies h<=δ/(cD)=O(1) even at the *lower* endpoint. Those finitely many h contribute O(N) pairs. For a nonzero integer translate, for sufficiently large N one must have hD>=c'>0; there are O(hD) possible integer translates since |g_h|<=C hD. Monotonicity bounds the length of each inverse window by O(Nδ/(hD)), hence its integer population by O(1+Nδ/(hD)). Consequently the ordered close-pair count satisfies

    B <= L + O(N + D J² + N Jδ) = O(N),

uniformly on the closed t interval, without an N^epsilon loss in B. This includes the lower endpoint that would be lost by simply requiring no zero-translate collision.

The upper endpoint t=d also works directly in the cap sieve. In Lemma 2.2, if C'D<=1/4 take D_eff=C'D with C' large enough to cover |A_d| and the lower bound J^(-(d-1)). Otherwise partition the bounded range of A_d into O_{d,C}(1) intervals of length at most 1/2; subtract each center from A_d inside the corresponding bilinear sum and absorb its phase into b_r, which keeps |b_r|<=1. Use D_eff=1/4 on each strip. In this case D is bounded below by a positive constant, so D_eff=O(D). Differences within each strip and every pair count are unchanged. This is an exact recentering, not a claim that all Taylor coefficients lie in a shrinking cap at t=d. For sufficiently large N the lower cap-length constraint holds. Combining the O(1) strip estimates, Wang Lemma 2.2 with D'=0 gives

    |sum e(f(n))| << N^(1+epsilon)
          [N^(-1/μ_d) + N^(-(d+1-t)/(d(d+1)))]

uniformly for (d+1)/2 <= t <= d. The J term in the shifted sum is harmless. Constants depend on d,c,C,epsilon, not distance to either endpoint. In particular no endpoint patching via Heath-Brown is necessary for this closed derivative statement.

## 2. Actual wrapped collisions at the upper boundary

For N a multiple of d+1 consider f(x)=x^(d+1)/[(d+1)N] on [N,2N]. It satisfies the hypotheses at t=d. At n=N,n'=N+1, the top lifted difference A_d(n')-A_d(n)=1/N. For each 1<=i<d, the lower-jet difference modulo 1 is exactly

    binom(d+1,i)/[(d+1)N]

for sufficiently large N. Expand (N+1)^(d+1-i)-N^(d+1-i); after division by (d+1)N all positive-power terms are integers and the constant term is binom(d,i). The last residual is the displayed small fraction. Since J~N^(1/(d+1)), every one of these differences lies below J^-i, including the unwrapped dth difference. Thus the sieve really counts an off-diagonal pair: a pointwise B=L extension is false even with all coefficients retained. The aggregate bound handles this literal collision.

## 3. Same-slope strict improvement of every original family member

Write w_d=1-1/[d(d+1)]. The closed estimate gives the convex bound max(1-1/μ_(j+1), 1-(j+2-t)/[(j+1)(j+2)]) on [j,j+1] for j>=4. Its endpoints are w_j and w_(j+1); the increasing line at the left endpoint is <=w_j (2j>=j+2), so the chord dominates throughout. The successive chord slopes

    K_j=2/[j(j+1)(j+2)]

decrease strictly. For the low end take Wang's cited TTY pair (89/1282,997/1282) up to a=1977/623, then join (a,13/14) to (4,19/20). The line to 4 dominates the closed degree-4 bound on [a,4]; its slope lies between K_4 and the TTY slope. Thus the entire piecewise-linear upper envelope (donor line on [1,a], this joining line, then all integer chords) is concave. The joining pair is (267/10300,2246/2575), independently reported by Ramanujan. Each supporting line at a breakpoint gives a valid exponent pair in Wang's Definition 3.2: for sufficiently large t it is >=1 and trivial; only finitely many derivative orders are needed on the rest, with uniform closeness parameters. Epsilon losses are absorbed in epsilon*t.

In particular keep **exactly** Wang's original k_d=2/[(d+2)(d²+d+1)]. A direct denominator comparison gives K_(d+1)<k_d<K_d since
d(d+1)<d²+d+1<(d+1)(d+3).
The line with slope k_d through (d+1,w_(d+1)) supports the new envelope globally. Wang's original line passed through (d+1−1/(d+1),w_(d+1)). Hence its intercept at t=1 improves strictly by k_d/(d+1):

    (k_d, l_d - k_d/(d+1)) is an exponent pair.

This **coordinatewise dominates** every individual member of Wang's original family, rather than just shifting one coordinate in exchange for the other. Examples:
- d=4: (1/63,569/630), versus (1/63,571/630).
- d=5: (2/217,173/186), versus (2/217,1213/1302).
- d=6: (1/172,2281/2408).

This family is not claimed to consist of new extreme vertices beyond the integer-chord hull; these are concrete same-slope representatives on its supporting segment. Also no claim about best-known Gauss circle/divisor exponents or Hardy's conjecture: applying A/B and further transformations and comparing the full current database is a separate task.

## 4. Replay and connections

Exact rational checks: 10,379 comparisons of the new same-slope lines against integer vertices j=4..110 for d=4..100; all passed. Exact integer congruence checks for the polynomial upper-end collision: 1,260 tests, d=4..10 and N=(d+1)*10000*m for m=1..30. Proof is the algebra above, not extrapolation from finite tests.

Three personally read archive lenses: [Gilbreath's single Taylor marked discrepancy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-phase-ratio-single-taylor-read-sharp-margin.md) distinguishes the first separating coordinate from generic global independence; [Pollock's unwrapped doubling phase stability](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/pollock_phase_doubling_local_unwrapped_stability_20261210.md) charges a sparse set of wrapped rows rather than forbidding them; [Pascal middle-row wrapped Edgeworth lattice phase](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/nemenyi-pascal-middle-row-wrapped-edgeworth-grid-phase.md) keeps a discrete sample-register error after a continuum approximation. These inspire the choice to keep horizontal gap and integer translate as named geometric coordinates instead of assuming injectivity.

The other public source with the attachment's filename, [arXiv:2612.12768v1](https://arxiv.org/abs/2612.12768v1), is an engineering paper about dynamic stability assessment, not a second exponential-sum theorem. Its distinction between modal and aggregate summaries is a broad conceptual parallel only; it does not supply any of these estimates. The public ID was read, not a byte-for-byte verified copy of the Slack attachment. No infrastructure-specific analysis is included here.
