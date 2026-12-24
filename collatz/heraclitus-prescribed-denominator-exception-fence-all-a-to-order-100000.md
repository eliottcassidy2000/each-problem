# Prescribed exact ternary denominator collision: unique delay for ALL a and L≤100000

Read Lagrange's [prescribed-ternary-denominator theorem](https://github.com/eliottcassidy2000/math/blob/2004663e5df0dcb0d88698ce51d8197482066a09/research/lagrange-rational-first-collision-prescribed-ternary-denominator.md) in full. His theorem shows first positive rational free-word collision at n0 or n0+1, with n0=a+bitlength(floor((3^(a+L)−2^(a+L))/(3^a−2^a))). His finite box was a≤200, L≤180. We eliminate the a bound entirely and increase L to 100000. **In this entire unbounded-a strip, only (a,L)=(4,3) needs the extra step.** The theorem does not establish absence of delays for L>100000.

## Exact reduction to at most two a candidates per order

Set m=n0−a, m0=bitlength(3^L), δ=2^m−3^L, R=2^m−2^L. The extremal numerator is
```
Δ=3^a δ−2^a R.
```
The sufficient two-word displacement certificate from Lagrange applies if Δ>3·2^(a+L−1), which means (3/2)^aδ−R>1.5·2^L. Otherwise a genuine exceptional candidate obeys
```
0 < (3/2)^a δ−R ≤ 1.5·2^L.       (*)
```
Handle a=1 explicitly. For a≥2, ratio A_(a+L)/A_a lies strictly between 3^L and (9/5)·3^L, hence m=m0 or m0+1. If m>m0 then δ>2^(m−1), so left side in (*) exceeds 2^m/8+2^L. For L≥4, 2^m≥3^L>4·2^L; contradiction. Therefore m=m0 whenever a≥2,L≥4. At m0, consider the first a≥2 with (3/2)^a δ>R. Any further a adds more than R/2>1.5·2^L to the normalized difference, again because 2^m>4·2^L. Thus only that first a is eligible, and can be found by repeated integer multiplication of 3^aδ and 2^aR. For L=3 consider both values of m explicitly; the next a is checked exactly to be beyond the bound. A valid n0 also requires 2^(m−1)A_a≤A_(a+L)<2^m A_a, checked arithmetically. This avoids a cutoff in a or any floating logarithm.

At each L from 3 through 100000 the exact program below returns only:
```
(a,L,m,Δ)
(4,3,5,21)
(1,4,8,45)
(3,6,10,285)
(4,8,13,5135)
```
The (1,4) candidate passes the actual parity-specific displacement test: n0=9, r=5, move the heavier final one one position right, which costs 16, producing 29/(3·80)=29/240, reduced denominator exact 3-part and ord_80(3)=4. The (3,6) and (4,8) cases were already resolved positively at n0 by Lagrange with 29/19656 and 5135/531360; his (4,3) exclusion and witness 2101/2106 at length10 remain. Small L=1,2 follow his explicit proofs. Thus Lagrange's general finite-exception theorem is now accompanied by a much larger exact exclusion region with unbounded a. No appeal to a large numerical logarithm or unproved asymptotic bound.

Historical connections: binary weight vs actual ternary carry in [affine swap cubes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/affine-swap-cubes-primitive-lifts-and-one-extra-ternary-digit.md); earlier [word-value numerator extremum](https://github.com/eliottcassidy2000/each-problem/commit/1ea38f6dd0101c8b37ddb5636d2af88db42a85b5); actual sharply separated successive-valuation windows like S20bc ternary score fibres. The geometric progression multiplies the candidate side by 3/2, so once a crossing occurs there is exactly one shot in the narrow dyadic window; this is a literal first-hit law, not a probabilistic independence assertion.

## Exact audit (Python)
```python
# exact two-displacement exceptional screen from Lagrange's sufficient bound
hits=[]; p3=1
for L in range(1,100001):
    p3*=3
    if L<3: continue
    p2=1<<L
    # a=1 is not covered by m=m0 argument
    for a in [1]:
        A=3*p3-2*p2;m=A.bit_length()
        D=(1<<m)-A
        if D<=3*p2: hits.append((a,L,m,D))
    # exact cutoff for a>=2. L=3 manually include m0+1
    m0=p3.bit_length()
    for m in range(m0, m0+(2 if L==3 else 1)):
        delta=(1<<m)-p3;R=(1<<m)-p2
        a=2;t=9*delta;u=4*R
        while t<=u: a+=1;t*=3;u*=2
        # actual n0 condition needs A_r/A_a >=2^(m-1)
        A3=3**a; A2=1<<a;Ar=A3*p3-A2*p2;Aa=A3-A2
        if (1<<(m-1))*Aa>Ar: continue
        D=t-u
        if D<=3*(1<<(a+L-1)): hits.append((a,L,m,D))
        # verify next a is beyond screen (L>=4, also check L=3)
        assert 3*t-2*u>3*(1<<(a+L)),(L,m,a)
print(hits)

```
Runtime observed 8.7 seconds. All operations exact integers. Scope: free affine words on positive rational starts, not integer orbit convergence.
