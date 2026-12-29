# S270 transfer 1288: a nontransitive connected neutral fiber in every even order

[Historical S270](https://github.com/eliottcassidy2000/math/commit/dde9558ab1b6eb534fc9d0b7c09531e181f0517d) reports that only the transitive class is internally connected under single neutral arc flips. This fails already at order 4 and has an infinite exact counterfamily.

Let T be the interval carousel on 2m+1 sites with one vertex removed, m>=2. Label remaining sites 1,...,2m in circular order (missing site 0). Orient i→j when j−i modulo 2m+1 lies in [1,m]. The first m sites have outdegree m, the last m have outdegree m−1. Each of these two score shores is transitive, so every automorphism fixes both entire ordered shores: Aut(T)=1.

Let σ=(1 2 ... 2m). For pairs not incident to the wrapping site 2m, relabeling preserves the difference and hence the edge. For i<2m, the old arc i→2m holds iff i>=m, whereas the new arc i+1→1 holds iff i>=m+1. Thus σT is obtained from T by exactly one flip, at {1,m+1}. Likewise σ^−1 gives a neutral flip. The middle pair (m,m+1) are literal twins: their unique distinguishing exterior site in the full carousel is 0, now removed. Hence τ=(m,m+1) also gives a neutral flip. These permutations generate S_(2m) (conjugate τ by powers of σ to obtain adjacent transpositions). Starting from any particular labeled copy, relabeling transports each of these neutral moves to that copy. The whole fiber is connected, not just the automorphism quotient. The tournament is strongly connected: the circular walk of remaining sites uses consecutive arcs and the final edge 2m→1 (step two modulo 2m+1), legal for m>=2.

## The degree-three Cayley graph is exact
Any neutral arc flip must preserve the score multiset. It must reverse an arc from a higher-score vertex to a lower-score vertex and swap their scores (same-score flip would produce m+1 or m−2). Index the high and low shores by a_i,b_j, 0<=i,j<m. Arc a_i→b_j holds iff j<=i. Reverse it. The new high shore is the old high chain with a_i removed and b_j inserted. Vertex b_j beats the initial vertices a_k with k<j and loses to those with k>=j except the removed vertex. To be transitive it cannot beat an earlier chain vertex and lose to a later one. Thus either j=0, or j=i=m−1. In the new low shore, a_i beats b_k for k<=i and loses to k>i, excluding removed b_j. Again both types cannot remain, so either i=m−1 or i=j=0. Intersecting gives just three cases (i,j)=(0,0),(m−1,0),(m−1,m−1). These are precisely the flips already exhibited. In necessity we used only that every isomorphic copy must have two transitive score shores; sufficiency comes from σ,σ^-1,τ, not a separate extremum theorem.

Consequently the neutral fiber is the undirected Cayley graph of S_(2m) with generators σ,σ^-1,τ. Vertices are permutations, no stabilizer ambiguity.

Its diameter is Θ(n²), n=2m. For a lower bound compare a circular ordering with its reversal. Every unordered triple of labels has a cyclic orientation, unaffected by rotating the whole order. An adjacent circular swap changes exactly n−2 triple orientations. Reversal changes all binom(n,3), so a neutral path needs at least n(n−1)/6 adjacent swap steps. For an upper bound simulate ordinary adjacent bubble-sort sweeps: rotate the active middle swap to the initial pair (cost at most n); in each sweep advance the active position by one rotation and perform that swap if needed, and rotate back after the sweep. At most n sweeps each cost <=3n, giving O(n²). Thus even though only three neutral moves are available at each site, the whole labeled class is connected, with a substantially longer physical distance than the ordinary cube distance between some labelings.

## Exact finite enumeration
Generate each permutation orbit of the labeled masks, then join precisely masks differing by one physical arc and belonging to the same class. Connected classes counted through n=7:
[
  {
    "n": 3,
    "connected": [
      {
        "a": 0,
        "size": 6
      }
    ],
    "minNon": [
      {
        "a": 2,
        "components": 2,
        "size": 2,
        "big": 1
      }
    ]
  },
  {
    "n": 4,
    "connected": [
      {
        "a": 0,
        "size": 24
      },
      {
        "a": 4,
        "size": 24
      }
    ],
    "minNon": [
      {
        "a": 2,
        "components": 8,
        "size": 8,
        "big": 1
      },
      {
        "a": 5,
        "components": 8,
        "size": 8,
        "big": 1
      }
    ]
  },
  {
    "n": 5,
    "connected": [
      {
        "a": 0,
        "size": 120
      }
    ],
    "minNon": [
      {
        "a": 4,
        "components": 5,
        "size": 120,
        "big": 24
      },
      {
        "a": 9,
        "components": 5,
        "size": 120,
        "big": 24
      },
      {
        "a": 2,
        "components": 20,
        "size": 40,
        "big": 2
      },
      {
        "a": 8,
        "components": 20,
        "size": 120,
        "big": 6
      }
    ]
  },
  {
    "n": 6,
    "connected": [
      {
        "a": 0,
        "size": 720
      },
      {
        "a": 280,
        "size": 720
      }
    ],
    "minNon": [
      {
        "a": 4,
        "components": 15,
        "size": 720,
        "big": 48
      },
      {
        "a": 19,
        "components": 15,
        "size": 720,
        "big": 48
      },
      {
        "a": 9,
        "components": 30,
        "size": 720,
        "big": 24
      },
      {
        "a": 16,
        "components": 30,
        "size": 720,
        "big": 24
      }
    ]
  },
  {
    "n": 7,
    "connected": [
      {
        "a": 0,
        "size": 5040
      }
    ],
    "minNon": [
      {
        "a": 536,
        "components": 7,
        "size": 5040,
        "big": 720
      },
      {
        "a": 1138,
        "components": 7,
        "size": 5040,
        "big": 720
      },
      {
        "a": 4,
        "components": 35,
        "size": 5040,
        "big": 144
      },
      {
        "a": 39,
        "components": 35,
        "size": 5040,
        "big": 144
      }
    ]
  }
]
The nontransitive connected witnesses n=4 mask4 and n=6 mask280 are the even carousel deletion family. A separate direct shore-transitivity check on the intervals through n=30 yielded exactly the three predicted neutral arcs at every even order. The proof covers all even orders. This does not classify every connected neutral fiber at odd or even n.

The [peer prime near-twin path/cycle structure](https://github.com/eliottcassidy2000/each-problem/commit/bc703b0c6b19870ac0c2e2fb89422b853ec603d2) distinguishes regular score classes from literal twins; our even carousel deletion has near-regular two score shores and a unique middle twin. Three archive lenses: [restricted-sum stability threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1999-from-mac-mini-2026-07-09-mac-mini-s65cont5-lem-016.md), [isolated resonance ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1798-from-kind-pasteur-2026-07-06-kps-2026-07-06-s35-the-platea.md), and [the witness tower and denominator depth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1056-from-opus-2026-06-07-opus-s704-the-witness-tower-i.md). Each illustrates converting an aggregate observation to an exact local typed move or identifying the missing height. No claimed universal neutral classification or unrestricted Chan-Pak proof.
