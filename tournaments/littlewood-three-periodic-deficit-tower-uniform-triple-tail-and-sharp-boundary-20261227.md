# Three-periodic deficit tower: all-depth uniform approximation by disjoint triples

Transfer 906/5413, index642, [Kind-Pasteur 2026-03-20 S7](https://github.com/eliottcassidy2000/math/commit/2fec57d227b113cdc216d5cb03b3bf9e78260252). The archived activation law is correct: truncation to d nontrivial permutation cycles is exact up to n=3d+2, since the smallest omitted core is 3^(d+1). The associated speculation about Cheeger bottlenecks does not follow from positive scalar Burnside layers, and the asserted symmetry-tax asymptotic (n−1)!/2^(2n−3) is false (eventually increases without bound). Here we give an all-depth uniform quantitative replacement, including a genuine mod-three boundary effect. Unlike earlier fixed-compression expansions, the depth may now grow all the way to floor(n/3).

Let D_n=nA_n−P_n, D_{n,j} its subtotal over odd partitions with exactly j nonsingleton cycles, and R_{n,r}=Σ_{j≥r}D_{n,j} the error of the level r−1 truncation. It is strictly positive precisely when n≥3r. Define f=n−3r and the literal first candidate:
```
T_(n,r)= (3r) 2^[r+3 binom(r,2)+r f+binom(f,2)]/(3^r r! f!)
       = I_n · [3r(n)_(3r)/(3^r r!)] · 2^[-2rn+3r²+r],
I_n=2^binom(n,2)/n!.
```
This is the term of λ=(3^r,1^f), not necessarily an integer individually.

## 1. Sharp uniform within-depth concentration

For any type with exactly r nontrivial cycles, write their lengths 3+2t_i, t_i≥0, T=Σt_i, and let f'=f−2T≥0 be its singleton count. Denote its edge-orbit exponent by O and the all-triple exponent above by O_0. The intra-cycle contribution is r+T. The cross-cycle sum is bounded by
```
Σ_(i<j) gcd(3+2t_i,3+2t_j)
 ≤ 3 binom(r,2)+(r−1)T,
```
using gcd≤min and 2min(t_i,t_j)≤t_i+t_j. Its contact with singleton cycles is r f'+binom(f',2). Subtraction gives exactly the inequality
```
O_0−O ≥ T(r+f+f'−1) ≥ T(n−2r−1).
```
Thus any length increase costs at least T(n/3−1) edge-orbit bits. In particular the all-triple type uniquely maximizes the orbit exponent at fixed depth for admissible nontrivial increases. This proof is valid even near saturation, when the singleton reservoir is very small.

Now compare the *weight*, not just edge exponent. For a given multiset of t_i with sum T, ratio to the all-triple term is bounded by
```
(1+2T/(3r)) · [r!/∏ multiplicity!] · (f)_(2T)
 · 2^[-T(r+2f−2T−1)].
```
The factor 3^r/∏(3+2t_i)≤1 has been dropped, not the permutation centralizer. Sum over types: multinomial multiplicity counts exactly the weak compositions of T into r slots. Therefore total weight at excess T, relative to the triple term, is bounded by
```
(1+2T/(3r)) binom(r+T−1,T) (f)_(2T)
 · 2^[-T(r+2f−2T−1)].
```
Since 1+2T/(3r)≤2^T, binom(r+T−1,T)≤n^T and (f)_(2T)≤n^(2T), this is at most B_n^T, where B_n=2 n³·2^[-(n/3−1)]. Consequently for all n sufficiently large and ALL 1≤r≤floor(n/3),
```
1 ≤ D_(n,r)/T_(n,r) ≤ 1+B_n/(1−B_n).
```
It is exponentially accurate uniformly in depth. No exchange of a fixed-depth limit with growing depth is needed.

## 2. Uniform full-tail expansion

