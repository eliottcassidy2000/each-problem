# S228: exact modular sparsity and conditional mixing of the strong gcd-one exponential fibers

Cauchy chronological rotation 90/5413. Source [S228 unsaturated module](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/unsaturated_module/PROOF.md) gives 2^t distinct strong counts in a single rooted sidecar, with gcd one. Here is an exact characterization of which prime-power tests this family can eventually pass, including a two-prime bottleneck despite gcd one.

Write the source's counts as D=D0(t)−sum epsilon_i w_i, with independent fair bits epsilon_0,...,epsilon_(t−1) and source-proved positive weights
```
w_i=(8400·512^i·19^(t−1−i)+1460·19^(t−1))/493, i<t−1,
w_last=(8400·512^(t−1)+474·19^(t−1))/493.
```
Distinctness implies fair bits sample the displayed scalar fiber uniformly, not just labeled words with repeated values.

## 1. Exact obstruction primes 5 and 19

The denominator493=17·29 is coprime to5 and19. For all interior weights v5(w_i)=1: the 8400 term is divisible by25, while the 1460 term has valuation exactly1. Also v19(w_i)=t−1−i, since the reduced numerator is a unit modulo19 for i≥1, and w_0=20·19^(t−1). The final weight is a unit at both 5 and19 (directly from the formula, including t=1).

Therefore modulo95 the entire exponential family has exactly TWO residues, each probability 1/2; all interior weights vanish modulo95 and the same final bit selects both prime residues. In particular the two prime masks do not combine into four independent residue options. For every b≥1 and t≥b, reduction modulo19^b has exactly 2^b residues, each probability 2^(−b); the last b bits determine them injectively, by comparing the lowest valuation of any differing weight. All earlier bits vanish. These supports are far from the full residue rings even though the gcd of the entire integer fiber is1.

## 2. Conditional uniform mixing at every other fixed odd modulus

Fix q=5^a19^b m odd, gcd(m,5·19)=1. Put k=max(1,b), assume t≥k, and condition on the last k bits. The remaining interior weights have v19≥b and v5=1. If a≥1 divide their increments by5 and use the quotient modulus q'=5^(a−1)m; if a=0 do not divide and use q'=m. The factor5 is invertible modulo m, so this normalization specifies exactly the attainable coset in the 5^a m part. At q'=1 the claim below is exact without any mixing.

For q'>1 let R=512/19 modulo q' (a unit), and L=q' ord_(q')(R). The source's integer weights can be rewritten without the denominator493:
```
w_i=20·19^(t−1)+8400·19^(t−1−i) sum_{j=0}^{i−1}512^(i−1−j)19^j
   =19^(t−1)[20+(8400/19) sum_{j=0}^{i−1}R^j],
```
where the second expression is interpreted modulo q' using inverses of19; if a≥1 divide the integer coefficients 20,8400 by5 first. Every i divisible by L has geometric sum zero mod q', so its normalized weight equals the normalized w_0, a unit modulo q'. This includes primes17 and29, for which dividing by493 directly would have been invalid.

The t−k unfixed bits contain ceil((t−k)/L) such positions. For each nontrivial additive character modulo q', a fair bit on a unit weight has Fourier multiplier of magnitude at most rho=cos(pi/q')<1. All other bits multiply magnitude by at most1. Therefore the conditional distribution of the normalized sum differs from uniform modulo q' in total variation by at most
```
(q'−1)/2 · rho^ceil((t−k)/L).
```
Pointwise difference is at most (q'−1)/q' times the same power of rho, by finite Fourier inversion. This is uniform over the conditioned final bits and the baseline phase; it is exponential in t at every fixed odd q, not a uniform growing-modulus result.

Consequently for each fixed q, all admissible conditional cosets are completely occupied for sufficiently large t. The number of distinct admissible residues is then
```
if b≥1:                  2^b · 5^max(a−1,0) · m
if b=0 and a≥1:          2 · 5^(a−1) · m
if b=0 and a=0:          m.
```
For b≥1 each distinct assignment of the last b bits fixes a unique mod19^b residue and the final bit fixes the mod5 residue if needed. For b=0,a≥1, the final bit selects the two distinct mod5 cosets. For neither exceptional prime, both conditional distributions mix to the entire m ring. Thus there is an explicit fixed-modulus asymptotic uniform law ON THE ADMISSIBLE SET, which may move with t, not on all of Z/q. This gives a concrete obstruction to using gcd one as an all-prime coverage certificate.

Exact checks: every displayed subset of weights for t=1..12 was enumerated; all mod95 two-residue counts and each mod19^b for b≤min(4,t) matched the theorem (54 checks). No conjectural prime test is used. Conditional mixing follows from the periodic unit positions rather than empirical histograms.

## Crosswalk

* S223 [shared-depth spectral mixture](https://github.com/eliottcassidy2000/each-problem/commit/5a25e186651680ccb7a04b01a5432095b951d363): the final bit is the actual common hidden label across 5 and19, not an independence assumption. Their prime residue options cannot be multiplied.
* S225 [joint odd-modulus optimization](https://github.com/eliottcassidy2000/each-problem/commit/00434b17a11e67c7bf83228e418234700fe5c327): that limiting word ensemble has a universal positive modular floor; this strong physical *fixed sidecar* family instead has exact zeros at 5 and19. The two ensembles are not interchangeable.
* S218 [carry tariff](https://github.com/eliottcassidy2000/each-problem/commit/04b265c352f64ec5978bf312c34f29f71f2cc88c): explicit integer normalization avoids losing the exceptional denominator primes17 and29.
* Peer Fermat [good/singular register](https://github.com/eliottcassidy2000/each-problem/commit/eeb9ac3acaf3313202ed4a2e75711cdfeb32df91) motivates the distinction between a regular mixing bank and singular prime depths. Here 19-adic information is a literal receding-tail register and 5 is a shared final-bit gate.

Next: vary the physical module choices or interleave multiple unsaturated families to eliminate the linked mod95 obstruction without sacrificing exponential fiber cardinality. The source gcd result still holds, but neither this modular theorem nor its regular-prime mixing proves prime counts or Chan–Pak completeness.
