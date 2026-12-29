# Corpus passage 17: the two cubic floor reads give a literal factor decoder

The passage juxtaposes odd cubic floor area, multiplication-table area, inverse Ferrers area, F=U+S, the tetrahedral ten-label carrier, and prime contractions. The older [odd-function floor computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/collatz_mod6_20260917_floor_sums_odd_functions.py) ALREADY proves the composite defect formulas and prime/squarefree truth sets. We retain that credit and add an exact reconstruction algorithm: the two measured areas recover the unknown modulus and its complete factorization on the balance family, and even on larger exponent strata. The algorithm does not assume the prime labels in the read.

## 1. Decoding the modulus, rather than assuming it

For n>=2 let
A = sum_{k=1}^{n-1} floor(k^3/n),
C = sum_{i,j=1}^{n-1} floor(ij/n),
B = sum_{k=1}^{(n-1)(n-2)} floor((nk)^(1/3)).
Write T=(n-1)(n-2)/2, D=(n-1)^2(n-2), Z3=#{1<=k<n:n divides k^3}, Z2=#{1<=i,j<n:n divides ij}. Then the archive's formulas (valid also for even n) are
```
A=D/4+T+Z3/2,
C=D/4+Z2/2,
B=3D/4-T+Z3/2.
```
Indeed pairing k with n-k or i with n-i makes opposite remainders add to n unless they are both zero, including the fixed middle row for even n; transpose the Ferrers rectangle to obtain A+B=D+Z3. Thus A and B have exactly the same residual (inverse root is not an independent third defect). Arithmetic difference 4C-A-B=2Z2-Z3, as already proved in the source script, is strictly positive for composite n. Every nonzero zero divisor has a zero-product partner; cube-zero residues are among these rows. In odd composite n each such row has >=2 partners, so Z2>Z3. This proves the two individual gap identities A-C=T and 3C-B=T characterize odd primes, with recoveries
u=T-(A-C), v=(3C-B)-T => Z2=v-u, Z3=v-3u.
This is a scalar two-defect read, not the full named multiplication board.

New useful monotonic separation: C by itself determines n, without being supplied its modulus, since
```
(n-2)(n-1)^2/4 <= C <= n(n-1)^2/4 < (n-1)n^2/4.
```
The last expression is the lower bound for n+1. The upper bound comes from Z2<=(n-1)^2. Therefore choose the greatest n>=2 with lower bound <=C, by binary search on the cubic; then Z2=2C-D/2. Similarly the base A(n) increment is (3n+2)(n-1)/4 > (n-1)/2, the upper bound on its correction. Hence A alone also gives n and Z3. In either case no factoring is needed to recover the modulus.

## 2. Exact two-read factorization of the balance family and its extension

Recall the [balance classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md) F=U+S iff n=p,p^3,p^2qr. Prime labels are distinct in the latter case. Our decoder holds for **every modulus with at most one repeated prime and at most two remaining (nonrepeated) primes**, regardless of the exponent. In particular it applies to the balance family and to p^a, p^a q, p^a qr for all a>=2.

First derive the two exact masses from A,C and the now decoded n. If n=prod p^e, valuations give
```
Z3+1 = prod p^(e-ceil(e/3)).
Z2+2n-1 = sum_{k=1}^{n} gcd(k,n)
         = n prod_{p^e||n} (1+e(1-1/p)).
```
For the second identity, a nonzero row k has gcd(k,n)-1 allowed nonzero columns, and the sum over all residues is multiplicative by CRT; the p^e local sum is p^e(1+e(1-1/p)). This is the named Pillai weight in the original source.

Under the stated promise of a repeated prime, X=Z3+1>1 is a pure power p^h with h=a-ceil(a/3)>0. Find the largest exponent h for which X is an exact integer h-th power (finite integer-root search through bit_length(X)); its root is p under the promise. Divide n repeatedly by p to recover a and residual m. This tests no prime divisors of n. If m=1 we are done.

Remove the known local weight exactly:
```
S = (Z2+2n-1) / [p^(a-1)((a+1)p-a)].
```
Then S is the gcd-sum of the squarefree residual m. If m is prime then S=2m-1; if m=qr for distinct primes then S=(2q-1)(2r-1)=4m-2(q+r)+1>2m-1. (q,r>=2.) So the residual prime case is detected arithmetically; otherwise q+r=(4m+1-S)/2. Thus q and r are the two integral roots of x^2-(q+r)x+m. Exact square root of the discriminant returns them. If X=1 and the promise rules out three squarefree primes (as in the balance family, or the at-most-two-prime-support case below), the same test applies directly to m=n. For an unrestricted squarefree product of three primes, this quadratic decoder is not claimed.

At 60 the reads (A,C,B)=(52186,50595,149713) give (Z2,Z3)=(241,1). Thus p=2, a=2, m=15, S=45; q+r=8 and hence q,r=3,5. For 27, the masses are (28,8); 125 gives (176,24). The squarefree-prime frame equality at 7 (60,45,120) is not the composite-modulus read at 60: they are different carriers.

## 3. One floor read suffices for all moduli having at most two distinct prime factors

