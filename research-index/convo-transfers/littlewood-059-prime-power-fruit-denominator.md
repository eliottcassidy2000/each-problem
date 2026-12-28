# Passage 59 — prime-power denominator rigidity of the reciprocal fruit triangle

Read the full supplied conversation passage, lines 29,760–30,416. The dyadic fruit theorem, ABC prime-packet gluing, S3 action and barycentric positivity are distinct layers; the following combines the integrality and positivity layers for all prime powers.

## Theorem
Let x,y,z be positive rationals summing to 1, whose reciprocals are the sides of a weak triangle. Suppose the primitive common denominator is a prime power D=p^k and N=(1/x+1/y+1/z)/2−3 is an integer. Up to permutation the only solutions are (1,1,2)/4 and (1,2,2)/5, each N=2. The latter is degenerate, so the first is the unique strict solution. In particular every strict integral fruit score other than 2 requires at least two distinct prime factors in its normalized denominator.

Write x=a/D,y=b/D,z=c/D, with a+b+c=D and gcd(a,b,c)=1. Set K=2(N+3), a positive even integer. Then D(ab+ac+bc)=Kabc.

At any prime ℓ≠p dividing a numerator, at least one numerator is a unit by primitivity. If just one is divisible, the left-side valuation is zero and the right positive. If exactly two are divisible with unequal valuations, the valuation of the left is strictly smaller than their sum, again impossible. Thus each such prime occurs in precisely two numerators with equal valuations. This is a literal shared-packet decomposition.

### Odd p, with p dividing a numerator
It divides at most one numerator, since two would force all three by the sum. Rename so c has valuation v>0. The preceding packet rule gives a=AB,b=AC,c=p^v BC, with pairwise coprime positive A,B,C all prime to p. Substitution gives
p^k[A+p^v(B+C)]=K p^v ABC.
Thus k=v+t, t=v_p(K); set h=K/p^t, a positive even integer. We have
A+p^v(B+C)=hABC,
A(B+C)+p^vBC=p^{v+t}.
The second equation implies p^v divides B+C; the first implies A divides B+C. Hence B+C=p^v A d for an integer d>0. Equations reduce to
A²d+BC=p^t,  1+p^{2v}d=hBC.
The reciprocal triangle inequality |1/a−1/b|≤1/c gives |B−C|≤A/p^v.
For A≥2, use BC=((B+C)²−(B−C)²)/4 to obtain
BC≥p^{2v}d · (A²d/4)(1−1/(p^{4v}d²))≥(80/81)p^{2v}d.
But h≥2 implies BC≤(1+p^{2v}d)/2≤(5/9)p^{2v}d, a contradiction.
For A=1 the difference bound is strictly below one, giving B=C; coprimality gives B=C=1, which requires 2=p^v d, impossible for odd p.

### Odd p not dividing any numerator
Now a=AB,b=AC,c=BC by the same shared-prime rule. The equation is
p^k(A+B+C)=KABC.
Since p is coprime to ABC, K/p^k=h is a positive even integer and h=(A+B+C)/(ABC). With all A,B,C=1 the ratio is 3, not even. Otherwise arrange A≥2; then h=1/(BC)+1/(AC)+1/(AB)≤1+2/A≤2. Equality requires A=2 and B=C=1. This gives D=5,K=10,N=2 and reciprocal sides proportional to (1,1/2,1/2), exactly degenerate.

### p=2
The prior all-integer dyadic theorem (passage 52, https://github.com/eliottcassidy2000/each-problem/commit/174d34636560db76eb60c8a949a2658499f70aae) also applies to weak triangles: its square bound v≤16/3 still forces the positive odd square v=1, and |A−B|s≤1 with s≥2 still forces equality of the numerators. The sole solution is (1,1,2)/4 with N=2. D=1 is impossible for three positive numerators summing to D.

Converses by direct evaluation. The theorem is proved at arbitrary precision; it does not assert that arbitrary mixed-prime denominators suffice.

## Independent exact replay
340 prime-power denominations D≤2048; 7,857,169 primitive sorted weak-triangle triples. Only [4,1,1,2,2] and [5,1,2,2,2] pass the integer score test. Replay:
```python
from math import gcd, isqrt
for p in range(2,2049):
    if any(p%j==0 for j in range(2,isqrt(p)+1)): continue
    D=p
    while D<=2048:
        for a in range(1,D//3+1):
            for b in range(a,(D-a)//2+1):
                c=D-a-b
                if gcd(gcd(a,b),c)>1 or b*c>a*(b+c): continue
                L,R=D*(a*b+a*c+b*c),2*a*b*c
                if L%R==0: print(D,a,b,c,L//R-3)
        D*=p
```

## Connections
The shared prime-packet decomposition is the same kind of named information as [Fermat Gaussian packet choices](https://github.com/eliottcassidy2000/each-problem/commit/6b6142ecc86f8fa6b3a2e3261fd2b754bc6ac20e), but triangle inequality now forces actual magnitudes, not merely congruence. Compare [fruit tetrahedron Smith](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fruit_tetrahedron_smith_20261206/TETRAHEDRON.md), [dyadic Zeckendorf smoothing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/dyadic_zeckendorf_ternary_smoothing_20261207/README.md), and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The explicit bound is what a mere CRT gluing argument lacks. Conversely, this does not establish Legendre, Fermat-prime completeness, or a general score construction.
