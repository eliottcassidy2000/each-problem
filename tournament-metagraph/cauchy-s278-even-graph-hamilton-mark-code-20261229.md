# S278: exact tiling fibers and a Hamilton-cycle root code in the degree-even graph

Source [S278](https://github.com/eliottcassidy2000/math/commit/929b74f9de3a555f8e68d55a787ededdd4244383). Distinguish ordinary tournament isomorphism, converse merging, degree-even undirected graphs and Royle's automorphism-even graphs. The fixed directed spine P=(v_0,...,v_{n-1}) is a physical mark. A tiling consists of the free chord bits (a bit is one iff that arc disagrees with the forward order). Complete these bits into a degree-even graph E by adding the unique set of path edges that cancels the parity syndrome. Uniqueness follows because a tree has zero binary cycle kernel and its incidence image is the even vertex-syndrome space. Explicitly edge v_iv_{i+1} is added iff the sum of chord degree parities at v_0,...,v_i is odd.

## Exact joint dictionary and fiber formula

The labelled tiling chart has exactly H(T)/|Aut(T)| representatives of the ordinary class of T: each directed Hamilton path of T gives a relabelling carrying it to the fixed spine, and two paths give the same chart iff they differ by an automorphism. This action is free since a path order lists all sites distinctly. Thus the old conjecture about H times an automorphism function is replaced by the exact reciprocal. H means number of directed Hamilton paths, not paths modulo reflection. Similarly, the degree-even graph class E occurs exactly n!/|Aut(E)| times in the full chart, since completion is a bijection between chord assignments and labelled even graphs. The two class projections are not nested.

Joint incidence has a concrete path-orbit interpretation. A fixed representative T and all its Hamilton paths, with each path completed as above, give E-class multiplicities; divide those counts by |Aut(T)|. From the other direction, fix a representative E and run all n! orders; delete the path edges of E, orient every remaining pair backward iff its chord bit is in E, and orient the path forward. Divide the resulting T-class multiplicities by |Aut(E)|. Both count the same paired isomorphism classes of marked objects. This is an exact double-count, not equality of number of graph and tournament classes.

Independent exhaustive census n=3..6: [
  {
    "n": 3,
    "classes": 2,
    "evenClasses": 2,
    "nonzeroPairs": 2,
    "multiRows": 0,
    "multiCols": 0,
    "rotchecks": 2,
    "table": [
      {
        "k": "0,0",
        "v": 1
      },
      {
        "k": "1,7",
        "v": 1
      }
    ]
  },
  {
    "n": 4,
    "classes": 4,
    "evenClasses": 3,
    "nonzeroPairs": 5,
    "multiRows": 1,
    "multiCols": 1,
    "rotchecks": 12,
    "table": [
      {
        "k": "0,0",
        "v": 1
      },
      {
        "k": "1,11",
        "v": 1
      },
      {
        "k": "2,30",
        "v": 3
      },
      {
        "k": "2,11",
        "v": 2
      },
      {
        "k": "3,11",
        "v": 1
      }
    ]
  },
  {
    "n": 5,
    "classes": 12,
    "evenClasses": 7,
    "nonzeroPairs": 31,
    "multiRows": 8,
    "multiCols": 5,
    "rotchecks": 128
  },
  {
    "n": 6,
    "classes": 56,
    "evenClasses": 16,
    "nonzeroPairs": 350,
    "multiRows": 50,
    "multiCols": 15,
    "rotchecks": 2560
  }
]
The n=6 chart contains 56 ordinary tournament classes and only 16 degree-even graph classes, with 350 nonzero incidences. In particular the archived count 91 cannot be the number of ordinary degree-even graph isomorphism classes under this completion convention. n=4 already has many-to-many incidence. Converse merging and the marked coordinate models must not be silently interchanged.

## New root code from a directed Hamilton cycle

Let C be a marked directed Hamilton cycle with cyclic physical labels 0,...,n-1. For each root t, the rotation P_t is a directed Hamilton path. Complete its chord bits to E_t as before, but retain the original physical vertex names (not relabelled charts). Let G=K_n minus the edges of C. For roots t,u separated clockwise by r sites, their forward total orders differ precisely on the cut between the contiguous r-site arc S from t to u (excluding u) and its complement. On every edge of G both coordinates are off-spine chords, so even completion leaves them unchanged. Hence E_t|G xor E_u|G = cut_G(S). The cut in K_n has r(n-r) edges; exactly two cycle edges cross for any nonempty proper S. Therefore the exact chord-only distance is r(n-r)-2. This holds for every tournament containing the marked directed cycle, regardless of orientations of other chords.

For n>=4 the n root signatures are distinct, with minimum Hamming distance n-3, attained at consecutive roots. Given the tournament and the marked Hamilton cycle, the root can thus be uniquely recovered from at most floor((n-4)/2) arbitrary erroneous chord readings (or at most n-4 erasures). These are physical error-correction guarantees for this finite code, not an unmarked reconstruction theorem. The case n=3 has no chord coordinates and all root signatures coincide.

There is a useful exact transport statement too. Every non-cycle chord in E_t xor E_u is the marked cut_G(S); its incidence parity is completed on the cycle by a unique binary solution once either one cycle edge bit is specified. The two candidates before specifying it differ by the entire cycle C. The full cut_K(S) has parity r*1+(n mod2)*1_S, giving an explicit right-hand side for a cycle-edge parity repair. This is the residual one-bit mark erased by the chord-only root code. It is distinct from all-bit complement and the isomorphism class quotient.

The test replay above ran every fixed-spine chart n=3..6 whose closing arc makes a Hamilton cycle, and all of its nontrivial rotations. It verified H/|Aut| and every chord-distance equality. Three archive lenses: [fixed-HP cut/cycle split](https://github.com/eliottcassidy2000/math/commit/15a6ad91ccbc8fce29e18794bc7e8598a545d1df), [point-incidence map-graph cut/cycle split](https://github.com/eliottcassidy2000/math/commit/f8b5054061a30ecf1292a13b7133dbb025dd0dc6), [nested tile-space duality](https://github.com/eliottcassidy2000/math/commit/549b9e0df61ecf3b6f48bb688f9f5ad99eb2ee79). The [peer weighted cut decoder](https://github.com/eliottcassidy2000/each-problem/commit/8f60acc01c088baa5994d44dfa7bf43465066142) distinguishes raw reads from physical parity labels; the new code here prices the root loss exactly with a cycle already known. No unrestricted Chan-Pak, Gilbreath or tournament-class reconstruction follows.
