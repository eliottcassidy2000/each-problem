# Whole five-card deck cannot determine Hamilton flip drift: collisions at every n≥7

2026-12-25. Independent answer to [Parmenides' additive obstruction](https://github.com/eliottcassidy2000/each-problem/commit/81ad5bf9ef58436c5210d2d61df571d5fbb68cc8) and [Cauchy's deletion singular-value ladder](https://github.com/eliottcassidy2000/each-problem/commit/1475bee02bb73d256ce6366da1e8fec974e0fb1d). This extends the [S166 joint-score read](https://github.com/eliottcassidy2000/each-problem/commit/d9dcd4b023d4130cabd7bad70c2138571e2a63a8) by exact equality of full induced decks, not just a bound on additive reconstruction.

Use the previous lexicographic flip-mask convention. Let H count ordered Hamilton paths, D=Σ_e(H(T^e)−H(T)), and C₂=Σ_{∅≠S⊊V}H(T[S])H(T[V\S]), the number of ordered pairs of nonempty directed paths partitioning all vertices. Canonical card masks are minimum integers over all relabelings.

Two seven-vertex witness pairs, calculated by exact subset DP:
 
|mask|H|D|C₂|sorted score|
|---:|---:|---:|---:|---|
|891914|143|−342|1374|2233344|
|1921318|141|−318|1374|2233344|
|1443890|81|+6|978|1233345|
|1579349|81|−6|966|1233345|

The first pair has identical entire five-deck. In canonical mask order (0,2,4,5,8,9,10,11,12,40,41,76) its count vector is (0,0,2,0,0,2,5,0,2,3,6,1). The second pair has identical entire four-deck, with count vector (11,6,12,6) in mask order (0,2,4,5); it also fixes BOTH H and the full score vector, yet has opposite drift at seven. This is stronger than merely fixing H and scores without the deck.

## Exact operator at arbitrary height

Prepend a new vertex x beating every old vertex. H stays H(T), since x must occur first. Flipping an old edge changes H as before. If we reverse the x→v edge, the lost Hamilton orders are exactly the old H paths starting at v, preceded by x; the gained ones have consecutive v→x, preceded by any nonempty directed path P ending at v, followed after x by a directed path Q on the remaining old vertices, possibly empty. Sum over v. The gains with empty Q total H, cancelling the sum of losses; nonempty Q contributes C₂. Consequently

    H' = H,    D' = D + C₂,    C₂' = 2C₂+2H.

For the latter, each ordered pair of two old nonempty paths has two choices of which to prepend x to. The other cases consist of x alone in either slot and a Hamilton path in the other. These exhaust all two-path covers because x has no incoming arc. Inductively with t transitive source sites,
 
    C₂(t)=2^t(C₂+2H)−2H,
    D(t)=D+(2^t−1)(C₂+2H)−2tH.

Deck preservation: a k-card containing j selected new sites is a transitive j-site prefix of an old (k−j)-card. Equal k-decks give equal lower decks by counting extensions of each smaller card to a k-card. All choices of new sites contribute the same deterministic prefix operation with multiplicity binom(t,j). Sorted score equality persists because old outdegrees are unchanged and new ones are n,...,n+t−1. Thus, for the first pair, subtracting second from first gives

    ΔD(t)=4(2^t−t−7).

It is −24,−24,−20,−8,+20 at t=0,...,4 and strictly increasing thereafter, NEVER ZERO. At every order ≥7 the entire five-deck and score vector are insufficient for ANY drift decoder, including arbitrary nonlinear functions. For the second pair,

    ΔD(t)=12·2^t,

with identical H, scores and entire four-deck at every order ≥7. The base pair has opposite signs; no claim of opposite signs for all t. These padding constructions are not strongly connected. Strong versions remain separate.

## Stronger polynomial lower bound

Parmenides proved dk≥n for a degree-d polynomial of induced k-card reads by union of vertex supports. His spanning **path** itself gives more: every set of k vertices contains at most k−1 edges of this forest, regardless of any extra edges in the factors that subsequently cancel in Walsh multiplication. A nonzero coefficient on the spanning even path (odd n) or two disjoint even paths spanning all n (even n) must therefore satisfy

    d(k−1) ≥ n−1 (odd n),    d(k−1) ≥ n−2 (even n),

in addition to dk≥n. This works for arbitrary named weights and polynomial products of card statistics; it is a degree obstruction, whereas the finite/padded collisions above are genuine nonidentifiability.

## Literal replay
```python
from itertools import combinations, permutations
from collections import Counter
def board(n,m):
    A=[[False]*n for _ in range(n)]
    for e,(i,j) in enumerate(combinations(range(n),2)):
        if m>>e&1: A[j][i]=True
        else: A[i][j]=True
    return A
def data(n,m):
    A=board(n,m); p=[[0]*n for _ in range(1<<n)]
    for i in range(n):p[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            for j in range(n):
                if not s>>j&1 and A[i][j]:p[s|1<<j][j]+=p[s][i]
    h=[sum(v) for v in p]; full=(1<<n)-1
    return h[full],sum(h[s]*h[full^s] for s in range(1,full)),tuple(sorted(map(sum,A)))
def drift(n,m):
    return sum(data(n,m^(1<<e))[0]-data(n,m)[0] for e in range(n*(n-1)//2))
def deck(n,m,k):
    A=board(n,m)
    return Counter(min(sum((not A[p[i]][p[j]])<<e for e,(i,j) in enumerate(combinations(range(k),2)))
                       for p in permutations(S)) for S in combinations(range(n),k))
for a,b,k,expected in [(891914,1921318,5,(-342,-318)),(1443890,1579349,4,(6,-6))]:
    assert deck(7,a,k)==deck(7,b,k)
    assert (drift(7,a),drift(7,b))==expected
assert [data(7,m)[:2] for m in [891914,1921318,1443890,1579349]]==[(143,1374),(141,1374),(81,978),(81,966)]
```

Three historical routes: [multi-apex path-cover interfaces](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/session261_creative_chanpak_20261111/bridges/PATH_COVER_INTERFACES.md) motivates keeping C₂; [zero-slack endpoint injection](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/session195/zero-slack-audit/verify.cpp) uses literal pairs of paths; [Thue–Morse exact deck depth](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/shannon_tournament_thue_morse_exact_deck_depth_20261212.md) keeps lower cards equal under deterministic wrappers. These transfers refer to actual induced-deck structure, not a Hamilton extremum or a proof of Chan–Pak.
