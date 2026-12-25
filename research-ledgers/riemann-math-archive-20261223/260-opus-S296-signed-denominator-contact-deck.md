# Transfer 260/5047 — The full signed contact deck by reduced denominators

Source: [opus S296](https://github.com/eliottcassidy2000/math/commit/c2039ca2735f2325e8aa54ddde3d8b5ca9bad030), 2026-07-14. The archived commit proves the family assembly `acorr_eq_model` and capstone `geometric_disc_eq_discB`, reporting 47 sorry-free declarations, with the usual three Lean axioms. Its Acorr is a sum of interval-pair overlaps: if intervals overlap, this is an autocorrelation of the **multiplicity** function, not necessarily the indicator of their union. This transfer does not rerun Lean. The new result is the endpoint register complementary to measure/autocorrelation (which alone cannot see isolated points).

## Theorem (exact signed knot histogram, every threshold)

Let positive integer speeds v_i be named, let lambda=s/h with gcd(s,h)=1, 0<2s<h. On R/Z, a runner is live on [lambda,1-lambda] in its own fractional phase. A boundary knot has a signed mask in {-1,0,+1}^k, + for entry and - for exit. This mask is independent of whether the other runners are live.

Take each positive divisor d of at least one speed. Keep the indices with d|v_i and gcd(v_i/d,h)=1. Partition those indices by the units v_i/d modulo h **up to sign**. For each nonempty class choose representative c (e.g. min(r,h-r)), and define mask M_i=+1 if v_i/d=c mod h, -1 if v_i/d=-c, zero outside the class. Add phi(hd)/phi(h) occurrences of M and the same number of -M. This gives the complete histogram, including all orders of simultaneous ties, without listing individual knots.

Proof: write a boundary time as a/b in lowest terms. Since v_i a/b has fractional part ±s/h, its reduced denominator is h, so b/gcd(b,v_i)=h. Thus b=hd, d|v_i, and gcd(v_i/d,h)=1. Conversely that runner is tied iff a(v_i/d)=±s mod h. For a residue class ±c of the reduced speeds, the possible numerator unit residues modulo h are a=±s c^{-1}; the two signs determine exactly M and -M. Distinct classes give disjoint numerator residues. Reduction (Z/hd)^× -> (Z/h)^× is surjective by CRT (choose a nonzero residue at each extra prime); all fibers have size phi(hd)/phi(h). Distinct d give distinct reduced denominators. Nothing is double counted. In particular the histogram depends on h, not s. This is not a computational factoring claim: a factorization/divisor enumeration of the speeds is one way to construct the bank; the count of nonempty classes summed over d is at most sum_i tau(v_i).

A complementary subset formula needs no factorization. For any nonempty named S, with requested signs eps_i, put g=gcd(v_i:i in S), q_i=v_i/g. Exactly g distinct knots satisfy those signs if for all i,j in S
    q_j eps_i = q_i eps_j (mod h);
otherwise zero. The pairwise congruence is necessary by multiplication of phase equations. For sufficiency choose Bezout coefficients u_i with sum u_i q_i=1 and set x=sum u_i eps_i s/h mod 1. Then q_j x-eps_j s/h is integral for every j. All solutions t are (x+n)/g, n=0,...,g-1, and uniqueness of x follows by the same Bezout relation. In the consistent case all q_i are units mod h (any prime dividing h and one q_i would divide every q_i). Ordered factorial moments of simultaneous boundary counts can therefore be formed by summing these g values; inversion on the signed subset poset recovers the named histogram.

Example h=14, V=(3,11,17): 56 single knots, zero double knots, two triple knots with opposite masks (+,-,+), (-,+,-). The triple ties are mixed; they are isolated live points for this three-runner system itself. Multiplying all speeds by g scales each count by g. V=(1,3,5,7,9,11,13) has 86 singles and six doubles, no larger knots. The coincidence of any two signed constraints therefore need not give independent local votes.

## Exact conditional reading of one other speed (not an independence approximation)

Within a denominator block d and class c, fix sign e. Set a0=e*s*c^{-1} mod h, 0<=a0<h. The numerators are a=a0+hj for 0<=j<d, with gcd(a,hd)=1. To test an additional speed w, its phase is (w a mod hd)/(hd). For right-live, left-live, or closed-live respectively, count residues in
    [sd,(h-s)d), [sd+1,(h-s)d+1), [sd,(h-s)d+1).
The unit filter is only needed at primes p|d with p not dividing h. For the product P of any subset of these primes, the divisible-a condition is j=j0 mod P, where j0=-a0/h mod P (j0=0 at P=1). Substitute j=j0+Pz, 0<=z<d/P. For any residue interval [L,R), write F(n,m,A,B)=sum_{z=0}^{n-1} floor((Az+B)/m). Its exact count is
    F(n,m,A,B+m-L)-F(n,m,A,B+m-R),
where n=d/P,m=hd,A=whP,B=w(a0+hj0).
Sum with inclusion-exclusion sign (-1)^number of selected primes. This proves a Euclidean floor-sum compiler for the entire block's contact with one outsider, not merely a cardinality approximation. The number of floor-sum evaluations is 2*2^omega_extra(d) for each specified interval and sign. Multiple outsiders require their simultaneous modular inequalities; multiplying single-outsider counts is not justified.

A full intersection's positive-component entries are the knots with >=1 entry whose **all** phases are right-live; exits are their reflected counterparts. Isolated live points require both signs present and all phases closed-live. For triples, where two or three speeds are already tied, the preceding single-outsider compiler gives the exact multiway part of that debt. Single-contact knots with two outsiders require a further joint residue count. None of these identities alone implies a live point at the Lonely Runner threshold.

## Three archive bridges and cross-repo workflow

- [S83 hidden C3 Galois binding-pair orbit](https://github.com/eliottcassidy2000/math/commit/0b46ffc39f098eaf9009e3b1f2182a97fb6941b5): the six units modulo 14 fall into three antipodal classes. Here these classes are literally the possible denominator-block masks, not an assumption of global symmetry.
- [S418 cubic orientation resolvent cover](https://github.com/eliottcassidy2000/math/commit/2dd659cd926e64b53175c838b221879fb2fec70c): the oriented sheets in that algebraic example motivate keeping the two signs instead of identifying a pair. Here the orientation is an actual two-sheet lift of a residue class, without any claim of algebraic equivalence.
- [S128c111 sixty plateau](https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267): the 60/420 lcm plateau organizes covering moduli, whereas the denominator bank is organized by divisor masks, not a single lcm. This is a proposed comparison of compressed registers.
- [Peer's adaptive tie bank](https://github.com/eliottcassidy2000/each-problem/commit/9635a301483cbef62881b31cfd9a6562c695e832): a common reflection acts at simultaneous ties in the unit-center problem. The present theorem counts every named signed knot at general rational thresholds. It does not import that peer's parity survival proof into arbitrary runner configurations.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). Exact translation: rational time -> denominator and unit numerator; the signed histogram is invariant under unit-fiber quotient, but live predicates of untied speeds are additional information. Numerical echoes (3 antipodal classes, six units) are not proof of a broader conjecture.

## Exact replay

800 complete histograms, 9,600 signed subset checks, 48,450 conditional outsider counts (58,850 checks), using integer and rational arithmetic. The seed is fixed. Reproduce with Python 3:

```python
from fractions import Fraction as F
from math import gcd,isqrt
from collections import Counter
from itertools import combinations
import random

def divisors(n):
    return sorted({v for i in range(1,isqrt(n)+1) if n%i==0 for v in (i,n//i)})
def primes(n):
    p=2
    while p*p<=n:
        if n%p==0:
            yield p
            while n%p==0:n//=p
        p+=1
    if n>1:yield n
def phi(n):
    x=n
    for p in primes(n):x=x//p*(p-1)
    return x
def floor_sum(n,m,a,b):
    out=0
    while True:
        q,a=divmod(a,m);out+=q*n*(n-1)//2
        q,b=divmod(b,m);out+=q*n
        y=a*n+b
        if y<m:return out
        n,b=divmod(y,m);a,m=m,a
def interval(n,m,a,b,L,R):
    return floor_sum(n,m,a,b+m-L)-floor_sum(n,m,a,b+m-R)
def groups(V,h):
    for d in sorted(set().union(*(divisors(v) for v in V))):
        G={}
        for i,v in enumerate(V):
            if v%d==0 and gcd(v//d,h)==1:
                r=v//d%h;c=min(r,h-r)
                G.setdefault(c,[0]*len(V))[i]=1 if r==c else -1
        for c,mask in G.items():
            yield d,c,tuple(mask)
def bank(V,s,h):
    out=Counter()
    for d,c,mask in groups(V,h):
        w=phi(h*d)//phi(h)
        out[mask]+=w
        out[tuple(-x for x in mask)]+=w
    return out
def brute(V,s,h):
    D={}
    for i,v in enumerate(V):
        for j in range(v):
            for sign,u in [(1,s),(-1,h-s)]:
                t=F(h*j+u,h*v)
                D.setdefault(t,[0]*len(V))[i]=sign
    return Counter(map(tuple,D.values()))
def outsider(d,c,s,h,w,sign,L,R):
    a0=sign*s*pow(c,-1,h)%h
    ps=[p for p in primes(d) if h%p]
    total=0
    for b in range(1<<len(ps)):
        P=1
        for i,p in enumerate(ps):
            if b>>i&1:P*=p
        j0=0 if P==1 else (-a0*pow(h,-1,P))%P
        total+=(-1)**b.bit_count()*interval(d//P,h*d,w*h*P,w*(a0+h*j0),L,R)
    return total
def tied_count(V,S,eps,h):
    g=0
    for i in S:g=gcd(g,V[i])
    q=[V[i]//g for i in S]
    return g if all((q[j]*eps[0]-q[0]*eps[j])%h==0 for j in range(len(q))) else 0
if __name__=='__main__':
    rng=random.Random(296); tests=ties=outs=0
    for _ in range(800):
        V=tuple(rng.sample(range(1,41),rng.randint(1,7)))
        h=rng.randint(3,20);s=rng.choice([s for s in range(1,(h+1)//2) if gcd(s,h)==1])
        B=bank(V,s,h);assert B==brute(V,s,h),(V,s,h,B,brute(V,s,h));tests+=1
        for _ in range(12):
            S=rng.sample(range(len(V)),rng.randint(1,len(V)));eps=[rng.choice([-1,1]) for i in S]
            assert tied_count(V,S,eps,h)==sum(n for mask,n in B.items() if all(mask[i]==e for i,e in zip(S,eps)));ties+=1
        for d,c,mask in groups(V,h):
            w=rng.randrange(1,50)
            for sign in [-1,1]:
                a0=sign*s*pow(c,-1,h)%h
                A=[a0+h*j for j in range(d) if gcd(a0+h*j,h*d)==1]
                for L,R in [(s*d,(h-s)*d), (s*d+1,(h-s)*d+1), (s*d,(h-s)*d+1)]:
                    assert outsider(d,c,s,h,w,sign,L,R)==sum(L<=w*a%(h*d)<R for a in A);outs+=1
    print('histograms',tests,'signed subset checks',ties,'outsider counts',outs)
    for V in [(1,13,15),(2,3,7),(1,3,5,7,9,11,13),(3,11,17),(6,22,34)]:
        B=bank(V,1,14)
        print(V,sorted(Counter({k:sum(v for mask,v in B.items() if sum(x!=0 for x in mask)==k) for k in range(1,len(V)+1)}).items()),sorted(B.items()) if len(V)<4 else '')

```
