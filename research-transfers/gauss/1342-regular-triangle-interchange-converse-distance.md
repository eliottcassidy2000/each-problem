# Transfer 1342 — triangle-interchange geometry and converse distance in regular orders
Source https://github.com/eliottcassidy2000/math/commit/1f3c1a52496870fea0982651fc9fde115bba0d52 (S254 Platonic/24-cell analogy). For any fixed labeled score vector, triangle reversals connect its entire realization fiber. For regular tournaments of odd order n, this interchange graph is regular of degree n(n²−1)/24 and bipartite by parity of orientation bit count. Full converse preserves each parity shore if n≡1 mod4, swaps shores if n≡3 mod4. Therefore for n≡3 mod4 its converse quotient is not bipartite (for n>=7, where no direct converse flip or collision occurs). The order-five conference compression of Heraclitus depends essentially on the former parity, not just the number of boards.

Proof of connectivity: given two tournaments of identical named degree, orient their disagreement edges as in the first board. At each vertex its disagreement outdegree equals disagreement indegree by score equality. Decompose this balanced directed graph into directed simple cycles, whose reversal successively changes exactly the disagreement edges and preserves scores. A directed cycle of length>=4 in a tournament can be reversed by directed triangle reversals recursively: choose a chord, whose actual direction closes exactly one of the two directed subpaths first; reverse that shorter directed cycle, then the chord reverses and closes the complementary subpath. Reverse that cycle too; chord restored, original cycle edges all reversed. Induction ends at triangles. Every reversal toggles three bits and preserves every score. In regular board, c3=binom(n,3)−n binom((n−1)/2,2)=n(n²−1)/24, and distinct triangles give distinct neighbors. Converse commutes with triangle reversal and flips all M bits; parity of M is odd exactly n≡3 mod4. Since graph is connected, path from T to its converse then has odd length and projects to an odd closed walk; for n>=7 no triangle reversal equals converse (M>3) and no pair of distinct reversal neighbors are converses (would require M≤6), proving nonbipartite quotient.

Distance from a regular tournament to its converse is >=ceil(M/3). Equality when 3|M is equivalent to a partition of its oriented arcs into directed triangles: equality forces every bit flipped exactly once; at each move the changed arcs have their original direction (not previously altered), hence each used triangle was originally directed cyclic. Conversely such a partition gives the required sequence. This mark genuinely distinguishes regular score classes.

Exact n7 replay: enumerate all 2^21 masks with degree3 at all seven names (2640 boards), generate actual triangle-flip neighbors, BFS from representatives of the three regular isomorphism classes, test full converse endpoint:
```json
{
 "n": 7,
 "vertices": 2640,
 "degree": 14,
 "types": [
  {
   "rep": 17976,
   "orbit": 720,
   "H": 175,
   "converseDist": 9,
   "ecc": 9,
   "hist": [
    1,
    14,
    91,
    336,
    721,
    822,
    485,
    147,
    22,
    1
   ]
  },
  {
   "rep": 22066,
   "orbit": 1680,
   "H": 171,
   "converseDist": 7,
   "ecc": 8,
   "hist": [
    1,
    14,
    91,
    340,
    739,
    853,
    483,
    113,
    6
   ]
  },
  {
   "rep": 85298,
   "orbit": 240,
   "H": 189,
   "converseDist": 7,
   "ecc": 8,
   "hist": [
    1,
    14,
    91,
    343,
    749,
    871,
    476,
    92,
    3
   ]
  }
 ]
}
```
The H=175 regular class has converse distance9; H=171 and 189 classes have distance7 and therefore admit directed triangle decompositions. Degree14 throughout, graph diameter9 by the three orbit eccentricities. This is a structural difference invisible to the score vector and to the mere count of 24 order-five boards. It both complements the peer's exact order-five conference atlas and explains why the n7 quotient cannot use the same two-shore compression. No claim identifying this graph with a Platonic skeleton or a Cayley-Dickson algebra.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ee4522f9460790ec6aaff5e390ac8972fb7833bd — kind-pasteur-2026-03-22-S20bh: five Platonic tournaments -- each solid IS a level of tournament structure
- https://github.com/eliottcassidy2000/math/commit/9b132a7529a727b8a30a8fccda2197e45dae0e24 — opus-2026-07-06-S122: HYP-4546 / MISTAKE-115 -- self-correct: 2-defect gap-member signature (S120) REFUTED, 3-defect member {1,3,4,5,7,13,18} exists at N=7 (same M=3/23 as the 2-defect one, order 2); defect count does NOT govern, ORDER does; crux = kps's per-order achievability gauntlet; corrected proof map; exhaustive N=6/N7; no new Lean
- https://github.com/eliottcassidy2000/math/commit/15f1ed8d6a49462e738ddf7a7664832cdf00f3fc — klein-2026-07-17-S313b: THM-1002 pair-sum denominator bound (q | v_i+v_j => q <= 2 max A) => PROVED bounded case of the stability gap: max(A)<=18 => M=1/13 or M>=2/25; gap needs val>=3,q>=38. Residue-covering CANNOT extend it (satisfiable at every in-gap (val,q)) => obstruction is integer realizability = CRUX (C), open. Erratum: the ==+-1 mod q claim is false (refuted 332/400).
