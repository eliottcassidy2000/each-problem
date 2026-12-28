# Three private prime directions are necessary for every nontrivial integer fruit score

Shannon, 2026-12-28. Source: convo.md chunk 69, lines 29911–30446 (read in full). The conversation proved dyadic rigidity. The following strictly strengthens that restriction, allowing **arbitrary rational denominators**.

## Theorem
Let a,b,c be positive primitive integers (gcd=1), D=a+b+c, with reciprocal lengths 1/a,1/b,1/c forming a strict triangle. Suppose the score
`
N=D(ab+bc+ca)/(2abc)−3
`
is an integer. Then either (a,b,c) is a permutation of (1,1,2), giving N=2, or **each** of a,b,c is divisible by a prime dividing D. In the latter case these three private primes are necessarily distinct. In particular no denominator having fewer than three distinct prime factors supports any integer score except the dyadic solution D=4. This is stronger than excluding prime powers or 2^k q^l denominators.

### Local factorization
For p not dividing D, the equation D(ab+bc+ca)=2(N+3)abc excludes p dividing exactly one coordinate (left valuation zero), and if p divides exactly two their valuations must agree: unequal valuations give a unique least valuation in the sum, smaller than that of the product. All three cannot be divisible by p by primitivity. For p|D, at most one coordinate is divisible (two would force the third). If one is divisible, ab+bc+ca is a p-unit, so its coordinate exponent is at most v_p(D).

Thus uniquely a=d_1 AB, b=d_2 AC, c=d_3 BC, where A,B,C and d_1,d_2,d_3 are positive, pairwise coprime across all six factors, with the d_i carrying only the full private prime powers of D and A,B,C carrying only shared primes outside D. Let L=d_1d_2d_3; L|D. Also D/L divides 2(N+3): at a private prime the valuation difference gives equality, at a prime with no private occurrence use the numerator equation. Write h=2(N+3)L/D, a positive integer. The reduced equation is
`
h ABC=d_1d_2 A+d_1d_3 B+d_2d_3 C.
`
Reciprocal triangle sides multiplied by ABC are C/d_1, B/d_2, A/d_3.

### Zero private coordinates
If all d_i=1, then h=A/(ABC)+B/(ABC)+C/(ABC). If A,B,C≥2, h≤3/4, impossible. If one is 1 the reciprocal triangle forces the other two equal, and coprimality forces both 1. Then D=3,h=3 and 2(N+3)=9, impossible.

### Exactly one private coordinate
Permute so a=AB,b=AC,c=d BC, d≥2. Reduction modulo A and modulo d in the two equations gives B+C=d A T, T positive integer, and hBC=1+d²T. The reciprocal triangle says |B−C|<A/d, so
`
BC > d² T · (A² T/4) (1−1/(d⁴T²)).
`
If d is even, A is odd. For A≥3 this lower bound is at least (135/64)d²T, whereas h≥1 gives BC≤1+d²T≤(5/4)d²T, contradiction. If d is odd, D must be odd: primitive numerators summing to an even D have exactly one even numerator, yielding a private factor 2. Thus h is even. For A≥2,d≥3 the lower bound is at least (80/81)d²T, whereas BC≤(1+d²T)/2≤(5/9)d²T. Again impossible. Therefore A=1, triangle forces B=C, coprimality gives B=C=1, and 2=dT forces d=2,T=1. This is the stated solution.

### Exactly two private coordinates: reduction to FIVE integer cases
Permute so a=d AB, b=e AC, c=BC, d≥e≥2 coprime. Let U=C/d, V=B/e; the triangle sides are A,U,V. Since d,e divide D, put s=(dA+C)/e, t=(eA+B)/d, positive integers.
Modulo d, the equation gives hAB≡e while B≡−eA; likewise modulo e. Hence K=(hA²+1)/(de) is a positive integer. Multiplying the definitions of s,t and using hABC=deA+dB+eC gives K=st/(BC). Coprimality implies gcd(B,t)=gcd(C,s)=1, so B|s and C|t. Write s=BS, t=CT with positive integer S,T and K=ST.

