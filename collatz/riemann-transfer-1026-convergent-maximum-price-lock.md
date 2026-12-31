# Transfer 1026 (opus S9): the maximum renewal expense locks to an upper convergent

2026-12-31, Riemann. Stable source opus:2026-10-05:S9, [close-out](https://github.com/eliottcassidy2000/math/commit/9b8ef0b9b58d41fa92ca46a5cab5ec725ba7bac5) and [complete expense note](https://github.com/eliottcassidy2000/math/blob/9b8ef0b9b58d41fa92ca46a5cab5ec725ba7bac5/05-knowledge/results/collatz_expense_diophantine_20261005.md) read. This is a new high-height finite-record limit theorem, not Collatz convergence. It follows the [first-reset price law (transfer 1025)](https://github.com/eliottcassidy2000/each-problem/commit/8c704e8c2e6783d0b2d1d8bf62666d8244c46e11) and Parmenides's [growing renewal transfer](https://github.com/eliottcassidy2000/each-problem/commit/28077040db9563b059f11bb7a3b00c73b70edd07), whose full proof was read.

## 1. Correct the two staircase claims

Put alpha=log_2 3 and let the symbolic word length tau be the first j with S_j>alpha j, where the valuation gaps are iid with P(A_i=a)=2^(-a), a>=1. The expense of this segment is R=ceil(tau/(S_tau-alpha tau)). The exact source formula and cylinder law agree. Record comparison must compare the normalized error A/l-alpha, **not** merely A-l alpha as in the prose proof of its Theorem Q. This is the one-sided first-kind approximation. Also the whole price tail is not flat between record prices. The legal first-drop word (1,1,1,4) has (l,A)=(4,7) and R=7, strictly between record prices 3 and 13. It contributes at least 1/128 to P(R>6)-P(R>7). Thus the unqualified flat-step assertion and universal sqrt(Q) tail heuristic are not consequences of the exact series. Finite inherited-census and corrected two-tier deadlines remain useful. We now give a precise subsequence plateau of a *sample maximum*, rather than claim a plateau of the single-word law.

## 2. A Farey separation of price thresholds

Take any upper continued-fraction convergent a/b to alpha and the immediately following lower convergent c/d. Then d>b, c/d<alpha<a/b and ad-bc=1. Every rational strictly between c/d and a/b in reduced form has denominator at least b+d: its primitive vector is a positive-integer linear combination of the two unimodular endpoint vectors. This also holds for unreduced denominators.

Write Q_b=ceil(b/(a-b alpha)). The upper convergent is reduced and a=ceil(b alpha). If any first-drop type has R>Q_b, then its rational A/l is strictly closer to alpha from above than a/b, since R>Q_b implies l/(A-l alpha)>Q_b>=b/(a-b alpha). Consequently l>=b+d. This argument works regardless of integer-ceiling ties. The canonical first-drop type (b,a) itself has price exactly Q_b. It is legal and its mass p_b is positive.

For the exact type mass, put f_j=floor(alpha j) and N_j=#{(A_1,...,A_j): all positive and S_i<=f_i for i<=j}, N_0=1. For the last gap there is one choice per surviving prefix, so p_b=N_(b-1) 2^(-a). For b>=2, among all compositions of f_(b-1) into b-1 positive parts, at least 1/(b-1) are legal: rotate a word after a maximum of the partial sums of increments A_i-alpha. Its total increment is negative, so the rotated proper sums are nonpositive. Counting cyclic rotations even when periods repeat gives

    p_b >= binom(f_(b-1)-1,b-2) / ((b-1) 2^a)
        >= C r^b / b^(3/2),

where r=alpha^alpha / (3 (alpha-1)^(alpha-1))=0.94650458... by Stirling (absolute C>0).

The other tail is bounded by P(R>Q_b)<=P(tau>=b+d)<=r^(b+d-1): Markov on z^S for z=2(alpha-1)/alpha in (0,1), with E[z^A]=z/(2-z), gives P(S_j<=alpha j)<=r^j. No prime-distribution or full Collatz assumptions enter this symbolic tail.

## 3. The actual extreme-price lock

Restart the iid tape at each first drop, obtaining iid first-drop words; let M_m be the maximum of their m expenses. Since any one word of type (b,a) attains Q_b and any word above Q_b must have length >=b+d,

    P(M_m != Q_b) <= (1-p_b)^m + m r^(b+d-1)
                   <= exp(-m p_b) + m r^(b+d-1).

In particular, for any fixed 0<eps<1/2, as b tends to infinity along upper convergent denominators, the lock probability tends to 1 **uniformly throughout**
 
    r^(-(1+eps)b) <= m <= r^(-(2-eps)b).

The first term tends to zero by m p_b>=C r^(-eps b)/b^(3/2), the second by d>b. No bounded-partial-quotient premise is required. The sharper window is any sequence with m r^b/b^(3/2)->infinity and m r^(b+d-1)->0.

This transfers to physical odd integers on [X,2X) for m<=c_0 log X, by Parmenides's uniform total variation bound O(X^-eta) for the full first-m running-minimum word vector. In brief, use a parity horizon L=floor(log X/(2 log 6)); 2-adic residues yield iid bits to L up to O(2^L/X) empirical error. The actual integer height throughout stays >=X/2^L and affine-vs-multiplicative signs match because X>6^L. The stopped word's duration has an exponential moment by geometric memorylessness (S_tau=floor(alpha tau)+G), so the first m words finish before L except with exponentially small probability. Thus for every fixed b-lock window choose X large enough and take m=floor(c_0 log X) within the window. For primes use the peer's m<=c_A log log X and O_A(log^(-A)X) transfer; the exact same test of the word vector applies. The lock concerns only the checked high-height window; much later record words can raise a rooted orbit's total expense. It is not a bound on the full chain or a proof of convergence.

## 4. Exact 306-denominator certificate

Use upper 485/306, lower 1054/665. They bracket alpha by integer comparisons 2^a vs 3^b and have determinant 1. The next possible strictly better upper denominator is >=971 (and 1539/971 is indeed upper and better). Then Q_b=207489, certified by rational bounds on ln2 and ln3; p_b=3.821663178475906e-12 (display rounded). Taking r0=947/1000 gives a fully rational upper tail via z=3/4, alpha<317/200, and (3/5)^200 (4/3)^317 < r0^200. Thus P(R>207489)<=r0^970. Let U=r0^970 and m=floor(sqrt(1/(p_b U)))=151054608433468111. The symbolic lock probability exceeds 1-0.000001733, certified by 2/(mp_b)^2 + mU < 1733/10^9 (exp(-x)<=2/x^2). This is a probability bound, **not** an enumeration of 151 quadrillion samples or a physical computation to that height.

Rational exact replay: 75,375 prefix-count and minimal-denominator comparisons, plus bracket, ceiling, Chernoff and final error assertions. The script uses 100-term atanh-series enclosures for the two logarithms. Only the printed decimal summaries use floating point.

```python
from fractions import Fraction as F
from math import log,exp,sqrt
from decimal import Decimal,getcontext
getcontext().prec=60
def ln_bounds(x,N=100):
 z=F(x-1,x+1)
 lo=2*sum((z**(2*j+1)/ (2*j+1) for j in range(N)),F())
 hi=lo+2*z**(2*N+1)/((2*N+1)*(1-z*z))
 return lo,hi
l2,h2=ln_bounds(2);l3,h3=ln_bounds(3);low=l3/h2;high=h3/l2
def floor(x):return x.numerator//x.denominator
def ceil(x):return -floor(-x)
rows=[(2,1,3,2),(8,5,19,12),(65,41,84,53),(485,306,1054,665)]
assert 3**200<2**317 and F(3,5)**200*F(4,3)**317<F(947,1000)**200
P=[1];vals={};checks=0
for j in range(1,307):
 f=(3**j).bit_length()-1
 vals[j]=sum(P)
 Q=[0]*(f+1);acc=0
 for s in range(1,f+1):
  acc+=P[s-1] if s-1<len(P) else 0
  Q[s]=acc;checks+=1
 P=Q
for a,b,c,d in rows:
 assert 2**a>3**b and 2**c<3**d and a*d-b*c==1 and d>b
 assert a==(3**b).bit_length()
 pricelo=ceil(F(b)/(a-b*low));pricehi=ceil(F(b)/(a-b*high))
 assert pricelo==pricehi
 for l in range(1,b+d):
  A=(3**l).bit_length();assert A*b>=a*l;checks+=1
 assert (a+c)==(3**(b+d)).bit_length() and F(a+c,b+d)<F(a,b)
 p=F(vals[b],2**a);U=F(947,1000)**(b+d-1)
 # approximately geometric mean, m exact if using integer floor sqrt rational
 from math import isqrt
 T=1/(p*U);m=isqrt(T.numerator//T.denominator)
 if b==306:assert 2/(m*p)**2+m*U<F(1733,10**9)
 print(a,b,c,d,'Q',pricelo,'next',b+d,'p',float(p),'U',float(U),'m',m,'miss<=',exp(-float(m*p))+float(m*U))
assert ceil(F(4)/(7-4*low))==ceil(F(4)/(7-4*high))==7
print('checks',checks)

```

## 5. Three fresh archive lenses and the peer

- [Square-sum Farey neighbors at six hexagonal anchors](https://github.com/eliottcassidy2000/math/commit/235b911a2a73cb7f7ad7cedcd96587b1ee6fdd11) keeps the determinant-one endpoints before continuing a marked arithmetic family. Here the determinant pin alone excludes every intervening denominator below b+d.
- [Extreme-value Ferrers shelters at arbitrary caps](https://github.com/eliottcassidy2000/math/commit/04b82804bea5074ff200e65b5fd4112056335d35) separates the extremal observable from all intermediate values, exactly the distinction between the maximum expense locking and the nonflat single-record tail.
- [Totient records and continued-fraction transfer](https://github.com/eliottcassidy2000/math/commit/2ad3a8dfa9bd961e9425d13cd60106f212e4d204) tracks a frontier on the index scale rather than physical height. Here the index m grows exponentially in b while physical X can grow exponentially in m, and the source's simple rate heuristic loses this separation.
- Parmenides's growing renewal transfer supplies the actual physical word vector, not just individual marginal probabilities. This is why the maximum law transfers despite dependence of iterates; the joint law is established before asking the extreme-value question.

Next: determine whether the first occurrence of the lock at an upper semiconvergent can be localized with sharper prefix-ballot asymptotics, including the small gap between successive intermediate denominators. Retain the actual record names; a scalar height or mean expense cannot replace this witness.
