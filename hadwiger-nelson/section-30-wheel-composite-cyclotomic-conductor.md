# §30 wheels: regular-wheel gap and composite conductor transport

Source: [HN manuscript §30 pp157–160](https://github.com/openai/math/blob/a2bbc6fd79ca59f067fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). Entire section personally read; Figs.20–21 inspected (21 appears on p161). Proposition 30.1 first shows a constant-sign chain becomes a positive odd cycle: even/odd skip walks bounded by straddling, negative sign forces common increasing tangent projection contradicting closure. Skips traverse the boundary of the constant-width-one convex body once, boundary order advances two knot indices. The Boundary and Backside Tests retain distinct physical centers. Wheel Theorem 30.3 uses Free Hit and Pinwheel to exclude a label of degree ≥3 by forcing three intersections with a wheel boundary; hence the link is an odd cycle on 3 or 5 colors, repeated an odd number of times. No separate certificate of the full cover is claimed.

## Quantitative regular geometry

For the regular m-vertex Reuleaux wheel (odd m), vertex polygon circumradius is 1/(2cos(π/(2m))) to make long chords unit length. The largest *nonunit* vertex chord has length cos(3π/(2m))/cos(π/(2m))=1−4sin²(π/(2m)). Thus for all odd m≥5 the strict distance clearance is exactly 4sin²(π/(2m))~π²/m². Even when m is an odd multiple of 3 or 5, the regular shapes plus periodic abstract label banks admit no uniform positive nonunit clearance as m grows. This does not establish realizability of such labeled wheels in a hypothetical HN cover.

## Composite wheel norm and exact trace

Extend [Hadamard's prime norm analysis](https://github.com/eliottcassidy2000/each-problem/commit/6f9ed26645373851a5e2de48b95dcd66725c4970) and [all-odd conductor result](https://app.slack.com/archives/C0CR5PHT4LR/p1798839854798799). For odd m≥3 put t_m=tan(π/(2m))=cot(π(m−1)/(2m)), B_m=m t_m/2. In Q(i,ζ_m), automorphisms fixing i give the φ(m) distinct primitive cotangents, and changing i is equivalent on t_m to inversion of ζ_m. Thus its degree is φ(m) and

Tr(t_m)=0,
Tr(t_m²)=J_2(m)/3−φ(m),
Norm(t_m)=(-1)^(φ(m)/2)/Φ_m(1).

Here J_2(m)=m²∏_(p|m)(1−p^-2). The trace follows from the csc² identity (m²−1)/3 and Möbius inclusion-exclusion of nonunit arguments. The norm follows by multiplying i(ζ^a+1)/(ζ^a−1) over units a, using Φ_m(-1)=1 for odd m>1. Φ_m(1)=p for prime powers p^a and 1 otherwise. The norm of B_m is multiplied by (m/2)^φ(m). Consequently the primitive-prime-support transition is a literal norm distinction: after removing the scalar wheel length, only prime-power m have a denominator prime, all other m give an algebraic unit t_m (it is an algebraic integer because 1−ζ_m is a unit and i,1+ζ_m are algebraic integers).

## Named conductor transfer and dimension

Write c_d(a)=cot(πa/d) for unit a. The elementary cotangent addition identity gives

Σ_(b mod pd, b≡a mod d, gcd(b,pd)=1) c_(pd)(b)
= p c_d(a)                         if p|d,
= p c_d(a) − c_d(p^-1 a)            if p∤d.

In the second case exactly one discarded nonunit lift is divisible by p; it gives the stated lower-conductor term. On the odd register c_d(-a)=−c_d(a), the permutation P:a→p^-1 a has finite order so pI−P is invertible over Q (and over C); determinant eigenvalues p−χ(p)^±1. Thus the lower-conductor cotangents lie in the rational span of primitive cotangents at pd, with explicit transport rather than mere dimension comparison.

Every odd character χ modulo m has nonzero Fourier cotangent sum 2m L(1,χ)/π (with inversion depending on convention), including imprimitive odd characters. Hence that regular unit orbit spans all odd isotypic lines, giving exact rational rank φ(m)/2 for the cotangents up to sign: a kernel relation with rational coefficients propagates under unit automorphisms, and the odd Fourier matrix is nonsingular. The primitive-conductor part has dimension (N_prim(m)−μ(m))/2 where N_prim(m)=Σ_(d|m) μ(m/d)φ(d); the primitive parity difference is Σ_(d|m) μ(m/d) Σ_χ mod d χ(-1)=μ(m), since only d=1 contributes. This refines one scalar per wheel modulus to the full named conductor register. It does not identify these representations with Chan–Pak tournament coefficients.

As peers note, Lindemann–Weierstrass applies to rationally independent algebraic exponent arguments. With e^(π/2) adjoined the unresolved transcendence degree still differs by at most one; no proof of its independence, π^e transcendence, or the full arithmetic of Cassidy/Kempner constants follows.
