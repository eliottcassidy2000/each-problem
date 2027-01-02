# S158 — Each of two fixed degree-nine count duals certifies ALL two-replacement AP heights

Read the [actual S158 count-dual code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_danger_count_moment_dual_codex_s158.py), log L47825–47854 and output including the universal-degree-nine target. An [earlier exact one-swap theorem](https://github.com/eliottcassidy2000/each-problem/commit/75cf40de3cc02bd5b2a2d90caafccce58822b13b) established two fixed count-dual polynomials for every one-tail height, using a bounded primitive and total variation. We now close **every two-replacement height** for both of those same polynomials, without any independence or nonresonance assumption for the two outsider clocks.

Let C={1,...,13} minus two distinct sites x,y, and S=C∪{v,w}, 14≤v<w arbitrary integers. Let N_S count the number of unsafe runners at threshold1/14. For
```
A=(1,2,3,5,6,9,10,12,13)
B=(1,2,3,5,6,10,11,12,13)
Q_R(k)=prod_{j∈R}(j−k),   P_R(k)=Q_R(k)/Q_R(0)
```
we prove separately that E P_A(N_S)>0 and E P_B(N_S)>0 on every S. Each polynomial has P(0)=1 and P(k)≤0 for k=1..13, by one root at1 and four consecutive root pairs. Therefore every such row has positive strict-safe Haar mass. No unrestricted LRC claim.

## 1. Two potentially resonant outsiders: an adversarial correlation envelope

Write k=N_C(t), f=1_{||vt||<1/14}, g=1_{||wt||<1/14}, D(k)=Q(k+1)−Q(k), E(k)=Q(k+2)−2Q(k+1)+Q(k). Exactly
```
Q(k+f+g)=Q(k)+(f+g)D(k)+fg E(k).
```
Since f,g∈{0,1}, fg≤(f+g)/2. Dropping a positive cross term or charging a negative one at its worst possible joint overlap yields the pointwise bound
```
2Q(k+f+g) ≥ 2Q(k)+(f+g) H(k),
H(k)=2D(k)+min(E(k),0).
```
This deliberately allows perfect correlation separately on every physical core cell. It is therefore valid even for equal-speed aliases, rational phase locks, and all intermediate geometries; no product-density approximation.

For each clock u, its centered periodic indicator has primitive bounded by 3/49 in absolute value: integrate 1_{||t||<1/14}−1/7 from zero on each of the three pieces. After rescaling its bound is 3/(49u). Integration by parts on the ordered constant-count core cells gives
```
int 2Q(N_S) ≥ (2/7) int(7Q(k)+H(k))
                    − (3/49) TV(H(k))(1/v+1/w).
```
Let L=14·lcm(1,...,13)=5045040, and with integer cell lengths m_j put E0=sum m_j(7Q(k_j)+H(k_j)), T=TV(H(k)). Every one of the 78 two-hole cores has E0>0, for both polynomials. The sufficient integer cutoff for min(v,w) is floor(3LT/(7E0))+1. Across everything the maximum cutoff is **101 for A, 100 for B**, both at holes(5,6). Thus all rows with v≥101 are proved without looking at either tail.

## 2. Mixed small/large tail and finite completion

For every core and smaller tail 14≤v≤100 (6,786 choices), keep that first tail literally in a twelve-speed core C'. Then the exact one-tail primitive argument from the earlier proof applies with k=N_C', D=Q(k+1)−Q(k):
```
int Q(N_S) ≥ int(6Q(k)+Q(k+1))/7 − 3 TV(D)/(49w).
```
With L'=lcm(L,14v), m_j integer lengths on its full ordered wall arrangement, the leading numerator E1=sum m_j(6Q(k_j)+Q(k_j+1)) is strictly positive in **all** 6,786 cases for both polynomials. The cutoff floor(3L'TV(D)/(7E1))+1 is at most138 for A,137 for B, worst at holes(6,10) and v=40.

