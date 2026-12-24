# S60 transfer: complete even cross-spectrum tomography from divisor frame reads

Pass210, final-index3921. [Source S60 LEM-031](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/LEM-031-factorization-law-frame-distribution.md) gives a sum of character products over gcd classes. [S61 LEM-032](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/LEM-032-parity-and-lvalue-weights.md) corrects the parity interpretation and identifies the weights with nonvanishing even L-values. The new result here is the exact minimal *divisor observation bank* that removes the gcd-class mixing altogether.

## Setup and theorem

Let C(r) be the real, symmetric additive cross-correlation on Z/P, e.g. ordered signed cross-owner endpoint differences. Let X(m)=sum_r C(r) exp(2pi i m r/P), real and even. For every divisor q|P, project endpoints modq and read the corresponding cross-frame function
```
G_q(w) = (q²/pi²) cross_q(w)
       = sum_{n mod q, n!=0} csc²(pi n/q) X(Pn/q * w),
       w in U_q.
```
The input X has floor(P/2)+1 real degrees of freedom (including X(0)). The nonzero frequencies are all recovered from this bank, and it forgets EXACTLY X(0). With the single DC read sum C, it recovers C itself. It needs exactly floor(P/2) frame values, one for each w modulo the sign action at each q>1. This is optimal among linear reads for arbitrary even centered arrays, and deleting any one of these rows loses a degree of freedom. It does not claim these abstract arrays are all realized by physical LRC endpoint clusters.

## Arithmetic inverse

Lift every G_q to U_P, using reduction (surjective by CRT). Write H_d(w)=sum_{u in U_d} csc²(pi u/d) X(Pu/d*w). Splitting n by gcd gives G_q=sum_{d|q,d>1}H_d. Therefore
```
H_q(w)=sum_{d|q} mu(q/d) G_d(w), G_1=0.
```
This is exact per-frame divisor Möbius inversion, not an averaging operation. The remaining system on U_q is a multiplicative correlation of the folded spectral array with the csc² weights. Odd character modes vanish because both arrays are even. Every even character multiplier is nonzero:
```
sum_{u in U_q} chi(u)csc²(pi u/q)
= (2q²/pi²) L(2,chi)   (chi even).
```
To see this, expand the csc² by the absolutely convergent partial fraction sum over integers congruent to u modq, group positive and negative integers (even parity gives equality). The absolutely convergent Euler product at2 is nonzero, including imprimitive chars with the relevant missing Euler factors. Thus solve each even Fourier mode, then apply inverse character transform. All nonzero additive frequencies lie in exactly one d-sector, proving recovery. The zero-frequency additive component never occurs in the frame read, and it corresponds to the constant additive array. Therefore kernel exactly constant.

For q=2 sign acts trivially; every q>2 has phi(q)/2 sign-orbits. Summing over q|P gives floor(P/2). The dimension argument proves optimality. With only the original modulus P, the read count is phi(P)/2 (for P>2), so the lost dimension in centered even space is floor(P/2)-phi(P)/2. Prime P has no such gcd-class ambiguity; composite P generally does.

## Exact rational audit

The proof is over R, but the actual finite linear system for rational additive correlations is rational, using S59's finite Bernoulli kernel. Represent C by total mass c_r of each sign orbit modulo P, r=0..floor(P/2). In units 3q²/pi² for cross_q the row at unit w is
```
q² - 1 - 6 (wr mod q)(q - (wr mod q))
```
since the orbit pair contributes the same kernel. Add one all-ones DC row. The resulting square integer matrix has full determinant for every P>=2 by the preceding inverse. Bareiss exact determinant checks for every P=2..80 (79 matrices), examples:
```
P dimension det
2 2 -6
3 2 -12
4 3 144
5 3 -720
6 4 -5184
7 4 169344
8 5 1327104
9 5 15116544
10 6 186624000
12 7 10319560704
15 8 -290237644800000
21 11 1515464178299612486959104
27 14 -843054895064586776327747098707492864
30 16 742371681037524362330112000000000000
```
These determinants expose nonunit integral inversion costs, not just rational recovery. Integral index classification is the natural next step, distinct from rational injectivity.

```python
from math import gcd
def matrix(P):
    N=P//2
    A=[[1]*(N+1)]
    for q in range(2,P+1):
        if P%q:continue
        for w in range(1,q//2+1):
            if gcd(w,q)!=1:continue
            A.append([q*q-1-6*(w*r%q)*(q-w*r%q) for r in range(N+1)])
    return A
def det(A):
    A=[r[:] for r in A];n=len(A);p=1;s=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if A[j][i]),None)
        if j is None:return 0
        if i!=j:A[i],A[j]=A[j],A[i];s=-s
        v=A[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                a=A[j][k]*v-A[j][i]*A[i][k]
                assert a%p==0
                A[j][k]=a//p
        for j in range(i+1,n):A[j][i]=0
        p=v
    return s*A[-1][-1]
for P in range(2,81):
    M=matrix(P)
    assert len(M)==len(M[0])==P//2+1 and det(M)!=0
```

## Connections
S60 multiplicative character fusion, S59 finite Bernoulli mean, S333 exact local primitive, older divisor-board F=U+S and CRT-marginal cubes: projected divisor charts now allow a genuine inversion instead of a scalar total. Fermat S6033 chamber gluing exposes a nonunit index even after individual character readers saturate; the determinants here are a concrete related arithmetic cost. The recovery identifies the additive cross-correlation, not the endpoint ownership configuration itself, and establishes no uniform LRC discrepancy or unrestricted conjecture proof.
