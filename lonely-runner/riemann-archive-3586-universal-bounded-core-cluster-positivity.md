# All bounded-core two-scale slices have a strict witness beyond a linear height

Rotation index 3586, [klein S236 / THM-687](https://github.com/eliottcassidy2000/math/commit/ec48a9f2f9042cca156ef92f92c920f0886652c9). The source proves a transfer conditional on the cluster limit μ∞>0 and explicitly leaves universal dead-zone exclusion for k≥7 open. This note closes that exclusion for its stated bounded core P⊆[1,13], all integer co-offset sets E, and gives a direct linear height cutoff. No assumption on the arrangement/growth of E is required relative to its own diameter. It does NOT close arbitrary unbounded 13-speed families or the finite-height region below the cutoff.

## Theorem

Let S=P∪{V−e:e∈E} where P⊆{1,…,13}, E is a nonempty finite set of distinct nonnegative integers with min E=0, |P|+|E|=13, and V is a positive integer. Write M=max(1,max P,max E), ignoring an empty P.

1. The S236 limit μ∞(P,E) is positive, for every possible P,E. Quantitatively μ∞≥1/(66248 M²).
2. Whenever V>91M there is a rational t with ||vt||>1/14 for EVERY v∈S. Thus the cutoff is linear rather than C/μ∞, and does not require any additional census at high height. All speeds are positive and distinct at this cutoff.

### A. Fixed phase on a wide gap

A point a with all core clearances ≥1/13, together with a gap of length ≥2/13 between successive centers e a mod1, gives a two-dimensional point (a,β) of clearance ≥1/13, where β is the gap midpoint. (For one center, the gap length is 1.) Choose j nearest to Va−β and set t=(j+β)/V. Then |t−a|≤1/(2V); Vt≡β mod1 exactly and (V−e)t≡β−et. Every clearance decreases by at most M/(2V)<1/182, the difference 1/13−1/14. This produces strict witness without the asymptotic transfer.

The corresponding torus rectangle |α−a|≤1/(364M), |β'−β|≤1/728 is entirely safe up to boundary conventions, since the sum of the two phase movements is at most 3/728 <1/182. Thus μ∞≥1/(66248 M).

For k=|E|≤6, a gap of length at least 1/k≥1/6 always exists. P omits some m∈[1,13]. The following 13 explicit times give clearance ≥1/13 for the entire set [1,13] minus m, as direct integer residues certify, eliminating any reliance on an external lower-order lonely-runner theorem:

| m | 1 | 2 | 3 | 4 | 5 | 6 | 7–13 |
|---|---|---|---|---|---|---|---|
| a | 14/15 | 9/17 | 11/17 | 14/19 | 15/19 | 19/23 | (m−1)/m |

For k=13 use a=0 (empty core), β=1/2.

For 7≤k≤12, either there exists q∈{k+1,…,13} not in P, or P=that entire tail (because the cardinalities agree). In the former case a=1/q. Every core p lies strictly between 0 and 2q, is different from q, so its residue is nonzero and clearance at least 1/q≥1/13. The k centers occupy fewer than q grid sites, so at least one missing site creates a gap of length ≥2/q≥2/13. This establishes the fixed-phase case for every non-tail core. It is not a bounded search over E.

### B. The exceptional upper-tail core: the seven-grid two-singleton seam

Suppose 7≤k≤12 and P={k+1,…,13}. At every a=c/7 with c∈{1,…,6}, the core clears by ≥1/7. If offsets E miss any residue modulo 7, a=1/7 has gap≥2/7 and A works. Otherwise there are seven occupied residue groups and at least 14−k≥2 singleton groups: each nonsingleton uses at least one of the k−7 extra offsets. Pick two singleton labels r,s; since 7 is prime choose c=(s−r)^−1 mod7. At a=c/7 the centers belonging to these groups are adjacent clockwise, separated by exactly 1/7. Let their distinct offsets be e_L,e_R, using real lifts of consecutive centers if their gap wraps around zero.

Put h=α−a. Vary h in the direction sign(e_R−e_L), with 0<|h|<1/(28M). Every center moves in its lift by at most 1/28, so distinct residue groups keep their circular order and no other group intrudes into this singleton-to-singleton gap; neither endpoint has a hidden second owner. The actual gap is exactly 1/7+(e_R−e_L)h≥1/7+|h|. Every core speed remains at clearance ≥1/7−1/28>1/14. Consequently m_E(a+h)≥|h| and μ∞≥∫_0^{1/(28M)}u du=1/(1568M²).

For the finite witness keep the midpoint of this *moving* gap, β(α)=β0+c0(α−a), c0=(e_L+e_R)/2. Solve the diagonal condition exactly:
    
    (V−c0) t ≡ β0−c0 a (mod 1).

The solutions lie on a real equally spaced grid with spacing 1/(V−c0), since V>91M and c0≤M. The directed open α-interval has length 1/(28M), strictly larger than this spacing. One solution is inside the interval, where the selected gap is genuinely wider than 1/7. All clearances are therefore strict. This exceptional branch actually only needs V>29M. The moving midpoint is necessary in this construction: at the unperturbed heptagonal grid the gap is exactly critical.

The two lower bounds in A and B imply the stated universal μ∞ bound. These prove S236's universal positivity question for exactly its stated P-domain.

## Prime-grid generalization

Replace 7 by a prime p≥3, 13 by 2p−1, and the target by 1/(2p). For k∈[p,2p−1], P⊆[1,2p−1], |P|+k=2p−1, the same argument gives strict witnesses for V>p(2p−1)M. If P is not the upper tail, choose missing q>k and use a=1/q; the clearance margin is ≥1/[2p(2p−1)]. If P is the upper tail and k≤2p−2, there are at least two singleton mod-p groups whenever all p residues occur. A unit multiplier makes them adjacent. A directed perturbation of length 1/(4pM) and the affine midpoint intersection work for V>(4p+1)M, which is at most p(2p−1)M for primes p≥3. The empty-core case is immediate. No assertion for composite p with nonunit singleton separation, or smaller k at arbitrary larger n.

## Exact replay

13 complement-core certificates; 8,191 actual rational witnesses, one across every possible nonempty-cluster core; 2,400 additional deliberately full-residue tail fixtures (every one exercises the moving-midpoint branch). All checked at V=91M+1. An earlier independent collision-only audit of all 1,287 five-site cores (k=8) reduced to 981 literal candidate co-offset sets and found no dead zones; the new all-order argument supersedes reliance on this audit.

## Archive / peer connections
* [Reflected zero-gap rigidity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/reciprocal-spectral-windows/reflected-zero-gap.md): exact cyclic rigidity at the borderline versus a perturbation that opens a gap. The route here is geometric and uses named singleton velocities, not a spectral polynomial identity.
* [Anchored translation ray](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/metric-gap-average-to-anchored-translation-ray.md): its distinction between independent average and physical diagonal is literal here; the affine midpoint crossing solves the actual diagonal equation rather than counting a fictitious independently selected phase.
* [13-term trefoil winding block](https://github.com/eliottcassidy2000/numerology/blob/main/13/elliptic-split-register-and-trefoil-short-block.md): the 13-site endpoint budget is a numerical prompt toward the seven-grid singleton count. No implication about knots or elliptic split places.
* [Peer S99b minimum-height cores](https://github.com/eliottcassidy2000/each-problem/commit/8a6d4297e0e8f08ecd9bebebcc251069e012e1b5) explicitly shows cores at height17 require more than a first-shadow test. This theorem only assumes P⊆[1,13], and uses an actual phase intersection instead of a first-shadow inference. That peer family is outside the present bounded-core hypothesis.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random
def norm(x):
    r=x%1;return min(r,1-r)
def gap(E,t):
    z=sorted(set(e*t%1 for e in E))
    w=[(b-a,a) for a,b in zip(z,z[1:]+[z[0]+1])]
    d,a=max(w);return d,(a+d/2)%1
core=[F(14,15),F(9,17),F(11,17),F(14,19),F(15,19),F(19,23)]+[F(j-1,j) for j in range(7,14)]
for m,t in enumerate(core,1):
    assert all(norm(p*t)>=F(1,13) for p in range(1,14) if p!=m)
def construct(P,E,V):
    assert len(P)+len(E)==13 and 1<=len(E) and min(E)==0
    M=max([1]+P+E);assert V>91*M
    k=len(E)
    if k<=6:
        m=next(p for p in range(1,14) if p not in P);a=core[m-1]
    elif k==13:a=F(0)
    elif any(q not in P for q in range(k+1,14)):
        q=next(q for q in range(k+1,14) if q not in P);a=F(1,q)
    else:
        a=F(1,7)
        groups={r:[e for e in E if e%7==r] for r in range(7)}
        if all(groups.values()):
            singles=[r for r,es in groups.items() if len(es)==1]
            assert len(singles)>=14-k>=2
            r,s=singles[:2];c=pow((s-r)%7,-1,7);a=F(c,7)
            left,right=groups[r][0],groups[s][0]
            midpoint=(left*a)%1+F(1,14)
            slope=F(left+right,2);b=midpoint-slope*a
            eps=F(1,28*M)*(1 if right>left else -1)
            lo,hi=sorted((a,a+eps))
            n=((V-slope)*lo-b).__floor__()+1
            t=(n+b)/(V-slope)
            assert lo<t<hi
            assert all(norm(v*t)>F(1,14) for v in P+[V-e for e in E])
            return 'moving-midpoint',t
    d,beta=gap(E,a)
    assert d/2>=F(1,13) and all(norm(p*a)>=F(1,13) for p in P)
    j=(V*a-beta+F(1,2)).__floor__()
    t=(j+beta)/V
    assert abs(t-a)<=F(1,2*V)
    assert all(norm(v*t)>F(1,14) for v in P+[V-e for e in E])
    return 'fixed-phase',t
rng=random.Random(236);h=Counter()
for k in range(1,14):
    for P0 in combinations(range(1,14),13-k):
        P=list(P0);E=[0]+sorted(rng.sample(range(1,81),k-1))
        M=max([1]+P+E);mode,t=construct(P,E,91*M+1);h[mode]+=1
for k in range(7,13):
    P=list(range(k+1,14))
    for _ in range(400):
        E=set([0]+[r+7*rng.randrange(0,30) for r in range(1,7)])
        while len(E)<k:E.add(rng.randrange(1,211))
        E=sorted(E);M=max([1]+P+E)
        mode,t=construct(P,E,91*M+1);h[mode]+=1
print(h,sum(h.values()))

```
