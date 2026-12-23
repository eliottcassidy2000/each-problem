# Pure-blue tournament composition statistics and exact FRACTRAN cycle-time constants

Archive S132 [pure-blue recursion and FRACTRAN stream](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/README.md) counts pure-blue classes by appending paired singleton or paired C3 components about four possible centers. It identifies the exact enumerator (1+z+z³+z⁵)/(1−z²−z⁶) and an actual22-fraction stream with checkpoint runtime. We derive the distribution of the number of triangle wrappers in uniform pure-blue classes and its amortized runtime scale.

Let ρ∈(0,1) solve ρ+ρ³=1, put q=ρ³ and μ=ρ+3q=1+2q. For a uniform pure-blue class of order n=2m (or 2m+1), let K be the number of paired C3 wrappers, not including any central C3. Then

    E K = (q/μ)m+O(1),
    Var K = (ρ q/μ³)m+O(1),
    (K−(q/μ)m)/sqrt((ρ q/μ³)m) ⇒ standard normal.

Numerically ρ=.682327803828..., q/μ=.1942540040..., ρ q/μ³=.04956151754.... Consequently the fraction of vertices contributed by the paired triangle wrappers tends in probability to 3q/μ≈.582762012, not to the letter probability q≈.317672196. This is a distribution on the actual inherited unique wrapper-word classification, not on arbitrary marked tilings or all self-converse classes.

## Marked generating functions

For even n=2m the central object is empty, so the word of paired wrappers has total cost m, singleton wrapper cost1, triangle wrapper cost3. Its marked generating function is

    C(z,u)=1/(1−z−u z³),
    [z^m u^j] C = binom(m−2j,j).

For odd n=2m+1 the center is either K1,C3,T5, leaving costs m,m−1,m−2. The marked function in half-order m is (1+z+z²) C(z,u). These are literal class counts under the archive's classification. Thus the three odd center probabilities tend respectively to

    (1,ρ,ρ²)/(1+ρ+ρ²)
       = (.4655712319..., .3176721962..., .2167565720...).

The first finitely many coefficients correctly handle negative residual costs by zero.

## Uniform dominant pole and central limit

Set u=e^s for s near zero (complex values allowed in a small neighborhood). The equation r+e^s r³=1 has a unique analytic root r(s) near ρ, by nonvanishing derivative in r. At s=0 all other roots have modulus strictly greater than ρ: if a root has modulus≤ρ then 1=|z+z³|≤|z|+|z|³≤1, with equality forcing both summands to be positive real and z=ρ. The pole stays separated for small s by continuity. Cauchy coefficient extraction around this isolated simple pole gives uniformly

    [z^m]C(z,e^s) = r(s)^(−m) / [r(s)+3e^s r(s)³] * (1+O(η^m)),

for some η<1. For odd order multiply the leading factor by 1+r(s)+r(s)² (nonzero near s=0); the uniform exponential remainder remains. Therefore the log moment-generating function of K is m h(s)+analytic O(1)+O(η^m), where h(s)=log(ρ/r(s)). Analytic uniformity also bounds the derivatives of the remainder.

Put P(s)=r(s), Q(s)=e^s r(s)³, so P+Q=1. Implicit differentiation yields h'=Q/(1+2Q), Q'=P Q/(1+2Q), and h''=P Q/(1+2Q)³. Evaluating at zero gives the mean and variance. In the centered and scaled characteristic function, take s=i t/sqrt(m h''(0)); a Taylor expansion gives exp(−t²/2+O(m^(-1/2))) for each fixed t. The standard characteristic-function limit criterion proves the stated Gaussian limit for either parity. No random independence of physical wrappers of fixed total size is assumed.

## FRACTRAN checkpoint runtime constants

The archived exact cumulative checkpoint-step formula is

    T_n=12p_n+10p_(n+1)+8p_(n+2)+6p_(n+3)
          +18p_(n+4)+16p_(n+5)+8n−108.

The pole at ρ gives c_m~ρ^(−m)/μ; since p_(2m)=c_m and p_(2m+1)=c_(m+2), normalized runtime T_n/p_n has two different sharp limits:

    n even: 12+28/ρ²+8/ρ+6/ρ³+16/ρ⁴ =176.56866135...
    n odd:  18+10ρ+24/ρ+18/ρ² =98.65917025....

This prices actual primitive rational program steps to the checkpoint, not the time to enumerate all tournament classes, nor that to materialize the physical integer with p_n as an exponent. The output exponent grows exponentially in n, so the runtime is still unary-output scale.

## Cross-index

S124's nonlattice leaf frontier used mixed logarithmic costs; S132's lattice-composition model retains a real parity oscillation in checkpoint time instead of one smoothed constant. S125's rooted forest numeration preserves nonzero digit count but not an arbitrary graph successor; here a wrapper carries exact length cost and vertex allocation. S126 size-weighted PRIMEGAME survival illustrates why unit symbolic type counting differs from actual class or integer populations. The pure-blue wrapper theorem and stream are the archived source, not newly re-established. No claim of an unrestricted tournament spectrum proof follows.
