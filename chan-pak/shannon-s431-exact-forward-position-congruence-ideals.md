# S431 — exact pointwise and aggregate forward-position congruence ideals

Source: [opus S43b](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3) establishes the forward-edge palindrome but extrapolates universal congruence D_S mod 2^(n−1−k) from n≤5. It fails already at n=6. The precise replacement below works for every size and integer modulus.

Let S be k selected adjacent comparison positions in a permutation of n vertices. Cutting at all unselected positions decomposes the n positions into b=n−k consecutive blocks with lengths s=(s₁,...,s_b). D_S counts permutations satisfying all selected forward arcs. Let D_k=sum_{|S|=k}D_S. Define the **congruence ideal generator** to be the nonnegative gcd of all differences from the transitive tournament (zero means identically constant).

## The exact pointwise ideal
Run lengths matter only as a multiset. For any nonempty list λ=(l₁,...,l_q) of odd integers ≥3 with e=sum l_i≤n, put
`
C_s(λ)=2^q sum_{f:[q]→[b], h_i≤s_i}
                  (n−e)! / product_i (s_i−h_i)! ,
 h_i=sum_{j:f(j)=i} l_j .
`
Empty sum means zero. The exact ideal generator is gcd over λ of C_s(λ), including zeros. In particular *every modulus dividing this gcd and only those moduli* is tournament independent.

Proof. The selected runs give
`
D_S(T)=sum_{ordered partitions (V_i), |V_i|=s_i} product_i H(T[V_i]).
`
Use the established Grinberg–Stanley odd cycle packing identity: H= sum over vertex-disjoint directed odd cycle packings of 2^(number of cycles), including the empty packing. On expansion every global packing has its cycles assigned to particular blocks f; it leaves n−e individual vertices to fill the slots, giving precisely C_s(λ). The constant term is n!/product s_i!, the transitive value. This proves divisibility by the displayed gcd.

For sharpness fix any λ. Form a founder on e sites by ordered-joining q tournaments of sizes l_j, each transitive except for the reversed arc from final to first vertex. Each founder block has a unique spanning directed cycle (all cycles use that reversed arc, so a packing covering the block must be its unique full cycle). The only odd-cycle packing covering all e sites is therefore the named λ packing. For every subset A of founder vertices, take its induced tournament and pad by n−|A| transitive singleton vertices via ordered join, so padding cannot participate in any cycle. Form the alternating sum over A⊆[e] of (−1)^(e−|A|)D_S(T_A). Each packing missing even one founder site cancels by inclusion-exclusion; the sole full-support packing contributes precisely C_s(λ). The base constant cancels as well. Thus the ideal of actual differences contains each individual coefficient. This proves equality of ideals, not a claim that every multiple is attained as one difference.

## The aggregate ideal simplifies to one Stirling bank
As S ranges over k-sets, its run lengths range over all ordered positive compositions of n into b parts. For a fixed packing λ, assign its q named cycles and n−e named singleton vertices to the b ordered nonempty blocks. Summing over sizes removes the capacity restriction; these are precisely the surjections of n−e+q distinguishable objects onto b labels. Therefore the coefficient is
`
2^q b! { n−e+q \brace b }.
`
Here braces denote Stirling numbers of the second kind. The same founder inclusion-exclusion proves that the aggregate ideal is the gcd of these coefficients. Write e−q=2h; every coefficient at h has q≥1 and h≥q. For this same h a single odd cycle of length 2h+1 is feasible, and its coefficient divides those with q>1. Hence the exact aggregate gcd is
`
g(n,k)=2 b! gcd_{1≤h≤floor(k/2)} { n−2h \brace b }.
`
For k=0,1 this is zero. If k is even and positive, the final Stirling term is 1 and the gcd is precisely 2b!. Therefore at even k≥2 the archived modulus 2^(b−1) works iff the binary digit sum of b is at most 2 (Legendre v₂(b!)=b−popcount(b)). This is an infinite family of exact failures, not just a small board anomaly. Example: n=9,k=2,b=7, exact gcd 10080 with valuation 5, not the required 6.

## Smallest pointwise counterexample
Take s=(3,1^r), n=r+3. Then
`
D_S=r! [ binom(n,3)+2 t₃(T) ], exact gcd=2r!.
`
The archived modulus 2^r works iff r=0 or r is a power of two. At n=6,r=3, compare a transitive tournament to an ordered join C₃ plus three singleton vertices. The values are 120 and 132, differing by 12, not divisible by 8. The only other failing run-length type at order six is (1,2,3), exact gcd 6. No failure exists through n=5 by the exact coefficient bank; n=7 also happens to pass all run types.

