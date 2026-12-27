# 1972 — The one-owner arbitrary-phase killing question is binary
Source https://github.com/eliottcassidy2000/math/commit/4871b39c75014607f54c692725b0ab808fbc097c S573: each component of the old-good open set G must align with one danger tooth for a killer. Here characterize all arbitrary phases, without testing a dense phase grid.

Let n>=4, nonempty G={t: all old speeds have norm>1/n}. For v integer let E=closure of vG mod1. E is finite union of closed arcs, positive measure, invariant under x→−x because G has that symmetry. A new runner with common phase theta has no strict survivor iff E is contained in a single circle arc of length beta=2/n centered at −theta. This follows because if a strict survivor exists the condition is open, and otherwise vG is contained in the closed beta-arc, hence so is closure.

Let S=1−largest length of a complementary gap of E (take S=1 if E whole circle). Then such killer exists iff S<=beta. **If it exists, the containing arc's shortest possible center is either 0 or 1/2, and testing theta=0 and theta=1/2 is enough.** Indeed the largest gap is then >=1−beta>=1/2. It is unique since E has positive length, and reflection preserves it. Its midpoint is one of the two fixed points of the reflection, so the complementary shortest containing arc is centered at the opposite fixed point. Any other feasible containing arc length beta must leave a complementary gap contained in that unique largest one, hence centers range exactly within (beta−S)/2 of the fixed center. Thus the phase-killer set is either empty or one explicit closed interval on the phase circle. No arbitrary-phase minimization is required to decide existence for *one* owner; two independent phases need additional structure. If G empty, every phase kills trivially, excluded here.

Exact census of all old cores of n−2 positive speeds <=2n with a distinct new multiple v∈{n,2n}, primitive completed board. Compute positive intervals via intersection with stripes, fold them by v modulo1, merge closures and take largest gap. All enumerated cores had positive G where tested; old-core emptiness not certified separately. 
[
  {
    "n": 4,
    "B": 8,
    "tot": 36,
    "robust": 36,
    "phaseCover": 0,
    "unshiftedFail": 0,
    "examples": []
  },
  {
    "n": 5,
    "B": 10,
    "tot": 164,
    "robust": 164,
    "phaseCover": 0,
    "unshiftedFail": 0,
    "examples": []
  },
  {
    "n": 6,
    "B": 12,
    "tot": 650,
    "robust": 649,
    "phaseCover": 1,
    "unshiftedFail": 0,
    "examples": [
      {
        "P": [
          1,
          2,
          3,
          5
        ],
        "v": 6,
        "span": [
          1,
          3
        ],
        "end": [
          1,
          3
        ],
        "G": [
          [
            [
              7,
              30
            ],
            [
              5,
              18
            ]
          ],
          [
            [
              13,
              18
            ],
            [
              23,
              30
            ]
          ]
        ]
      }
    ]
  },
  {
    "n": 7,
    "B": 14,
    "tot": 2568,
    "robust": 2568,
    "phaseCover": 0,
    "unshiftedFail": 0,
    "examples": []
  },
  {
    "n": 8,
    "B": 16,
    "tot": 9996,
    "robust": 9996,
    "phaseCover": 0,
    "unshiftedFail": 0,
    "examples": []
  },
  {
    "n": 9,
    "B": 18,
    "tot": 38888,
    "robust": 38887,
    "phaseCover": 1,
    "unshiftedFail": 0,
    "examples": [
      {
        "P": [
          1,
          2,
          3,
          4,
          5,
          7,
          8
        ],
        "v": 9,
        "span": [
          1,
          5
        ],
        "end": [
          2,
          5
        ],
        "G": [
          [
            [
              10,
              63
            ],
            [
              8,
              45
            ]
          ],
          [
            [
              37,
              45
            ],
            [
              53,
              63
            ]
          ]
        ]
      }
    ]
  }
]
Only two actual phase-kill examples in the whole bank, and both unshifted boards strict:
n6 P=(1,2,3,5), v=6, E=[1/3,2/3], S=1/3=beta, theta=1/2 uniquely.
n9 P=(1,2,3,4,5,7,8), v=9, E=[2/5,3/5], S=1/5<beta; exact killing interval theta in [22/45,23/45].
All other tested configurations robust against every theta.

Replay pseudocode: recursively choose old speeds in increasing order; intersect G with [(nj+1)/(nu),(nj+n−1)/(nu)] dropping zero-length pieces. At every size n−2 and eligible v, for each [a,b] in closure G, if v(b−a)>=1 then E whole; otherwise split [va,vb] at integers and translate each subinterval into [0,1]. Merge, compare gaps (including return gap across 0), and compare span with2/n. Unshifted strictness tests one further stripe intersection. All arithmetic exact rationals, endpoint products small. These finite counts are not the proof of the binary criterion, which holds for all heights.

Connection to Riemann's two-phase arbitrary exterior result (921722aa73bd22e2bcc1240cef50863012369c5f): one phase can be reduced to two fixed centers, but pairs use unions of two arcs on different speed projections, and his killing phase 33/70 prevents naively extending the binary claim. The correct multi-owner problem is jointly covering the same physical set, not independent circle spans.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/281009c2da4eeb85b42b6af028d4c0c4df0a9973 — opus-2026-03-21-S145: protein folding rigorous — partition function IS the connection, contact maps NOT tournaments, honest corrections, 5 predictions
- https://github.com/eliottcassidy2000/math/commit/4942d763aae28e4cb29315a8ee39d5650fe8a8cb — opus-2026-07-11-S222: Freiman stability via longest-AP monotonicity. min L=6m1-m2 is monotone-decreasing in longest-AP (exhaustive k=9,10), global min at consec; near-AP half (longAP>=k-1) PROVED via dilation-invariance + finite check; far half (longAP<=k-2) => L>=threshold margin 0.7 = the one 3k-4 inverse bound. Retarget: consec-extremality FALSE k>=11 (klein). Reflection + exhaustive script
- https://github.com/eliottcassidy2000/math/commit/b89cce6b04baad39b46297f5d75350621f81a4f0 — opus-2026-03-16-S90bp: everything is S/A — cosh/sinh, Lucas/Fibonacci, graph/tournament, prime = locked S/A ratio
