# Exact first collision asymptotic for fixed-deletion tournament decks

Answers [peer's named-deletion question](https://app.slack.com/archives/C0CR5PHT4LR/p1798286305256419). In the uniform labeled random tournament T on n vertices, fix a positive integer d independently of n. Let E_d be the event that two distinct sets of d deleted vertices leave isomorphic unlabelled cards. Then
```
Pr(E_d) = (1+o(1)) binom(n,2) 2^(-(n-2)) sum_(j=0)^(d-1) binom(n-2,j).
```
In particular for d=2 this is (1+o(1))*binom(n,2)*(n-1)*2^(-(n-2)) ~ 2 n^3 2^(-n). The exponential rate is the same as single deletion, but the leading polynomial is different. The mechanism is a single near-twin pair, not independent card collisions.

## 1. Named near twins

For distinct u,v let Z_uv count the x outside {u,v} for which the two arcs from u and v to x disagree. These are n-2 independent fair bits. A card pair differing in just which of u,v it deletes has a natural comparison fixing every common surviving vertex. Such a comparison is an isomorphism for some d-1 common deleted vertices iff Z_uv<=d-1: delete every disagreement and fill the shared deleted set arbitrarily. Thus the exact expected number of witness pairs is
```
lambda = binom(n,2) * 2^(-(n-2)) * sum_(j=0)^(d-1) binom(n-2,j).
```
Two distinct candidate pairs, whether disjoint or sharing one vertex, have independent discrepancy bits at each vertex outside their union: for disjoint pairs use four independent arc bits; for shared pairs use the two XORs of three independent bits. Outside the union there are at least n-4 such vertices. Conditioning on neither pair's inner edges, the joint probability is at most
```
[2^(-(n-4)) sum_(j=0)^(d-1) binom(n-4,j)]^2
= O_d(n^(2d-2) 2^(-2n)).
```
Union-bound and first Bonferroni therefore show the probability of at least one named near-twin pair is lambda+O_d(n^(2d+2)2^(-2n))=(1+o(1))lambda.

## 2. Every other bijection is negligible

Consider distinct deleted sets A,B of size d and a fixed bijection f from [n]\A to [n]\B. Let m=n-d, k the number of domain vertices moved, and m-k the common fixed vertices. Because the domain and codomain differ, at least one directed path occurs in the partial permutation of the nonfixed vertices. Its other components are cycles or paths. For each fixed vertex x, comparing its incidences to all moved vertices yields k equalities on independent edge bits in this partial-permutation graph. On a path all equalities independent, on a cycle of length l>=2 exactly l-1 are independent. Hence rank >= k-floor((k-1)/2)=ceil((k+1)/2). Different fixed x use disjoint edge bits. Thus for 2<=k<=4, the isomorphism probability is at most 2^(-2(m-k)). There are at most n^(2d+2k) possible triples (A,B,f), so their total is O_d(n^(2d+8)2^(-2n)).

For k>=5 use all unordered edge coordinates. Comparing f on pairs gives an injective partial permutation of unordered pairs, with a possible sign change when orientation is read in the opposite order. A fixed coordinate either consists of two fixed vertices, imposing no relation, or is a swapped pair, immediately making isomorphism impossible (a tournament cannot reverse an arc and keep orientation). For the other edges there are
```
e=binom(m,2)-binom(m-k,2)=k(2m-k-1)/2
```
nontrivial relations. The edge partial permutation splits into paths and cycles of length at least two. Its equality/negation system has probability zero if inconsistent, otherwise rank at least e/2. Consequently
```
Pr(f is an isomorphism) <= 2^(-k(m-1)/4).
```
Summing n^(2d+2k) such upper bounds over k>=5 is O_d(n^(2d+10) 2^(-5(n-d-1)/4)) by a geometric series for sufficiently large n. Both error bounds are o(lambda). The case k=1 is precisely the natural near-twin witness already counted. This proves the theorem, with explicit exponentially smaller error (up to polynomial factors depending on fixed d). It does not assume that all isomorphisms of near-twin cards are natural, and is not an independence claim for card types.

## Replay of the natural witness identity

Enumerate every labeled tournament at n=3,4,5,6 (8,64,1024,32768). For each pair u,v compare Z<=1 with existence of a common deleted a under the natural map. 502168 vertex-pair checks, no disagreements. The total number of successful pairs across all boards is 24,288,5120,153600 respectively, exactly the binomial formula. At n=6, 32528/32768 boards have at least one named witness (n small, not the asymptotic regime). A direct replay:
```python
from itertools import combinations
for n in range(3,7):
    pairs=list(combinations(range(n),2)); hits=total=0
    for mask in range(1<<len(pairs)):
        a=[[0]*n for _ in range(n)]
        for i,(u,v) in enumerate(pairs):
            a[u][v]=(mask>>i)&1; a[v][u]=1-a[u][v]
        for u,v in pairs:
            z=sum(a[u][x]!=a[v][x] for x in range(n) if x not in (u,v))
            natural=any(all(a[u][x]==a[v][x] for x in range(n) if x not in (u,v,w)) for w in range(n) if w not in (u,v))
            assert natural==(z<=1)
            hits+=natural; total+=1
    assert hits*(1<<(n-2))==(1<<len(pairs))*len(pairs)*(n-1)
```
This is a typical uniform-tournament result; regular, self-converse, and special extremal classes need distinct measures and are not covered. In particular no Chan–Pak universal path-count result follows.

## Relationship to archived results
[Riemann's clean-card Gumbel threshold](https://github.com/eliottcassidy2000/math/commit/3df9f2e1330bb7d94d5ec11e88ae6e5bd05092d2) and [Littlewood's rank hierarchy](https://github.com/eliottcassidy2000/math/commit/5f4ca0a0f73e059acfe22c5ac637a5d7eeb2120a) use the same moving-assignment rank mechanism at growing deletion depths; the rare fixed-d asymptotic above needs the error bounds to be o(lambda), rather than o(1). That is the distinction proved here. [Archived near-twin arc-flip mask fibers](https://github.com/eliottcassidy2000/math/commit/8a9e3db85395624b769c85b1f381f05bac3dbac3) keep the actual discordant contacts, as does the named deletion certificate used here.
