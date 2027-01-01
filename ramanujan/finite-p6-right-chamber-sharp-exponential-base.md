# The full right-hand comparison chamber has exponential base 8/17

Write ρ_N for the supremal δ such that no integer polynomial F(t)=Σ c_k t^k of depth m≤N with |c_k|≤binom(m,k) takes both strict signs on [1,1+δ]. By the [finite P6 chamber criterion](https://github.com/eliottcassidy2000/each-problem/commit/18752b807bd1477060713ee8f66b589c90e9eb27) this is the odds interval on which every numerical bias mixture passes the finite partition test with N+1 coordinates. Polynomials tied at fair are **included**: two biases strictly to its right can still disagree. This is not the two-bias problem with one endpoint fixed at fair.

**Theorem.** For absolute positive constants c,C and large N,

    c (8/17)^N ≤ ρ_N ≤ C √N (8/17)^N.

In particular lim ρ_N^(1/N)=8/17. The construction uses a tie of order about 2N/17. We need neither independent choices of Taylor coefficients nor extrapolation to infinite Borel laws.

## A squared-binomial orthogonal family

Fix n and write b_k=binom(n,k). Use the norm ‖F‖²=Σ c_k²/b_k². For 0≤r≤n set m=n−r and

    Q_r(t)=(t−1)^r Σ_{j=0}^m binom(m,j)^2 t^j,     S_r=binom(2m,m).

The coefficient of t^k divided by b_k² is a degree-r polynomial P_{n,r}(k). From P_{n,0}=1 its recursion is

    P_{n,r}(k)=[ k² P_{n−1,r−1}(k−1) − (n−k)² P_{n−1,r−1}(k) ]/n².

The apparent top degree cancels. The leading coefficient is λ_r=(2n+1−r)_{↓r}/(n_{↓r})², since the multiplier at each step is (2n+1−r)/n². As Q_r vanishes through Taylor degree r−1 at 1, its coefficient vector annihilates all polynomials in k of degree <r. Thus the Q's are orthogonal in this norm, and

    ‖Q_r‖² = λ_r r! S_r,
    D_r² := S_r²/‖Q_r‖²
           = (2m+1) binom(2m,m)^2 binom(2n+1,r) / ((2n+1) binom(2n,n)).

In particular D_r measures exactly how large the first surviving Taylor coefficient at degree r can be for unit norm with the lower jets zero. The centered finite-difference idea is related to the archive's [Hahn sentinel bounds](https://github.com/eliottcassidy2000/math/commit/bb5aefe77318eec5bd26d395fe5e034d14b3fd5b), but here the weight is the square of the layer capacity.

Uniformly in r, central binomial estimates give

    D_r² ≍ (17/8)^(2n) / √(n+1) · Pr{Bin(2n+1,1/17)=r}.

Indeed the r-dependence after taking out 4^n/√(n+1) is binom(2n+1,r)16^(−r). Thus max D_r ≍ (17/8)^n/√(n+1), attained up to constants at r nearest 2n/17.

## Lower radius

Let F(1+x)=Σ a_j x^j have first nonzero coefficient at j. Then |a_j|≥1 and ‖F‖≤√(n+1). For j<n, orthogonal expansion has no Q_i for i<j, and the Q_j component has coefficient a_j/S_j. The next Taylor coefficient of Q_j is (n−j)S_j/2 by symmetry. Consequently

    |a_{j+1}−(n−j)a_j/2| ≤ √(n+1) D_{j+1}.

This bounds |a_{j+1}/a_j| by O((17/8)^n). Meanwhile Σ |a_i|≤3^n by binomial expansion. For x≤c(8/17)^N the entire relative tail starting two degrees later costs ≤3^N x²=o(1). Taking c small proves simultaneous sign stability; j=n is automatic.

## Integer realization of the upper radius

Take n=N and r nearest 2n/17. Let R=floor(D_r/4) and round the individual coefficients of

    (R/S_r) Σ_{i=0}^{n−r} binom(n−r,i)^2 t^i

to nearest integers, obtaining G(t). Use

    F(t)=(t−1)^(r−1) [t − (t−1) G(t)].

Before rounding the second summand in F has norm ≤1/4, hence uses ≤b_k/4 at each layer. Rounding **inside** the vanishing factor adds at most b_k/2, because the sum of absolute multipliers from (t−1)^r is coefficientwise bounded after convolution with (1+t)^(n−r). The small first term costs binom(r−1,k−1)≤(r/n)b_k, which fits for large n. Thus the comparison is literally realizable on the Boolean cube: choose |c_k| strings of weight k on the side prescribed by the sign.

Now G(1)=R+O(n) and G has nonnegative coefficients. The bracket is positive near 1 and negative at 1+2/R. This gives a strict crossing and the upper radius. No step rounds the first nonzero Taylor coefficient away from 1.

## Exact checks

The following Python verifies the norm formula for all 560 pairs 1≤n≤32, 0≤r≤n, checks layer capacities and two strictly interior signs on the indicated banks, and also runs n=64,128,256. At n=64, r=8 it gives R=23055122139604688977.

~~~python
from math import comb,factorial,isqrt
from fractions import Fraction as F
def norms(n,r):
 m=n-r
 return F((2*m+1)*comb(2*m,m)**2*comb(2*n+1,r),(2*n+1)*comb(2*n,n))
def run(n,r):
 s=[comb(n-r,k)**2 for k in range(n-r+1)]
 a=[(-1)**(r-j)*comb(r,j) for j in range(r+1)]
 def mul(a,s):
  t=[0]*(len(a)+len(s)-1)
  for i,x in enumerate(a):
   for j,y in enumerate(s):t[i+j]+=x*y
  return t
 Q=mul(a,s)
 d2=norms(n,r)
 assert sum(F(v,comb(n,k))**2 for k,v in enumerate(Q))*d2==sum(s)**2
 R=isqrt(d2.numerator//d2.denominator)//4
 if r!=max(1,round(2*n/17)) or R<2*n:return
 h=[round(F(R*x,sum(s))) for x in s]
 coeff=[-v for v in mul(a,h)]
 for i in range(r):coeff[i+1]+=(-1)**(r-1-i)*comb(r-1,i)
 assert all(abs(v)<=comb(n,i) for i,v in enumerate(coeff))
 assert R>0
 def ev(x):return (1+x)-x*sum(u*(1+x)**k for k,u in enumerate(h))
 assert ev(F(1,2*R))>0>ev(F(2,R))
 print(n,r,R)
for n in range(1,33):
 for r in range(n+1):run(n,r)
for n in (64,128,256):run(n,round(2*n/17))

~~~