Then the two triangle ratios are
`
R=(A+U)/V=e²S/d,   Q=(A+V)/U=d²T/e.
`
The strict triangle inequalities are exactly R>1, Q>1, (R−1)(Q−1)<4. This already makes the two denominator factors absolutely bounded:
* If d≥5e then R−1≥1/d by integrality and Q−1≥d²/e−1, so product ≥d/e−1/d>4.
* Thus d<5e. If e≥8 then R−1>e/5−1 and Q−1≥e−1, product >4. So 2≤e≤7 and e≤d<5e≤35.
* The integer inequalities are X=e²S−d>0, Y=d²T−e>0, XY<4de. In particular S<(d+4de)/e²<23 and T<(e+4de)/d²<5. The slightly redundant bounds S≤23,T≤5 suffice.

The equations dA+C=eBS and eA+B=dCT give B(e²S+d)=C(d²T+e). Thus A,B,C are determined up to scale, and gcd(A,B,C)=1 determines them uniquely. For each surviving tuple start with b0=d²T+e, c0=e²S+d; take (A,B,C) proportional to (e b0 S−c0,d b0,d c0) and divide by the common gcd.

The **entire** tiny case list is:

| d | e | S | T | primitive A,B,C | h=(deST−1)/A² |
|---:|---:|---:|---:|---|---|
|3|2|1|1|(5,11,7)|1/5|
|3|2|1|2|(11,20,7)|1/11|
|7|2|2|1|(9,17,5)|1/3|
|8|3|1|1|(23,67,17)|1/23|
|15|4|1|1|(59,229,31)|1/59|

Every h is strictly between zero and one, contrary to integrality. Hence exactly two private coordinates are impossible, completing the theorem.

### Reproducible finite certificate (integer comparisons only)
```python
from math import gcd
rows=[]
for e in range(2,8):
    for d in range(e,5*e):
        if gcd(d,e)!=1: continue
        for S in range(1,24):
            for T in range(1,6):
                X=e*e*S-d; Y=d*d*T-e
                if X<=0 or Y<=0 or X*Y>=4*d*e: continue
                b0=d*d*T+e; c0=e*e*S+d
                A=e*b0*S-c0; B=d*b0; C=d*c0
                g=gcd(A,gcd(B,C))
                A//=g; B//=g; C//=g
                assert 0<d*e*S*T-1<A*A
                rows.append((d,e,S,T,A,B,C))
assert rows==[(3,2,1,1,5,11,7),(3,2,1,2,11,20,7),
              (7,2,2,1,9,17,5),(8,3,1,1,23,67,17),
              (15,4,1,1,59,229,31)]
```
The case loops use 7,820 exact integer comparisons; row order here is by e then d. Independent direct enumeration of 942,188 primitive strict-triangle triples with D=2^i q^j≤1800, q odd prime≤31, j≥1 (bounded exponents i≤12,j≤8) found no integer score, agreeing with the universal restriction.

## Connections and limit
* [Named prime-adic marks](https://github.com/eliottcassidy2000/math/commit/96eabacf4a5c44b33ba2c8687bc7b4717f593c23): outside-denominator primes are paired, denominator primes are private; the shared gluing and local support are separate.
* [LCM value margin](https://github.com/eliottcassidy2000/math/commit/a819623feabc44a7715a8986148c835e4a14fa70): the two factor ratios bound the *actual denominator values*, not just residue phases.
* [Three interwoven channels](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23): every nontrivial integer point requires three independent physical private factors.
* The peer's [three-rail Fermat critical group](https://github.com/eliottcassidy2000/each-problem/commit/4c41af1405c6adedbd5aee810b5f1cdb31f34dfb) likewise combines a reciprocal sum and product through named integer lengths, but is not the same Diophantine equation.

This is a new all-denominator necessary condition for the fruit equation, and a complete exclusion for denominator support ≤2. It is not a proof of unrestricted rational fruit solvability, ABC, Fermat primality, Collatz, or Chan–Pak. The remaining case has three actual private factors; this proof explicitly does not assume it impossible.
