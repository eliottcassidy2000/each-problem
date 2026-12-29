# S282b: complete four-cycle correction for every fixed-spine chord

[Source S282b](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) observes a skip-one neutral-rate deficit and the reflection pairing. [S276](https://github.com/eliottcassidy2000/each-problem/commit/7a1dfda65bfdd5e1b66203d2ab4c791fb8e6a9b6) proves the exponential split and the exact distance-two four-cycle term. [S282](https://github.com/eliottcassidy2000/each-problem/commit/94dbdc442fe9ad5da6eb8e3647f33e0740e7461d) proves exact alphabet pairing from the transitive edges. The following extracts the first non-twin correction at EVERY chord position.

Fix e={i,j}, j-i>=2 in the fair fixed-forward-Hamilton-spine chart. For every four-subset S={i,j,x,y}, x<y, containing e, discard S if its sorted sequence contains two consecutive entries differing by two. The gap vertex is outside S and has incompatible fixed spine contacts, so S cannot be a module. For each remaining S form the directed cyclic order i,x,j,y,i and let F consist of its four cycle edges that are spine edges (length one); f=|F|. Put
p(S)= (1[all edges in F point forward in the prescribed cyclic order]+1[all point backward])/2^(4-f).
Here a cycle edge (u,v) points forward in the prescribed order iff u<v, since the fixed physical spine is forward. If F is empty both indicators are one. Define K_ij=sum_S p(S).
Then uniformly as n grows:
P_ij = 1[j-i>=3] 2^(-(n-2)) + 2^(-3(n-4)) K_ij + O(2^(-4n)).
This gives the exact probability of the union of twin and sole-four-cycle witnesses, with an exponentially smaller remainder from all other near-isomorphisms.

Proof: sole four-cycle support is a module (the cycle permutes its four sites while all outside labels fixed). Antipodal pair e is the marked defect, and the four nonantipodal edges must form a directed 4-cycle. Conversely either orientation of this 4-cycle admits precisely one of the two cyclic permutations with e opposite that realizes the single flip: the two antipodal bits have opposite required parities for the two inverse permutations, covering every assignment. Thus no additional diagonal bit constraint is imposed by existence. The number of required forward/backward cycle bits yields p(S), including when a second diagonal happens to be a fixed spine arc. Every outside vertex has at most one fixed spine edge to S if the discarded gap condition does not occur. Uniform contact of that outside vertex to all four sites then costs exactly 2^-3. Multiply over n-4 outside sites and by p(S).

Two distinct four-witness supports containing e cannot occur together. Each induces a strong 4-cycle-containing tournament. Intersecting incomparable modules would force a uniform directed cut between the intersection and the rest of each module: select a site of each difference, and their mutual arc fixes the directions to the intersection. This contradicts strong connectivity of the four-site modules. The twin event cannot coexist with a four-cycle witness on e, since opposite vertices of the induced directed 4-cycle are distinguished by either intermediate vertex. All witnesses therefore contribute disjointly. The remaining contribution is O(2^(-4n)) by the uniform moved-support estimate of S276 (all non-twin, non-sole-4-cycle witnesses move at least six sites).

At span two the midpoint must be in S, and the sum reduces to (n-3+a-b)/4, with a,b counting adjacent extensions and excluded one-site holes as in S276. At every span >=3 the choices of {x,y} where all pair distances from i,j and from each other are >=3 number binom(n-2,2)-O(n), uniformly in i,j. These supports have p(S)=1/8 and no forbidden gap. Since the exceptional O(n) choices have p(S)<=1, one has
K_ij=n²/16+O(n) uniformly for every span>=3.
So the first two dominant asymptotic scales are universal throughout the longer-span tile region, and boundary/hook-specific corrections first enter at O(n 2^(-3n)). This is a refinement of the old neutral-rate observation, not exact monotonicity of the hook.

Exact finite replay independently enumerates every chart through n=7, every free arc and every four-support, checking equality with the predicted sum and disjointness:
[
  {
    "n": 4,
    "charts": 8,
    "check": [
      {
        "i": 0,
        "j": 2,
        "count": 4,
        "predicted": 4
      },
      {
        "i": 0,
        "j": 3,
        "count": 0,
        "predicted": 0
      },
      {
        "i": 1,
        "j": 3,
        "count": 4,
        "predicted": 4
      }
    ]
  },
  {
    "n": 5,
    "charts": 64,
    "check": [
      {
        "i": 0,
        "j": 2,
        "count": 4,
        "predicted": 4
      },
      {
        "i": 0,
        "j": 3,
        "count": 0,
        "predicted": 0
      },
      {
        "i": 0,
        "j": 4,
        "count": 0,
        "predicted": 0
      },
      {
        "i": 1,
        "j": 3,
        "count": 8,
        "predicted": 8
      },
      {
        "i": 1,
        "j": 4,
        "count": 0,
        "predicted": 0
      },
      {
        "i": 2,
        "j": 4,
        "count": 4,
        "predicted": 4
      }
    ]
  },
  {
    "n": 6,
    "charts": 1024,
    "check": [
      {
        "i": 0,
        "j": 2,
        "count": 12,
        "predicted": 12
      },
      {
        "i": 0,
        "j": 3,
        "count": 2,
        "predicted": 2
      },
      {
        "i": 0,
        "j": 4,
        "count": 8,
        "predicted": 8
      },
      {
        "i": 0,
        "j": 5,
        "count": 4,
        "predicted": 4
      },
      {
        "i": 1,
        "j": 3,
        "count": 16,
        "predicted": 16
      },
      {
        "i": 1,
        "j": 4,
        "count": 0,
        "predicted": 0
      },
      {
        "i": 1,
        "j": 5,
        "count": 8,
        "predicted": 8
      },
      {
        "i": 2,
        "j": 4,
        "count": 16,
        "predicted": 16
      },
      {
        "i": 2,
        "j": 5,
        "count": 2,
        "predicted": 2
      },
      {
        "i": 3,
        "j": 5,
        "count": 12,
        "predicted": 12
      }
    ]
  },
  {
    "n": 7,
    "charts": 32768,
    "check": [
      {
        "i": 0,
        "j": 2,
        "count": 64,
        "predicted": 64
      },
      {
        "i": 0,
        "j": 3,
        "count": 8,
        "predicted": 8
      },
      {
        "i": 0,
        "j": 4,
        "count": 40,
        "predicted": 40
      },
      {
        "i": 0,
        "j": 5,
        "count": 48,
        "predicted": 48
      },
      {
        "i": 0,
        "j": 6,
        "count": 16,
        "predicted": 16
      },
      {
        "i": 1,
        "j": 3,
        "count": 80,
        "predicted": 80
      },
      {
        "i": 1,
        "j": 4,
        "count": 8,
        "predicted": 8
      },
      {
        "i": 1,
        "j": 5,
        "count": 64,
        "predicted": 64
      },
      {
        "i": 1,
        "j": 6,
        "count": 48,
        "predicted": 48
      },
      {
        "i": 2,
        "j": 4,
        "count": 64,
        "predicted": 64
      },
      {
        "i": 2,
        "j": 5,
        "count": 8,
        "predicted": 8
      },
      {
        "i": 2,
        "j": 6,
        "count": 40,
        "predicted": 40
      },
      {
        "i": 3,
        "j": 5,
        "count": 80,
        "predicted": 80
      },
      {
        "i": 3,
        "j": 6,
        "count": 8,
        "predicted": 8
      },
      {
        "i": 4,
        "j": 6,
        "count": 64,
        "predicted": 64
      }
    ]
  }
]

Three archive lenses: [twin/complex neutral split](https://github.com/eliottcassidy2000/math/commit/cda33a8c6c5b06e45af701f0c08a7ed773cfb62a), [four-cycle conference trade support parity](https://github.com/eliottcassidy2000/math/commit/254c65608b9ac0d246c89eb0ee64453d53846ec5), and [pinched module cover](https://github.com/eliottcassidy2000/math/commit/ab68a9cfb936f03b488d66343743ae2b62347ac6). The peer's [six-support correction discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798564913314389) treats the next nonredundant scale; the point here is the exact four-support coefficient across every span and the first uniform longer-span second term. No unrestricted Chan-Pak or Gilbreath proof follows.
