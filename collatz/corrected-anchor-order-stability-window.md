# Quantitative order stability of the corrected Collatz checkpoint potential

Use the [exact tail correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798316044667049) for a hypothetical divergent positive shortcut orbit x_i. Its correction H_i is nonnegative and decreasing. The corresponding original and corrected potentials are Φ_i=x_i^24·2^(5D_i) and Φ̃_i=Φ_i·2^(24H_i), where D_i is the marked integer descent register used in that proof. The conclusions below hold for checkpoint comparisons to which the cited cocycle applies and with D_j−D_i≤2(j−i). No assertion is made that globally future-minimal indices of the two potentials coincide.

Every corrected future-minimal checkpoint is also original future-minimal: if j>i, Φ_j/Φ_i=(Φ̃_j/Φ̃_i)·2^(24(H_i−H_j))≥1. A disagreement in rank can only have the corrected later point below the earlier one, and the original one above it.

Here is an explicit local converse. Put N=j−i≥1 and M=min_{i≤t≤j} x_t. In natural logarithms the corrected change is the exact form
`Λ=24 O ln3 + (5(D_j−D_i)−24N) ln2`,
where O counts odd shortcut steps. The original change is Λ+E, with
`0≤E=24Σ_{odd t∈[i,j)} ln(1+1/(3x_t))≤8N/M.`
If O=0, the assumed descent-register upper bound makes Λ≤−14N ln2 and in fact E=0. If O>0, Λ is nonzero, and when |Λ|<1 its second integer coefficient has absolute value O(N), even without a separate lower bound on D_j−D_i.

For an elementary cutoff, if |Λ|<1 with O>0, compare 3^(24O) with 2^(24N−5(D_j−D_i)). They are distinct positive integers, each at most e·3^(24N), so |Λ|≥e^−1·3^(-24N). Thus M>8e N 3^(24N) guarantees agreement of the two orders. For a stronger (not optimized) cutoff, apply the [Baker–Wüstholz lower bound for fixed logarithms](https://doi.org/10.1515/crll.1993.442.19) to ln 2 and ln 3: |Λ|≥c(1+N)^(-κ) for absolute effectively computable c,κ>0, absorbing the case |Λ|≥1. There is a constant c'>0 such that both potentials have the same strict order whenever N≤c' M^(1/(κ+1)). Every set of checkpoints of this diameter in a window with common lower height M thus has exactly the same local minimizer for either potential.

In particular, if an original future-minimal checkpoint is not corrected future-minimal, the offending corrected dip must lie beyond that window when M is taken to be the lowest height on the whole future tail. Under a divergent orbit this M→∞. This is a local transfer of marked order using only the actual segment reciprocal sum, not a claim about gaps between global minimizers or a Collatz exclusion.
