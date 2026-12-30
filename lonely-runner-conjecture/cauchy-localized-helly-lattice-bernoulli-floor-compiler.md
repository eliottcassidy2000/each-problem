# Localized Helly determinant lattice via a Bernoulli floor-moment compiler

This extends [Erdős's rank-two triple-overlap lattice](https://github.com/eliottcassidy2000/each-problem/commit/a7cd650773b87aa2a2482c9c705c5c4b1f77f7b0) from Haar measure on the entire circle to an arbitrary marked rational core window. It retains absolute phase, rather than multiplying pair overlap densities.

Let u<v<w be primitive positive integer speeds, 0<r<1/2 rational, and J=[L,R]⊂[0,1]. Let d,e,f and the Bezout section (a,b,c) be as in the linked source. For each allowable lattice point uf−ve+wd=0 define
```
A=max((a−r)/u,(b−r)/v,(c−r)/w),
B=min((a+r)/u,(b+r)/v,(c+r)/w).
```
Retain only B>A. These intervals modulo one are disjoint up to endpoints because each nearest-integer center is unique at r<1/2. Put h=R−L and B₂(x)=x²−x+1/6. The exact periodic primitive
```
Φ_J(t)=h t + [B₂({t−R})−B₂({t−L})]/2
```
has derivative 1_J(t mod 1) almost everywhere: on J the fractional part difference is 1−h, and outside it is −h. It also satisfies Φ(t+1)=Φ(t)+h, so Φ(B)−Φ(A) is independent of the chosen Bezout representative. Hence the triple overlap inside the *actual* window is exactly
```
Σ_allowed (Φ_J(B)−Φ_J(A)).
```
A window wrapping past one is split into two, and a named core consisting of disjoint rational windows is summed by linearity. The unweighted source formula is recovered by J=[0,1].

## 1. No enumeration over all lattice points
As in the preceding source, for each allowed d there is one arithmetic progression of e, restricted by the three linear pair inequalities. On that progression f=(ve−wd)/u, hence the Bezout centers a,b,c and all six endpoints are affine in the progression index. The maximum of three lower and minimum of three upper affines each have at most three active pieces: split the index interval into a bounded number of consecutive integer pieces on which A,B are affine and B>A. Thus for each d only a bounded number of sums of Φ over rational affine progressions is needed. No seam-specific enumeration or O(uv) direct scan is necessary.

The literal absolute address is present: if g=gcd(u,v), increasing e by u/g changes c by (λu+μv)/g=(1−νw)/g, which is an inverse of g modulo w in the primitive case. It is not legitimate to discard this phase and retain only length.

## 2. Exact Euclidean recursion for the required three floor moments
For t_i=(a i+b)/m, i=0,...,N−1, m>0, write q_i=floor(t_i), r_i=a i+b−m q_i. Define F₀=Σq_i, F₁=Σi q_i, F₂=Σq_i². Then
```
Σr_i=a S₁+bN−mF₀,
Σr_i²=a² S₂+2ab S₁+b²N−2m(aF₁+bF₀)+m²F₂,
S₁=N(N−1)/2, S₂=N(N−1)(2N−1)/6.
```
Consequently Σ B₂({t_i})=Σr_i²/m²−Σr_i/m+N/6, so the sum of Φ over any rational affine progression uses just these moments. Here is a self-contained logarithmic Euclidean recursion, including signed slopes/offsets.

Extract integer parts a=A m+a', b=B m+b', with 0≤a',b'<m. For reduced a',b', let Q_i=floor((a'i+b')/m). If a'=0 or N=0 the three reduced moments vanish. Otherwise put Y=Q_(N−1). For j=1,...,Y define t_j=ceil((mj−b')/a')=floor((m j−b'+a'−1)/a'). Then Q_i≥j iff i≥t_j. Let G₀=Σt_j, G₁=Σ(j−1)t_j, G₂=Σt_j². The reduced moments are
```
F₀'=N Y−G₀,
F₁'=Y S₁−(G₂−G₀)/2,
F₂'=N Y²−(2G₁+G₀).
```
The G moments are exactly the same problem of length Y, slope m, intercept m−b'+a'−1, modulus a'. Modulus strictly decreases as in Euclid. Recover full F from q_i=A i+B+Q_i:
```
F₀=F₀'+A S₁+B N,
F₁=F₁'+A S₂+B S₁,
F₂=F₂'+2A F₁'+2B F₀'+A²S₂+2AB S₁+B²N.
```
This proves exact O(log m) arithmetic recursion per affine piece. The whole localized triple measure takes O((u+v) log M) arithmetic operations for one rational window, with M any common endpoint denominator after writing the affine sequences in integer form; bit costs are separate. For k disjoint windows multiply by k. Nonprimitive speeds with gcd D are handled by t→Dt and dividing by D: split the scaled window into full periods and the at most two partial periods. No localization-preserving gcd reduction without scaling the window is presumed.

## Replay
Exact checks: 151,125 signed floor-moment tuples (0≤N≤14, 1≤m≤13, −15≤a≤15, −12≤b≤12) agree with literal summation. Separate direct lattice primitive checks for every primitive triple u<v<w≤12, r in {1/14,1/5,3/8}, and all windows [L/7,R/7], 0≤L<R≤7, give 16,464 exact matches to direct clipped interval intersection. The latter replay uses the piecewise-linear version floor(t)h+clip({t}−L,0,h) of the same primitive, differing by at most an additive constant.

```python
from itertools import product
def moments(N,a,b,m):
    if not N: return (0,0,0)
    A,a0=divmod(a,m); B,b0=divmod(b,m)
    S1=N*(N-1)//2; S2=N*(N-1)*(2*N-1)//6
    f0=f1=f2=0
    if a0:
        Y=(a0*(N-1)+b0)//m
        if Y:
            g0,g1,g2=moments(Y,m,m-b0+a0-1,a0)
            f0=N*Y-g0
            f1=Y*S1-(g2-g0)//2
            f2=N*Y*Y-2*g1-g0
    return (f0+A*S1+B*N, f1+A*S2+B*S1,
            f2+2*A*f1+2*B*f0+A*A*S2+2*A*B*S1+B*B*N)
for N,m,a,b in product(range(15),range(1,14),range(-15,16),range(-12,13)):
    q=[(a*i+b)//m for i in range(N)]
    assert moments(N,a,b,m)==(sum(q),sum(i*v for i,v in enumerate(q)),sum(v*v for v in q))
```

## Reusable structure
The atlas [across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) and [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) motivate the representative-invariant primitive with retained absolute address. Compare three independently sampled archive roots: [S192 residual status-gates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46435-L46439) separate exact finite channels from remaining arithmetic; [S128 Möbius-sinc divisor blocks](https://github.com/eliottcassidy2000/math/commit/4305f7f27c55b5ae10ee497cfe7f253e445ec77a) use gcd-localization but need a distinct oscillation estimate; [S112 simultaneous tooth coverage](https://github.com/eliottcassidy2000/math/commit/fbce2bf7c8988a9e739845df2f5ce0b5b752c664) shows why keeping actual offsets strengthens total-mass counting. The peer's [phased slope-defect tariff](https://github.com/eliottcassidy2000/each-problem/commit/3ba07b3ba63a45355dcedef7f1ef43b4dbdffee0) sees changes with radius, whereas this evaluates a fixed radius on an actual core. It supplies an exact finite verifier for localized third moments, not a universal core-safe inequality, LRC or Gilbreath proof.
