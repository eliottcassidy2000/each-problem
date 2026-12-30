# Equal-height Fermat–Weber octics: exact rational parameter and finite integer-height classification

## Scope and source audit

This is a new deduction from Tang–Li's five-site reflection-symmetric result, not an independent proof of their factorization theorem or of the general five-site problem. We read the actual [introduction](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/introduction.tex), [signed median selection](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/median.tex), [integer descents](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/docs/Descents.md), [proof guide](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/docs/Proof.md), and [formal-to-paper map](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/docs/TheoremMap.md). Their [review record](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/docs/Results.md) reports six-kernel acceptance of 17 targets, with no extra mathematical assumptions; we did not rerun the kernels. Their argument uses genus-one sections while Lean substitutes explicit quotient-ring and integer descents. The cited theorem says the admissible octic is irreducible or has precisely one irreducible quadratic and one irreducible sextic. We use exactly that conclusion.

## The complete rational equal-height parameter

Use centered reflected pairs `(-a,±b),(a,±b)`, with rational a,b>0. An axial fifth site does not change the stationarity octic. Scale by a, write B=b/a>0 and x for the centered abscissa divided by a. Define
```
q=(x+1)^2+B^2; R=(x-1)^2+B^2;
U=4(x+1)^2 R; V=4(x-1)^2 q;
F=(U+V-qR)^2-4UV.
```
Then F is reducible over Q **if and only if** there exists w in Q, w>0, with
```
B = |(w^2-3)(w^2+5)|/(16w).
```
Its unique monic irreducible quadratic factor is x²-y, where
```
y = (15-w^2)(1+w^2)^3/(256w^2).
```
For real nonfocal minimizers, this factor is the one selected by the signed stationarity equation exactly when w²<3; for w²>3, the minimum is in the sextic. Here and below a nonfocal minimum means one not at the axial site.

### Necessity

F is even in x. By uniqueness of the quadratic factor, replacing x by -x preserves that monic factor. Thus it is x²-y with rational nonsquare y. Work in the quadratic field Q(x), x²=y. All of x±1, q, R are nonzero: x±1 would make x rational; q or R zero would make x=-1±iB or x=1±iB, whose square is nonrational.

In an algebraic closure choose square roots of q and R with signs giving
```
r=(x+1)/sqrt(q), s=(x-1)/sqrt(R), r+s=1/2.
```
Such signs exist precisely because F=0: the product of (4(r+s)^2-1) and (4(r-s)^2-1) is F/(qR)^2. The identity r-s=2(r²-s²)=8xB²/(qR) puts both r and s in Q(x). Therefore the chosen sqrt(q) and sqrt(R) belong to Q(x) as well.

Write sqrt(q)=u+v x with u,v rational. Squaring gives uv=1 and u²+v²y=y+1+B². The other square root is either u-vx or -u+vx. The former is impossible: conjugating x to -x would send r to -s and s to -r, contradicting the sum 1/2. Thus sqrt(R)=-u+vx.

Substitution in r+s=1/2 now gives
```
4(u-vy)=u²-v²y,
y=(4v-1)/(v³(4-v)),
B²=(1-v²)²/[v³(4-v)].
```
As B>0, v is nonzero, v²≠1, and 0<v<4. Rationality of B is equivalent to v(4-v) being a rational square. Indeed divide the displayed equation by the rational square (1-v²)²/v². This is the rational-circle/Pythagorean chart; set v=4/(1+w²), w>0 rational. Substitution gives the two claimed formulas.

### Sufficiency

Conversely set v=4/(1+w²), u=1/v and y as displayed. The identities above reverse, giving (u+vx)²=q and (-u+vx)²=R for x²=y. Neither denominator is zero since q=0 or R=0 would require a nonreal y, yet y is rational. The equation r+s=1/2 follows directly from 4(u-vy)=u²-v²y and the chosen square roots. Hence F vanishes on x²-y. By the cited theorem the factor must be irreducible and the complementary sextic is irreducible. The exceptional values w²=3 and w²=15 are not rational squares, so do not give additional branches.

### Physical sheet

If w²>15, y<0 and the quadratic has no real roots. Otherwise y>0. At positive x=sqrt(y) the chosen square root u+vx is positive and -u+vx is positive exactly when y>1/v⁴. Its sign is determined by
```
y-1/v⁴ = 4(v²-1)/[v⁴(4-v)].
```
If v>1 (w²<3), both roots are physical positive square roots, giving the increasing physical sum S(x)=1/2. At -x both chosen roots are negative, giving physical S(-x)=-1/2. If v<1 (3<w²<15), the chosen roots have opposite signs; neither quadratic root can be a physical stationarity root. Indeed changing one sign cannot produce either ±1/2 unless r or s vanishes, which would force x=±1. Strict monotonicity of S now proves the minimizer assertion for every rational axial site z which is not itself the optimum. In the reduced family, the real roots selected by the geometry therefore switch between degree two and degree six, not merely between two roots of one factor.

