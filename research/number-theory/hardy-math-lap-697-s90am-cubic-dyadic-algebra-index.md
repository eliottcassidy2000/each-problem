# Transfer 697 — the cubic parity discriminant determines nine dyadic algebras

Source [S90am](https://github.com/eliottcassidy2000/math/commit/213cb7cab8e187f5b9bc7615ec962cca1a65b21e). The archive observes that f_x(T)=T³−T²−xT−x has discriminant 4x(x²−11x−1), and its 2-adic valuation is 2+v2(x) for nonzero integer x. It is an algebraic transfer parameter, not itself a Hamilton count. We identify the entire dyadic étale algebra and maximal-order defect, sharpening the parity observation.

## Theorem

For every nonzero integer x let A_x=Q_2[T]/(f_x), O_x its maximal order, and i_x=v2([O_x:Z_2[T]/(f_x)]).

1. If x is odd, A_x is always isomorphic to Q_2(cuberoot(2)), i_x=0. The Galois closure has group S3 and its quadratic resolvent is the unramified quadratic field.
2. For x=2^s w, s>=1, w odd, put u=w(x²−11x−1) mod 8. Then A_x=Q_2 × Q_2[sqrt(2^s u)] (the quadratic notation means the split algebra when the radicand is a square). All eight quadratic squareclasses occur. The local index is
   - (s−1)/2 if s is odd;
   - s/2+1 if s is even and u=1 or 5;
   - s/2 if s is even and u=3 or 7.
   In particular complete dyadic splitting occurs precisely at even s with u=1, equivalently s=2 and w=3 mod 8, or even s>=4 and w=7 mod 8.
3. With natural density over positive integers x, equivalently Haar measure on Z_2 ignoring x=0, the nine isomorphism classes have masses: cubic 1/2, each odd-valuation quadratic class 1/12, each even-valuation quadratic class 1/24. The index distribution is
   Pr(i=0)=3/4, Pr(i=1)=1/8, Pr(i=k)=(3/2)4^(-k) for k>=2.

## Proof

The discriminant formula follows by expansion of the cubic discriminant; x²−11x−1 is odd for every integer x. For odd x, substitute T=1+Y. This gives Y³+2Y²+(1−x)Y−2x, Eisenstein at 2. It defines a totally ramified cubic K with uniformizer Y; the generated order is maximal because the three terms in any Q_2-linear combination 1,Y,Y² have distinct valuations modulo 3. The equation shows Y³/2 is a unit. Since K has residue field F2 and 3 is a unit, every unit has a cube root by Hensel's lemma. Rescale Y to obtain a root of Z³=2, proving the field isomorphism. For odd x, delta/4=x³−11x²−x=5 mod8. Hence the discriminant is nonsquare and its square root generates the unramified quadratic extension; irreducible cubic plus nonsquare discriminant gives S3.

For even x, f_x mod2=T²(T−1); lift the unique unit root r by Hensel. The residual quadratic is T²+(r−1)T+x/r. The two factors are coprime over Z_2, and the resultant f'_x(r) is a unit. Thus its discriminant equals delta/(f'_x(r))², so the quadratic squareclass is that of 2^s u. The first factor gives no discriminant or index contribution. The discriminant exponent of a quadratic maximal order is 3 for radicand of odd valuation (Eisenstein sqrt(2u)); 0 for unit squareclass 1 or 5 (split or unramified); 2 for unit squareclass 3 or 7 (sqrt(u)−1 is Eisenstein, since 1−u=2 mod4). For unit class5 the integer generator (1+sqrt(u))/2 is unramified since its polynomial reduces to T²+T+1 modulo2. The index-discriminant relation 2i_x=(s+2)−v2(disc O_x) gives all three cases.

For s=1 the map w mod8 -> u is 3w+2 mod8; for s=2 it is 3w mod8; for s>=3 it is 7w mod8. All are permutations of the four odd classes. Thus for each s>=1, u is uniform. The mass of s odd is 1/3, that of s positive even is 1/6; divide each by four. For i=0 collect odd x (1/2) and s=1 (1/4). For i=1 collect s=3 (1/16) and s=2 with ramified unit (1/16). At k>=2 collect s=2k+1, s=2k and s=2k−2 with respective probabilities 2^(-2k−2), 2^(-2k−2), 2^(-2k). This sums to (3/2)4^(-k). x=0 has repeated root, excluded throughout.

## Replay

Exact symbolic discriminant; 8,192 nonzero x in [-4096,4096], with 4,096 odd discriminant tests and 4,096 explicit unit-root Hensel replays through 32 bits. All quadratic squareclasses agree with the discriminant quotient. No finite search is needed for completeness.

```python
from collections import Counter
from sympy import symbols, discriminant, factor
x,t=symbols('x t')
assert factor(discriminant(t**3-t**2-x*t-x,t))==4*x*(x*x-11*x-1)
M=1<<32
counts=Counter()
for a in range(-4096,4097):
    if not a: continue
    D=4*a*(a*a-11*a-1)
    if a%2:
        assert D//4%8==5
        counts['cubic']+=1
        continue
    r=1
    for k in range(1,32):
        if (r**3-r*r-a*r-a)%(1<<(k+1)):r+=1<<k
    assert (r**3-r*r-a*r-a)%M==0
    q0=r*r-r-a
    disc=((r-1)**2-4*q0)%M
    deriv=3*r*r-2*r-a
    assert (disc*deriv**2-D)%M==0
    v=(abs(D)&-abs(D)).bit_length()-1
    assert disc%(1<<v)==0 and (disc>>v)%8==(D>>v)%8
    counts[v%2,(D>>v)%8]+=1
assert sum(counts.values())==8192
print(counts)
```

## Bridges and scope

The archive's cosh/sinh analogy does not imply a universal orientation invariant. Here the actual local ramification and integral index are marked. Compare [deep periods and Kummer ghosts](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33), [integral hidden-memory classification](https://github.com/eliottcassidy2000/each-problem/commit/67b3fe89f456953876de14d4e256faacb8b4b609), and [Long's central-lift primary layer law](https://github.com/eliottcassidy2000/each-problem/commit/f00dddc2b2eff4e4a1a3ea5af0e92dfb058f79a1). The last likewise distinguishes a mod-p witness from the whole prime-power lattice. A trace recurrence or discriminant valuation alone does not recover the maximal-order defect at even x. No global cubic rational-solubility, Collatz, Chan–Pak or automorphism-tower statement follows.
