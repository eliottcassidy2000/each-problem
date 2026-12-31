# S107j: integer Hamilton counts have diverging entropy despite relative concentration

Actual archive [S107j every_field.py and output](https://github.com/eliottcassidy2000/math/commit/a7bb8732b42ee1cfc5f9f667e5de3ca840b10a32) suggests that relative Fourier concentration means H becomes less informative. The *fraction* of all arc bits revealed by H vanishes, but this does not imply that the exact information in H decreases. The following quantitative lower bound addresses that distinction.

**Theorem.** For a uniform independent-edge labelled tournament on n sites, let H be its (integer) Hamilton path count and mu=n!/2^(n−1). For an absolute constant C, every real a and h>0,
```
Pr(|sqrt(n)(H/mu−1)−a| <= h) <= C(h+n^(-2/5)).
```
In particular max_t Pr(H=t)<=C n^(-2/5), so both min-entropy and Shannon entropy of H are at least (2/5)log_2 n−O(1). The Shannon entropy is at most log_2(mu)−(1/2)log_2 n+O(1). As a fraction of the binom(n,2) orientation bits it is O(log n/n), while its exact information diverges. This is an unlabeled-value statistic under the labelled uniform measure, not the uniform isomorphism-class measure.

## Proof

Write X=H/mu−1=P2+R, with P_j the degree-j Walsh term. The [exact energy bound and hypercontractive estimate](https://github.com/eliottcassidy2000/each-problem/commit/58eb56a47e4cf24179ec3d42488d941621dab588) imply ||sqrt(n)R||_4=O(n^-1/2) because R starts at degree four. Thus Pr(|sqrt(n)R|>delta) <= C n^-2 delta^-4.

Orient the columns of the n-by-m signed vertex-edge incidence matrix D, m=binom(n,2); let x_e be independent fair signs. The score identity is
```
P2 = −(x^T D^T D x−n(n−1))/(n(n−1)).
```
Since x_e²=1, this equals the purely off-diagonal quadratic Q(x)=−x^T (D^T D−2I)x/[n(n−1)]. Define Z(x)=sqrt(n)Q(x). In replacing x_e by a standard normal g_e, independently one coordinate at a time, write Z=A+B x_e where A,B depend only on the other coordinates. The coefficient B is a linear combination of exactly 2(n−2) independent mixed normal/sign variables, each with coefficient of magnitude 2 sqrt(n)/(n(n−1)). Consequently E B²=O(n^-2) and E B⁴<=3(E B²)²=O(n^-4). Sign and standard normal match moments through degree three. Taylor expansion to third order of a smooth scalar test phi, conditioning on all other coordinates, bounds the replacement discrepancy by C ||phi^(4)||_infty E B⁴. Summing m=O(n²) replacements yields
```
|E phi(Z(x))−E phi(Z(g))| <= C n^-2 ||phi^(4)||_infty .
```
No external invariance theorem is needed.

The Gaussian variable Z(g) has an absolutely continuous density bounded by an absolute constant uniformly for n>=4. Indeed D D^T=nI−J, so D^T D−2I has eigenvalues n−2 (multiplicity n−1) and −2 (multiplicity m−n+1). After orthogonal Gaussian rotation Z(g) is a difference of independent scaled chi-squares, the first of degree n−1 and coefficient magnitude sqrt(n)(n−2)/(n(n−1)) comparable to 1/sqrt(n). The chi-square density maximum is O(1/sqrt(n)) from its gamma formula and Stirling's inequalities. Scaling and then convolution with the independent second term gives the claimed uniform bound.

Take a smooth nonnegative majorant of the interval [a-h-delta,a+h+delta], supported within [a-h-2delta,a+h+2delta], bounded by 1 and fourth derivative O(delta^-4) (convolve an enlarged indicator with a fixed compactly supported smooth mollifier at scale delta). Combining the uniform Gaussian density bound, replacement inequality and residual probability gives
```
Pr(|sqrt(n)X−a|<=h) <= C(h+delta+n^-2 delta^-4).
```
Choose delta=n^-2/5. This also bounds single-point atoms by putting h arbitrarily small. Shannon entropy dominates min-entropy by averaging −log probabilities. For the upper bound add an independent uniform variable on [−1/2,1/2] to H. Differential entropy (in bits) of the result equals discrete Shannon entropy of H, since the unit intervals have disjoint interiors. At fixed variance the Gaussian maximizes differential entropy (relative entropy against the Gaussian proves this). Thus H_info(H) <= (1/2) log_2[2 pi e (Var H+1/12)] = log_2 mu−(1/2)log_2 n+O(1), using the corrected exact variance order.

## Interpretation and scope

This turns the archive's qualitative information lens into a uniform anti-concentration theorem at a shrinking scale. The coefficient-level mechanism is Lindeberg replacement of the score chaos, with the higher Walsh levels paid by their true L4 tail. The result does not determine the exact entropy growth rate, does not imply that any prescribed H value occurs, and does not settle Chan–Pak. The old variance identity 2/(n−1) was not exact, and an entropy bound is not the same thing as a relative variance bound. The archived statement that an ordinary nonlazy one-coordinate flip mixes to uniform also needs periodicity correction: the parity of the total cube weight alternates, so choose a lazy chain for a total variation mixing statement. The filled cube has Euler characteristic one, not zero; no discrete Morse matching was supplied in the archival analogy.
