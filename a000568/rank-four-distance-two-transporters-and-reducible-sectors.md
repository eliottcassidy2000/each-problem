# Rank-four distance-two transporters: exact raw ledger and split sectors

Let T be a uniform labeled tournament, g a vertex permutation, and D(g,T) the number of physical arcs on which T and gT disagree. The exterior rank of g is its number of moved vertices minus its number of nonsingleton cycles. This is a raw marked-permutation ledger for the next-rank step in the [parallel carrier analysis](https://github.com/eliottcassidy2000/each-problem/commit/5e203751bdc06ce3e9606ca021558e2d9a27809a), not a quotient-edge coefficient.

## Exact table

Omit fixed points. Put `r` for pair-orbit rank (number of unordered pairs minus number of their g-orbits). Then:

| cycle type | permutations | r | 2^r Pr(D=2) |
| --- | --- | --- | --- |
| (5) | 24 binom(n,5) | 4n−12 | 10(n−3) |
| (3,3) | 40 binom(n,6) | 4n−14 | 3(2n−7) |
| (4,2) | 90 binom(n,6) | 4n−14 | 2 |
| (3,2,2) | 210 binom(n,7) | 4n−14 | 1 |
| (2,2,2,2) | 105 binom(n,8) | 4n−16 | 0 |

The table exhausts vertex rank four since the deficits of nonsingleton cycle lengths partition four. For an unordered-pair orbit of length l, the discrepancy pattern has even weight if the end-to-end orientation returns, odd weight if it reverses. Each admissible pattern has two orientation assignments to the orbit. The only orientation-reversing orbits are the antipodal pair orbit in each even vertex cycle, of length half that cycle. Between cycles of lengths a,b there are gcd(a,b) pair orbits each of length lcm(a,b), all orientation-preserving. Against a fixed vertex a moved a-cycle gives one positive orbit of length a. Multiply the resulting one-orbit binomial polynomials and take the coefficient of z^2. For (5) there are n−3 length-five orbits and for (3,3) exactly 2n−7 length-three orbits, ignoring all positive fixed pairs. For (4,2), the two negative lengths are 2 and 1, and for (3,2,2) they are both 1. Direct literal labeled checks of the distance-two counts: (5) gives 80 at n=5 and 240 at n=6; (3,3), (4,2) give 480 and 64 at n=6; (3,2,2) gives 128 at n=7.

## Three exact reductions before quotient counting

* (3,2,2) is **entirely an old transporter modulo stabilizers**. The only discrepancies are the two transposed internal pairs. On the three-cycle the tournament is cyclic; its orbit with each transposed pair is a single six-cycle, forcing uniform orientation across the two shores. Fixed exterior contacts to the triple are uniform as well. Thus the three-cycle on its own is an automorphism. Removing it gives the same pair of defects with a rank-two double transposition. This row must not be counted as a new nonloop carrier.
* (4,2) splits exactly half-and-half, conditioned on D=2. Across the two moved vertex cycles the two length-four orbits have independent fair choices of their constant incidence. When the choices agree, the cross bank is uniform and the four-cycle and the transposition separately transport exactly one flipped edge each; both flips are neutral. Only the opposite-incidence half is eligible to contribute a parallel nonloop pair. This is a necessary test, not an assertion that all such marks survive.
* In (3,3), if the defective orbit is not cross-cycle, the cross bank has three independent fair signs (one per relative phase). With probability 1/4 they are all equal. In that event the unaffected three-cycle is an actual automorphism; removing it leaves rank two with the same defect marks. Exactly `3(2n-10)/4` of the normalized distance-two mass in this row is eliminated by this particular test, since exactly three of the 2n−7 nontrivial orbits are cross-cycle. If the defect is cross-cycle, neither three-cycle separately is a true automorphism: invariance under one would repeat any discrepancy at least three times on the cross bank.

These filters do not address duplicate marks from joined rank-two and rank-three partitions, automorphism-weighted orbit conversion, or other loop coincidences. Thus they prepare rather than evaluate the coefficient of the parallel-edge count.

Archive parallels: [signed interval/corner permutations](https://github.com/eliottcassidy2000/math/commit/a5a2b06929842cd2419a0441f57652275693e372) transport the whole metric but not the named generators; [folded rank-four/rank-five moment overlap](https://github.com/eliottcassidy2000/math/commit/90272413e90e08a047d0dd99367f12c5e0be8830) sorts corrections by literal overlaps; [factorial graceful-tree fibers](https://github.com/eliottcassidy2000/math/commit/c4f10435c2a269b569ad0811b799795369a1b9dc) keep the frozen moves distinct from a signed-permutation metric.
