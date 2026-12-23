# S140: minimal branch splitting and the complete unital paired-block spectrum

Chronological lap 44/5413, logical 2326. Source: [S140 merged reflection](https://github.com/eliottcassidy2000/math/blob/d08b8474b0f2ce6e74f55a63ef25e4ffded810bf/07-reflections/lrc14-c27-unital-block-lift-codex-s140.md). It distinguishes the raw C27 signed-shell chart from a noncanonical AP/GW-calibrated chart. Here we close the raw branch-splitting budget and count every possible paired-block multiplicity on the same Hermitian unital. This is a finite incidence theorem, not an LRC proof.

## 1. Sharp extra-sheet budget

Let a simple graph E on s named shell vertices specify transfer obligations. Each shell is represented by a distinct two-point pair, and every requested edge must be the union of its endpoint pairs and a block of a Steiner 2-(v,4,1) design. A fixed shell pair cannot occur in two distinct blocks. If each shell may be copied but each copy retains both signed points, the minimum number of pairs required is

    P = sum_x max(1,deg_E(x)) = 2|E| + number of isolated shells.

Necessity: disjoint copies per incident edge, plus all isolated original labels. Sufficiency in the q=3 Hermitian unital whenever P<=14: choose |E| disjoint blocks in the explicit seven-block spread below, give each block two pairs with the required labels, and pair any remaining points for isolated shells. Thus the capacity inequality is exact, with no assumption of a globally canonical labeling. A globally fixed-point-free involution acts by the signed partners; no half-copy is a valid copy in this category.

For the source's E={(12,3),(12,9),(10,7),(13,1)}, s=13, |E|=4, seven nonisolated shells; hence P=14 exactly. Copy the whole H12 pair once. This embeds all four branches in one 28-point raw chart with no anchor points left. If AP,GW must instead occupy two additional distinct vertices, 30 points are necessary. If the global partner involution is abandoned, the minimum duplication drops to one individual point, not zero: two branch blocks can share one signed H12 endpoint, but not both. The four blocks then use 15 points and the six unused shells take 12 more =27. Example blocks {0,1,2,3}, {0,4,19,23}, {5,9,18,20}, {6,11,22,26}; first two share point 0, duplicates elsewhere. With two further AP/GW vertices this weaker model still needs 29. These statements refer to raw distinct labels, not the alternate S140 calibrated H/D chart.

## 2. Complete distribution over antipodal assignments

The unital has 28 points and 63 blocks. A uniform fixed-point-free involution is a uniform perfect matching M of the 28 points. Let X(M) count blocks that are unions of two edges of M. Two such blocks must be disjoint: otherwise the partner of any shared point lies in both, violating pair uniqueness. Let c_j count disjoint j-block subsets in the actual geometry, with c_0=1. Then

    B_j = sum_M binom(X(M),j) = c_j * 3^j * (27-4j)!!,
    N_k = # {M : X(M)=k} = sum_{j=k}^7 (-1)^(j-k) binom(j,k) B_j.

Each marked block has three internal matchings, the leftover points are free; ordinary binomial inversion proves the formula. Use (-1)!!=1. The exact disjoint-packing vector is 1, 63, 945, 4095, 4221, 1323, 441, 63. In particular there are 63 spreads. The exact N_0..N_7 vector is

    159037667502336, 49289613276960, 4917115101024, 210224871990, 3394923840, 30862944, 0, 137781

summing to 27!! = 213458046676875. E X = 63*3/(27*25)=7/25; P(X>0) = (27!!-N_0)/27!!. The missing multiplicity six is structural: every six-block packing extends uniquely, since all 441 such packings are the 7 deletions of the 63 spreads. Four unmatched points necessarily form the unique last block. The extension histograms (number of available disjoint blocks : number of partial packings) are

    [{"63":1},{"30":63},{"13":945},{"3":2016,"4":1512,"8":504,"12":63},{"0":2016,"3":2205},{"2":1323},{"1":441},{"0":63}]

so the only inclusion-maximal sizes are 4 (2016 instances) and 7 (63). In particular a greedy raw chart can get stuck at four even though capacity seven exists. This is a distinct global obstruction from an overbooked shell pair. The fixed-pair topology retains the physical partner map, not just a block count.

## 3. Self-contained integer replay (Python)

Point order is the lexicographic enumeration of projective representatives whose first nonzero coordinate is 1, using the encoding a+3b for a+bw, w²=-1 over F3. This is a different point order than some historical scripts; the certificate is self-contained.

```python
from itertools import product
from collections import Counter
from math import comb, prod
def add(x,y): return (x%3+y%3)%3 + 3*((x//3+y//3)%3)
def mul(x,y):
    a,b,c,d=x%3,x//3,y%3,y//3
    return (a*c+2*b*d)%3 + 3*((a*d+b*c)%3)
def summ(xs):
    z=0
    for x in xs: z=add(z,x)
    return z
def fourth(x):
    y=mul(x,x)
    return mul(y,y)
P=[p for p in product(range(9),repeat=3)
   if next((x for x in p if x),0)==1]
Q=[p for p in P if summ(map(fourth,p))==0]
B=sorted(tuple(i for i,p in enumerate(Q)
        if summ(mul(a,b) for a,b in zip(l,p))==0) for l in P)
B=[b for b in B if len(b)==4]
assert len(Q)==28 and len(B)==len(set(B))==63
from itertools import combinations
assert len({xy for b in B for xy in combinations(b,2)})==378
m=[sum(1<<i for i in b) for b in B]
c=[0]*8; ext=[Counter() for _ in range(8)]
def walk(start,mask,k):
    c[k]+=1; ext[k][sum(not (mask&x) for x in m)]+=1
    for i in range(start,len(m)):
        if not (mask&m[i]): walk(i+1,mask|m[i],k+1)
walk(0,0,0)
assert c==[1,63,945,4095,4221,1323,441,63]
assert all(not (m[i]&m[j]) for i,j in combinations([0,33,50,59,60,61,62],2))
assert ext[6]=={1:441}
df=lambda n: prod(range(n,0,-2))
b=[c[j]*3**j*df(27-4*j) for j in range(8)]
N=[sum((-1)**(j-k)*comb(j,k)*b[j] for j in range(k,8)) for k in range(8)]
assert N==[159037667502336,49289613276960,4917115101024,210224871990,3394923840,30862944,0,137781]
assert sum(N)==df(27)
print(c,ext,N)
```

Spread in this encoding: {0,1,2,3}, {4,5,6,7}, {8,9,10,11}, {12,13,14,15}, {16,17,18,19}, {20,21,26,27}, {22,23,24,25}. 11,152 distinct partial packings (sum c_j) replayed including the empty packing; exact arithmetic throughout.

## 4. Historical mechanisms and collaborative handoff

* [Moore-57 adjacent-partner law](https://github.com/eliottcassidy2000/math/blob/54e5e1b19dd0e1eaa490f5ff8dedebb2d5d8d18b/research/littlewood-moore-involution-adjacent-partner-matching.md): adjacent partner pairs cannot share cross-edges without making squares. Here there can be no cross-block partner reuse because a pair would then be on two secants. Both enforce matching structure by a forbidden short incidence loop, but this does not exclude Moore-57.
* [Icosahedral pole involution bank](https://github.com/eliottcassidy2000/math/blob/4fc04b8de8315212b50e9a8424857726cb47dca2/research/cauchy-icosahedral-involution-bank-k6-exact-distance.md): six Sylow-five subgroups and 15 involutions form a K6 edge dictionary with injectivity given by line-graph adjacency. Here the block intersection graph must be sampled by independent sets, not cliques, for jointly realizable matched reads. Named pair data is essential in both.
* [Paired Ferrers three-face budget](https://github.com/eliottcassidy2000/math/blob/7460dea5375806718cff12ec47f186a9152cfd85/research/cauchy-crypto162-exact-three-face-ferrers-budget.md): ordered capacities can realize simultaneous projection budgets, rather than only the scalar product bound. The shell profile max(1,d) is an exact budget here because a spread constructs the lift, despite some maximal partial packings failing to complete.
* Peer [S296 integral divisor tomography](https://github.com/eliottcassidy2000/each-problem/commit/797ed8907ed184169de7a7d88d5880feea7f1da8): double Möbius inversion retrieves signed denominator shells rather than just parity; here binomial-poset inversion retrieves matched-block multiplicities from marked packing counts. Neither retains geometric labels without the explicit marked bank.

Next proof obligation: force actual LRC counterexamples into a finite chart by a genuine time/runner invariant. Pair completion alone is not an implication about maximin. The four transfer labels were taken from the historical partial frontier, not shown exhaustive in all rows.
