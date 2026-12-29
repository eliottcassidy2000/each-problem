# Two-of-three lift entropy and a weighted Kraft fence for progression ancestors

Extends Euler's [worst-target entropy obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7fbd1599297ced3cdba0000415980992c79bcb73), Shannon's [exact minimum tariff](https://github.com/eliottcassidy2000/each-problem/commit/823a79857b5c00333446684595fab673b435117a), and Gauss's [stationary inverse lift and height bound](https://github.com/eliottcassidy2000/each-problem/commit/ad842657ce866c5a86d195cefe218906844c7f17). No statement of ordinary convergence.

## 1. The third trit improves the word-count bound

Let q be odd and coprime to 6, a mod q, and require **odd 3-unit starts** at exact accelerated depth R≥1 for all positive odd 3-unit targets. Let C=2q3^(R-1), the number of coarse unit residues modulo q3^R, and let W(k)=binom(k,R) (zero if k<R). The minimum total halving count K(y) is periodic in the target residue modulo q3^(R+1), by exact inverse lifting. Uniformly among the 3C fine unit residues,
```
Pr(K(y)<=k) <= min(2W(k), C+W(k), 3C)/(3C).
```
In particular universal worst cost K* satisfies **binom(K*,R)>=2C=4q3^(R-1)**, not merely C, and not merely 3C/2 from a global two-lift count.

Proof. A prescribed word of R positive exponents with total K' fixes the unique coarse target class modulo q3^R by affine inversion and the chosen a. As its target moves through the three finer residue lifts, the starting value mod 3 runs bijectively through all three trits, since the 3^R has been divided out and the multiplier is a 3-unit. Exactly two lifts permit a unit starting value. Hence the first word in a given coarse class can cover at most two lifts, the second at most one additional lift, and later words no further lifts. If W inexpensive words are given, the covered fine classes number at most min(2W,W+C,3C). This bound is sharp for the abstract capacity problem before enforcing real affine word geometry. Since **each coarse class requires at least two words**, universality requires W>=2C. The word count is binom(k,R) by stars and bars.

## 2. Mean and quantile lower bounds, not just a worst target

Put L=min{k:W(k)>=2C}. The exact information-only lower bound on E K is
```
sum_(k=0..L-1) (1-min(2W(k),C+W(k),3C)/(3C)).
```
It is also at least L-4(L-1)/(3R): for j>=1, W(L-j)/W(L-1)<= (1-R/(L-1))^(j-1) while L-j>=R, and W(L-1)<2C. Therefore sum_j Pr(K<=L-j)<=4(L-1)/(3R), bounding the expected shortfall from L. Consequently for fixed q and R→∞ the **mean** minimum exponent is at least c*R+(log2 R)/(2 log2(c*/(c*−1)))-O_q(1), where c*=1.64179412077... is Euler's entropy root. The geometric mean leading height factor is exponentially growing, at least (2^c*/3)^R times the polynomial Stirling factor up to a constant. Moreover all but an exponentially small fraction of fine residues require K>(c*−epsilon)R at every fixed depth, for any fixed epsilon>0 with c*−epsilon>1. This last claim uses the strict entropy gap in the binomial upper bound, and concerns the finite depth Haar fraction, not the natural density of a countable union over all depths.

If the fixed odd modulus m includes 3^e, e>=1, there is no extra unit refinement required (a determines whether sources are units); the simple one-word/one-target class bound of Euler gives Pr(K<=k)<=min(W(k),2m3^(R-1))/(2m3^(R-1)). For m coprime to 6 and sources not required to be units, that simple bound also applies. Thus the stronger factor 2 is explicitly a unit-start result.

Numerical exact-tariff comparison (q,a,R : information mean lower, measured mean, max):
- 1,0,1 : 13/6,13/6,4 (equality)
- 1,0,3 : 5.759259,6.314815,10
- 5,3,3 : 8.722222,11.122222,23
- 7,2,4 : 10.869489,12.808642,24
- 13,10,2 : 11.636752,14.816239,36
- 73,52,3 : 19.029680,22.712582,72.
Use Shannon's min-plus replay on fine residues; the lower means are the displayed integer-binomial sum. These checks are illustrative, not needed for the proof.

## 3. Weighted Kraft fence with exact geometric slack

More generally fix an odd start modulus m and, if required, a unit restriction. Let m'=m except that when 3 does not divide m and a unit start is required put m'=3m. Let rho_s be the natural density of allowable positive odd starts, rho_t=1/3 the density of odd 3-unit targets. Choose a minimizing exponent word for each admissible target residue in the full precision bank. If not all targets are routed, put 2^-K=0 for the others. Then
```
3^R E[2^-K] <= (rho_s/rho_t) * product_(i=1..R)(1-2^-P_i),
P_i=ord_(3^i m')(2).
```
The expectation is over the uniform fine target residue law. In the coprime unit-start case rho_s/rho_t=1/m. The geometric product is strictly below 1.

Proof. The inverse affine map for a fixed word sends its odd target arithmetic progression to a source arithmetic progression, whose density is 3^R 2^-K times target density. The image for every different word or different target is disjoint because the forward deterministic accelerated map at depth R recovers the target and the exact exponent word.

Independently add any nonnegative multiple of P_i to the ith forward exponent. At that inverse step, increasing the exponent by P_i changes the predecessor by (2^P_i−1)(3x+1)/3, divisible by 3^(i-1)m'. Inverting the previous i−1 steps divides out exactly that many threes and preserves the start congruence mod m' (as well as positivity and oddness). This proves all such lifts legal, including in combination and preserving the requested unit condition. For every target residue their source density sum is the selected word's source density times product_i (1-2^-P_i)^(-1). Even taking only finitely many lifts, their disjoint union fits in the allowed source density. Letting the finite truncation grow gives the inequality. This proof does not exchange a countably infinite union with natural density; each finite inequality suffices. It implies a strictly stronger harmonic-mean height bound than bare injectivity, while the ternary entropy obstruction is stronger in the large-R worst and typical exponent regimes.

## Archive lenses

- [Pascal boundary price mixtures](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): a counter-only price separates valid fibres from positivity. The 2/3 trit condition here prices each actual target fibre.
- [S16d succession overlap numerator](https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d): a weighted overlap ledger retains compatibility, just as the exact geometric lifts here retain source disjointness.
- [S67j parity landscape failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec): counts of regular configurations need not capture actual extremizers; our information-only bound is deliberately separate from the optimized minimum tariff.

Next: use actual within-coarse-class word collisions to sharpen the mean entropy exponent, and distinguish fixed prescribed depth from adaptive descent.
