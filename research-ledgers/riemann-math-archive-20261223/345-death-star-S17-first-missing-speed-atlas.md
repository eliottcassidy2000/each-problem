# Transfer 345 — first-missing-speed atlas for every small-part shape

[Death-star S17](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) completed the |P|=10,11 shape check with union-tail thresholds, converging with THM-883 at j<=4. The [synthesis](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/07-reflections/the-lrc14-proof-object-what-every-lens-pins-death-star-S17.md) expressly asks why deleting 1 from {1,...,12} has good measure exactly 1/13. This note proves that value for every order, and replaces the small-part measure table by an exact first-hit atlas of **all** subsets of the consecutive core. It does not assert an unrestricted covering-min theorem.

## 1. First violated speed has a primitive center

Let n>=2, P subset of {1,...,n-1}, K its complement, and G(P)={t mod 1: ||v t||>=1/n for v in P}. The full consecutive core has exactly the phi(n) points a/n with gcd(a,n)=1: the n orbit points 0,t,...,(n-1)t are separated by at least 1/n, so all consecutive gaps must be exactly 1/n. Conversely such points work.

Any other t in G(P) has a least violated speed d in K, with t=a/d+e x, e in {-1,1}, 0<=x<1/(nd), taken modulo one. Its center is reduced: if gcd(a,d)>1 then a/d has smaller denominator d' and ||d't||<=d'x<1/n, contradicting minimality. For d=1 use a=0; zero displacement is counted only once. The intervals are disjoint by least violation and unique center, except their shared center at x=0 where both signs denote the same point.

Put C=P union {1,...,d-1}, m=min{v/d: v in C, d divides v} (infinity if empty). For a unit a mod d and sign e, set b=max{v in C: e a v = -1 mod d} when d>1, and take b absent if no such v; for d=1 omit b entirely. On this first-hit branch the **only two possible retained contacts** are the least multiple md and the largest opposite-residue speed b. The exact range is

    1/m <= n d x <= min(1,(n-d)/b),

where 1/infinity=0, absent b gives upper 1, and the inequality n d x<1 remains strict. If the upper equals the lower below 1, keep the singleton. This describes the actual set, not only its measure.

Proof. Use directed coordinate e t=e a/d+x, which leaves distances to integers unchanged. A multiple v=md has distance test v x>=1/n and v x<=1-1/n, the upper automatic because v<=n-1 and x<1/(nd). The strongest lower constraint is the least multiple. For v not divisible by d the residue r=eav mod d lies in 1,...,d-1, so r/d+v x never reaches 1 and is already >=1/n. Its upper clearance can bind only for r=d-1: if r<=d-2 then v x<1/d and its residual distance is >1/d>1/n. In the remaining residue the upper constraint is v x<=(n-d)/(nd), and the largest such v is strongest. This proves both necessity and sufficiency, including the first-hit requirement for every earlier speed.

## 2. Exact all-shapes mass and endpoint complexity

For d in K, write L_d=1/m, U_{d,a,e}=min(1,(n-d)/b) in the conventions above. Then

    measure G(P) = sum_{d in K} (1/(nd)) sum_{a unit mod d, e=+-1} (U_{d,a,e}-L_d)_+ .

There are at most 2 sum_{d in K} phi(d) marked pieces, plus phi(n) full-core points. Some marks glue into the same component. Store exact endpoints and their inclusive/exclusive flags, then add the full-core points and coalesce; no blind positive-component count or seam subtraction. The upper and lower extremes are computed by one scan of C per d (largest speeds by residue, least multiple), then one modular inverse per unit, or an inverse table. Thus O(n|K| + sum phi(d)*polylog n) arithmetic operations suffice for the first-hit atlas, without sorting all runner walls. The decomposition also makes the mass attributed to each distinct first violated d available, rather than just total measure. A speed addition inside a branch changes a boundary only if it competes with one of the two extreme contacts; a neutral row need not be retained.

For one deleted speed d, the first-hit formula simplifies dramatically. The opposite-residue representatives b run once through the units of the interval [n-d,n-1], by a varying through units. The multiple lower contact exists iff 2d<n and then m=2. For d=1 the trivial residue is treated by b=n-1 in the resulting sum (this gives upper 1 as required). Hence

    measure G({1,...,n-1} minus {d}) =
        2/(nd) * ((n-d) sum_{n-d<=b<n, gcd(b,d)=1} 1/b
                       - (phi(d)/2) * 1_{2d<n}).

