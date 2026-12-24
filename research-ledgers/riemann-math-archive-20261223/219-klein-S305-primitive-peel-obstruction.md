# S305 transfer 219/5047 — primitive covering obstruction to uniform largest-speed variance peeling

[Source S305 / HYP-6680](https://github.com/eliottcassidy2000/math/commit/7e0c33f9c8d425fb7a62a2f2ef05eb372e43edce) proposes that disc_v < 6 |E|² for v>14 is the sole analytic inequality for its descending exact-discrepancy relay. Fifteen sampled families in the archived FFT script do not show that universal condition. The present result disproves it even among primitive 13-speed covering families, while the exact physical phase certificate from [transfer 218](https://github.com/eliottcassidy2000/each-problem/commit/57d8ef4b6b7cc1d2170934b55aa1143eaf7ad673) certifies every member of our counterfamily.

## 1. Marked two-scale fold theorem

Let A,B be finite unions of half-open disjoint intervals in the circle, A with rational endpoints of common denominator D. Let c,k be positive integers; E_c=A intersect {t:ct mod1 in B}. Define F_{c,k}(x)=(ck)^(-1) sum_{j=0}^{ck-1} 1_{E_c}((x+j)/(ck)), and f_k(x)=k^(-1) sum_{r=0}^{k-1}1_B((x+r)/k). Group j=r+kq, 0<=r<k, 0<=q<c. Then

    c F_{c,k}(x) = (1/k) sum_r 1_B(u_r) N_c(u_r),
    u_r=(x+r)/k,
    N_c(u)=#{q: 0<=q<c, (q+u)/c in A}.

For an interval [a,b) in A the count is ceil(cb-u)-ceil(ca-u). Every endpoint of A times D is integral, so N_{c+D}(u)-N_c(u)=D|A| for 0<=u<1. Consequently, almost everywhere,

    (c+D) F_{c+D,k}(x) = c F_{c,k}(x) + D |A| f_k(x).

If c is a multiple of D, F_{c,k}=|A| f_k (indeed the same holds whenever every interval has integral c times length). On a residue class of c modulo D, F_{c,k}=|A| f_k + h_r/c for a fixed signed step function h_r. Its mean is affine and its second moment/variance quadratic in 1/c; the worst-phase residual is the minimum of finitely many affine functions in 1/c because the fixed bank consists of breakpoints of both step functions and their shifts by the bad width. No growing c-scale scan is needed. For A consisting of r_A intervals, |N_c(u)-c|A||<=r_A, hence (|A|-r_A/c) f_k <= F_{c,k} <= (|A|+r_A/c) f_k.

This is stronger than pure dilation invariance: the unscaled block A can force the total gcd to one, yet the normalized variance defect can persist exactly. It also implies every phase mass is multiplied by |A| on the aligned subsequence. It does not reconstruct the unfurled source intervals from the projection.

## 2. Infinite primitive covering obstruction

Take A=[1/14,13/14), B the rho=1/14 good set of R={1,2,3,4,5,7,8,9,10,11,12}, k=13. Put

    W_c={1} union c*({1,...,13} minus {6}), c>=2.

There are exactly 13 distinct positive speeds, gcd=1, largest v=13c>14. Every q=2,...,13 divides some member (q=6 divides 12c). The q=14 condition holds precisely when 2|c or 7|c, since the scaled indices include 2 and 7 but no multiple 14. Thus this is a primitive covering family for every such c.

Exact rational folded endpoints give

    mu=907/17640
    disc=10877383789/578464286400
    disc/(6 mu²)=10877383789/9175826946 > 1
    min remaining mass over all bad phases = 7/858.

At c divisible by 7 the length of A times c is integral, so F=(6/7)f. The variance ratio remains the very same number >1 and the worst remaining mass is (6/7)*(7/858)=1/143. For instance c=7, v=91, already a primitive covering stall. The actual set is strictly lonely at threshold 1/14 in positive measure: this is a counterexample to the certificate, NOT to Lonely Runner.

In fact the variance test fails and the phase certificate succeeds for **every** covering c>=2. For c>=32, using the one interval count,

    E[F²]/(E F)² >= ((6/7-1/c)/(6/7+1/c))² * E[f²]/mu² > 7,

where the final strict comparison at c=32 is rational arithmetic and the prefactor increases thereafter. Since (variance)/mean² = E[F²]/(E F)²-1, failure follows. The worst-phase mass is at least (6/7-1/c)*7/858 >0. The 17 eligible small c=2,...,31 are exact endpoint checks in the replay; all pass these two tests. In particular at c=2 ratio=1118737913/896787177 >1, and worst remaining mass =7/858.

This disproves the proposed uniform descending variance inequality even after primitivity and covering are imposed, and with unbounded max speed and spread ratio. It does not disprove existence of some alternative peel order or prove a general phase-robust peel theorem. Exact folded support retains information lost by variance (the preceding session's zero-gap test).

## 3. Cross-session mechanisms

* [S363 THM-1050](https://github.com/eliottcassidy2000/math/commit/3da711d23e2c45df51bdeee6e5fdce4b162a0e41): pure dilation invalidates BONF5 absolute-speed cutoffs, but the present marked mixed block defeats a cutoff even after normalizing gcd.
* [S373 THM-1100](https://github.com/eliottcassidy2000/math/commit/73a1bad563cb7d751c05fc2fe8d01def4db7b331): bounded rational denominators are a different observer. E.g. if c divisible by lcm(1,...,Q), every q<=Q divides all scaled speeds, so no fixed rational bank can close this same primitive family for Q arbitrary. The folded positive mass survives nonetheless. This independently recovers the obstruction to that archived proposed primitive uniform rational-denominator bound (compare the earlier no-finite-bank transfer).
* [S150 THM-1740](https://github.com/eliottcassidy2000/math/commit/364ee33ce98f3e9d55f5cd38b4a0b52d83ec8a96): radial multiplicity instead of a fixed multiplier; here fiber count rather than raw v is the multiplier, and its remainder is a named finite residue class. Analogy, not a moment-vanishing theorem.
* [Peer normalized conflict polynomial](https://github.com/eliottcassidy2000/each-problem/commit/5b02e387c2ef82bf2842bfc03637324e8ecf9895): adding triangle SCCs is invisible after normalization; here adding full slow cycles per dilation fiber is invisible after affine correction. Both statements preserve an entire normalized function rather than its first scalar moments.

The [abstract structures atlas](https://github.com/eliottcassidy2000/abstract-structures) motivates retaining the marked projection and its kernel; [numerology](https://github.com/eliottcassidy2000/numerology) separates 7 from a numerical coincidence (the slow interval has length 6/7); [translations](https://github.com/eliottcassidy2000/translations) requires explicit surviving information. The two-scale fold is reversible for the projected phase integrals, not for source fibers. The quantities above isolate exactly which observer has failed. No unrestricted Lonely Runner result.

## Exact replay (1189 full-profile checks and 17 boundary cases)

```python
from fractions import Fraction as Q
from collections import defaultdict
from bisect import bisect_right
from itertools import product
def intervals(W,rho=Q(1,14)):
    d=defaultdict(int)
    for w in W:
        for j in range(w):
            d[(j+rho)/w]+=1; d[(j+1-rho)/w]-=1
    n=0;I=[]
    for x,k in sorted(d.items()):
        old=n;n+=k
        if old<len(W)==n:a=x
        elif old==len(W)>n:I.append((a,x))
    return I
def fold(I,v):
    D=defaultdict(int);base=0
    for a,b in I:
        a*=v;b*=v;k=(b-a)//1;z=a%1;f=b-a-k;base+=k
        if f:
            base+=int(z+f>=1)
            D[z]+=1;D[(z+f)%1]-=1
    xs=sorted({Q(0),Q(1)}|{x for x,k in D.items() if k})
    ys=[];s=base
    for x in xs[:-1]:s+=D[x];ys.append(Q(s,v))
    return xs,ys
def value(F,x):
    X,Y=F;return Y[bisect_right(X,x%1)-1]
def stats(F,h=Q(1,7)):
    X,Y=F;P=[Q(0)]
    for a,b,y in zip(X,X[1:],Y):P.append(P[-1]+(b-a)*y)
    mu=P[-1];e2=sum((b-a)*y*y for a,b,y in zip(X,X[1:],Y))
    def integral(x):
        z=x//1;x-=z;i=bisect_right(X,x)-1
        return z*mu+P[i]+(x-X[i])*Y[i]
    bank={x%1 for x in X}|{(x-h)%1 for x in X}
    worst=mu-max(integral(a+h)-integral(a) for a in bank)
    return mu,e2-mu*mu,worst,mu-integral(h/2)+integral(-h/2)
R=[i for i in range(1,13) if i!=6]
base=fold(intervals(R),13);mu,disc,worst,direct=stats(base)
assert (mu,disc,worst,direct)==(Q(907,17640),Q(10877383789,578464286400),Q(7,858),Q(7,858))
a=Q(6,7);assert disc>6*mu*mu
# Conservative all-large cutoff independent of residue
assert (a-Q(1,32))**2*(disc+mu*mu)>7*(a+Q(1,32))**2*mu*mu
small=[];checks=0
for c in range(2,32):
    if c%2 and c%7:continue
    S=[1]+[c*i for i in range(1,14) if i!=6]
    assert all(any(v%q==0 for v in S) for q in range(2,15))
    cur=fold(intervals(S[:-1]),S[-1]);M,D,F,G=stats(cur)
    assert D>6*M*M and F>0
    small.append((c,D/(6*M*M),F))
print('base:',mu,disc,disc/(6*mu*mu),worst)
print('finite boundary:',len(small),'small:',small)
# Verify full profile recurrence for actual physical intervals, not just moments.
for c in range(2,43):
    F=fold(intervals([1]+[c*i for i in R]),13*c)
    G=fold(intervals([1]+[(c+14)*i for i in R]),13*(c+14))
    X=sorted(set(base[0]+F[0]+G[0]))
    for l,r in zip(X,X[1:]):
        x=(l+r)/2
        assert (c+14)*value(G,x)==c*value(F,x)+12*value(base,x)
        if c%7==0: assert value(F,x)==a*value(base,x)
        checks+=1
print('profile checks',checks)

```