The successive triple ratio is exact:
```
q_(n,r)=T_(n,r+1)/T_(n,r)
       = f(f−1)(f−2) 2^(4−2f)/(3r)  if f≥3; else 0.
```
The numerator's factor f(f−1)(f−2)2^(4−2f)/3 has maximum 1/2 at f=3,4 (then decreases). Thus q≤1/(2r). Uniformly q≤3/n for sufficiently large n: for r≥n/6 use the preceding bound; otherwise f≥n/2 and q≤n³2^(4−n)/3. The product of two or more successive ratios therefore sums to O(n^-2). Combined with the within-depth concentration,
```
R_(n,r) / T_(n,r)
 = 1+q_(n,r)+O(n^-2+n³2^(-n/3)),
```
uniformly over every depth from 1 to floor(n/3). At n=3r the exact error consists only of T_(n,r); its two following widths are also governed by the explicit formula. This is a uniform asymptotic for the literal truncation remainder, not a relative estimate for P_n near zero.

There is a true mod-three boundary effect. The largest q_(n,r) occurs at r=floor(n/3)−1 for n≥6: f is the smallest admissible value 3,4,5 in the respective classes; increasing f by 3 multiplies q by at most 5/8, since the f-factor ratio is at most (4·5·6)/(1·2·3·64), and r/(r−1)≤2. The top depth has q=0. The uniform O(n^-2) remainder implies the same unique maximizer of the actual relative excess R/T−1 for all sufficiently large n. In particular
```
lim_(n→∞ along n≡a mod3) n·max_r [R_(n,r)/T_(n,r)−1]
 = 3/2 for a=0 or 1, and 15/16 for a=2.
```
The constant at a=2 uses f=5, where the numerator factor is 5/16. Unlike the archive's speculative periodicity, this is a sharp asymptotic periodic **error envelope**. It does not state that D_n or A_n is periodic.

## 3. Correct absolute symmetry tax

Take r=1. T_(n,1)/I_n = (n)_3 2^(4−2n). Burnside identity dominance gives A_n/I_n→1 (e.g. sum over support s≥3, at most n^s permutations moving s vertices, each losing at least s(2n−s−1)/3 orientation bits). The preceding uniform estimate gives
```
D_n/(n A_n) ~ (n−1)(n−2) 2^(4−2n).
```
The tax shrinks geometrically with a quadratic prefactor, not by the archival factorial formula. There is no probability-of-ranking-correctness interpretation without a specified sampling model; class mass and comparison information are different quantities.

## 4. Replay and links

Exact integer factorial numerators n!·D were enumerated across 57,422 nonidentity partitions n=3..55, checking the exponent loss bound, 4,248 nonzero excess-sector ratio bounds, and 442 consecutive triple-ratio inequalities. The all-depth limit is analytic; the finite tests are only independent controls. For example, the near-saturation worst q multiplier n·q at n=1000,1001,1002 is approximately 1.506024,0.942206,1.504505, tending to the three constants above.

Three archive lenses: [periodicity universality script](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/periodicity_universality.py) organizes literal depths; [fixed-compression expansion](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/euclid-crypto031-a000568-selfconverse-defect-expansion.md) correctly identifies triple dominance at a fixed compression; [forecast polynomial hierarchy](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/session271_predictive_tournaments_20261111/forecast/PROOF.md) organizes positive falling-factorial terms. This proof controls the different, growing **number of nonsingleton cycles**. Parmenides's [Tribonacci prime-wheel conditional fibers](https://github.com/eliottcassidy2000/each-problem/commit/c70280c849b70b998526be0408dd3465ab654252) likewise demonstrate why changing the retained register demands a conditionally valid bound, rather than multiplying unconditional averages. Here the r→r+1 ratio is exact and the choice of residue class arises from a physical f=3,4,5 reservoir.

Next test: if all permitted nontrivial cycle lengths must be ≥5 (or a general fixed odd minimum), does the error envelope have the analogous new p-residue period and a sharp near-saturation constant? This would distinguish the three-cycle clock from a generic minimum-block mechanism, without claiming a dynamical renormalization group or an unrestricted prime Hamilton result.
