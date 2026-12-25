# Transfer 264/5047 — Sharp event debt, and the slack-side chamber-wall correction

Source [Opus S300 / THM-767 correction](https://github.com/eliottcassidy2000/math/commit/789e86e0a2744ce11a50afc1500e00efbde0df49). The archive withdraws the absorption law because strict open danger sets cannot hand off a sheet across an event while keeping exact multiplicity one on both sides. Correct. Its zero-slack strata pierce at every event. The broader wording that every wall adjoining an exact-tiling chamber is a witness needs a further qualification at nonzero slack. We give both an exact weighted replacement and a physical counterexample to that broader inference.

## 1. All-arity weighted event deficit

Use sheet parameter t and actual time (t+k)/c. For each exception w_i, g_i=gcd(c,w_i), d_i=c/g_i, a_i=w_i/g_i. Its bad-mask maximum at radius 1/14 is b_i=g_i ceil(d_i/7), from transfer 263. Let B=sum b_i and S=B-c. If S<0 every phase has a free sheet.

An event is a phase t where a_i t = ±d_i/14 modulo one for at least one i. Let E(t) be the set of owning rows (count a row only once even if both signs occur). At each such row the actual bad count is exactly b_i-g_i. Proof: viewing its d_i uniformly spaced distinct phases, one endpoint of the open dangerous interval aligns at a lattice point. An open interval of length d_i/7 with one endpoint integral contains exactly ceil(d_i/7)-1 integers, even when d_i/7 is integral. Each grid phase has g_i preimages. Thus the global number of free sheets at that event is at least
    max(0, sum_{i in E(t)} g_i - S).
This is true even if the owning rows have their boundaries on different physical sheets. It also applies at arbitrary non-event t with the actual per-row cardinal deficits. If r=7, all g_i=1 and c=7q+s, 1<=s<=6, then S=7-s and at least 8-s owners suffice. For 7|c the slack is zero, recovering the source's unit-stratum event pierce. At higher arity the same weighted budget replaces an unqualified simultaneity count; it is sufficient, not necessary.

## 2. Exact simultaneous-owner compiler (different from same physical-sheet handoff)

To specify a set of event owners, choose one sign eps_i per row and set alpha_i=eps_i d_i/14. Write A=gcd(a_i:i in I), q_i=a_i/A. The requested simultaneous events exist iff for all pairs i,j,
    q_j alpha_i - q_i alpha_j is an integer.
Necessity is multiplication/subtraction of the phase congruences. For sufficiency choose Bezout coefficients u_i with sum u_i q_i=1; x=sum u_i alpha_i satisfies q_i x=alpha_i mod 1. The entire solution set is t=(x+n)/A, n integral, since the same Bezout relation forces x uniquely mod 1. This counts shared *core-phase* events, even where actual boundary sheets differ. The source's physical coincidence law modulo 14*gcd(w_i,w_j) is a different register.

If sum_{i in I}g_i>S and the core-safe set contains a closed interval of length 1/A, the progression must hit that interval, certifying a lonely sheet. This extends the single-large-exception mesh rule, for nonzero slack.

For example, fix c=13, P a six-speed core with M(P)>=1/7, and seven unit exceptions. Include w_1=A, w_2=15A with gcd(A,13)=1 and A>=7 max(P); all other five exceptions may be arbitrary distinct units modulo 13 as actual integers. q=(1,15), d_1=d_2=13, so the same-sign congruence holds. S=1, two owners suffice. The Lipschitz core-safe interval about an optimum has length at least 1/(7 max(P)), hence hits a simultaneous event. This proves this entire paired-exception branch. More generally for c=7q+s, choose 8-s such unit exception multiples of A with ratios all 1 mod14 and one ratio 1, and ensure distinctness and unit status. Their common event mesh and the weighted deficit prove the analogous branch. This is not a classification of all r=7 decks.

## 3. Literal left/right incidence, not just capacity

At a wall, let B_i^-,B_i^+ be the row's strict bad sheets on the two adjacent open chambers. Its strict wall mask is exactly B_i^- intersect B_i^+. This holds because a sheet at an endpoint of the open danger band is not bad, whereas a strict interior or exterior sheet retains state in a neighborhood. Consequently when both neighboring chambers cover all sheets, a sheet is free at the wall iff its left and right blocker sets have empty intersection. In particular, if both adjacent chambers are exact tilings, the number free at the wall equals the number of sheets whose unique blocker identity changes. A genuine event then pierces, as the corrected THM-767 says. But if just *one* adjacent chamber is an exact tiling and the next has overlap slack, a pure entry event can leave the entire wall covered. Exact-tiling chamber walls cannot indiscriminately be declared witnesses at nonzero slack.

Physical examples, both c=13, P={1,...,6}, t=3/28 within the strict core-safe interval. All seven exceptions in each example are coprime to 13.

A. W=(122,77,191,176,172,175,98). Rows in that order have masks
    left: {0}, {8,9}, {2,5}, {1,3}, {7,11}, {10,12}, {4,6}.
The wall masks are the same. To the right the first row adds sheet 5, all others remain unchanged. Thus left is an exact tiling, at the wall all 13 sheets remain blocked, right has 14 incidences. The unique event-owning row is 122; its weight 1 equals the slack 1, not larger. This refutes the generalized "every wall adjoining an exact chamber pierces" sentence, not the zero-slack result. The nearest other event is 1/2464 away, so samples t±10^-7 are rigorously in the neighboring chambers.

B. W=(186,120,164,96,38,189,86). At the wall the rows are
    {8}, {0,9}, {1,6}, {3,11}, {4}, {10,12}, {2,7}.
To the left row 186 also blocks sheet 5; to the right row 38 blocks sheet 5 instead. Both sides are exact tilings and exactly sheet 5 is free at the wall, as both owners are on endpoints simultaneously. Actual time (3/28+5)/13=11/28 is a full witness at clearance exactly 1/14. The closest other event is 1/1680 away. The event's two owner weights sum to 2 > slack 1. The pure-entry example and the punctured handoff differ in physical named incidence, not in an imagined Kirchhoff flow. Neither is a counterexample to Lonely Runner.

## 4. Three archive lifts and peer comparison

- [Relations not things / danger relation](https://github.com/eliottcassidy2000/math/commit/608ce5eae55951e92f081d4a0f51f7a4344e1334) suggests retaining the literal blocker sets rather than a Gram statistic; here their intersection is the exact wall rule.
- [Collision arm and common-residue dispatch](https://github.com/eliottcassidy2000/math/commit/42249e4348a848d7db024135a0dc81dbc24fa163) separates the boundary branch from the bulk shape; here coincidences admit a concrete CRT/Bezout progression with a mesh.
- [Zeckendorf pair-to-ternary bridge](https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee) motivates a named transition alphabet rather than a single count. Here the three wall columns left/wall/right keep the missing shared identity. This is an analogy, not an identity of tournament tiling with runner covering.
- [Peer's actual clipped two-sided CRT join](https://github.com/eliottcassidy2000/each-problem/commit/4804db9612607f819764d644bf92bbd29c56d00a) also retains both residue constraints and the literal admissible interval. Here simultaneous congruences determine the wall progression; the clipped core-safe interval is the essential final condition, not a product-probability assumption.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). Exact map: event signs -> common congruence progression -> deficit lower bound. Physical wall identity requires left/right blocker sets. Shared 13/14 structure is arithmetic, not an unrestricted existence proof.

## 5. Exact tests

1,400 random rational wall checks and both explicit examples. Exact nearest-event computation puts samples in adjoining chambers; each equality is rational, not a floating scan.

```python
from fractions import Fraction as F
from math import floor,ceil,gcd
from functools import reduce
from random import Random

def mask(c,w,t):
    return {k for k in range(c) if min((w*(t+k)/c)%1,1-(w*(t+k)/c)%1)<F(1,14)}
def event(c,w,t):
    g=gcd(c,w)
    return any(((w//g)*t-s*F(c//g,14))%1==0 for s in (-1,1))
def eps_clear(c,W,t):
    E=[]
    for w in W:
        g=gcd(c,w);a=w//g;d=c//g
        for s in (-1,1):
            x=a*t-s*F(d,14)
            for j in (floor(x)-1,floor(x),floor(x)+1,ceil(x)+1):
                q=(j+s*F(d,14))/a
                if q!=t:E.append(abs(q-t))
    return min(E)/3
def verify(c,W,t):
    eps=eps_clear(c,W,t)
    L=[mask(c,w,t-eps) for w in W];M=[mask(c,w,t) for w in W];R=[mask(c,w,t+eps) for w in W]
    g=[gcd(c,w) for w in W];B=sum(h*ceil(F(c//h,7)) for h in g)
    weighted=sum(h for h,w in zip(g,W) if event(c,w,t))
    assert all(l&r==m for l,m,r in zip(L,M,R))
    free=c-len(set.union(*M))
    assert free>=max(0,c-B+weighted)
    assert all(h*ceil(F(c//h,7))-len(m)==h for h,w,m in zip(g,W,M) if event(c,w,t))
    if sum(map(len,L))==c and len(set.union(*L))==c and sum(map(len,R))==c and len(set.union(*R))==c and any(l!=r for l,r in zip(L,R)):
        assert free==sum(next(i for i,x in enumerate(L) if k in x)!=next(i for i,x in enumerate(R) if k in x) for k in range(c))
        assert free>0
    return len(set.union(*L)),len(set.union(*M)),len(set.union(*R)),B,weighted
if __name__=='__main__':
    rng=Random(300)
    for _ in range(1400):
        c=rng.randrange(2,50);W=rng.sample(range(1,130),rng.randrange(1,13));w=rng.choice(W);g=gcd(c,w)
        t=(rng.randrange(-20,20)+rng.choice([-1,1])*F(c//g,14))/(w//g)
        verify(c,W,t)
    for W in [(122,77,191,176,172,175,98),(186,120,164,96,38,189,86)]:print(W,verify(13,W,F(3,28)))
    print('1400 exact random wall checks')

```
