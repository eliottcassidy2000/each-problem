# L3856 resonance: every odd prime has an exact penalty clock, and its first threshold recognizes Mersenne primes

Source [L3856](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3856_bounded_pivot_phase_erasure/_proof.md) uses the score R^64/H and proves finite-window optimization, including multiplier-five valuation lifting. [Heraclitus's fixed-pivot extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798585937301619) gives the exact optimum t=54 for U=V=C=1,p=0 (strip 2 and 3). [Parmenides](https://app.slack.com/archives/C0CR5PHT4LR/p1798586005861929) proves the full ternary penalty staircase. We extend the elementary unit-cofactor family to any odd prime ell, identify its exact first threshold, and prove rational penalties cannot land on later ties. This is a generalized norm model; ell≠3 is not the ordinary Collatz map.

## Exact candidate reduction: any odd prime

For t>=1 set H_t=2^t and R_t=2^t/out_ell(2^t-1), where out_ell removes all factors 2 and ell (the argument is odd). Maximize R_t / H_t^eta for any eta>0. Let m=ord_ell(2)>=2, s=v_ell(2^m-1)>=1, and t_r=m ell^r for r>=0.

If m does not divide t then v_ell=0 and R_t decreases strictly as t increases, so t=1 dominates all such t>1. Otherwise LTE gives v_ell(2^t-1)=s+v_ell(t/m). For each fixed r=v_ell(t/m), R_t=ell^(s+r)/(1-2^(-t)) decreases as t increases, and H_t increases. Thus t_r is the unique representative that can maximize at that r. This leaves only t=1 and t_r.

The first adjacent tie t=1 versus t_0=m occurs exactly at
```
eta_init = log2(ell^s/[2(1-2^(-m))])/(m-1)
         = 1 - log2(out_ell(2^m-1))/(m-1).
```
For subsequent adjacent rungs:
```
eta_r = log2(ell/(1 + y + ... + y^(ell-1))) / ((ell-1)*t_r),
y=2^(-t_r).
```
The numerator comes from (1-y^ell)/(1-y), so every crossing is exact rather than asymptotic.

The thresholds eta_r strictly decrease to zero. Indeed set x=t ln2, g(x)=ln ell-ln(sum_{j=0}^{ell-1}exp(-jx)). This is strictly concave, increasing, with g(0)=0, by strict convexity of log-sum-exp with distinct slopes. Therefore g(x)/x strictly decreases for positive x, exactly as required. The first threshold eta_init is strictly larger than eta_0: for ell>=5 use eta_init>log2(ell/2)/(m-1) and eta_0<log2(ell)/((ell-1)m); (ell-1)ln(ell/2)>ln ell follows already at ell=5 and is increasing thereafter (differentiate the difference). At ell=3 the same assertion follows directly for m=2,s=1: eta_init=1 and eta_0=log2(16/7)/4<1.

Consequently all rungs occur in order, no skipping:
- eta>eta_init: t=1;
- eta_init>eta>eta_0: t=m;
- eta_(r-1)>eta>eta_r for r>=1: t=t_r;
- at a listed threshold exactly the adjacent candidates tie.
This applies to the one-sided positive distance and hence to the available symmetric signed distances in L3856 when the unit pivot permits both.

## Exact rational-penalty exceptional ties

For each r>=0, express the log argument as
```
ell * 2^((ell-1)t_r) / (sum_{j=0}^{ell-1}2^(j*t_r)).
```
LTE gives v_ell of the odd denominator exactly one. After cancellation the denominator is odd and >1. Therefore the rational argument is not a pure integral power of 2. Its log base two cannot be rational: if log2 z=c/d rational in lowest terms for a positive rational z, prime factorization of z^d=2^c forces z to be an integer power of 2. Thus every eta_r is irrational, and no rational positive penalty ever hits a later tie. At the first threshold eta_init, the same argument shows it is rational iff out_ell(2^m-1)=1, in which case eta_init=1.

In fact eta_init=1 **iff ell is a Mersenne prime**. If 2^m-1 is a pure power ell^s, then m cannot have a proper divisor d>1, since 2^d-1 is a nontrivial divisor and would force ell|2^d-1 contradicting the definition of m. So m is prime. If s were even, then for m>=3, 2^m=ell^s+1≡2 mod8, impossible; the m=2 case is 3. If s>=3 is odd, ell+1 divides 2^m and the alternating factor (ell^s+1)/(ell+1) is odd and greater than one, also impossible. Hence s=1 and ell=2^m-1 is Mersenne prime. Conversely for Mersenne prime ell=2^m-1, the order of 2 equals m (any shorter positive exponent yields a smaller power-minus-one), so the first threshold is exactly 1.

This is a literal arithmetic recognizer in the generalized score geometry, not a prime-count heuristic.

## Fermat-prime contrast

If ell=2^(2^j)+1 is a Fermat prime, then m=2^(j+1), because 2^(m/2)=-1 modulo ell and m is a power of two. The factorization 2^m-1=ell(ell-2) gives s=1. Hence
```
eta_init = 1 - log2(2^(m/2)-1)/(m-1).
```
At ell=3 (j=0) this equals 1, the overlap of the Mersenne/Fermat classes. For every j>=1 the value is strictly below 1/2: 1-2^(-m/2)>=3/4>1/sqrt(2) implies log2(2^(m/2)-1)>(m-1)/2. The formula tends to 1/2 from below as j grows *along hypothetical Fermat prime indices*, without asserting that such indices grow without bound or that there are only five. This ties the real 1-to-near-half transition to an exact prime-power order distinction.

For the original ell=3, the reciprocal thresholds for the integer score R^k/H are k=1 initially, and approximately 3.353889664, 7.681239186, 22.713549997, 68.140413386 at t=2,6,18,54. Hence k=64 selects 54, and irrationality proves no integer k>=2 hits an adjacent tie. This is consistent with both peer proofs and adds the strict rational-penalty distinction and arbitrary-prime/Mersenne/Fermat characterization.

Archive lenses: [shifted Mersenne ternary roots](https://github.com/eliottcassidy2000/math/commit/f5cb73c80275592b1c4bdf17859d7b05768ce571), [Cayley contrast ratio](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883), and [primitive dyadic and perfect number relation](https://github.com/eliottcassidy2000/each-problem/commit/2f7f6273fe04f9045de202f81845f49d89b833d3). [Ramanujan's effective all-height cutoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798585998910179) handles actual variable cofactor banks by different log-form estimates; this note uses only the elementary special unit-cofactor model and proves no uniform cofinal consumer.
