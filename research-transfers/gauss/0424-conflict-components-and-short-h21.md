# Transfer 424 — full odd-cycle conflict components and short H=21 certificate

Source [Opus S39/THM-079](https://github.com/eliottcassidy2000/math/commit/70e7c67a84977291aaf8eb204137a292b754f498) left the connected K6-minus-two-edges route open. We prove the exact graph decomposition instead of excluding the conflict patterns one at a time.

## Component theorem
Form the intersection graph of all directed triangles. Its connected components have disjoint site sets; add singleton sites not belonging to any triangle. If a vertex outside a triangle sees its three vertices in both directions, the cyclic order contains an edge from an out-neighbor of the vertex to an in-neighbor, making a new directed triangle through that outside vertex. Hence a vertex outside a triangle component sees every triangle of the component uniformly, and the direction agrees across overlapping triangles. Between two distinct component site sets all arcs are consequently uniform. The quotient is a tournament, and a directed triangle there would lift to a directed triangle meeting three component site sets, impossible. Thus the quotient is transitive.

Within each nonsingleton site set, overlapping directed triangles have strongly connected union, so these site sets are exactly the SCCs of the original tournament. Every odd cycle lies in a nontrivial SCC and intersects its triangle component (all sites there are covered by triangles). Therefore the *full* odd-cycle intersection graph Omega has precisely one connected component per nontrivial SCC, with no extra or missing components. Its independent-set partition function factors in exactly the same manner as Hamilton paths. This supplies an intrinsic proof connecting SCC decomposition to the actual conflict graph, not just its partition-function identity.

## Short H=21 exclusion
Use [Busch's strong minimum](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf#page=1) as in transfer 420. A strong board with H≤21 has at most six sites. The exact strong count histograms on n=3,4,5,6 are below. For clarity these are labelled counts from the elementary recurrence, not probabilities.
```json
{
  "3": {
    "3": 2
  },
  "4": {
    "5": 24
  },
  "5": {
    "9": 240,
    "11": 120,
    "13": 120,
    "15": 64
  },
  "6": {
    "15": 1440,
    "17": 1440,
    "19": 1440,
    "23": 2880,
    "25": 1440,
    "27": 480,
    "29": 2880,
    "31": 1440,
    "33": 2640,
    "37": 3600,
    "41": 720,
    "43": 1440,
    "45": 480
  }
}
```
H=7 is impossible among SCCs, hence also as a product. H=21 cannot be a strong value, and its only nontrivial odd factorization is 3·7. This proves the global exclusion with at most 2^15=32768 raw six-site boards, rather than 2^28 eight-site boards. All finite operations can be replayed with the following pseudocode:
```python
for n in range(3,7):
    for mask in range(1 << (n*(n-1)//2)):
        A = decode(mask,n) # lex (i,j), i<j, bit 1 means i->j
        if not reachable_from_zero(A) or not reachable_from_zero(transpose(A)):
            continue
        D = [[0]*n for _ in range(1<<n)]
        for v in range(n): D[1<<v][v] = 1
        for S in range(1,1<<n):
            for v in range(n):
                for u in range(n):
                    if not (S>>u)&1 and A[v][u]:
                        D[S|1<<u][u] += D[S][v]
        histogram[sum(D[-1])] += 1
```
Reachability is ordinary closure by out-neighbors. Total strong labelled n6 count 22320. No new census of n8 needed.

Further, every odd value below 75 other than 7 and 21 is attained already by a strong tournament on at most eight sites (except H=1, a singleton). Here are explicit masks in the same convention, each independently replayable by the same path recurrence; witnesses suffice, no completeness assumption about isomorphism census is necessary:
```json
{
  "3": [
    3,
    2
  ],
  "5": [
    4,
    4
  ],
  "9": [
    5,
    8
  ],
  "11": [
    5,
    12
  ],
  "13": [
    5,
    41
  ],
  "15": [
    5,
    40
  ],
  "17": [
    6,
    16
  ],
  "19": [
    6,
    20
  ],
  "23": [
    6,
    24
  ],
  "25": [
    6,
    89
  ],
  "27": [
    6,
    80
  ],
  "29": [
    6,
    153
  ],
  "31": [
    6,
    146
  ],
  "33": [
    6,
    88
  ],
  "35": [
    7,
    198658
  ],
  "37": [
    6,
    144
  ],
  "39": [
    7,
    790536
  ],
  "41": [
    6,
    280
  ],
  "43": [
    6,
    344
  ],
  "45": [
    6,
    408
  ],
  "47": [
    7,
    786696
  ],
  "49": [
    7,
    525057
  ],
  "51": [
    7,
    28738
  ],
  "53": [
    7,
    622724
  ],
  "55": [
    7,
    821569
  ],
  "57": [
    7,
    155650
  ],
  "59": [
    7,
    16400
  ],
  "61": [
    7,
    624770
  ],
  "63": [
    8,
    3145732
  ],
  "65": [
    7,
    132609
  ],
  "67": [
    7,
    1061441
  ],
  "69": [
    7,
    8224
  ],
  "71": [
    7,
    524808
  ],
  "73": [
    7,
    524560
  ]
}
```
The number 75 is not an assertion about further gaps. This gives all attainable odd values <75.

Archive lenses [lowness transversal break](https://github.com/eliottcassidy2000/math/commit/82959ad00c5fdaa0c75c8309f6b72e246142a50c), [near-equal beat collapse failure](https://github.com/eliottcassidy2000/math/commit/bbea064b8e582783723e995b27c6069c4f964142), [Paley flip-rank exception](https://github.com/eliottcassidy2000/math/commit/72c64e94c63d14709dd02d5ff780f88e83747841). Peer [sparse frontier compiler](https://github.com/eliottcassidy2000/each-problem/commit/d3b1d37831f1c1a6935c2198503ac74d4fee832a) retains named head/tail connectivity; our proof identifies precisely the canonical decomposition before counting. No unbounded Chan–Pak coverage claim.
