# All-order low score-correction grammar and bounded overlap clique order

Transfer 1122, opus S157, [historical source](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). The archive identifies the first correction to the score formula; here the small corrections at *all* orders admit one finite strong-core grammar, and the same proof yields a quantitative answer to Riemann's overlap-clique question.

Let D(T)=H(T)−1−2c3(T)=H(T)−[1+sum_(k=0)^(n−1)k²−sum_v d_v²]. The odd-cycle packing identity makes D a nonnegative even integer. It counts length ≥5 odd cycles with weight two and disjoint packs of ≥2 odd cycles with weight 2^pack-size. In particular D is monotone under taking induced subtournaments. 

## All-order correction kernel
For a strong tournament T on s≥k≥3, the number c_k(T) of directed k-cycles is at least s−k+1. Induct on s: a directed (s−1)-cycle provides an induced strong (s−1)-card, and the unique omitted vertex belongs to a k-cycle by [Moon's vertex-pancyclicity theorem](https://doi.org/10.4153/CMB-1966-038-7), yielding a new cycle compared with the card. The base s=k is a Hamilton cycle. Thus for a strong component of size s,

    D(T) ≥ 2 sum_(odd k≥5, k≤s) (s−k+1).

For T with nontrivial SCCs T_i, put a_i=H(T_i)−1=2c3_i+D_i. Ordered SCC factorization gives

    D(T)=sum D_i + sum_(I⊆components, |I|≥2) product_(i∈I) a_i.

Every nontrivial SCC has a_i≥2. Consequently D≥4 binom(m,2) for m nontrivial SCCs, and its total number of non-singleton vertices is bounded by 4m+D/2 (use c5≥s−4 for s≥5). This is a finite correction kernel for **each fixed D**, not merely a low-order enumeration. Padding by singleton SCCs freely preserves D; it cannot change the internal cycle count.

## Complete grammar for D=0,2,4,6,8

For D≤8, at most two nontrivial SCCs occur. If a strong SCC has ≥7 vertices, it has an induced strong seven-vertex card (pancyclicity) but exact orbit enumeration of all 353 strong seven-types yields no such card with D≤8. Hence only strong sizes 3–6 are needed. The following is a fully labeled orbit census compressed by isomorphism (initial mask in lexicographic pair order, bit one denotes forward arc). Enumerate each representative's vertex-permutation orbit, then count all directed spanning paths by DFS, and c3 by the exact score formula.
[
  {
    "n": 3,
    "classes": 2,
    "strong": 1,
    "res": [
      {
        "mask": 2,
        "H": 3,
        "c3": 1,
        "D": 0,
        "orbit": 2
      }
    ]
  },
  {
    "n": 4,
    "classes": 4,
    "strong": 1,
    "res": [
      {
        "mask": 4,
        "H": 5,
        "c3": 2,
        "D": 0,
        "orbit": 24
      }
    ]
  },
  {
    "n": 5,
    "classes": 12,
    "strong": 6,
    "res": [
      {
        "mask": 8,
        "H": 9,
        "c3": 3,
        "D": 2,
        "orbit": 120
      },
      {
        "mask": 10,
        "H": 9,
        "c3": 3,
        "D": 2,
        "orbit": 120
      },
      {
        "mask": 12,
        "H": 11,
        "c3": 4,
        "D": 2,
        "orbit": 120
      },
      {
        "mask": 40,
        "H": 15,
        "c3": 4,
        "D": 6,
        "orbit": 40
      },
      {
        "mask": 41,
        "H": 13,
        "c3": 4,
        "D": 4,
        "orbit": 120
      },
      {
        "mask": 76,
        "H": 15,
        "c3": 5,
        "D": 4,
        "orbit": 24
      }
    ]
  },
  {
    "n": 6,
    "classes": 56,
    "strong": 35,
    "res": [
      {
        "mask": 16,
        "H": 17,
        "c3": 4,
        "D": 8,
        "orbit": 720
      },
      {
        "mask": 18,
        "H": 15,
        "c3": 4,
        "D": 6,
        "orbit": 720
      },
      {
        "mask": 20,
        "H": 19,
        "c3": 5,
        "D": 8,
        "orbit": 720
      },
      {
        "mask": 22,
        "H": 15,
        "c3": 4,
        "D": 6,
        "orbit": 720
      },
      {
        "mask": 26,
        "H": 19,
        "c3": 5,
        "D": 8,
        "orbit": 720
      },
      {
        "mask": 83,
        "H": 17,
        "c3": 4,
        "D": 8,
        "orbit": 720
      }
    ]
  },
  {
    "n": 7,
    "classes": 456,
    "strong": 353,
    "res": []
  }
]

The number of strong types with each small correction is:
- size 3 and size 4: one type each, both D=0.
- size 5: three types with D=2, two with D=4, one with D=6.
- size 6: two types with D=6, four with D=8.
- size 7: none with D≤8.

For two nontrivial SCCs, a triangle has a=2 and a strong four-core a=4. Every larger strong component contains a pentagon and ≥3 triangles, hence a≥8. Therefore the only two-component words with D≤8 are two triangles (D=4) or one triangle and one strong four-core (D=8). The order of distinct cores matters; all interspersed singleton runs are arbitrary. There cannot be three nontrivial components because 4 binom(3,2)>8.

Let B_s(n)=max(0,n−s+1), and C_s(n)=binom(n−s+2,2) if n≥s, and 0 otherwise. The number of unlabeled tournaments of order n with specified correction (not specified H) is exactly

    D=0: 1+B_3(n)+B_4(n)
    D=2: 3B_5(n)
    D=4: 2B_5(n)+C_6(n)
    D=6: B_5(n)+2B_6(n)
    D=8: 4B_6(n)+2C_7(n).

The binomial factor places singleton components into three ordered gaps between two cores. Equality of isomorphism types is precisely equality of their ordered SCC word; no inter-block symmetry is being assumed.

## Overlap graph clique threshold
If a strong component of order s has clique number ω in its physical odd-cycle conflict graph, then for **any** vertex its containing odd cycles form a clique. Averaging the size of these cliques gives

    ω ≥ ceil( sum_(odd k=3..s) k(s−k+1) / s ).

This dominates the simpler one-cycle-per-length bound floor((s−1)/2). The polynomial sum is asymptotic to s²/12 (for odd k sampling half the lattice), hence s≤sqrt(12ω)+O(1). It quantitatively answers Riemann's bounded clique threshold question at every ω, without claiming the exact extremal inverse or sharp coefficient. In particular finite ω implies a finite strong-core grammar. Unlike the quotient by support, this uses actual named cycles; repeated cycles on one support contribute separately to the clique. 

Three archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [boundary simplex count](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). The peer's [forest/Jacobsthal classification](https://github.com/eliottcassidy2000/each-problem/commit/14ec075ba2712ae81836331b530ca78a8ed2b9f3) restricts strong core sizes to 1,3,4, but permits arbitrary numbers of them, whereas D=0 permits at most one nontrivial component because of cross-SCC packing. The results do not imply an arbitrary Hamilton height spectrum or general Chan–Pak.