Only 9,511 rows remain below at least one of these exact mixed-case cutoffs. Literal integer wall replay gives positive expectations for both on every remaining row. The smallest finite expectations are A=4351/11498760 and B=599/2202200, both at the P10+GW splice holes(10,12), tails(20,24). Independent wider exact scan of all 172,458 two-replacement rows with both tails≤80 confirms positivity of both fixed polynomials and gives the same minima within that bank. Thus both duals work at all heights, not just an optimized collection of 70 candidates per row.

## 3. Reproducible integer arithmetic

```python
from itertools import combinations
from math import prod,lcm
from fractions import Fraction as F
AP=tuple(range(1,14)); L=14*lcm(*AP)
roots=[(1,2,3,5,6,9,10,12,13),(1,2,3,5,6,10,11,12,13)]
Qs=[[prod(j-k for j in R) for k in range(14)] for R in roots]
def cells(V,L):
    ev={0:0,L:0}
    for u in V:
        s=L//(14*u)
        for j in range(u):
            for a,b in ((1,-1),(13,1)):
                z=(14*j+a)*s; ev[z]=ev.get(z,0)+b
    k=len(V); p=0; J=[]
    for z,b in sorted(ev.items()):
        if z>p:J.append((z-p,k))
        k+=b;p=z
    assert sum(a for a,k in J)==L and J[0][1]==J[-1][1]==len(V)
    return J
def variation(J,H):
    return sum(abs(H(a)-H(b)) for (_,a),(_,b) in zip(J,J[1:]))
def bothcut(C,Q):
    J=cells(C,L)
    def H(k):
        return 2*(Q[k+1]-Q[k])+min(Q[k+2]-2*Q[k+1]+Q[k],0)
    E=sum(m*(7*Q[k]+H(k)) for m,k in J)
    assert E>0
    return 3*L*variation(J,H)//(7*E)+1
def mixedcut(C,v,Q):
    l=lcm(L,14*v);J=cells(C+(v,),l)
    D=lambda k:Q[k+1]-Q[k]
    E=sum(m*(6*Q[k]+Q[k+1]) for m,k in J)
    assert E>0
    return 3*l*variation(J,D)//(7*E)+1
def evaluate(C,v,w,Q):
    l=lcm(L,14*v,14*w)
    return F(sum(m*Q[k] for m,k in cells(C+(v,w),l)),l*Q[0])
nf=0;big=[0,0];mixed=[0,0];least=[None,None]
for x,y in combinations(AP,2):
    C=tuple(u for u in AP if u not in (x,y))
    bs=[bothcut(C,Q) for Q in Qs]
    big=[max(a,b) for a,b in zip(big,bs)]
    for v in range(14,101):
        cs=[mixedcut(C,v,Q) for Q in Qs]
        mixed=[max(a,b) for a,b in zip(mixed,cs)]
        for w in range(v+1,max(cs)):
            nf+=1
            for j,Q in enumerate(Qs):
                z=evaluate(C,v,w,Q);assert z>0
                if least[j] is None or z<least[j]:least[j]=z
assert big==[101,100] and mixed==[138,137] and nf==9511
assert least==[F(4351,11498760),F(599,2202200)]
```
Actual replay used equivalent sorted integer events and arbitrary-precision integer dot products. BigInt inequalities checked all 78+6786 tail certificates and 9511 finite residuals; the independent all-tail-through-80 test checked 172458 rows. The small finite minimum is **not** claimed to be the absolute minimum expectation over every height, only that the rigorous tail inequalities are strictly positive.

## 4. Transfer direction

For s additional clocks with count Z in {0,...,s}, the lower chord envelope Q(k+Z)≥Q(k)+Z min_{1≤j≤s}(Q(k+j)−Q(k))/j gives the same strategy with s marginal primitives and no independence. The two-clock envelope succeeds uniformly for the two fixed archived degree-nine stencils. The next actual test is whether the three-clock envelope still has positive averaged leading numerator on all 286 three-hole cores, and if not, which count levels or fast correlations need new duals. This is a concrete extension of the earlier one-clock dual and the peer's clearance/mass-based sparse harmonic certificates; it does not presuppose a uniform positive margin for arbitrary reduced residuals.
