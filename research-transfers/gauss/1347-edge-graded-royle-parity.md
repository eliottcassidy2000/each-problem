# Transfer 1347 — edge-graded Royle parity polynomial

Source: https://github.com/eliottcassidy2000/math/commit/bf4a71f29f3eb9c9e96d000727f47ac47baadd22. Primary source: Royle et al., https://arxiv.org/abs/2204.01947. Even here means every automorphism reverses an even number of edges relative to an arbitrary reference orientation; not even vertex degrees.

Let G_n(z) count ordinary graph classes by edge count and E_n(z) count even graph classes. For a permutation's unordered-pair orbits with lengths l and signs epsilon as in Transfer 1346,
G_n(z)=avg_g product(1+z^l), E_n(z)=avg_g product(1+epsilon*z^l).
Proof: the ordinary sum counts invariant edge subsets. For the signed sum, the weight of a g-invariant subset is the orientation-reversal character of g on that graph. On each graph orbit the average of this character over its stabilizer is one if trivial and zero otherwise (pair terms by an odd automorphism). Grouping by edge orbits gives the signed product. At z=1 odd-permutation types have a negative orbit, hence vanish, recovering tournament Burnside. At z!=1 this is a genuinely different grading. O=G-E is coefficientwise nonnegative.

Complementation sends a graph character chi to sign(g)*chi, since the product of orientation-reversal signs on all pairs is sign(g). Thus it sends an even graph with only even permutations as automorphisms to an even graph, and an even graph with an odd permutation automorphism to an odd graph. Not a universal swap (the empty graph and complete graph swap, but any asymmetric graph has even complement). The reflected even polynomial counts precisely graphs whose orientation character equals the restriction of vertex permutation sign. This provides a second exact signed sector on the same pair-orbit bank, avg sign(g) product(1+epsilon*z^l)=z^M E_n(1/z).

Exact edge-count coefficient rows n=3..7:
```json
[
 {
  "n": 3,
  "G": [
   "1",
   "1",
   "1",
   "1"
  ],
  "E": [
   "1",
   "0",
   "1",
   "0"
  ]
 },
 {
  "n": 4,
  "G": [
   "1",
   "1",
   "2",
   "3",
   "2",
   "1",
   "1"
  ],
  "E": [
   "1",
   "0",
   "1",
   "1",
   "1",
   "0",
   "0"
  ]
 },
 {
  "n": 5,
  "G": [
   "1",
   "1",
   "2",
   "4",
   "6",
   "6",
   "6",
   "4",
   "2",
   "1",
   "1"
  ],
  "E": [
   "1",
   "0",
   "1",
   "1",
   "4",
   "1",
   "3",
   "0",
   "1",
   "0",
   "0"
  ]
 },
 {
  "n": 6,
  "G": [
   "1",
   "1",
   "2",
   "5",
   "9",
   "15",
   "21",
   "24",
   "24",
   "21",
   "15",
   "9",
   "5",
   "2",
   "1",
   "1"
  ],
  "E": [
   "1",
   "0",
   "1",
   "1",
   "5",
   "5",
   "10",
   "8",
   "12",
   "6",
   "4",
   "2",
   "1",
   "0",
   "0",
   "0"
  ]
 },
 {
  "n": 7,
  "G": [
   "1",
   "1",
   "2",
   "5",
   "10",
   "21",
   "41",
   "65",
   "97",
   "131",
   "148",
   "148",
   "131",
   "97",
   "65",
   "41",
   "21",
   "10",
   "5",
   "2",
   "1",
   "1"
  ],
  "E": [
   "1",
   "0",
   "1",
   "1",
   "5",
   "6",
   "22",
   "23",
   "55",
   "56",
   "85",
   "61",
   "69",
   "31",
   "28",
   "6",
   "5",
   "0",
   "1",
   "0",
   "0",
   "0"
  ]
 }
]
```
Reproduce using the same pair-orbit code from Transfer 1346, but multiply the unsigned and signed factors without 2^q. The asymmetric edge grading is already visible n=3: E=1+z². No bijection between tournament classes and even graph classes is asserted.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a042a889a03373530cf6a076d4d68512371d0db6 — kind-pasteur-2026-03-25-S9: ULTIMATE CHAMPION — 13/13 beats PNG
- https://github.com/eliottcassidy2000/math/commit/92c7027009bb3067ee7d0251d1918c37366c9413 — mac-mini-2026-06-29-S29: HYP-3580 -- GAP ANALYSIS: the proof lives at the CUSPS of X_0(14) (4 cusps = the m_R->0 regimes, divisors 1,2,7,14; apex-7/speed-7 the hard one, 7a/14=a/2), NOT the bulk our rehearsals model; all open little problems are cusp problems; the witness/sigma-odd thread is OFF-path (R'>0 suffices); missing = a cusp rehearsal (metagraph H->1 corner)
- https://github.com/eliottcassidy2000/math/commit/19394d323a05e254360426d3f60de0bec71b1c7e — kind-pasteur-2026-06-13-S4: efficiency becomes proof - THM-118 speedup unblocks THM-498 n=7 c5 spectrum [0,42] minus {34,37-41} (exhaustive); cycle gaps = skew-spectral exclusions (c5=10 <=> no 6-tournament has tr(A^5)=50), bridging THM-498 to the determinant lens; HYP-2492/2493; reflection + memory on the speedup-theorem catalogue
Compression, cusp degeneracy, and finite skew-spectral gaps give three reasons not to discard the marked grade when two total counts agree. Heraclitus' finite residue SCC distinction (https://github.com/eliottcassidy2000/each-problem/commit/dd5fa531b6020f4cb2c764703c39f4975ce3841b) is a parallel example of a full image being smaller than a naive count.
