# Sharp finite moment horizon for a quadratic radial term with two opposite monomial charges

Transfer [boxeph S169](https://github.com/eliottcassidy2000/math/commit/074f10ae94f4847ec8eab3b4f10284117ce450be). The archived 24 sampled resultants do not by themselves certify all parameter values, and its Watson-sector argument has an avoidable complex-contour burden. Here is a direct sharp finite theorem for all opposite charge magnitudes, including the exact radial-quadratic extension of the archive's linear-radial class.

Let Z=X+iY,W=X−iY for independent standard real Gaussians, S=ZW/2~Exp(1). Consider
```
P=alpha Z^a + beta W^b + Q(S), a,b positive integers, deg Q<=2,
q=(a+b)/gcd(a,b).
```
**Theorem. If both alpha and beta are nonzero, some moment E[P^m] with 1<=m<=max(4,q) is nonzero. This is the sharp uniform horizon for this class for every a,b.** If one coefficient is zero the only possible nullcone is Q=0, by the radial lemma below. The theorem is about a radial term plus two pure monomials, not arbitrary three radial-weighted charge components.

## 1. Radial polynomial lemma and sharp quadratic Gamma test

For a Gamma(shape nu>0, unit scale) random variable S, and nonzero polynomial h of degree d>0 with leading coefficients c and cA, a simple direct proof of the earlier [Klein exponential-moment principle](https://github.com/eliottcassidy2000/math/commit/a830a326ba3ff2c7d606cbca41e9afe54e21ff42) is as follows:
```
E[h(S)^m]/(c^m Gamma(dm+nu)/Gamma(nu)) -> exp(A/d).
```
Indeed draw Y~Gamma(dm+nu,1); the normalized moment is E[(h(Y)/(cY^d))^m]. On Y>=epsilon*m, fixed 0<epsilon<d, the latter factor is uniformly bounded and converges in probability to exp(A/d), since Y/m→d. For Y<epsilon*m, choose C>0 with |h(y)/c|<=(y+C)^d for y>=0. The part y<=1 is bounded by a fixed exponential in m divided by Gamma(dm+nu); on 1<=y<epsilon*m, shift by C. The weight y^(nu−1) is bounded by a constant times (y+C)^(nu−1) there, and the resulting integral is bounded by a constant times the lower tail of Gamma(dm+nu,1) at epsilon*m+C, which tends to zero. Therefore all-positive moments cannot vanish. This proof also covers nonzero constants immediately and requires no Watson continuation assumption.

For degree at most two the exact Gamma horizon is **three**, for every nu>0. After normalizing a nonzero quadratic and imposing moment one zero, write X=S−nu and h=X²−nu+B X. The second moment is nu(B²+4B+2nu+6). If it vanishes, B=−2±i sqrt(2nu+2); using the centered Gamma moments through six, the third moment reduces modulo this quadratic to
```
E[h³]=nu(nu+1)(20B+60−4nu).
```
It is nonzero because B is nonreal. First two can vanish by choosing either displayed B, proving sharpness. Linear polynomials are detected by the first two moments. This is different from the general quadratic Gaussian horizon 2N+1 in [Weil's certificate](https://github.com/eliottcassidy2000/each-problem/commit/27eb500e61c38633c915f256fed188243fb900f3).

## 2. Charge primitive period q>=3

If q>=4, the first three moments see only Q. Thus their vanishing forces Q=0 by the preceding result, and the qth moment is a single nonzero balanced term. This is sharp already for Q=0.

For q=3, charges have ratio 2:1, and the balanced radius index L=ab/gcd(a,b)>=2. If Q is linear, its first two moments see only Q, forcing it to vanish; then moment three is nonzero. If Q is quadratic, normalize leading coefficient to 1. First moment forces Q=S²+xS−2−x. Its radial moments are
```
M2=x²+8x+20,
M3=2x³+36x²+240x+592,
M4=9x⁴+240x³+2712x²+15168x+35088.
```
The first two pure moments force x=−4±2i. Absorb the fixed coefficient product and 2^L into p. Vanishing moment three determines 3pL! = −M3. Moment four is then M4−4M3*L(L+3+x), which modulo M2 is
```
11328−768L²+896L + (2304−160L²+32L)x .
```
The x coefficient cannot vanish for integer L>=2 (its zero would solve 5L²−L−72=0, discriminant 1441 nonsquare). Since x is nonreal, the whole expression cannot vanish. Sharpness: choose x as above and choose nonzero coefficient product p to cancel the third moment (M3 mod M2 is 192+40x, never zero at these two roots). All first three vanish; fourth does not.

## 3. The equal-charge case q=2

Here a=b=L>=1. For a radial linear term, after moment one vanishes write Q=c(S−1), with c nonzero. Let p absorb 2^L alpha beta. Moment two forces 2p L!=−c², and moment three becomes c³(2−3L)≠0. This supplies a two-line exact solution of the original S169 linear-radial three-charge case, improving its sample-based elimination to a sharp three-moment certificate.

For radial quadratic leading coefficient 1, use the same Q and M2,M3,M4 as in section 2. Moment two determines 2p L!=−M2. The remaining third and (twice) fourth moments are the polynomials
```
F_L = M3 − 3 M2 L(L+3+x),
G_L = 2 M4 −12 M2 E_L[Q²] +3 C_L M2²,
C_L=binom(2L,L),
E_L=expectation for Gamma(L+1,1).
```
These formulas are simply the balanced zero-charge multinomial terms with j=0,1,2 copies of either charged monomial. We prove gcd(F_L,G_L)=1 for all integer L>=1 by a finite exact bank plus an all-height determinant bound.

Let C temporarily be an indeterminate in G_L. The resultant R_L(C)=Res_x(F_L,G_L(C)) has degree 3 in C; leading coefficient is 3³ Res_x(F_L,M2²)≠0. In fact deg F_L=3 (leading 2−3L) and F_L mod M2 =192+40x; M2 has two nonreal roots, so the resultant is nonzero. Leading coefficient is a nonzero integer, hence its magnitude at least 1.

Every entry in the 7×7 Sylvester determinant is either a constant coefficient or a degree-one polynomial in C. Each scalar coefficient is bounded by 10^6 (L+1)^4. For example the three Gamma coefficients of E_L[Q²] are
```
(L+1)_4−4(L+1)_2+4,
2[(L+1)_3−(L+1)_2−2(L+1)+2],
(L+1)_2−2(L+1)+1,
```
where the rising factorials are at most (L+4)^4, and L+4<= (5/2)(L+1) for L>=1. Substitution into G_L verifies the generous coefficient bound directly. At most three matrix rows carry C, so each coefficient of R_L is bounded by 7!·8·[10^6(L+1)^4]^7 =40320·10^42·(L+1)^28. The Cauchy root bound excludes every C with
```
|C|>1+40320·10^42·(L+1)^28.
```
The central binomial satisfies C_L>=4^L/(2L+1), which strictly exceeds that expression at L=256 (exact integer comparison). Their ratio increases thereafter: the ratio of the exponential lower bound to (L+1)^28 has consecutive factor 4(2L+1)/(2L+3)((L+1)/(L+2))^28>1, itself increasing for L>=256. Thus no common root for any L>=256.

For 1<=L<=255 a literal Sylvester determinant modulo prime 1000003 is nonzero in every case. This is an exhaustive finite integer certificate, not sampling parameters or approximate gcds. The standard-library replay is:
```python
from math import comb, isqrt
p=1000003
assert all(p%d for d in range(2,isqrt(p)+1))
def mul(a,b):
    r=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): r[i+j]+=x*y
    return r
def res(A,B):
    m,n=len(A)-1,len(B)-1
    T=[[0]*(m+n) for _ in range(m+n)]
    for i in range(n): T[i][i:i+m+1]=A[::-1]
    for i in range(m): T[n+i][i:i+n+1]=B[::-1]
    T=[[x%p for x in row] for row in T]; D=1
    for j in range(m+n):
        i=next((i for i in range(j,m+n) if T[i][j]),None)
        if i is None:return 0
        if i!=j:T[i],T[j]=T[j],T[i];D=-D
        v=T[j][j];D=D*v%p
        for i in range(j+1,m+n):
            u=T[i][j]*pow(v,-1,p)%p
            T[i]=[(x-u*y)%p for x,y in zip(T[i],T[j])]
    return D%p
M2=[20,8,1];M3=[592,240,36,2];M4=[35088,15168,2712,240,9]
for L in range(1,256):
    c=mul(M2,[L*(L+3),L])
    F=[u-3*v for u,v in zip(M3,c)]
    h1=L+1;h2=h1*(L+2);h3=h2*(L+3);h4=h3*(L+4)
    e=[h4-4*h2+4,2*(h3-h2-2*h1+2),h2-2*h1+1]
    G=[2*u-12*v+3*comb(2*L,L)*w for u,v,w in zip(M4,mul(M2,e),mul(M2,M2))]
    assert res(F,G)!=0,L
assert 4**256>513*(1+40320*10**42*257**28)
assert 4*513*257**28>515*258**28
```
An independent BigInt Sylvester determinant calculation returned 255/255 nonzero at the same prime.

Sharpness for each L>=1: F_L has degree 3 and a complex root. No such root solves M2, since F_L mod M2=192+40x. Choose nonzero alpha,beta to realize the required nonzero p. This makes moments 1,2,3 vanish, and the resultant guarantees fourth nonzero.

## Scope and links

The general three-charge Bessel layer with arbitrary radial weight polynomials remains a different problem; see [the archive's Bessel analysis](https://github.com/eliottcassidy2000/math/commit/6771ca024c2900835c642b491c72c9f1d5838502). The [Catalan quadratic Gaussian certificate](https://github.com/eliottcassidy2000/math/commit/2d9eafb2b0db050bba8bc9a29d7c92f88b0a09d7) has a separate parameter-space mechanism; here the exact threshold is driven by the primitive angular period and factorial multiplier. The proof supplies finite sharp thresholds without assuming the [later full planar GMC preprint](https://arxiv.org/abs/2607.23887). No priority claim for the full classification or general DC1/JC2 implication.
