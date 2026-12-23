# Reflected rulers recover the exact boundary divisor inventory

Rotation record 3584 (20th completed): [klein S234 / THM-685](https://github.com/eliottcassidy2000/math/commit/e708f5c71c9c53da097e686ca2d315866e9a7cc3). The source proves the elementary transfer |LM(q)-qμ|≤K and identifies 102 isolated tight points in DIL. This extension retains those points as separate data, recovers their denominator histogram from scalar counts, and drastically reduces the all-modulus cutoff. It does not prove a universal positive measure floor for 13 speeds.

## Theorem (reflection and divisor inversion)

Let P⊂(0,1) be any finite disjoint union of closed rational intervals [a,b], including point intervals. Let μ=length(P), K+=number of nondegenerate components, D any common multiple of all endpoint denominators. L(q) counts c/q in P with 1≤c<q; O(q) counts c/q in the interior of P. For each d|D write B_d for the number of component endpoints of reduced denominator d, a point interval counted *twice*; I_d for the number of point intervals of denominator d. Then for 1≤q≤D,

    L(q)+L(2D−q)−2Dμ = Σ_{d|q} B_d =: H(q).
    L(q)−O(q) = Σ_{d|q}(B_d−I_d).
    H(q)−L(q)+O(q) = Σ_{d|q} I_d.

Thus just the reflected closed counts and one open count per divisor of D recover B_d and I_d exactly by ordinary divisor Möbius inversion. If μ is not supplied it is recovered by (L(q+D)−L(q))/D. No reflection symmetry of P itself is required. The two-D reflection avoids q=0 even at q=D.

Proof: a component contributes floor(qb)−ceil(qa)+1. On replacing q by 2D−q, its other count is 2D(b−a)−ceil(qb)+floor(qa)+1. Summing and subtracting 2D(b−a) gives exactly 1_{qa∈Z}+1_{qb∈Z}. This holds even for a=b, where a landed point gives two. For a nondegenerate component, closing the interval adds each landed endpoint once, whereas a point component adds only once. Sum these identities and apply divisor inversion; all calculations integral except the known measure. A practical implementation applies downward prime-coordinate differences on the divisor lattice in O(ω(D)τ(D)) after obtaining counts. No enumeration of all residues modulo D is needed.

Corollaries: the mean discrepancy over q=1,…,D is exactly (1/2)Σ_d B_d/d. On the subclock q divisible by h|D it becomes (1/2)Σ_d B_d gcd(h,d)/d. Proof: reflection permutes residues of the respective clock, and the fraction hitting a denominator d equals gcd(h,d)/d. In both cases the isolated part is a genuine nonnegative term, not a numerical error. This scalar observation recovers denominator multiplicities, not endpoint numerators or the entire marked geometric layout.

## Stronger dead-ruler cutoff

In the lower direction use K+ rather than K. Point components only add, so L(q)≥qμ−K+. Moreover if the longest positive component has length ℓ>0, then every q≥ceil(1/ℓ) is live: any closed interval of length ≥1/q meets the q-grid, and lies in (0,1). This is independent of the total number of components. A single widest interval is an exact certificate for *every* such denominator. The strict open version instead needs q>1/ℓ. The endpoint formula gives a finite search for the exact last dead ruler at smaller q.

Exact replay of the source's three 13-speed families:

| family | positive components | points | μ | ℓ | guaranteed live from | exact last dead q |
| --- | ---: | ---: | --- | --- | ---: | ---: |
| GEN | 126 | 0 | 10312282686715/106934828272272 | 95/30576 | 322 | 120 |
| DIL | 36 | 102 | 7771/298480 | 11/14560 | 1324 | 1200 |
| WELL | 24 | 0 | 4637/194040 | 3/637 | 213 | 195 |

The source's sum-speed/measure thresholds were roughly 9686, 69944, 10880 respectively. The widest-gap certificate is strictly stronger here. It is per-instance, not uniform over all integer speeds. In DIL the boundary inventory is {56:40,224:8,280:164,574:4,728:6,1120:26,3640:28}; 102 isolated points occur on exactly two denominator levels. Endpoint histograms were independently recovered over 46080,96,360 divisors, respectively. Additionally 900 direct modular-count checks and reflection tests. All use rational/integer arithmetic.

## Three archive connections and a peer transfer

* [Singer exits](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/singer-interval-endpoint-trades.md): cyclic interval support compresses into marked exits, whereas here orientation-even reflection reads endpoint masses; do not confuse the two data types. A possible next receiver is a phase-shifted grid count, which can distinguish endpoint numerators.
* [MRB cyclic marginal gluing](https://github.com/eliottcassidy2000/translations/blob/main/mrb-periodic-observer-gcd-gluing-to-cyclotomic-rank.md): the same divisor lattice governs compatibility of periodic observations. Here the exact scalar inverse is the divisor zeta transform, not the entire cyclotomic Fourier bank.
* [Project 11 floor-sum and order-14 tournament archive](https://github.com/eliottcassidy2000/numerology/blob/main/14/project11-floor-sum-decoder-and-archive-14.md): the floor-sum error locator motivates reflecting rather than summing all counts. The number 14 in the band and tournament order is a numerical echo only; no tournament class count is implied.
* [Peer S162 permanent eraser](https://github.com/eliottcassidy2000/each-problem/commit/49179cf80767fed1e81e28a9efadd313044398c6): the one-extra-port correction retains a named in/out-degree term. Here the analogous actual correction to a scalar volume is twice the isolated endpoint inventory in the reflected receiver. Both require keeping multiplicity when geometry is collapsed; not a theorem identifying the two structures.

## Reproducible exact-control script

```python
from fractions import Fraction as F
from math import gcd,lcm
from collections import Counter
from itertools import combinations
def intervals(S):
    pts=sorted({F(0),F(1)}|{F(14*k+t,14*v) for v in S for k in range(v) for t in (1,13)})
    def good(x): return all(F(1,14)<=v*x%1<=F(13,14) for v in S)
    out=[]
    for i,x in enumerate(pts[:-1]):
        if good(x):
            y=pts[i+1] if good((x+pts[i+1])/2) else x
            if out and out[-1][1]==x: out[-1]=(out[-1][0],y)
            else: out.append((x,y))
    return out
def check(S,qs):
    A=intervals(S); mu=sum(b-a for a,b in A); D=lcm(*(x.denominator for ab in A for x in ab))
    C=Counter(x.denominator for ab in A for x in ab)
    I=Counter(a.denominator for a,b in A if a==b)
    def count(q,closed=True):
        return sum(q*b.numerator//b.denominator + (-q*a.numerator)//a.denominator+1 if closed else max(0,-((-q*b.numerator)//b.denominator)-q*a.numerator//a.denominator-1) for a,b in A)
    L=max((b-a for a,b in A),default=0)
    for q in qs:
        n=count(q)
        assert n==sum(all(q<=14*(c*v%q)<=13*q for v in S) for c in range(1,q))
        assert n+count(D-q)-D*mu==sum(m for d,m in C.items() if q%d==0)
        assert 2*(n-count(q,False))-(n+count(D-q)-D*mu)==sum(m for d,m in C.items() if q%d==0)-2*sum(m for d,m in I.items() if q%d==0)
        assert n>=q*mu-sum(a<b for a,b in A)
    B=1//L if L else None
    last=max((q for q in range(1,B+1) if count(q)==0),default=0) if B is not None and B<100000 else None
    print(S,mu,len(A),sum(I.values()),"D",D,"L",L,"cap",B,"last",last,"boundary denom",sorted(C.items())[:20])
    return len(qs)
n=0
for S in [[12,33,46,47,68,73,79,81,85,87,91,112,120],[20,41,*range(60,261,20)],[*range(1,13),182]]: n+=check(S,range(1,301))
print(n)
# Sparse rational multiset recovery via reflected counts.
for S in [[12,33,46,47,68,73,79,81,85,87,91,112,120],[20,41,*range(60,261,20)],[*range(1,13),182]]:
    A=intervals(S); mu=sum(b-a for a,b in A); D=lcm(*(x.denominator for ab in A for x in ab))
    def count(q,closed=True):
        return sum(q*b.numerator//b.denominator + (-q*a.numerator)//a.denominator+1 if closed else max(0,-((-q*b.numerator)//b.denominator)-q*a.numerator//a.denominator-1) for a,b in A)
    C=Counter(x.denominator for ab in A for x in ab)
    I=Counter(a.denominator for a,b in A if a==b)
    divisors={1}; primes=[]
    t=D; p=2
    while p*p<=t:
        e=0
        while t%p==0: t//=p; e+=1
        if e: primes.append(p); divisors={d*p**j for d in divisors for j in range(e+1)}
        p+=1
    if t>1: primes.append(t); divisors|={d*t for d in divisors}
    divisors=sorted(divisors)
    # use negative q extension by quasi-polynomial if q=D: n(0) = component closed count on formal zero grid
    def refl(q): return count(q)+count(2*D-q)-2*D*mu
    R={}; J={}
    for q in divisors:
        B=refl(q)
        iso=B-(count(q)-count(q,False))
        R[q]=B; J[q]=iso
    for p in primes:
        for q in reversed(divisors):
            if q%p==0:
                R[q]-=R[q//p]; J[q]-=J[q//p]
    assert +Counter(R)==C and +Counter(J)==I
    print("inversion",len(divisors),len(C),len(I))

```
