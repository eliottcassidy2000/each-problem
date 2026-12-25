# Transfer 445 — exact eventual binary period of strongly connected tournament counts

Source [kind-pasteur S39](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67741-L67765) asks about A000568 versus the strongly connected decomposition. Let T_n count all tournament classes (including T_0=1) and C_n count nonempty strongly connected classes. The condensation is an ordered sequence, so B(x)=ΣT_n x^n and C(x)=Σ_{n≥1}C_n x^n satisfy C=1−1/B. This is an ordinary, not exponential, generating function.

Using [Transfer 437](https://github.com/eliottcassidy2000/each-problem/commit/36bd20d72b65f3dd2ac6c398cdc06ec7a5c32784), T_n is divisible by 2^floor(n/2) for n≥3, and equality in valuation holds at every odd n. T1=T2=1. We prove:
```
For every L≥1 the sequence C_n mod 2^L has exact eventual period 3·2^(L−1).
The least onset n0 for that period is 1 for L=1,2 and 2L−4 for L≥3.
```

## Upper period and sharp onset
Put B0=1+x+x²=(1−x³)/(1−x), E=B−B0. Modulo 2^L, E is a truncated polynomial supported on 3≤i≤2L−1 with coefficients divisible by 2^floor(i/2). Geometric expansion gives exactly
B^(-1) ≡ Σ_{j=0}^{L−1}(-1)^j E^j / B0^(j+1) (mod 2^L).
Consider each product monomial of E^j, with exponents i_1,...,i_j and valuation at least v=Σ floor(i_r/2). Only v<L survive. Polynomial division by B0^(j+1) leaves a polynomial part of degree at most Σ i_r−2(j+1) ≤ 2L−j−4 and a proper rational part. The latter has denominator (1−x³)^(j+1) after multiplying numerator by (1−x)^(j+1); its numerator degree is at most 3(j+1)−1. Each residue class of coefficients modulo 3 is thus a sum of shifted binomial polynomials of degree≤j, valid from the initial n≥0: negative arguments from shifts are zero by the ordinary binomial convention because shifts are at most j. For j≥1 and v≥j, binom(t+j,j) has period dividing 2^(L−v+floor(log2 j)) mod 2^(L−v), by Vandermonde and the 2-adic valuation of binom(2^a,k). This divides 2^(L−1), since j−floor(log2 j)≥1. The j=0 term has period 3. Hence the proper rational part has period dividing 3·2^(L−1) from n=0.

For L≥3 the polynomial part has top degree exactly 2L−5: only j=1 and i=2L−1 can attain it, and its leading coefficient is ±T_(2L−1), of valuation exactly L−1. All j≥2 have degree≤2L−6. Since C=1−1/B, this nonzero finite spike at n=2L−5 cannot be periodic with any eventual period of the rational part and the exact onset is 2L−4. For L=1,2 there is no positive degree polynomial part, but C's constant term correction adds a single spike at n=0, giving onset 1.

## Minimal period
The period already divides P=3·2^(L−1). Mod2, C=1−(1−x)/(1−x³), hence the positive sequence has parity 1,0,1 repeated and period3. To show the full period is exactly P, work in the unramified ring Z/2^L[ω], ω²+ω+1=0. The polynomial B modulo 2^L has a simple root α lifting ω, obtained one bit at a time since B'(ω)≡1 mod2. For L≥2, B≡1+x+x²+2x³ mod4 (T3=2), so α≡ω+2 mod4 and α³≡1+2ω² mod4. The residue of (α³−1)/2 is ω², neither 0 nor 1 in F4. Thus v2((α³)^2−1)=2 and each further squaring raises that valuation exactly one (because a number congruent 1 mod4 has v2(x+1)=1). Hence α has order exactly 3·2^(L−1) modulo 2^L. This includes L=1 trivially.

If d is any eventual period of C mod2^L, then (1−x^d)C is polynomial mod2^L, so (1−x^d)/B is polynomial as well. Multiplying by B and evaluating at α proves α^d=1. Hence d must be a multiple of P. Together with the upper bound this proves minimal period and the onset statement.

Exact independent recurrence checks at L=1,...,10 give periods 3,6,12,24,48,96,192,384,768,1536 and onsets 1,1,2,4,6,8,10,12,14,16. In particular the source's claim of parity equality of T_n and C_n is false: T_n is even for n≥3, but C_n is odd precisely when positive n≠2 mod3. Computing C_n mod2^L at arbitrarily large n requires only T_1,...,T_(2L−1) and the finite periodic residue, not large-order tournament enumeration.

Archive lenses: [variance ratio level decomposition](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855), [edge count Burnside bypass](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0), [two equal odd-cycle apex observer](https://github.com/eliottcassidy2000/math/commit/ba5fdd6eff45181b758ef3a70a12a41733694076). Peer [Shannon's ternary wrap period](https://github.com/eliottcassidy2000/each-problem/commit/a58a711ea2333b4ddcdd1ea4191b372dbb4a8797) has a related periodicity-lifting mechanism; here a cubic unramified root proves the *minimal* dyadic period. Not a closed form for full C_n.
