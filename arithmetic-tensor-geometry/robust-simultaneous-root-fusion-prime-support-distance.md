# Fault-tolerant simultaneous fusion charts: prime support distance and one-extra optimum

Extends [Shannon's root-fusion hypergraph law](https://github.com/eliottcassidy2000/each-problem/commit/1e93a95c908a9034719ebb6113805bafd858b1c3) and [Euler's robust pair chart bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798517517547699). Assume the separated G0x observation is trusted, each subsequent full partition fusion chart is a single report, and reports may be substituted or erased. Work at a fixed modulus m.

The tied differences after G0 are the group-constant lines t_i in Z/m with n_i t_i=0. A fusion chart is zero on a difference iff within each block B all t_i are equal and (|B|-1)t_B=0. Let A_p={i:p|n_i}, for primes p|m. Then the exact answer-code distance across a family of partition charts is
```
min over p|m, nonempty S subset A_p:
   number of charts P with a block B such that
     0<|B intersect S|<|B|
     OR (B subset S and |B| != 1 mod p).
```
Proof: a nonzero tied difference of order d can be multiplied by d/p for some prime p|d to get nonzero p-torsion and never increase its detection support. On that p-line vector, replace every nonzero coordinate by the same order-p scalar. Every previously invisible fusion chart remains invisible: it already had constant coordinate on each block and the relevant block sizes congruent one mod p. Thus some difference of exactly this indicator form minimizes the distance. Conversely every such nonempty S is a valid tied difference and the displayed block test is exact. This is stronger than counting individual active-group incidences for arbitrary partition charts.

## Optimal robust simultaneous bank in the odd all-even case
Let c>=3 be odd, all n_i even, and require a bank that works for every modulus (or any fixed even modulus). Set k=2t+e+1 required distance. No single partition is injective, because it has at least one odd-sized block B and the order-two indicator on B survives that chart. Therefore k charts cannot suffice (each would have to detect all differences). At least k+1 are needed.

For each nonempty odd subset B of the c groups, create a distinct chart containing B as its only odd block and pairing all the remaining groups. The paired blocks kill both their lines integrally; the only possible surviving difference is constant and supported on B, annihilated by gcd({n_i:i in B},|B|-1). Two distinct choices B,C have kernels with disjoint nonzero supports (even when their sets intersect partially), hence no nonzero difference survives both. Select any k+1 distinct B, possible for k<=2^(c-1)-1. Every nonzero difference then fails at most one report. The sharp robust simultaneous price is consequently **k+1 distinct charts** over this full range, including mixed-prime moduli, rather than the pair-only cost ceil(kc/2).

If repeated chart measurements are permitted, the sharp answer for arbitrary k is the least b satisfying b-ceil(b/2^(c-1))>=k: the order-two invisible supports of odd blocks give the pigeonhole lower bound, and rotate evenly through the above 2^(c-1) charts for equality. This latter statement allows repetitions expressly; no optimum for arbitrarily many distinct partition charts is asserted. It is a report-level error-correction result on common marked root coordinates, not an absolute shtuka construction.
