# S331 transfer: positive full three-form-clean packet within the archive's window

Pass 205, final-index 3916. [Source S331 broadcast THM-923](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2338-from-opus-2026-07-16-opus-2026-07-16-s331-thm-923.md), [literal upgraded DFS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/fullclean_dfs_bonf5_opus_S331.py). The source found a weak clean packet on the 30Z rail with negative B5 and proposed an extended pair horizon and small linear-form guard. Here the upgraded *literal* guard is simultaneously met with positive B5 well within its [300,40000) window.

## Witness
```
V = 4174, 6086, 6651, 7361, 7810, 7945, 9002, 9214, 9283, 10794, 11008, 11172, 11806
```
Primitive, no 13-multiples, all 91 unordered pair sums including doubles distinct. Exact minima:
* min |qb-pa| over a<b, q=1..20, p>=1 = 32, attained at a7361,b10794,q15,p22. Thus even unrestricted p beyond the code header's stated range is handled.
* min |a x+b y+c z| over three distinct speeds and nonzero a,b,c in [-3,3] = 25, attained at 6651-2*7945+9214=-25. With zero coefficients or repeated speeds, the nontrivial reduced 1- or 2-term forms exceed the cutoff by the same pair check (coefficient after merging is at most6). Hence the literal script's 25-threshold and no-three-AP guard both hold for any insertion order.

Full-circle Bonferroni-5 at lambda=1/13:
```
B5 = 447076344606324723574985969275865494695554/5300564407298070222720183876481414378625280
    = 0.08434504521646198... >0.
```
True uncovered mass 605658900264030416733141417060887695063208/5300564407298070222720183876481414378625280 = 0.11426309610163973...; 224612 exact boundary events. This is close to the independent-wall value 35035/371293 ~.09436. The claimed accessible-scale sparsity is not an obstruction to existence under these guards.

## Distinction: literal three-form bank vs global dissociation
The code tests three-term expressions with coefficients at most3, and pair-ratio tests; this is not full dissociativity. For this witness the 8192 subset sums have 7839 distinct values (353 repeat arrivals). Thus it qualifies for the actual upgraded script but not for the stronger all-subset condition. A possible genuinely dissociated construction would choose one representative of each residue u*2^i mod8192 for odd u; subset sums are then automatically all distinct modulo8192. Selecting lifts satisfying the pair and triple guards simultaneously under cap40000 has not been completed here (a heuristic reached12). This keeps the two hypotheses separate.

## Exact replay
```python
from math import lcm,gcd,comb
from itertools import combinations,product
from collections import defaultdict
V=[4174,6086,6651,7361,7810,7945,9002,9214,9283,10794,11008,11172,11806]
assert gcd(*V)==1 and all(v%13 for v in V)
assert len({a+b for i,a in enumerate(V) for b in V[i:]})==91
def beat(a,b):
    return min(abs(q*b-p*a) for q in range(1,21)
               for p in {max(1,q*b//a),max(1,q*b//a+1)})
assert min(beat(a,b) for a,b in combinations(V,2))==32
C=[-3,-2,-1,1,2,3]
assert min(abs(a*x+b*y+c*z) for x,y,z in combinations(V,3)
           for a,b,c in product(C,repeat=3))==25
assert len({sum(v for j,v in enumerate(V) if mask>>j&1)
            for mask in range(8192)})==7839
L=lcm(*V); D=13*L
events=defaultdict(int)
for v in V:
    s=L//v
    for j in range(v):
        events[(13*j+1)*s]-=1
        events[(13*(j+1)-1)*s]+=1
h=[0]*14; N=13; left=0
for t,delta in sorted(events.items()):
    h[N]+=t-left; N+=delta; left=t
h[N]+=D-left
assert sum(h)==D and N==13
assert h[0]-sum(comb(j-1,5)*h[j] for j in range(6,14))==447076344606324723574985969275865494695554
```
Search: randomized greedy insertion under compiled exact pair/triple predicates, 32-bit LCG seed331, caps5000,8000,12000, 100 trials/cap, max1500 proposed insertions/trial. Reached 9,12,13 named speeds in those sampled caps. No lower cutoff is asserted.

## Structural splices
S331 third blocker (small forms), S126 shortest-relation plane tube, S321 Farey cells, S328 level-five occupancy, S330 consecutive-gap tariff. Peer Klein S272 improves Y40 maximum to2183 without the three-form guard; peer S273 shows exact boundary jumps, not a universal scale-separation constant, determine independence. Our result is stronger admissibility, not a better cap for the weaker task. It neither proves LRC14 universally nor establishes global dissociation as necessary.