## An integer-width finite divisor bank

Let a,b be positive integers, and w=h/j in lowest terms, h,j>0. Then
```
16 b h j³ = a |(h²-3j²)(h²+5j²)|.
```
The right-hand product is coprime to j, so j³ divides a. Its residue modulo h equals -15j⁴ before taking absolute value, so h divides 15a. Consequently for each integer half-width a there are finitely many possible integer heights with a reducible octic; an exact complete enumeration uses only j³|a, h|15a, gcd(h,j)=1, followed by the displayed integer equality. No search bound on b is needed. In particular a squarefree half-width forces j=1. The sieve preserves the prime powers, not just the set of prime divisors. This is a concrete cube-depth bridge to the earlier [powered divisor boards and 2–4–8 sandwich rank](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/littlewood-zeckendorf-divisor-board-and-sandwich-rank.md) and [F=U+S divisor-type versus weighted Smith board](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/cubic-floor-divisor-polarity-weighted-smith.md).

## The complete integer family in the paper

Their lattice pentagon is (-1,0),(0,±b),(8,±b), so a=4 and the physical center is 4. Since j³|4, j=1, and h|15 from the equation 4 b h=|(h²-3)(h²+5)|. Exactly four positive integer heights give reducible octics:

| h=w | b | root of f_b(Y), Y=(t-4)² | physical? |
|---:|---:|---:|---|
|1|3|7|yes|
|3|7|125/3|no, mixed|
|5|33|-175760/400|no, complex|
|15|851|-2424066960/3600|no, complex|

For clarity the exact fourth value is `(15-225)*226³/(16*225)=-2424066960/3600`; this fraction, rather than a decimal approximation, is used in replay.

The focal threshold is exactly b=19: the absolute value of S(-1) in original coordinates is
```
1/sqrt(1+b²) + 9/sqrt(81+b²).
```
It strictly decreases in b. At b=18, the summands exceed 2/37 and 25/56 respectively (squaring confirms both strict inequalities), whose sum exceeds 1/2. At b=19, they are less than 1/19 and 3/7, whose sum is below 1/2. Therefore the complete degree classification for positive integer b is
```
1: b≥19;
2: b=3;
6: b=7;
8: 1≤b≤18, b∉{3,7}.
```
This is an all-height strengthening of the four examples. In particular the octic is reducible at heights 33 and 851, although its stationary quadratic cannot affect the actual minimum and the axial focus is already optimal.

## Independent exact replay

For b=1,...,1000 we evaluated the homogeneous centered quartic in Y using BigInt, testing for a root modulo the primes listed below, all coprime to its leading coefficient -15. A rational root has denominator dividing 15 after reduction. The modular screen left exactly 3,7,33,851, and the four explicit fractions gave exact zero. The modular pass is only a check: the all-height proof above does not rely on the finite bound. Reproducible pseudocode (Python integers):

```python
P=[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313]
def f(b,N,D):
    W=(N+(16+b*b)*D)**2-64*N*D
    V=8*((N-16*D)**2+b*b*(N+16*D)*D)
    return (V-W)**2-64*(N-16*D)**2*W
assert [b for b in range(1,1001)
        if all(any(f(b,y,1)%p==0 for y in range(p)) for p in P)]==[3,7,33,851]
for w in [1,3,5,15]:
    b=abs((w*w-3)*(w*w+5))//(4*w)
    N=(15-w*w)*(1+w*w)**3
    D=16*w*w
    assert f(b,N,D)==0
```

## Three structural connections

* The exact conic chart v(4-v)=square is the same rational-circle parametrization behind the archived [Pythagorean semicircle](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/collatz_mod6_20260917_pythagorean_semicircle.md). Its integer lattice restriction truncates an otherwise infinite rational-parameter family at every fixed width; the rational chart does not prove a Collatz descent.
* The marked sign selection separates real physical and algebraic sheets just as the earlier [Riesel signed six-clock real oval](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/erdos-riesel-signed-six-clock-family-dense-j.md) distinguishes actual real choices from unmarked polynomial information. Here there are exact separating thresholds w²=3,15 and the finite focal cutoff 19; none is a proof of a Riesel covering.
* The integer denominator split j³|a and numerator filter h|15a exhibit the same named-prime principle as the divisor-board/2–4–8 construction. The spectral degree of the whole eliminant alone is insufficient: the ordered root selection is additional geometric information, akin to the named endpoint information in tournament theta registers.

The next problem is the unequal-height rational quadratic locus. The even involution in x which forces x²-y disappears there, so the above proof cannot be applied unchanged.