This is a different extension: allow BOTH primes to have arbitrary exponents. Use just C, decode n and S=Z2+2n-1. If n is a prime power, exact maximal root extraction gives its primitive base; one may test prime or use the support promise and the equality S=n(1+a(1-1/p)). Otherwise suppose n=p^a q^b with p,q distinct primes. Enumerate exponent candidates 1<=a,b<=floor(log2 n) with a+b<=floor(log2 n). Put T0=S/n (a rational), D0=(a+1)(b+1)-T0. For the correct a,b,
```
q = b((a+1)p-a)/(D0*p-(b+1)*a).
```
Substitute into n=p^a q^b. If D0<=0 skip (impossible for true parameters). The integer candidate p is a root of the nonzero rational-coefficient polynomial
```
n (D0*x-(b+1)*a)^b - x^a [b((a+1)*x-a)]^b.
```
Its degree is a+b (the higher-degree term cannot cancel as a>=1). Extract its positive integer roots by exact univariate polynomial factoring or root isolation; for each test that the displayed q is integral and >=2, primes are distinct, exponents reconstruct n, and the gcd-sum identity holds. The correct pair is guaranteed on the support promise. Only O(log^2 n) explicitly bounded polynomials of degree O(log n) are needed. This is not a fast algorithm for computing C; the difficult access to the full exact area is a separate computational cost. It is an algebraic reduction of FACTOR RECONSTRUCTION from that read, not polynomial-time factoring of an arbitrary input n. Primality tests of candidates are allowed; no search over divisor pairs or factoring n is needed.

Example n=3^4*5^3=10125 has S/n=(5-4/3)(4-3/5)=187/15. For a=4,b=3 the rational relation is q=3(5p-4)/((20-187/15)p-16); at p=3 it gives q=5. A single C specifies the whole univariate reconstruction.

## 4. Reproducible exact sample controls

The following code independently evaluates the floor read for all n<=150, and the two-read inverse on 497+ synthetic balance/single-repeat examples without giving it their hidden prime parameters. The single-read polynomial formula is checked at both repeated primes as a symbolic numerical substitution; that check is not a proof of general factor reconstruction, which is section 3.

```python
from fractions import Fraction as Q
from itertools import combinations
from math import gcd,isqrt,prod
from sympy import integer_nthroot
primes=(2,3,5,7,11,13)
for n in range(2,151):
    A=sum(k**3//n for k in range(1,n))
    C=sum(i*j//n for i in range(1,n) for j in range(1,n))
    Y=(n-1)*(n-2); j=0; B=0
    for y in range(1,Y+1):
        while (j+1)**3<=n*y:j+=1
        B+=j
    D=(n-1)**2*(n-2);T=(n-1)*(n-2)//2
    z3=sum(k**3%n==0 for k in range(1,n))
    z2=sum(gcd(k,n)-1 for k in range(1,n))
    assert (2*A-Q(D,2)-2*T,2*C-Q(D,2))==(z3,z2)
    assert A+B==D+z3
    assert Q(D,4)<=C<Q(n*n*(n-1),4)
def inv(n,X,S):
    for a in range(X.bit_length(),0,-1):
        p,exact=integer_nthroot(X,a)
        if exact:break
    e=0;m=n
    while m%p==0:m//=p;e+=1
    L=S//(p**(e-1)*((e+1)*p-e))
    if m==1:return (p,)*e
    if L==2*m-1:return tuple(sorted((p,)*e+(m,)))
    k=(4*m+1-L)//2
    d=isqrt(k*k-4*m)
    assert d*d==k*k-4*m
    return tuple(sorted((p,)*e+((k-d)//2,(k+d)//2)))
cnt=0
for p in primes:
    other=[q for q in primes if q!=p]
    for a in range(2,8):
        for r in range(3):
            for tail in combinations(other,r):
                n=p**a*prod(tail)
                X=p**(a-(a+2)//3)
                S=p**(a-1)*((a+1)*p-a)*prod(2*q-1 for q in tail)
                assert inv(n,X,S)==tuple(sorted((p,)*a+tail))
                cnt+=1
print("repeat decoder cases",cnt)
for p,q in combinations(primes,2):
    for a in range(1,7):
        for b in range(1,7):
            n=p**a*q**b
            T0=(a+1-Q(a,p))*(b+1-Q(b,q))
            D0=(a+1)*(b+1)-T0
            assert n*(D0*p-(b+1)*a)**b==p**a*(b*((a+1)*p-a))**b
print("two-prime exponent polynomial: 540 checks")
```

## 5. Archive and peer connections

* [Pillai and cube-root floor script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/collatz_mod6_20260917_floor_sums_odd_functions.py): original exact residuals; our result is the inverse reconstruction, not rediscovery of these identities.
* [Divisor balance cells and k-free refinement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md): identifies the promised exponent family, now decoded without a named repeated coordinate.
* [Ten-label divisor layers and simplex geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/divisor_layers_pair_geometry_20261004.md): a ten-label bijection may forget the repeated prime; here its nilpotent span X encodes the repeated direction and the product moment recovers the remaining shores.
* Peer [Cassidy coefficient wheel cutoff](https://github.com/eliottcassidy2000/each-problem/commit/460252d1535690aff38ee56658ed383888c6a6c7) uses a hidden prime's first differing marked triple as a certificate. Ours uses the exact row/diagonal zero masses as inverse data, so it is an arithmetic observer (a restricted complete decoder), not a claim about the transcendence of the angle or proof of Hardy.

Next: the squarefree three-prime case has no nilpotent signal in A. An additional marked product statistic, or a different cubic weighting that survives squarefree moduli, should separate the two unconstrained elementary symmetric coordinates without factoring n. This is a real unresolved extension of the reconstruction method; the existing formula for a prime remains unchanged.
