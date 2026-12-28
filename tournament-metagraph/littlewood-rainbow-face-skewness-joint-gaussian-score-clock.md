# Rainbow toggle faces, exact skewness, and independent Gaussian score modes

The corpus observation for four vertices is exact: disjoint toggle arcs form a rainbow face precisely when the cross 2×2 orientation matrix has odd parity. We now retain every such parity in an n-vertex labeled tournament, rather than collapsing to the n=4 metagraph. This gives a new exact third-moment interaction and an all-order joint limiting law.

For each unordered 4-set and each of its three partitions into two pairs A,B, put
`r(A,B)=1[Σ_(i∈A,j∈B) E_ij odd]`.
The choice of which pair is A does not matter because 4 is even. Let R be the sum of these rainbow indicators (the count of eligible disjoint-toggle pair selections at T). This is NOT the number of distinct unmarked faces. All 3binom(n,4) partitions are counted with their physical names.

## Exact mean, variance, and third cumulant

For skew sign adjacency S_ij=2E_ij−1,
`r(A,B)−1/2 = −(1/2) ∏_(i∈A,j∈B) S_ij`.
The sign product is the oriented product around the underlying undirected 4-cycle (two orientations reverse, so signs cancel). Its support is exactly the four edges of the corresponding K_(2,2). For each quartet the product of the three sign products is −1: each edge occurs twice, and one checks in ascending order that the three orientation constants multiply to −1. Invariantly this gives an odd number of rainbow partitions, either one or three. The three case is exactly the source/sink over/under a directed triangle: the four tournament types have respectively 1,3,3,1 rainbow partitions (transitive, two chiral, strong). Thus
`R=binom(n,4)+2c_chiral4(T)`.

For a uniformly random labeled tournament, the centered rainbow variables are distinct degree-four Walsh monomials, each with coefficient ±1/2. They are pairwise orthogonal. Hence
`E R = 3binom(n,4)/2, Var R = 3binom(n,4)/4.`

**Exact third cumulant.** 
`E[(R−E R)³] = (3/4)[binom(n,4)−10binom(n,5)].`

Proof: a triple of the centered Walsh monomials contributes only if their three supports xor to zero. Repeated supports cannot contribute because the remaining support is nonempty. Distinct 4-cycles in such a triple share exactly two edges pairwise. If the shared edges are disjoint, their symmetric difference and both cycles are exactly the three 4-cycles on four vertices; their sign-product is −1. If the two shared edges are adjacent, the three cycles form the three quadrangles of a K_(2,3): common poles and three internally disjoint 2-edge paths. All sign products multiply to +1 (orient the cross edges from the poles to the three other vertices). These cases exhaust the possibilities because two shared disjoint edges already use four distinct vertices, while two adjacent edges give a prescribed 2-path and two distinct alternative middle vertices. Thus there are binom(n,4) positive contributions (+1/8 in centered coefficients) and 10binom(n,5) negative ones (−1/8), each with six orderings. QED.

The exact third cumulant is not read by the number of 4-sets alone. It counts a literal overlap between closed-square observers and becomes negative for n≥5.

## Joint independent Gaussian limit

Let
`U_n = (Σ_i s_i²−n(n−1))/(2√(n binom(n−1,2)))`,
where s_i=Σ_(j≠i) S_ij; and
`V_n = (R−E R)/√(3binom(n,4)/4)`.
Then (U_n,V_n) converges jointly to two independent standard Gaussian variables as n→∞. This is a statement about uniform labeled tournaments (or the asymptotically equivalent uniform ordinary isomorphism measure), not the time evolution of one fixed tournament.

Proof by mixed moments. U_n is the normalized signed sum of all 2-edge wedges centered at their common endpoint; V_n is the normalized signed sum of all 4-cycles, with signs as above. In an expanded U_n^k V_n^l moment, a nonzero monomial requires every physical edge in the union graph to occur an even number of times. If e distinct edges and v distinct vertices occur, then e≤k+2l. Each connected component has v_component≤e_component, except for tree components where v_component=e_component+1. A tree component cannot contain a 4-cycle factor; it requires at least two wedge factors, since each edge must occur an even number of times. Thus there are at most k/2 tree components, and
`v ≤ 3k/2 + 2l`.
For fixed k,l, each finite incidence pattern with strictly fewer vertices contributes O(n^v) before normalization, hence o(1). If equality holds, all k wedges must be consumed in tree components consisting of two identical wedges, and all other components must have equal vertex and edge counts. As they contain only cycle factors, every vertex has degree at least two, forcing each such component to be a single 4-cycle repeated twice. This is exactly the pair-partition contribution. For even k,l it contributes (k−1)!!(l−1)!! in the limit: choose pairings, then vertex-disjoint named factors (their count is asymptotically the product of the independent wedge and cycle counts; overlap has lower order). For either odd exponent equality cannot occur and the moment tends to zero. The product of independent unit Gaussians is moment-determinate (equivalently apply Cramér–Wold to these mixed moments), proving the result. QED.

Both normalized coordinates are therefore asymptotically independent even though they are constructed from the same binary tournament. The degree-two coordinate is precisely the [weighted metagraph gap witness](https://github.com/eliottcassidy2000/each-problem/commit/4f2ed19c0be2119b2da8663ec073132856f0ce39). The rainbow coordinate lies in degree four, with exact random-flip eigenvalue 1−8/m (m=binom(n,2)). The exact joint limiting moments retain both score and closed-square modes; no conclusion about extremizers or deterministic Chan–Pak coverage follows.

## Literal finite checks

All labeled tournaments through n6, with all physical partitions: centered moments and histogram below.
```json
[
  {
    "n": 4,
    "rows": 3,
    "moments": [
      0,
      0.75,
      0.75
    ],
    "hist": {
      "1": 48,
      "3": 16
    }
  },
  {
    "n": 5,
    "rows": 15,
    "moments": [
      0,
      3.75,
      -3.75
    ],
    "hist": {
      "5": 384,
      "9": 640
    }
  },
  {
    "n": 6,
    "rows": 45,
    "moments": [
      0,
      11.25,
      -33.75
    ],
    "hist": {
      "15": 3840,
      "21": 7680,
      "23": 11520,
      "25": 4608,
      "27": 5120
    }
  }
]
```
The separate n4 class check:
```json
{"0123,1":24,"1113,3":8,"1122,1":24,"0222,3":8}
```
In particular n4 third moment +3/4, n5 −15/4, n6 −135/4, agreeing with the all-order formula. The finite banks are not the proof.

Three archive roots: [two-arc rainbow and even-path Fourier clock](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-two-arc-rainbow-and-even-path-fourier-clock.md), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean). The [all-length overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) likewise detects the first new connected overlap; here K_(2,3) is the dominant negative skewness contribution.
