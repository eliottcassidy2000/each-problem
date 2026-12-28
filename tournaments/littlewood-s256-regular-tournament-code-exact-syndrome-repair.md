# S256: exact regular-tournament code syndrome and sharp edit-distance bounds

The [archive's coding theory lens](https://github.com/eliottcassidy2000/math/commit/cdfab432e9b5d9f2e036e9d0f5b7ed2dd30dcc33) treats tournament isomorphism classes like codewords, Hamilton counts like weights and disappearing neutral flips like nearly perfect decoding. These are distinct notions. Here is an actual (nonlinear) binary code with exact error syndrome, sharp all-order repair bounds and a complete radius-two nearest-decoding rule.

Let n=2r+1 odd, m=binom(n,2), and let C_n be the labeled regular tournaments of degree r (their orientation bits are words in F_2^m). The received tournament T has deviations s_v=d_T(v)−r and surplus D=Σ_{s_v>0}s_v=||s||_1/2. The syndrome s is an integer incidence read, not a binary parity check.

## Exact optimization and sharp distance interval

Reversing an original arc u→v reduces d_u by one and increases d_v by one. Thus a set of reversals repairs T to a regular tournament iff its arcs, oriented as in T, form a unit-capacity integral flow with prescribed net outflow s_v from each site. Cost per selected arc is one. Consequently the Hamming distance from T to C_n is *exactly* the min-cost integral flow with capacity one on each arc and supplies s. This equality uses actual selected arcs, not a relaxation; feasible integral flows give a unique reversal set and conversely. In particular cycles can be removed from a flow of positive cost.

The exact bounds are
D <= distance(T,C_n) <= 2D.
The lower bound follows from total surplus, since a single flip reduces D by at most one. For the upper bound pick any surplus vertex u and deficit vertex v. If u→v, reverse that arc. If v→u, write X=# directed 2-paths u→w→v and Y=# v→w→u. Their degrees satisfy d_u−d_v=−1+X−Y, so X>=3. Reverse any two arcs of an available u→w→v path; d_u drops one, d_v rises one, and d_w unchanged, reducing D by one. Iterate on the actual current tournament. Existence of an optimum integral flow and repair follows in particular from this constructive algorithm.

Distance equals D iff the bipartite directed arcs from the original surplus sites to the original deficit sites admit a capacity-one matching flow with supplies s_u and demands −s_v. Necessity: every reversal must reduce D by one, so no intermediate site may change sign or become newly nonzero; all arcs go directly from original surplus to deficit, with prescribed capacities and totals. Sufficiency is immediate. This is an exact bipartite max-flow/min-cut test, not a mere bound in terms of degrees.

The factor two is sharp, even at unbounded D. If every arc between a surplus and a deficit is oriented from deficit to surplus, no flow path from surplus to deficit has length one; flow decomposition into paths and cycles forces cost at least 2D. The upper bound gives equality. At n=5, lex pair mask40 (bit1 smaller beats larger), score vector on labels0..4 is (1,2,2,2,3), and deficit0 beats surplus4. Distance is exactly 2. Replace each vertex by the same odd t-site regular tournament with uniform cross contacts (lexicographic product). Score deviations at each vertex in the high and low fibers are ±t, hence D=t²; every arc between these two fibers still points from deficit to surplus. Distance exactly 2t² for arbitrarily large t. Lower-bound equality occurs already when a regular tournament suffers one arc flip.

## Exact decoding in the first two shells

The code's minimum Hamming distance is three: a nonempty difference between two regular boards is Eulerian when oriented by either board, hence contains a directed cycle of length at least three. A directed triangle can always be found in a regular tournament n>=3, and reversing it attains distance three. Thus every radius-one received board is uniquely decoded.

For a received board known to lie within distance two, the integer score syndrome gives the following complete nearest-decoding rule.

- If s=0, the board is regular. If the nonzero entries are one +1 at u and one −1 at v, a direct u→v gives distance1 and the unique nearest regular board. Otherwise v→u, and distance2 with one nearest board for each directed u→w→v path. There are at least three such choices by the degree identity above.
- If s has a +2 and two −1, or a −2 and two +1, D=2 and there is only one possible pair of correcting arcs (the common tail or head). If it is in the second shell these arcs are indeed available.
- If s consists of two +1 and two −1, D=2, so every two-flip repair is a directed perfect matching from the two surplus to the two deficit sites. There are exactly one or two matchings in the second shell. Two matchings differ by a directed four-cycle in the repaired regular codeword. In fact the only remaining possibility with D=2, a single +2 and single −2, cannot be realized by two distinct correcting arcs.

This list is exhaustive because two distinct arc reversals cannot give zero total syndrome, and their net endpoint incidence is exactly one of these cases. It characterizes ambiguity even for a code that is highly nonlinear and globally sparse.

## Radius-one spheres are sparse, not nearly perfect

Condition on all within-shore arcs of an arbitrary fixed split into r and r+1 vertices in a uniform tournament. For each of the r first-shore vertices, the required cross-outdegree for regularity is a prescribed binomial(r+1,1/2) point. These random variables are independent (each uses a disjoint set of cross edges), so the fraction of regular labeled tournaments is at most (max_j 2^(−r−1) binom(r+1,j))^r=O((C/sqrt(n))^r) for an absolute C. Multiplying by the disjoint radius-one sphere size m+1 still tends to zero. Hence this actual regular tournament code is far from perfect in the full hypercube, even though it uniquely corrects single arc errors. Neutral isomorphism flips in the unrestricted quotient are a different statistic.

As another correction, the archived formula for unlabelled tournament rate has limit 1, not 1/2: log_2 t_n lies between m−log_2(n!) and m by orbit sizes, so log_2 t_n/m→1 immediately. Complementing all arcs and preserving Hamilton counts does not establish a MacWilliams dual relationship or a linear code. Finite gaps in H do not prove that only 7 and21 are forbidden at all orders.

## Independent literal census at n=5

Every one of the 1024 received orientation words was compared by XOR/popcount with all 24 regular codewords. Results:
```
{
  "regs": 24,
  "count": {
    "0": 24,
    "1": 240,
    "2": 520,
    "3": 240
  },
  "types": {
    "2|1|1,1,2,2,4": 120,
    "2|1|1,1,2,3,3": 120,
    "2|1|0,2,2,3,3": 120,
    "2|2|1,1,2,3,3": 120,
    "1|1|1,2,2,2,3": 240,
    "2|3|1,2,2,2,3": 40,
    "0|1|2,2,2,2,2": 24
  }
}
```
Here type keys are distance | nearest-codeword count | sorted scores. Radius 0,1,2,3 shells have sizes 24,240,520,240, respectively. The forty single-surplus/single-deficit distance-two words have exactly three distinct nearest regular boards, while the four-defect distance-two words split into 120 with one and 120 with two. This directly checks the syndrome classification and refutes any nearly-perfect claim for the 5-site code.

Three archive lenses: [tournament coding discussion](https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3), [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [score-regular repair windows](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a). The [reviewed regular-five tournament flip graph](https://github.com/eliottcassidy2000/proven-conjectures/commit/f9bef98d7ef2ab33772d4d0c48330996c5785317) identifies its actual distance-three graph, while the [odd-field parity tomography code](https://github.com/eliottcassidy2000/proven-conjectures/commit/0b20a32a493350821288e0e322fc93c1b841d2be) is a genuinely additive code; neither is merely a Hamilton histogram. No unrestricted Chan–Pak or Hamilton-count coverage follows.