### Exact run-shape bank
The following integer outputs enumerate *all unordered positive integer partition types* (D_S depends only on their multiset), checking whether the displayed gcd is divisible by 2^(b−1). For each odd partition λ of total at most n, enumerate maps of its named parts into the capacities. The exact arithmetic is factorial/multinomial only, not a tournament sampling assumption.
```json
[
  {
    "n": 3,
    "types": 3,
    "fails": 0,
    "examples": []
  },
  {
    "n": 4,
    "types": 5,
    "fails": 0,
    "examples": []
  },
  {
    "n": 5,
    "types": 7,
    "fails": 0,
    "examples": []
  },
  {
    "n": 6,
    "types": 11,
    "fails": 2,
    "examples": [
      {
        "a": [
          1,
          1,
          1,
          3
        ],
        "g": "12"
      },
      {
        "a": [
          1,
          2,
          3
        ],
        "g": "6"
      }
    ]
  },
  {
    "n": 7,
    "types": 15,
    "fails": 0,
    "examples": []
  },
  {
    "n": 8,
    "types": 22,
    "fails": 6,
    "examples": [
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          3
        ],
        "g": "240"
      },
      {
        "a": [
          1,
          1,
          1,
          2,
          3
        ],
        "g": "120"
      },
      {
        "a": [
          1,
          1,
          1,
          5
        ],
        "g": "12"
      },
      {
        "a": [
          1,
          2,
          2,
          3
        ],
        "g": "60"
      },
      {
        "a": [
          1,
          2,
          5
        ],
        "g": "6"
      }
    ]
  },
  {
    "n": 9,
    "types": 30,
    "fails": 6,
    "examples": [
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          3
        ],
        "g": "1440"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          2,
          3
        ],
        "g": "720"
      },
      {
        "a": [
          1,
          1,
          2,
          2,
          3
        ],
        "g": "360"
      },
      {
        "a": [
          1,
          1,
          3,
          4
        ],
        "g": "12"
      },
      {
        "a": [
          2,
          2,
          2,
          3
        ],
        "g": "180"
      }
    ]
  },
  {
    "n": 10,
    "types": 42,
    "fails": 19,
    "examples": [
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          3
        ],
        "g": "10080"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          4
        ],
        "g": "10080"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          2,
          3
        ],
        "g": "5040"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          5
        ],
        "g": "240"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          2,
          4
        ],
        "g": "5040"
      }
    ]
  },
  {
    "n": 11,
    "types": 56,
    "fails": 8,
    "examples": [
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          5
        ],
        "g": "1440"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          2,
          5
        ],
        "g": "720"
      },
      {
        "a": [
          1,
          1,
          1,
          3,
          5
        ],
        "g": "24"
      },
      {
        "a": [
          1,
          1,
          2,
          2,
          5
        ],
        "g": "360"
      },
      {
        "a": [
          1,
          1,
          4,
          5
        ],
        "g": "12"
      }
    ]
  },
  {
    "n": 12,
    "types": 77,
    "fails": 33,
    "examples": [
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          3
        ],
        "g": "725760"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          2,
          3
        ],
        "g": "362880"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          5
        ],
        "g": "10080"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          6
        ],
        "g": "1440"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          2,
          2,
          3
        ],
        "g": "181440"
      }
    ]
  },
  {
    "n": 13,
    "types": 101,
    "fails": 38,
    "examples": [
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          3
        ],
        "g": "7257600"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          2,
          3
        ],
        "g": "3628800"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          3,
          3
        ],
        "g": "40320"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          6
        ],
        "g": "20160"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          2,
          2,
          3
        ],
        "g": "1814400"
      }
    ]
  },
  {
    "n": 14,
    "types": 135,
    "fails": 70,
    "examples": [
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          3
        ],
        "g": "79833600"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          4
        ],
        "g": "79833600"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          2,
          3
        ],
        "g": "39916800"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          5
        ],
        "g": "725760"
      },
      {
        "a": [
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          2,
          4
        ],
        "g": "39916800"
      }
    ]
  }
]
```

## Connections and scope
The palindrome identity in S43b remains correct. [S430 one-apex product bound](https://github.com/eliottcassidy2000/each-problem/commit/f9a4212a8638600aad1962868f456de8d27f4453) counts descriptions rather than image; here exact ideals retain all packing contributions. [S429 good-deletion matching budget](https://github.com/eliottcassidy2000/each-problem/commit/867b8da2fa27d38a6ddc50c67039fc35292a3253) uses literal transitive spectator padding; here alternating padding isolates support. [S426 strong core census](https://github.com/eliottcassidy2000/each-problem/commit/d1b07c05099bb4f13ae12c2815780e75f231e883) is an adjacent finite-core counting theme; and the peer [marked-window overlap law](https://github.com/eliottcassidy2000/each-problem/commit/3871c9431ed33069001d4c951226fabe86f36456) likewise keeps physical overlap before aggregation. The exact gcd cannot by itself prove Chan–Pak, because the ideal generated by many boards is not the image of one board.

