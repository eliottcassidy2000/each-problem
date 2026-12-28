# Transfer 768 — complete GW plateau phases and reflection-invariant triangle deficit

Source [opus S409, HYP-8015](https://github.com/eliottcassidy2000/math/commit/97b5c20d5e07311b2e5c23fec42e5f249f325943). Its GW trichotomy was tested at N=5..20; its weighted phase scan uses a rational denominator cap. The earlier [least-missing-prime theorem](https://github.com/eliottcassidy2000/each-problem/commit/9445076abc1ac4513b0f1109b77df7d2f76303a0) already proves the value trichotomy, not a new priority claim. The [weighted proof in Transfer 767](https://github.com/eliottcassidy2000/each-problem/commit/ba847fb45c4f47468069106fc69e5d65900ba726) proves the half-weight separation without the cap. We now close the entire plateau maximizer set and compute a label-gauge-free observer statistic on it.

## 1. Complete phase law at the least-prime ladder

Let q>=3, A=[1..q-1], B=A union {q+1}, V=B union {qm}, p the least prime not dividing q, c=1/(q+2). The previous theorem gives M(V)=max(c,m/(qm+p)). For 2m>p it proved that the only maximizing phases are t and 1-t, where u=p^(-1) mod q and

    t=(um+(up-1)/q)/(qm+p).

Here is the missing boundary case: **If 2m<=p, the entire set of maximizing phases is precisely the reduced unit grid j/(q+2), gcd(j,q+2)=1.** No other phases are optimal, even at the last plateau rung.

Proof. On an adjacent Farey gap of order q-1, with denominators r,s and determinant one, the A-clearance equals min(rt-b,d-st) and peaks at 1/(r+s), as proved in Transfer 733. Since r+s>=q, a phase with clearance >=c can only lie in a gap with r+s equal to q,q+1,q+2. At sum q+2 the unique peak is a reduced unit-grid point. At sum q+1, runner q+1 has zero at the mediant; each leg with displacement z has clearance <= min(1/(q+1)-Rz,(q+1)z) for R=r or s. Both denominators are >=2 (otherwise the other equals q, not in A). Hence this is <=1/(q+3)<c, ruling out the entire gap.

For sum q, write the center u/q. On a leg of original slope R, distance z from center must satisfy z<=e/R where e=1/q-c=2/[q(q+2)]. If R>=2 then R is a unit modulo q, hence R>=p. The tail distance is <=qm z<=2m/[R(q+2)]<=c, so equality is possible only if 2m=p=R. Since p is prime, this means p=2,m=1, and V is the full AP [1..q+1]; its maximizers are exactly the unit grid by the same Farey formula.

If R=1, the center is 1/q on its left leg or the reflected case. For 1/q on the left, the (q+1)-phase has representative 1/q-(q+1)z throughout 0<=z<=e; its extreme values are 1/q and -c, within [-1/2,1/2]. Safety at level c therefore forces z<=e/(q+1) or z=e. In the former range use R'=q+1>p, and qm z<c, impossible. The latter endpoint is exactly 1/(q+2). Reflection gives the other endpoint. This exhausts candidates.

Conversely at any reduced j/(q+2), all B speeds have nonzero residue, and qm is congruent to -2m mod q+2, also nonzero because 0<2m<=p<=q-1. Every distance is >=c. The value theorem gives equality.

### GW_N and the corrected immunity check

Set q=N-1, m=2. The trichotomy follows:
- N ≡1 mod 6: p>=5, plateau 1/(N+1), all phi(N+1) unit phases.
- N odd and N not ≡1 mod 3: p=3, strict 2/(2N+1), two reflected phases.
- N even: p=2, strict 1/N, two reflected phases j/(2N) with j=N-1,N+1.

The source's finite killers_absent code filters only speeds of centered residue <=1 before checking the inverse residue, which does not establish its claim. The actual strict-phase proof does: Q=qm+p, reduced numerator a satisfies qa≡-1 mod Q. At that phase w is strictly below m/Q iff w ≡0 or ±jq (mod Q) for 1<=j<m. For m=2 the only nonzero forbidden pair is ±q. The deleted speed q and its mirror are absent. This proves literal immunity to any extra speed outside that list, with no filtered test. Any collection of extra speeds outside the list preserves both reflected witnesses and the same value by monotonicity. If even one lies in the list, it kills both and the maximum strictly decreases by continuity and compactness.

## 2. Universal moving-one-point law on an even circular grid

Take Q=2h>=4 equally spaced named grid sites, delete one point x and add a new labeled copy at y (retaining the original occupant at y if y!=x). Define the half-turn tournament as in S407: strict arcs for circular difference in (0,1/2); ties in phase or at half-turn decided by a common total label order. Put

    d = min((y-x) mod Q, (x-y) mod Q), 0<=d<=h
    Cmax = Q(Q^2-4)/24
    D = Cmax-c3.

For even Q, Cmax is the maximum allowed by integer skew-score parity, attained on the unmoved grid. The exact probability law under a uniform total order is

    d=0:       D=0
    0<d<h:     D=2 Bin(d-1,1/2) + Uniform{0,1,2}, independent
    d=h:       D=2 Bin(h-1,1/2).

For 0<d<h the support is every integer in [0,2d], mean d, variance d-1/3. For d=h support is the even integers in [0,2h-2], mean h-1, variance h-1. Maximum score-regularity is attainable for every moved grid, but need not be attained with a fixed label rule.

Proof. Rotate x to 0 and reflect if necessary so y=d. Let f(z)=+1 for forward residues 1,...,h-1, -1 for residues h+1,...,2h-1, and zero at 0,h. Partition phases by residue mod h. On the original grid every strict external score is zero. Deleting 0 and adding d changes strict score at phase z to f(d-z)-f(-z), with opposite sign at z+h.

If 0<d<h there are d-1 ordinary antipodal groups at z=1,...,d-1 with strict scores ±2; other ordinary groups have strict scores 0. For a pair with strict scores ±2 its two possible tie decisions produce final scores (3,-3) or (1,-1), so its contribution to (sum s_i^2-Q)/8 is 2 or 0, equiprobably. An ordinary group with strict scores 0 contributes 0. The singleton group at missing 0 has a surviving point at h with absolute strict score 1; contributes 0. The duplicate group at d has two marks with strict score +1 and one with -1, each tied to the other two. The order of the single minus among the three is uniform over the three ranks. The final skew scores have square sum 3,11,19 in some order: the surplus (square sum minus 3)/8 is 0,1,2. Equivalently use the [tie-shuffle formula](https://github.com/eliottcassidy2000/each-problem/commit/c86c638b74642b6f8379706d207b3c0e9c8fa5f6). Relative orders in disjoint groups are independent under uniform total order. Summing gives the distribution. For d=h the duplicate and missing groups coincide; that group contains two marks at h and strict score 0, so its within-group square sum is 2. All h-1 ordinary pairs have strict scores ±2. For d=0 all groups are ordinary, unperturbed.

A stronger deterministic statement removes the stochastic convention: reflect every phase but keep the same total order. All strict scores negate and all tied scores remain unchanged; averaging the two sums of squared scores cancels the cross terms group by group. Thus

    (D(P)+D(-P))/2 = d            if d<h,
                  = h-1          if d=h.

This holds for every fixed label order, not just random permutations. The tie average can be recovered from two physically named phases without choosing a new random gauge.

## 3. Repaired observer bridge at all tight GW rungs

At every plateau maximizer u/Q, Q=q+2, the full AP phases are a permuted uniform grid. The deleted mark q maps to x=-2u mod Q, and added qm maps to y=-2mu mod Q. Therefore d is the folded residue of 2(m-1)u modulo Q. The above theorem applies for even Q; Q odd occurs for a plateau only if p=2,m=1 (then no actual move, and the regular odd grid has no antipodal ties).

For GW with m=2, d is exactly the discarded displacement part, min(2u mod Q,Q-2u mod Q). It is nonzero, even, and never h for Q>=8: if 2u≡h mod 2h, u would not be a unit for h>=4. Thus at every tight GW phase,

    [c3(u/Q)+c3(1-u/Q)]/2 = Cmax - min(2u mod Q,Q-2u mod Q).

Unlike S407's single-phase statistic, this **reflection average separates AP from GW at every optimum**, for any fixed tie order. AP's average is always Cmax; GW's is lower by at least 2. At N=13,Q=14 the paired deficits are 2,6,4 (u=1,3,5), exactly the discarded marks. The random-order law at N=13,u=3 is 2 Bin(5,1/2)+U{0,1,2}, giving the full range 0..12 observed in Transfer 766, now all-height. The old description "one Young-box move" literally changes one multiset part, not one Young-diagram box: at u=1 part 2 becomes 4 and total size changes by 2.

### Uniform primitive-phase mixture

Put g=gcd(2(m-1),Q), L=Q/g. Choose u uniformly from units mod Q. Reduction modulo L is uniform among units mod L by prime-power lifting, and multiplication by the reduced displacement factor preserves this uniformity. Thus for L>2, each d=g j with 1<=j<L/2, gcd(j,L)=1, has probability 2/phi(L). The full triangle-deficit law is the preceding binomial-uniform mixture with these weights. Its mean and variance are

    E[D]=E[d] = (2g/phi(L)) sum_{1<=j<L/2, gcd(j,L)=1} j,
    Var(D)=Var(d)+E[d]-1/3.

The finite sum admits direct divisor inversion: sum j * sum_{e|gcd(j,L)} mu(e), for j up to floor((L-1)/2). For L=1 or 2 use d=0,h special laws. This gives a literal phase/label joint histogram, not a hypothesis of independent physical clocks.

For GW, g=2,L=h. The largest possible d is h-1 for h odd, h-2 when h divisible by 4, and h-4 when h ≡2 mod 4 (here h>=10 from the tight congruence). The largest possible j below h/2 is respectively (h-1)/2, h/2-1, h/2-2, each coprime to h (the last two by gcd with 2 or 4). Thus the worst gauge deficit is exactly 2d_max. Relative regularity deficit is O(1/Q^2) in this family, but no absolute constant deficit bound holds as Q grows.

## 4. Archive and peer connections

- [Abstract structures: antipodal completion dictionary](https://github.com/eliottcassidy2000/abstract-structures/commit/b1dbd184ddbbd28cf4ec1473495d98a13871f293) gives a full uniform grid's winner-shore read with identical triangle counts. Moving one mark breaks that rigidity in a precise d-1 ordinary diameter bits and one three-label group.
- [Numerology: order-seven regular signatures and antipodal controller](https://github.com/eliottcassidy2000/numerology/commit/e937d30feb9328ccc83ab59403d2162eed78a810) distinguishes regular score ties from Hamilton differences. At fourteen, the actual displacement (2,4,6) controls the triangle deficit, not an unsupported universal Hamilton formula.
- [Translations: Farey deletion barcode](https://github.com/eliottcassidy2000/translations/commit/5a4e4d51ea868227cc3b9cbefc6511138b421454) keeps private interval marks after deleting literal centers. Our same deleted speed produces a precise residue hole and deficit; anonymous coverage alone loses both.
- [Peer: reduced-denominator wall bank](https://github.com/eliottcassidy2000/each-problem/commit/4049f5d2069779addf148e9fa702b33cc1f16331) separates genuine reduced phases from repeated candidate contacts. The exact plateau bank uses that unit read; CRT gives displacement distribution without a phase mesh.
- Euler and Klein's [weighted Fibonacci lower-bound proof](https://github.com/eliottcassidy2000/math/commit/18b87d71b2d307a989860f6e1935e985ef5bcf6d) answers Transfer 767 at order-of-growth level: at least 1+ceil(k/2) marks in any certificate vs k+1 available. This is matching logarithmic order, not exact minimum.

No unrestricted lonely-runner bound, phase-order conjecture, or general spectrum resolution follows. This is an all-height exact result for the specified one-hole plateau and a universal even-grid move.

## Exact replay

The interval replay computes complete maximizer decks; local group convolution and literal permutations independently validate the probability law. Both use exact rational arithmetic. Executed: 252 complete phase banks, 1,323 tie-polynomial instances, 207,198 literal permutations including sampled orders, and 1,323 deterministic reflection identities.
```python
from fractions import Fraction as F
from math import gcd,floor,comb
from collections import Counter
from itertools import permutations,combinations
import random
def intervals(V,a):
    I=[(F(0),F(1))]
    for v in V:
        J=[]
        for l,r in I:
            for k in range(floor(v*l),floor(v*r)+1):
                L=max(l,(F(k)+a)/v);R=min(r,(F(k+1)-a)/v)
                if L<=R:J.append((L,R))
        I=J
    return sorted(set(I))
checks=0
for q in list(range(3,43))+[60,90]:
    B=list(range(1,q))+[q+1]
    p=next(x for x in range(2,q) if gcd(x,q)==1)
    for m in sorted(set(range(1,7)) | {p//2,(p+1)//2}):
        V=B+[q*m];L=max(F(1,q+2),F(m,q*m+p))
        if 2*m<=p:
            W=[F(u,q+2) for u in range(1,q+2) if gcd(u,q+2)==1]
        else:
            u=pow(p,-1,q);t=F(u*m+(u*p-1)//q,q*m+p);W=sorted([t,1-t])
        assert intervals(V,L)==[(t,t) for t in W],(q,m,L)
        assert not intervals(V,L+F(1,100000*(q*m+p)**2))
        checks+=1
print('exact complete maximizer banks',checks,flush=True)

# All tie-order deficit laws, group-convolution and brute sampled scores.
def hist_group(P,Q):
    h=Q//2;G={}
    for i,x in enumerate(P):G.setdefault(x%h,[]).append(i)
    def f(d):return 0 if d%Q in (0,h) else 1 if d%Q<h else -1
    def conv(A,B):
        C=Counter()
        for x,p in A.items():
            for y,r in B.items():C[x+y]+=p*r
        return dict(C)
    E=0;K=0;law={0:F(1)}
    for x,g in G.items():
        a=sum(P[i]==x for i in g);b=len(g)-a;t=a+b
        sig=sum(f(y-x) for y in P)
        E+=t*sig**2+t*(t*t-1)//3
        K+=4*sig*a*b
        vals=Counter()
        for ix in combinations(range(t),a):
            I=sum(j-k for k,j in enumerate(ix))
            vals[-sig*I]+=1
        law=conv(law,{j:F(w,comb(t,a)) for j,w in vals.items()})
    D0=(E+K-Q)//8
    return {D0+j:w for j,w in law.items()}
def predicted(h,d):
    if d==0:return {0:F(1)}
    if d==h:return {2*j:F(comb(h-1,j),2**(h-1)) for j in range(h)}
    C=Counter()
    for j in range(d):
        for u in range(3):C[2*j+u]+=F(comb(d-1,j),3*2**(d-1))
    return dict(C)
def deficit(P,Q,order):
    h=Q//2;s=[0]*Q
    for j,i in enumerate(order):
        for k in order[j+1:]:
            d=(P[k]-P[i])%Q
            z=1 if d<=h else -1
            s[i]+=z;s[k]-=z
    return (sum(x*x for x in s)-Q)//8
checks=0;rng=random.Random(768);brute=0
for Q in range(4,102,2):
    h=Q//2
    for d in range(h+1):
        P=list(range(1,Q))+[d];law=predicted(h,d)
        assert hist_group(P,Q)==law,(Q,d)
        for _ in range(2):
            order=list(range(Q));rng.shuffle(order)
            assert deficit(P,Q,order) in law
            brute+=1
        if Q<=8:
            H=Counter(deficit(P,Q,o) for o in permutations(range(Q)))
            assert {x:F(w,sum(H.values())) for x,w in H.items()}==law
            brute+=sum(H.values())
        order=list(range(Q));rng.shuffle(order)
        assert deficit(P,Q,order)+deficit([-p%Q for p in P],Q,order)==2*d-2*(d==h)
        checks+=1
print('exact tie polynomial instances',checks,'literal permutations',brute)

```
