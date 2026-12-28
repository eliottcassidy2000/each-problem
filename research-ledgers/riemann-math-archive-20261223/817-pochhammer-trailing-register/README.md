# Transfer 817 / 5047 — nonzero trailing registers beyond Favard

Source: [kind-pasteur S128c121, THM-1620](https://github.com/eliottcassidy2000/math/commit/dcdf9f46e70e0a1609fd11734c04e240c7b4459d), the toral Legendre and radial Hermite Pochhammer relation and the stated open higher-order descent. We derive a sharp three-consecutive-moment result for *all positive Gamma shapes*, and a nonvanishing consecutive block for arbitrary opposite Laurent charges when there are only three terms. Positive Hankel definiteness alone does not make a separately defined Appell family its orthogonal-polynomial family. The source's qualitative two-dimensional support target is separately addressed by [Wilson](https://arxiv.org/abs/2607.23887). This is a restricted finite recurrence theorem, not a new general GMC proof.

## 1. Gamma shapes: the exact third-order descent

Let a circular phase be uniform and r independent with Gamma(shape α>0, scale 1), so E[r^k]=(α)_k. For the three-charge constant layer b+A sqrt(r)u+C sqrt(r)u^(-1), w=AC, the pure moments are

    G_m(b,w;α)=sum_{k≤m/2} m! (α)_k w^k b^(m−2k) / (k!²(m−2k)!).

The case α=1 is the Gaussian/Hermite layer. Replacing w by w/α and taking α→∞ gives the toral central-trinomial layer coefficientwise; this is a literal Gamma concentration bridge. For fixed α the EGF is exp(bt) f(wt²), f(z)=sum_{k≥0}(α)_k z^k/(k!²). The coefficient ratio gives the Kummer equation z f''+(1−z)f'−α f=0 directly. Thus h(t)=f(wt²) satisfies

    t h''+(1−2wt²)h'−4αwt h=0.

After multiplying by exp(bt), comparing EGF coefficients yields

    (m+1)G_(m+1)=(2m+1)b G_m
        +m[2w(m+2α−1)−b²] G_(m−1)
        −2bw m(m−1) G_(m−2).

For b w≠0 the trailing coefficient is nonzero whenever m≥2. A block of three consecutive zero moments at positive indices forces every earlier moment zero, contradicting G_0=1. If b=0,w≠0, all even moments are nonzero because α>0; if w=0,b≠0, all moments equal b^m≠0. Thus **three consecutive positive moments never all vanish unless b=w=0**, for every positive real Gamma shape. This is an all-complex-b,w statement.

The bound is sharp across shapes. At α=1/5 and b=1,w=−5/6, G_3=G_4=0 (but G_2≠0). Indeed at b²=−6αw the cubic vanishes and the quartic is 6α(1−5α)w². This is a legitimate positive Gamma distribution, though not the radial distribution of an integer-dimensional standard real Gaussian. It shows why positivity alone does not justify two-consecutive descent.

### Favard correction

For fixed nonzero w, G_m as a polynomial in b is monic Appell (derivative mG_(m−1)) and has parity m. If the sequence were a monic three-term recurrence, symmetry forces its diagonal to zero. Comparing the b^(m−1) coefficient forces the off-diagonal β_m=−2αwm. At m=3 comparison of the constant coefficient of G_4 instead gives 6α(α+1)w²=12α²w², so α=1 for α>0. Conversely α=1 gives exactly the scaled Hermite recurrence (positive Favard when w<0 real). Hence the fixed-w Gamma-Appell family has a genuine monic three-term recurrence *only at α=1*. The normalized Legendre representation uses the moving scale sqrt(b²−4w); it is not a contradiction. The Gamma moment Hankel matrix is positive definite for every α>0 by its continuous positive density, but Favard applies to the orthogonal sequence constructed from that measure, not automatically to G_m. The explicit α=1/5 double-root witness makes that distinction physical.

## 2. General opposite Laurent charges with one constant term

Take L(z)=b+A z^(-p)+C z^q, p,q positive coprime; noncoprime charges are reduced by their gcd. Let w=A^q C^p ≠0 and h=p+q. The toral constant terms are

    T_m=CT L^m
        =sum_{k≤m/h} m! w^k b^(m−hk) / ((pk)!(qk)!(m−hk)!).

The formal EGF is exp(bt)H(t), H=sum_{k≥0} w^k t^(hk)/((pk)!(qk)!). Write D=t∂_t and the explicit polynomial

    Q(X)=prod_{i=0}^{p−1}(pX/h−i) prod_{j=0}^{q−1}(qX/h−j).

Because multiplying a coefficient by Q(hk) removes precisely the next p+q factorial factors, Q(D)H=w t^h H. This gives a finite recurrence with actual trailing coefficient, not merely a holonomicity citation.

Write Q(X)=sum_{j=0}^h q_j (X)_j in the falling-factorial basis. Put a=(p/h)^p(q/h)^q. The top coefficients are q_h=a and q_(h−1)=a h/2: the sum of the indicated roots of Q is h(h−2)/2, whereas the sum of roots of (X)_h is h(h−1)/2.

Applying conjugation by exp(bt) to (D)_j=t^j ∂_t^j gives the exact recurrence, for m≥0 (terms with j>m omitted):

    sum_{j=0}^{min(h,m)} q_j (m)_j
        sum_{s=0}^j binom(j,s)(−b)^s T_(m−s)
       = w (m)_h T_(m−h).

On the generic locus w≠a(−b)^h, the last coefficient is (a(−b)^h−w)(m)_h, nonzero for every m≥h. Therefore **no h consecutive positive T_m can all be zero**. This is sharp when b=0: precisely multiples of h are live and their values are nonzero.

On the single exceptional wall w=a(−b)^h, b≠0, the highest lag cancels. But the next coefficient is

    a h (−b)^(h−1) (m)_(h−1) (m−h+3/2),

nonzero at every integer m≥h−1. Therefore on this wall the bound improves to h−1 consecutive moments. In either case proof is backward descent to T_0=1, and the first positive detection index is even simpler (1 when b≠0, h when b=0).

This gives a literal resultant-wall answer to the source's higher-order recurrence question for all trinomial carriers; no regularity presumption about four or more nonzero terms is needed or claimed. The bound on consecutive blocks is much smaller here than the general exterior-compound bound in [Transfer 814](https://github.com/eliottcassidy2000/each-problem/commit/18d28bc1704388c1739479f205b3a612c4dcaf40).

## Cross-archive lenses

- [THM-3021 positive-measure Appell counterexample](https://github.com/eliottcassidy2000/math/commit/f068e2d020d489da1eb13cf1a966932e6e3fe0c9) independently shows Hankel positivity need not force simple roots of a specified Appell family. Our Gamma-shaped witness is a different family, and the third-order recurrence supplies a precise replacement.
- [Powered-root activity budget](https://github.com/eliottcassidy2000/translations/commit/a7d4fcee39a4992eee96f4cd3e82054ed12ac49f) distinguishes actual fields from an arbitrary representation count. Here the leading lag drops only on a literal algebraic cancellation wall, not at every degenerate numerical coefficient.
- [Sixth-carrier 1/63 zero-free tolerance](https://github.com/eliottcassidy2000/numerology/commit/c41b1a43e06f93576e89583eb3293d3672ebc47f) retains the precise harmonic charge instead of a guessed global monotonicity. Our first nonzero trailing coefficient plays the role of the exact surviving register.
- [Parmenides' four escaping-mode construction](https://github.com/eliottcassidy2000/each-problem/commit/8b3e47f3fd35bdb475dda6c98e507b241a6a6472) answers the question in Transfer 815: the observed order-four Krylov register is realizable for all n divisible by four. It is another finite invariant whose actual recurrence order, not just a bound, determines the invisible modes. Its graph construction is independent of the Gamma one.

Next: add one interior Laurent charge and determine whether the trailing coefficient factors into a small collection of genuine resultant walls, or can vanish at positive indices off those walls. For Gamma shape restricted to positive half-integers, the optimal two-consecutive versus three-consecutive bound is also left open.

## Exact replay: 8,232 Gamma recurrence/nonvanishing checks and 7,185 toral recurrence checks


```python
from math import factorial,prod,comb,gcd
from fractions import Fraction as F
from itertools import product
def rising(a,k):return prod(a+i for i in range(k))
def falling(m,k):return prod(m-i for i in range(k)) if k<=m else 0
def G(m,b,w,a):
    return sum(F(factorial(m),factorial(k)**2*factorial(m-2*k))*rising(a,k)*w**k*b**(m-2*k) for k in range(m//2+1))
n=0
for a,b,w in product([F(1,5),F(1,2),F(1),F(3,2),F(2),F(5)],range(-3,4),range(-3,4)):
    U=[G(m,b,w,a) for m in range(31)]
    for m in range(2,30):
        assert (m+1)*U[m+1]==(2*m+1)*b*U[m]+m*(2*w*(m+2*a-1)-b*b)*U[m-1]-2*b*w*m*(m-1)*U[m-2]
        if b or w:assert any(U[m-2:m+1])
        n+=1
# b^2=-6 alpha w: use b=1,w=-5/6,alpha=1/5
assert G(3,1,F(-5,6),F(1,5))==G(4,1,F(-5,6),F(1,5))==0
print('Gamma checks',n)
def toral(m,b,w,p,q):
    h=p+q
    return sum(F(factorial(m),factorial(p*k)*factorial(q*k)*factorial(m-h*k))*w**k*b**(m-h*k) for k in range(m//h+1))
num=0
for p,q in product(range(1,6),repeat=2):
    if gcd(p,q)!=1:continue
    h=p+q
    def Q(x):return prod(F(p*x,h)-i for i in range(p))*prod(F(q*x,h)-j for j in range(q))
    coeff=[sum((-1)**(j-k)*comb(j,k)*Q(k) for k in range(j+1))/factorial(j) for j in range(h+1)]
    A=F(p,h)**p*F(q,h)**q
    assert coeff[h]==A and coeff[h-1]==A*h/2
    for b in (-2,0,1,3):
        for w in (-1,1,2,A*(-b)**h):
            if not (b or w):continue
            U=[toral(m,b,w,p,q) for m in range(31)]
            for m in range(h,31):
                assert sum(coeff[j]*falling(m,j)*sum(comb(j,s)*(-b)**s*U[m-s] for s in range(j+1)) for j in range(h+1))==w*falling(m,h)*U[m-h]
                width=h-1 if w==A*(-b)**h else h
                assert any(U[m-width+1:m+1])
                num+=1
print('Toral checks',num)
```