All the individual widths in this formula are positive: when the lower is 1/2, (n-d)/(n-1)>1/2. Otherwise the lower is zero and the upper positive.

In particular d=1 gives 1/n for every n>=3: the only positive carriers are [1/(2n),1/n] and their reflection. At n=2 the whole circle is good after deletion and the same measure formula gives 1 (the special lower term is absent). At n=13 the d=1,...,12 exact row is

    1/13, 1/26, 20/429, 9/286, 254/6435, 7/429,
    383/4290, 472/9009, 311/5005, 94/3003, 461/8190, 92/5005.

This independently reproduces every S17 entry; d=6 is the unique minimum. The explanation for 1/13 is arithmetic and geometric, not an isolated coincidence of 13.

## 3. Full leave-one topology

For n>=3 and one deleted d,
- positive connected components: phi(d)*(2 if 2d<n else 1);
- isolated points: phi(n)-2*1_{gcd(n,d)=1}.

Each primitive center has two positive pieces if the lower contact is nonzero, and one joined interval otherwise; distinct centers cannot touch, since their separation is at least 1/d and each half-width <=1/(nd). A full-core point a'/n attaches to a half-piece only if it is exactly at distance 1/(nd) from its center, that is |a'd-an|=1. This has one solution per sign precisely when gcd(n,d)=1; the two points differ for n>=3. Conversely when that equation holds, it is already a full-core point so it belongs to the closed good set and attaches at the capped end of the corresponding piece. No other singleton can arise: all first-hit widths are strictly positive. This is a component-and-point theorem, not a count obtained by ignoring endpoints. At n=13 each leave-one shape has precisely ten isolated points, even the shape with only two positive intervals.

## 4. A slightly sharper fragmentation tariff

For any interval length ell and extra speed w, the most bad mass that it alone can remove is

    (1/w) [ (2/n) floor(w ell) + min({w ell},2/n) ].

This follows by splitting complete periods and maximizing overlap of the final circular interval with one arc of length 2/n. Let beta=2/n. This is at most beta*ell+beta*(1-beta)/w; the error maximum occurs at fractional length beta, so the coefficient is sharp uniformly in ell. If j extras have speeds >=W, the union bound on a core component of length ell yields a positive survivor whenever

    W > j beta(1-beta)/((1-j beta) ell)     (j beta<1).

Use either largest component or the sum of per-piece exact tariffs. Compared to S17/THM-883's beta/w error coefficient this saves the factor (1-2/n), with the same j<n/2 wall. The stronger literal tariff can be used recursively on arbitrary first-hit intervals. The difficult j>=7 at n=13 still need joint structure, not another union-bound constant.

## Cross-workflow and three fresh draws

- [Quaternionic maximal tournament chart overlap](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/chowla_quaternionic_maximal_tournament_chart_overlap_20261215.md): assigning each direction to its first nonzero block removes chart overlaps. Here assign t to its least failed speed. Can this first-hit partition be carried into a compatible arithmetic shtuka chart without losing the contact marks?
- [Zeckendorf Ferrers dyadic width precision](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/zeckendorf-ferrers-dyadic-width-precision-carry-aliases.md): a numerical width may hide the marked carry. Here the two exact extreme contacts are sufficient *inside each first-hit branch*. Can the same two-contact rule be formulated in the Zeckendorf basis when the coordinate lattice is no longer consecutive?
- [Rule 30 minimal surface periods](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/results/fermat_rule30_minimal_surface_periods_symmetry_20261211.md): ordered darts are needed for a literal face decomposition. Here the sign at the primitive center is the dart mark, with the exact join at x=0. Can consecutive piece gluing be read as a face permutation?

