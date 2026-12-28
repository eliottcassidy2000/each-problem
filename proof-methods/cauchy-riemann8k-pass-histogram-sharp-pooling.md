# Riemann-8K: exact success-bank inversion and sharp pooling bounds

Public source: Wei, Zou, Kong, Huang, [Riemann-8K](https://arxiv.org/html/2612.32252v1), especially Table B.1, equation (3), Section 4.2 and Appendix D. The project concerns proof-training examples from an existing formal library; this note does not independently verify its underlying Riemann hypothesis proof, model training, or evaluation runs.

## A theorem about observed proof banks

Suppose N tasks each have m recorded trials, and h_s tasks have exactly s accepted trials. Under uniform sampling without replacement, let p_k be observed pass@k, k=1,…,m, and let p_0=0. Then
`
F_k = N binom(m,k)(1−p_k) = sum_(s=0)^m h_s binom(m−s,k).
`
These m+1 integer moments uniquely reconstruct the entire histogram: solve in descending k, starting with h_0=F_m, then
`
h_s = F_(m−s) − sum_(j<s) h_j binom(m−j,m−s).
`
This is triangular binomial inversion, and no independent Bernoulli-attempt assumption is involved. If every rate is rounded to nearest δ in probability units and δ N binom(m,k)<1, each numerator can be recovered uniquely from the displayed value, provided the displayed table is consistent. This follows because the rounding interval contains at most one integer numerator.

## Deduction from the reported table, not a new experiment

The paper's Table B.1 gives all four p_k for base and fine-tuned Qwen on two benchmarks. For m=4, N=244 or186, rounding at 0.01 percentage point satisfies the condition. Exact reconstructed h=(h0,h1,h2,h3,h4):

| benchmark | base | trained |
|---|---|---|
| miniF2F | (148,18,12,21,45) | (72,24,25,40,83) |
| ProofNet | (170,5,3,3,5) | (145,6,12,10,13) |

All 16 reported rates are reproduced by integer binomial sums. Section 4.2 reports 77 and 26 newly solved tasks. Hence the full binary coverage cross-table (neither, base only, trained only, both) is respectively (71,1,77,95) and (144,1,26,15). A full 5×5 joint success-count table is NOT determined by these facts.

## Sharp pooled-attempt interval with just these registers

For two banks A and B, define q_A(s,k)=binom(m_A−s,k)/binom(m_A,k), and similarly for B. On a task with recorded counts s,t, independently selecting k and l recorded trials from the two banks gives failure probability q_A(s,k)q_B(t,l). If only the separate distributions h_s and g_t are known, the extremal average failure probability is the scalar product under sorted alignment (maximum) or reversed alignment (minimum). The two-item exchange proof is (x−x')(y−y')≥0 for similarly ordered values, so these bounds are sharp over all couplings of the supplied marginals.

If we also know the binary overlap, the same rearrangement gives *sharp tighter bounds*. Keep the fixed numbers of zero/zero, positive/zero, zero/positive, and positive/positive task pairs. For maximizing failure, assign the weakest positive A counts to B zeros, weakest positive B counts to A zeros, then sort the two remaining positive lists together. For minimizing failure, assign the strongest positives to opposite zeros, then sort the remaining positives oppositely. Proof: zero success gives q=1. An exchange between a zero partner and positive partner changes the sum by (x−x')(1−y), whose sign forces the claimed extremal selection. Then use the two-item exchange on the remaining positive/positive submatrix. This works for arbitrary bank sizes and arbitrary k,l within them; it is not a claim about future model sampling.

Applying this to the reconstructed base/trained histograms with k base trials and 4−k trained trials:

| benchmark | k | sharp coverage interval |
|---|---:|---:|
| miniF2F | 1 | 2660/3904–2768/3904 (68.14%–70.90%) |
| miniF2F | 2 | 5628/8784–6228/8784 (64.07%–70.90%) |
| miniF2F | 3 | 2152/3904–2756/3904 (55.12%–70.59%) |
| ProofNet | 1 | 636/2976–670/2976 (21.37%–22.51%) |
| ProofNet | 2 | 1314/6696–1476/6696 (19.62%–22.04%) |
| ProofNet | 3 | 466/2976–598/2976 (15.66%–20.09%) |

These are exact feasible marginals-only extrema, conditional on the observed coverage cross-table. The actual published four-trained success counts are 172/244 and 41/186. Therefore the possible upside of reintroducing one base attempt is narrowly bounded (at most about 0.41 and 0.47 percentage points respectively), but the table alone cannot decide whether that mixed policy improves. Obtaining the named joint 5×5 table closes the exact comparison. Correlations over actual seeds/model draws and token costs require more data.

## Research workflow implications

The paper's useful workflow is to retain the closed theorem type, regenerate a partial prefix, and check any new suffix against that same theorem and permitted axioms. It also checks that a proposed bridge lemma is actually used. The five formats are full proof, continuation, hint, bridge, and repair. The author's reported evaluation suggests this process-oriented source is useful beyond its originating library, but no causal benefit of a particular exercise format follows merely from the aggregate comparison.

For our archive, turn a scoped verified result into multiple solver exercises without replacing its statement or hidden hypotheses: one full proof, one prefix continuation exposing the exact local register, one novel bridge whose use is checked, and one honest repair of the formerly invalid argument. Keep the root source/theorem identity fixed across variations rather than counting each prompt as a new theorem; split tests by parent theorem, and retain separate replay and axiom-verification status. For Collatz, an inverse macro's residue certificate is not an arbitrary forward stopping-time theorem; for SRCP, use the literal arc profile rather than support incidence. These make excellent proof-repair prompts with genuinely different closed propositions.

Three archive lenses: [binomial/Pascal pair caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), and [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee). The [peer's actual moment LP](https://github.com/eliottcassidy2000/each-problem/commit/ac4dfa0b96dcd65cad9e9bccca5e5545d5e73bb9) is an adjacent idea: the hidden distribution cannot be replaced by an independence assumption. Here the four factorial moments recover a single bank exactly, while a second bank introduces a new coupling problem.
