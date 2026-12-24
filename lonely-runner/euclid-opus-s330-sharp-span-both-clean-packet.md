# S330 transfer: sharp span of a full both-clean thirteen-speed packet

Pass 204, final-index 3915. [Source DFS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/bothclean_dfs_bonf5_opus_S330.py) and [archived partial run](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/bothclean_dfs_bonf5_opus_S330.out). The latter only reaches depth11; it does not certify an exhaustive negative. Its weak Sidon test omits doubles. We strengthen the problem to full Sidon.

## Sharp span theorem
For m ordered integer speeds with distinct unordered pair sums including doubles and beat Y*=min |qb-pa| over a<b, q=1..13 and p>=1, Y*>=Y implies
```
max V-min V >= (m-1)Y + (m-1)(m-2)/2.
```
Indeed the positive pair differences are all distinct, so in particular the m-1 consecutive gaps are distinct integers >=Y (q=p=1). Their summed minimum gives the lower bound. Equality forces the consecutive gaps to be exactly Y,Y+1,...,Y+m-2 in some order. This is a finite permutation compiler rather than an unstructured DFS over speeds.

For m=13, every Y>=31 attains the bound with no 13-multiple: use the increasing-gap template a_k=kY+k(k-1)/2, k=0,...,12. Length-k contiguous differences are an arithmetic progression of step k. The minimum length-(k+1) difference minus maximum length-k difference equals Y-k(11-k)>0. Thus different length tiers cannot collide. Mod13 the template is a nonconstant quadratic polynomial over F13, so it occupies exactly seven classes; six possible translations avoid zero. Let Delta=a_12. Choose a translation A>=13Delta+Y from an allowed residue. For q<=13 and p=q the beat is q times a positive difference >=Y. For p>=q+1, pa-qb>=A-13Delta>=Y; for p<q, qb-pa>=A. Hence every such translation is genuinely both-clean. This is all Y>=31, exact optimum SPAN, not maximum speed.

At Y=30 the increasing template has two adjacent-tier collisions; the following permuted gaps repair them:
```
38,36,35,32,30,31,34,41,39,37,40,33
```
Offsets [0,38,74,109,141,171,202,236,277,316,353,393,426] have all 78 positive differences distinct. The span426 is forced by the lower bound; modulo13 there are ten occupied residues. In fact the translation A=2919 already works in the archived interval [200,3400), with the exact beat30. The speeds are
```
2919, 2957, 2993, 3028, 3060, 3090, 3121, 3155, 3196, 3235, 3272, 3312, 3345
```
This **attains the minimum possible spread at the S330 threshold**, and has exact full Bonferroni-5 lower bound at lambda=1/13
```
522898842162136319812531747847111602/13421777331128090053169862162289625040 = 0.03895898652329878... > 0.
```
Uncovered mass 1512090223470481534315335971594742704/13421777331128090053169862162289625040 = 0.11265946276456304... . 81366 integer boundary events checked. This is not the minimum possible maximum speed, and does not imply LRC14 in general.

## Replay
```python
from math import lcm,comb
from collections import defaultdict
V=[2919,2957,2993,3028,3060,3090,3121,3155,3196,3235,3272,3312,3345]
assert max(V)-min(V)==426
assert len({b-a for i,a in enumerate(V) for b in V[i+1:]})==78
assert len({a+b for i,a in enumerate(V) for b in V[i:]})==91
assert all(v%13 for v in V)
def beat(a,b):
    return min(abs(q*b-p*a) for q in range(1,14)
               for p in {max(1,q*b//a),max(1,q*b//a+1)})
assert min(beat(a,b) for i,a in enumerate(V) for b in V[i+1:])==30
L=lcm(*V); D=13*L
events=defaultdict(int)
for v in V:
    s=L//v
    for j in range(v):
        events[(13*j+1)*s]-=1
        events[(13*(j+1)-1)*s]+=1
h=[0]*14; N=13; left=0
for t,delta in sorted(events.items()):
    h[N]+=t-left; N+=delta;left=t
h[N]+=D-left
assert sum(h)==D
assert h[0]-sum(comb(j-1,5)*h[j] for j in range(6,14))==522898842162136319812531747847111602
```
The finite gap permutation was found by testing random permutations and then exact distinct differences; translate search checked A=200..5000 for this template, first feasible A2919. No claim about earlier translations of other templates.

## Structural routes
S330 actual DFS, S329 midpoint quadruple census, S189 (bounded-spread AP prefix tilings), S121 integral crossing shelf: differences are the actual Ferrers interval sums of consecutive gap labels, so tier separation is a named incidence constraint. Peer Fermat S6020 reads cycle-space degrees via consecutive distance-class transitions: here the consecutive gap bank has a strict sum tariff, not independent switches. The triangle and pentagon both retain a named order of arcs; the resulting span optimality does not imply the nonlinear global maximin.
