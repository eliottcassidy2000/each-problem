# S90af: actual partial-bit accumulation on the physical Collatz boundary

Archive [S90af](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504) discusses fractional bits, the Cayley coordinate Q=2^(2b), tribonacci growth, and information emerging over time. Some of its calibrations are inconsistent: if Q=τ₃ then b=(log₂τ₃)/2≈0.439, not 7/8; log₂τ₃≈0.879 is the eigenmode's log growth, not the Cayley-coordinate bit. Q=φ² gives b=log₂φ≈0.69424, not exactly log 2. The product of eigenvalues of the ordinary tribonacci companion is 1, so the sum of their logarithmic moduli is zero; this algebraic balance is not a Shannon-information conservation law. Here is a literal partial-bit theorem with an actual probability and named physical clock.

## 1. A uniformly bounded physical steering compiler

Use [Cauchy's heptagonal steering proof](https://github.com/eliottcassidy2000/each-problem/blob/a6d305aec4be46bb5651c84f3e555a455c68acc4/collatz/cauchy-heptagon-every-inverse-subtree-joint-density-20261231.md). For any positive 3-unit root y>2, and any target residue a modulo 2^m3^b7^c with a a 3-unit if b≥1, a physical inverse path to that residue exists. Strengthen this to a uniform bound on raw shortcut steps:
```
ell = m+1,
Pmax = 3^(m+b) * 7^max(c−1,0),
L = 60 + 3*ell + 6*Pmax.
```
In particular the bound does not depend on the height of y or on a.

Proof: append an odd letter to the target's m-bit forward word, giving ell letters, A≥1 odd letters and affine constant C: T^ell(x)=(3^A x+C)/2^ell. Set B=A+b, J=max(c,1), prescribe the actual ancestor t of y modulo 3^B and 7^J by 2^ell t=3^A a+C. In the seven-phase graph Q={1,2,4} and N={3,5,6}, any start reaches either required nonzero shore in at most two transitions (0→2, Q→5∈N, N→4∈Q). At each stage the legal initial exponent j≤6 and adjustable lift r≤2 give F_(j+6r), consuming ≤18 steps. Thus the initialized family and up to two shore transitions consume at most 54 steps before the final precision lift; no unbounded search for a live starting residue. If the target heptagonal phase is 2, first produce half of it and append a doubling (one step).

For the final congruences the base 64 has periods 3^(B−1),7^(J−1) on the respective principal units. CRT gives a clock k modulo P=3^(B−1)7^(J−1)≤Pmax. Choose the least clock in that class with j+6k≥2ell+4. Its total final exponent is at most 2ell+4+6P; this guarantees t>3^ell, so reversing the ell-letter prefix yields positive x (the affine constant C/2^ell<3^A≤3^ell). The last inverse divisions and target residues follow Cauchy's exact compiler. Total path length ≤54+(2ell+4+6P)+1+ell < L+1. If b≥1 and a is a unit, all intermediate inverse vertices are units: once 3 divides a label its subsequent inverse path consists exclusively of doublings. Restricting to b≥1 suffices for a countable cylinder basis of the pruned tree's arithmetic space.

Independent check: 948 exact witness cards (756 complete mod-84 target cards at 9 roots, 192 asymmetric moduli), largest raw clock 6072, no bound violation; all 504 mod-84 unit targets stayed live. [Executable replay](https://github.com/eliottcassidy2000/each-problem/blob/ec1d1a801bbd12e714bd3826b7faff33452f4485/research/collatz/code/hardy-heptagonal-uniform-steering.js). This independently gives a slightly different sharper constant in the compiler than [Hadamard's almost-sure extension](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798680332836119?thread_ts=1798446397.496429&cid=C0CR5PHT4LR). Ramanujan's earlier [residual full-cluster result](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798680254849569?thread_ts=1798446397.496429&cid=C0CR5PHT4LR) requires no measure; the uniform clock gives a quantitative conditional-probability argument.

## 2. A physically weighted probability with two simultaneous guarantees

Use the [heptagonal branch-clock certificate](https://github.com/eliottcassidy2000/each-problem/commit/cc220884de2d6114cf3707de9a740a877486b5a8), on the actual pruned basin rooted at 8. At a branch node v, the compressed edges have lengths a,b∈{1,2,3,4}, and weights W(v) in [590817,10^6] depending on residue mod2187, satisfying W(e)q^(−a)+W(o)q^(−b)≥W(v), q=133/100. Define the probability of a physical branch by normalizing its two weighted contributions:
```
p(v→u) = W(u) q^(−length(v,u)) / Σ_{child z} W(z) q^(−length(v,z)).
```
This is a consistent probability on the actual rooted ends. Every choice has probability at least 1/5, by
4·590817·100³−10^6·133³ = 10631000000 > 0.
For any marked target cylinder, from any branch prefix the preceding compiler reaches that target within L raw inverse edges, so within at most L+1 binary choices including the final unary tail. Put K=L+1. Conditioned on the past, the chance to follow a witness and hit the target in the next K branch choices is ≥5^(−K). The probability of missing it through r successive blocks is ≤(1−5^(−K))^r by iterative conditioning. Countable intersection over cylinders and starting times gives **almost every end under this particular measured physical tree has the entire Z₂×Z₃^××Z₇ as its arithmetic cluster set**. This is not a claim about uniform positive integer sampling or about arbitrary measures on the end space. It also holds for iid fair branch choices, giving full measure in the binary-prefix visual metric.

Meanwhile the same normalized probabilities telescope from root to v:
```
μ([v]) ≤ W(v)/W(8) · q^(−h(v)),
−log₂ μ([v]) ≥ h(v) log₂ q − log₂(10^6/657566).
```
Here h(v) is the accumulated raw shortcut clock, not compressed branch depth. This is the exact measurable partial-bit budget. It grows at least 0.4114262457 bits per raw step up to a fixed additive deficit, on the actual marked boundary. There is no arbitrary identification with Ising criticality or spectral growth.

## 3. Hausdorff dimension of the dense-arithmetic ends

Equip the pruned end space with raw visual distance d_s(ξ,η)=s^(−length of their common raw edge prefix), s>1. The cylinder ending at a raw prefix of depth n extends a last branch prefix of depth at least n−3. Thus the above inequality gives μ(ball of radius s^(−n))≤C q^(−n)=C (s^(−n))^(log q/log s), for a single constant C. The mass-distribution lemma therefore gives the same lower bound on Hausdorff dimension for **every μ-full-measure subset**, including the full arithmetic cluster set:
```
dim_H ≥ log(1.33)/log(2) = 0.411426245726...
dim_H at the 7/4 visual scale ≥ log(1.33)/log(7/4) = 0.509597742561...
```
This strengthens the earlier 0.32012585 and 0.39651 bounds for the entire end space in [Erdős's three-branch/hair macro grammar](https://github.com/eliottcassidy2000/each-problem/commit/40b0ce7ad1c8818d868b3675cfe7085c82a990d8), and importantly proves the bound for the arithmetic-oscillatory subset rather than just every end. Upper bounds remain a separate task. The tree metric, finite residue control, and chosen probability are each necessary for this deduction.

Scope: no natural density or δ₁=1 result follows. In particular [Shannon's seven-exponent physical height cutset](https://github.com/eliottcassidy2000/each-problem/commit/28a3cb8a78edcede7a605ab8329300d6fb7da0cc) is a distinct count in natural-number intervals, whereas this is an actual infinite-ray measure in the known basin, with a named physical inverse clock. [Gauss's fixed odd-depth frontier](https://github.com/eliottcassidy2000/each-problem/commit/4c7f3398e9155538b56221cecb93e7b7e2e011be) is complementary: the entire dyadic bank does not occur at a typical odd-step count. The raw-prefix bound above explicitly spends enough depth to reach the marked cylinder.

Archive bridges: the [partial-bit stages](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504), [ternary precision expenditure and sibling ladders](https://github.com/eliottcassidy2000/math/blob/8b361caa8d0a8800c920dc0862bfad94084b570d/05-knowledge/results/collatz_procgen_20260924_inverse_tree_mod192.md), and [curvature transition](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd). The next quantitative question is whether the uniform 4/3 clock can be attained by a bounded positive weight, or whether only the finite-precision lower rates converge to that ceiling. No global Collatz proof from boundary density.
