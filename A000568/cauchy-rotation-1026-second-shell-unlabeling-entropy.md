# Transfer 1026: the second rare-symmetry shell of tournament unlabeling

Historical source: [KPS S20ab](https://github.com/eliottcassidy2000/math/commit/03fbaf0f2941bc68c317ae52fbc12b12641c7a0d). The archival script itself eventually corrects the suggestion that labels occupy almost all bits: log(n!)/binom(n,2) tends to zero. The class count is not a Shannon entropy under the labeled-uniform law. [Euclid's leading entropy shell](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/euclid-crypto033-tournament-orbit-entropy-module-census.md) already identifies rare cyclic triple modules; the new contribution here is the next two scales, including rotations of two non-modular triples.

## Theorem

Let T be a uniform labeled n-tournament, A its automorphism group, P its induced law on classes, U uniform on classes, and Z=n!A000568(n)/2^{binom(n,2)}. Write
- L = binom(n,3) 2^(-2n+4)
- M = 6 binom(n,5) 2^(-4n+12)
- V = 10 binom(n,6) 2^(-4n+12).

All error terms below are o(M) as n→∞.

The probabilities of the four named nontrivial symmetry types, ignoring the negligible event of support ≥7, are:
- C3 acting on one triple: L−2V+o(M).
- C3 acting diagonally on two triples, neither separately a module: 6V+o(M).
- C3×C3 acting independently on two triples: V+o(M).
- C5 moving five vertices: M+o(M).

Consequently Pr(A≠1)=L+5V+M+o(M), and E log₂|A|=(L+6V)log₂3+M log₂5+o(M). Also Z=1+2L+16V+4M+o(M).
The exact conditional label entropy is log₂(n!)−E log₂|A|. In contrast the uniform-class comparison has
D_KL(P||U) = (2/ln2−log₂3)L + (16/ln2−6log₂3)V + (4/ln2−log₂5)M − 2L²/ln2 + o(M),
TV(P,U) = 2L+16V+4M−6L²+o(M).

In particular the first correction beyond individual cyclic modules is predominantly diagonal C3, not independent C3². The two have different entropy cost despite the same support size.

## Proof

An automorphism permutation has only odd cycles: an even cycle swaps the opposite pair under its half power, impossible for a directed edge. The group's order is odd (otherwise Cauchy's theorem gives an involution). For a specified permutation of support s>0, every unordered pair involving a moved site has an orbit of odd length at least 3: no such pair is fixed individually or setwise. It therefore fixes at most 2^{−s(2n−s−1)/3} of all tournament boards. The sum over permutations with s≥7 is exponentially o(M) even after multiplication by any fixed polynomial in n: for 7≤s≤11 the exponent is at least 14n/3−O(1); for 12≤s≤n/2 use n^s 2^{−s(n/2−1/3)}; for s>n/2 the quadratic exponent dominates n^n. Call this bound E. It bounds both probability of a large-support automorphism and its expected count. Counts of small-support automorphisms are O(n^6), so their contributions on this exceptional event are also o(M); the log group size is bounded by log(n!).

On the complementary event, the number of moved sites in the union of group orbits is at most 9: average support is the sum of orbit sizes minus orbit count, and each nonsingleton odd orbit has size ≥3. A single orbit of size 7 or 9 is impossible, since a transitive action has a derangement (average fixed points 1 and identity fixes all). For a 5-orbit its induced odd transitive group in S5 is C5: the order divides 15 and the Sylow 5-subgroup must be normal, with its centralizer C5 and conjugation action in the order-four Aut(C5). Thus an orbit partition 3+5 has subdirect group C3×C5 and a support-eight element. For 3+3+3 the group is a subspace of F3³ projecting nontrivially on each coordinate. Three proper hyperplanes cannot cover it: each has at most one third of the group and all contain 0, so their union is strictly smaller. There is a support-nine element. This leaves only one orbit 3 or 5, or two 3-orbits. In the latter case the subdirect group is either the diagonal C3 or C3².

