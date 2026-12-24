# S1 re-opened: affine triple deletion deck and the missing elliptic register

Source: [kind-pasteur 2026-03-05 S1](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6), LEM-001 pair deletion, LEM-002 score sequence, MISTAKE-006 ratio-coincidence. This historical commit also contains the following S2 correction to the conjectural H(T11). This pass counts only S1. We do not use the disproved formula.

## Exact triple-deletion reduction

Let p>=7 be prime, p=3 mod4, A the Paley tournament, D a deleted unordered triple. Any affine map over F_p is either a tournament automorphism or an anti-automorphism, according to its multiplier character. Both preserve directed cycle counts (reverse the order in the latter case). There is only ONE orbit of unordered pairs even under square multipliers: a nonresidue displacement becomes a residue upon reversing its endpoints. Thus LEM-001's two Hamilton counts agree without any enumeration.

For triples, normalize two vertices to 0 and 1. The six possible ordered choices give the anharmonic orbit of x in F_p minus {0,1}:
x, 1-x, 1/x, 1/(1-x), x/(x-1), (x-1)/x.
An orbit of size s represents exactly p(p-1)s/6 unordered triples (count the six orderings, with p(p-1) choices of ordered first two positions). Burnside gives (p+1+4*[p=1 mod3])/6 orbits: three involutions have one fixed point each and the two 3-cycles have two fixed points each precisely when x²-x+1 splits. Hence c_(p-3) is the sum of the orbit weights times the Hamilton cycle counts of their complements. This needs only O(p) representative charts, not binom(p,3).

## Score histogram equals a marked elliptic trace, not a Hamilton count

Write N=p-3, C=sum_v chi((v-a)(v-b)(v-c)), and Q=0 if D is a directed triangle, -4 otherwise. For v outside D, count k arcs v->D. If n_k is the number with this count, then
(n0,n1,n2,n3) = ((N+Q+C), (3N-Q-3C), (3N-Q+3C), (N+Q-C))/8.
The remaining outdegrees are (p-1)/2-k. Proof: the three signs chi(a-v),chi(b-v),chi(c-v) sum to zero over all remaining vertices because regularity fixes the cut size. The sum of their three pair products is -3 minus the sum of the products at the third deleted vertex: that latter sum is -3 for a directed triangle, +1 for a transitive triple. This uses sum_v chi((v-a)(v-b))=-1 for distinct a,b (count solutions to y²=(v-a)(v-b) by hyperbola factorization). The triple sign product sum is -C since chi(-1)=-1. Expanding the eight sign indicators and collecting by k proves the formula. Also -C is exactly the Frobenius trace of y²=(x-a)(x-b)(x-c), by elementary point counting including infinity. Under a nonsquare affine map the trace reverses and the histogram reflects. This is a genuine elliptic local dictionary; no BSD rank implication.

## Exact failure of the entire score histogram, even with the elliptic trace

At p=19 the triple deletions {0,1,3} and {0,1,4} are transitive, have trace +4, and have identical ordered score histograms n0..n3=(1,8,5,2). Yet their directed Hamilton cycle counts differ: 48,585,008 versus 48,605,882, difference 20,874. Thus even the full score deck plus the elliptic trace and internal triple type cannot replace the affine marked class. This complements [Weil's typed projective reciprocity](https://github.com/eliottcassidy2000/each-problem/commit/77c3e93e2687afe8e7496fe21a92091809cf5451) and the current [five-site overlap statistic](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1): a compressed statistic need not retain named incidences.

## Reproducible finite checks

All 116,461 direct histogram comparisons (every unordered triple for p=7,11,19,23,31,43,47,59,67 plus each orbit representative), exact affine orbit weights, and rooted subset DP at p=7,11,19. Recurrence: fix smallest surviving vertex u; dp[{j},j]=1[u->j], dp[S,j]=sum_{i∈S-j}dp[S-j,i]1[i->j]; sum dp[all,j]1[j->u]. Fixed root removes cyclic rotation; no reflection division. Integer arithmetic exact here (all possible permutations <=15!, less than 2^53). Output:
```json
[
  {
    "p": 7,
    "reps": [
      {
        "x": 2,
        "orbit": [
          2,
          4,
          6
        ],
        "weight": 21,
        "cyc": false,
        "trace": 0,
        "hist": [
          0,
          2,
          2,
          0
        ],
        "h": 1
      },
      {
        "x": 3,
        "orbit": [
          3,
          5
        ],
        "weight": 14,
        "cyc": true,
        "trace": 4,
        "hist": [
          0,
          3,
          0,
          1
        ],
        "h": 0
      }
    ],
    "cycleCount": 21
  },
  {
    "p": 11,
    "reps": [
      {
        "x": 2,
        "orbit": [
          2,
          6,
          10
        ],
        "weight": 55,
        "cyc": true,
        "trace": 0,
        "hist": [
          1,
          3,
          3,
          1
        ],
        "h": 41
      },
      {
        "x": 3,
        "orbit": [
          3,
          4,
          5,
          7,
          8,
          9
        ],
        "weight": 110,
        "cyc": false,
        "trace": -4,
        "hist": [
          1,
          2,
          5,
          0
        ],
        "h": 47
      }
    ],
    "cycleCount": 7425
  },
  {
    "p": 19,
    "reps": [
      {
        "x": 2,
        "orbit": [
          2,
          10,
          18
        ],
        "weight": 171,
        "cyc": true,
        "trace": 0,
        "hist": [
          2,
          6,
          6,
          2
        ],
        "h": 47264840
      },
      {
        "x": 3,
        "orbit": [
          3,
          7,
          9,
          11,
          13,
          17
        ],
        "weight": 342,
        "cyc": false,
        "trace": 4,
        "hist": [
          1,
          8,
          5,
          2
        ],
        "h": 48585008
      },
      {
        "x": 4,
        "orbit": [
          4,
          5,
          6,
          14,
          15,
          16
        ],
        "weight": 342,
        "cyc": false,
        "trace": 4,
        "hist": [
          1,
          8,
          5,
          2
        ],
        "h": 48605882
      },
      {
        "x": 8,
        "orbit": [
          8,
          12
        ],
        "weight": 114,
        "cyc": true,
        "trace": -8,
        "hist": [
          3,
          3,
          9,
          1
        ],
        "h": 47252637
      }
    ],
    "cycleCount": 46708372638
  }
]
```
Orbit counts at all tested primes: [[7,2],[11,2],[19,4],[23,4],[31,6],[43,8],[47,8],[59,10],[67,12]].

The archived random nine-vertex Hamilton-cycle expectation also needs the denominator 2^9, not 2^8: 8!/512=78.75. The regular nine-vertex triangle count is 30, not 28. Neither correction changes the exact two-deletion 28 count at Paley11. No extrapolation from cycle-density ratios.