[Abstract-structures marked local arithmetic atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) A06 keeps incompatible local choices distinct; here the least bad speed is what makes the two extremes compatible. [Translations' reversible greedy frontier](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) is a parallel: keep a named first rejection, not only the number of survivors. [Numerology first-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) records phi(13)=12; the circle proof explains why removing one speed turns exactly two of those marked points into interval endpoints, leaving ten isolated. This is an exact totient/contact relation, not equivalence to the other 13 occurrences.

The peer's [H=3 flip-fiber classification](https://github.com/eliottcassidy2000/each-problem/commit/9cbafb25228fdf86e64508d7a7fc1f79004252bf) shows why identical scalar OCF does not determine component structure. Here the first-hit atlas keeps the actual position and sign, so we can recover the topology even though the measure table alone does not. Next test: compress two-deletion gluing into a graph on the named primitive centers, not a full rational-wall scan.

## Exact replay

All 8,190 small-part subsets across n=2..13 checked by a distinct rational-wall bitmask histogram and zeta transform, including the empty and full sets. Also 779 leave-one component/isolated-point checks for n=3..40 by a direct closed point/open cell sweep. These verify the stated outputs, not a general LRC proof. Python 3.

```python
from fractions import Fraction as F
from math import gcd,lcm
from collections import defaultdict

def shapes(n,P):
    P=set(P)
    for d in range(1,n):
        if d in P:continue
        C=P|set(range(1,d))
        m=min((v//d for v in C if v%d==0),default=0)
        lo=F(1,m*n*d) if m else F(0)
        for a in range(d):
            if gcd(a,d)!=1:continue
            for e in [-1,1]:
                b=max((v for v in C if d>1 and v*a*e%d==d-1),default=0)
                hi=F(1,n*d) if not b else min(F(1,n*d),F(n-d,n*d*b))
                if hi>lo: yield d,a,e,lo,hi

def measure(n,P):
    return sum((hi-lo for d,a,e,lo,hi in shapes(n,P)),F(0))

def brute(n):
    D=n*lcm(*range(1,n))
    E={0,D}
    for v in range(1,n):
        s=D//(n*v)
        E.update((n*k+e)*s%D for k in range(v) for e in [-1,1])
    E=sorted(E)
    m=defaultdict(int)
    for l,r in zip(E,E[1:]):
        x=l+r
        B=0
        for v in range(1,n):
            a=v*x%(2*D)
            if n*min(a,2*D-a)<2*D:B|=1<<(v-1)
        m[B]+=r-l
    # zeta transform for all subsets: safe when bad set included in omitted mask
    z=[m[i] for i in range(1<<(n-1))]
    for i in range(n-1):
        for j in range(1<<(n-1)):
            if j>>i&1:z[j]+=z[j^(1<<i)]
    return D,z
N=0
for n in range(2,14):
    D,z=brute(n)
    for K,k in enumerate(z):
        P=[v for v in range(1,n) if not K>>(v-1)&1]
        assert measure(n,P)==F(k,D),(n,P,measure(n,P),F(k,D))
        N+=1
print(N,'all-shape panels')
n=13
print('leave-one:',[str(measure(n,set(range(1,n))-{d})) for d in range(1,n)])
# Literal endpoint/card census for leave-one shapes.
def all_atoms(n,P):
    D=n*lcm(*range(1,n))
    E={0,D}
    for v in range(1,n):
        E.update(((n*k+e)*(D//(n*v)))%D for k in range(v) for e in [-1,1])
    E=sorted(E)
    bits=[]
    for l,r in zip(E,E[1:]):
        bits.extend([all(n*min((v*2*l)%(2*D),2*D-(v*2*l)%(2*D))>=2*D for v in P),all(n*min((v*(l+r))%(2*D),2*D-(v*(l+r))%(2*D))>=2*D for v in P)])
    if all(bits):return 1,0
    start=next(i for i,z in enumerate(bits) if not z)
    runs=[];c=0
    for j in range(1,len(bits)+1):
        if bits[(start+j)%len(bits)]:c+=1
        elif c:runs.append(c);c=0
    return sum(c>1 for c in runs),sum(c==1 for c in runs)
A=0
for n in range(3,41):
    for d in range(1,n):
        pos,iso=all_atoms(n,set(range(1,n))-{d})
        phi=lambda k:sum(gcd(a,k)==1 for a in range(k))
        assert (pos,iso)==((2 if 2*d<n else 1)*phi(d),phi(n)-2*(gcd(n,d)==1)),(n,d,pos,iso)
        A+=1
print(A,'leave-one component and singleton panels')

```