A given triple module with its cyclic orientation has probability 2^(-2n+4), by one 3-cycle inside and equal edges to each external site. The expected number of such triples is L. A specified 5-cycle has two internal edge orbits and one per external site; its fixed probability is 2^(-4n+12). There are 6 cyclic groups per named 5-set. On the good event each 5-type group is counted once, hence probability M+o(M).

There are 10 unordered partitions into triples of each named 6-set. For one partition, invariance under independent rotations demands that the two triangles are cyclic, the cross-block constant, and external arcs constant on each triple. Probability 2^(-4n+12). There are exactly two diagonal order-three subgroups projecting onto both triples. For either, the 3×3 cross-block instead has three independent bits, so the fixed probability is four times the independent case. Exactly one quarter of its fixed boards have a constant cross-block. Outside that quarter, the two diagonal events are disjoint: their generated group is independent. Thus each partition contributes V/number_of_partitions to the independent-type probability, six times that to diagonal-only. On good event the two orbits recover the partition uniquely; off good event charge the polynomially many named partitions and groups to E. Finally an independent group contributes two individually rotating modules, a diagonal-only group none, and a single-triple group one. Subtraction gives L−2V. This proves all four probabilities.

Burnside identifies Z with E|A|. Subtract one and sum contributions 2,2,8,4 from the four types, giving 2L+16V+4M; the exceptional event is controlled by E as above. For a class with automorphism size a, P/U=Z/a. For n large Z<3, so P>U precisely on trivial-A classes. Hence TV=(1−Pr(A≠1))(1−1/Z). Also D_KL=log₂ Z−E log₂ a. Expand both to second order retaining L² explicitly; products with V or M and L³ are o(M). No assumption of independent unlabeling steps is used.

## Exact controls

All nonidentity fixed-permutation incidences were enumerated for orders 3–7 by following its unordered edge orbits, discarding an inconsistent reversed orbit, assigning one bit to each orbit, and accumulating the support counts per labeled tournament. Results as (group size, count support3, count support5, count support6, count support≥7): number of boards:
[
  {
    "n": 3,
    "checks": 4,
    "hist": {
      "3,2,0,0,0": 2
    }
  },
  {
    "n": 4,
    "checks": 32,
    "hist": {
      "3,2,0,0,0": 16
    }
  },
  {
    "n": 5,
    "checks": 416,
    "hist": {
      "3,2,0,0,0": 160,
      "5,0,4,0,0": 24
    }
  },
  {
    "n": 6,
    "checks": 7552,
    "hist": {
      "3,2,0,0,0": 2400,
      "9,4,0,4,0": 80,
      "5,0,4,0,0": 288,
      "3,0,0,2,0": 480
    }
  },
  {
    "n": 7,
    "checks": 201088,
    "hist": {
      "3,2,0,0,0": 67200,
      "9,4,0,4,0": 2240,
      "5,0,4,0,0": 4032,
      "3,0,0,2,0": 11760,
      "21,0,0,14,6": 240,
      "7,0,0,0,6": 720
    }
  }
]

At n=6 specifically the four nontrivial class-type counts are 2400, 480, 80, 288 respectively. At n=7 the support-seven exceptional groups are genuinely present: 240 boards with group order 21 and 720 with order 7. The proof handles them in the exceptional estimate, not by asserting absence.

Atlas: sparse-exception charging was used to isolate the negligible high-support group event; [source](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md).

Three archive lenses (not evidence by shared numerals):
- [Sign-aware multishore entropy](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/euclid-sign-aware-twisted-trace-young-square-cutoff-multishore-entropy.md): diagonal versus independent group actions must be counted before taking the logarithm.
- [Nonbinary voltage intrinsic automorphisms](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/gauss-cycle-193-nonbinary-voltage-intrinsic-aut.md): the cross-block's three-bit phase is a literal voltage; constant phase is exactly the independent lift.
- [CRT entropy adaptive centers](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/grh_dirichlet_crt_entropy_adaptive_center_law_20261211.md): compare the actual probability laws, not the number of quotient labels.

Scope: new second-shell enumeration and entropy expansion, not a formula for all A000568 terms or a proof of Chan–Pak. Next: condition on fixed score or fixed H, where the rare symmetry event may no longer be negligible at the same scale.
