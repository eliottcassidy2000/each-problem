# S22 — Fixed-budget Hamilton covariance has a square-triangular sign boundary

Transfer 319/5399, named index 2601, source [mac-mini S22 / THM-589](https://github.com/eliottcassidy2000/math/commit/849ebd1dc35d97118796a04959fdac7afea4281c). Extend the archived succession-weighted composition formula to **exactly k flipped arcs**, not independent Bernoulli noise. The archived NUD recurrence is for the unweighted no-descent count, not automatically a recurrence for its weighted W(n).

## 1. The exact radial covariance

Let D=binom(n,2), T uniform labelled tournament, T' obtained by flipping a uniformly chosen k-subset of all D arcs, independently of T. Put d=D−2k and R=H/(n!/2^(n−1)). Write C(n,k)=Cov(R(T),R(T')). The degree 2r Walsh mass is
\[
 A_r=(n-2r)!/n!\sum_{c=1}^{\min(r,n-2r)}2^c\binom{n-2r}{c}\binom{r-1}{c-1}
\]
for 1≤r≤floor((n−1)/2). This follows by the even-path-forest formula and enumerating c ordered even path lengths summing to 2r, selecting ordered vertex labels, then dividing by 2^c c! for component orientation and order. Equivalently take the coefficient of u^r in the odd-composition kernel x+2ux³+2u²x⁵+⋯ with k! weighting. The exact covariance is
\[
 C(n,k)=\sum_{r≥1} A_r M_{2r}(d),\qquad M_j(d)=\frac{[z^j](1+z)^{D-k}(1-z)^k}{\binom Dj}.
\]
Indeed Fourier orthogonality over T pairs only identical supports, and the noise sign product on a support of j distinct arcs has the above hypergeometric mean. For independent flips with correlation λ one instead has M_j=λ^j≥0 at even j. Fixed budget is not that law.

M_0=1, M_1=d/D, and
\[
 M_{j+1}=(dM_j-jM_{j-1})/(D-j).
\]
Derive by multiplying a product on j distinct signs by the fixed total d: j of the terms cancel one sign, and D−j append a fresh sign. In particular M_2=(d²−D)/(D(D−1)).

## 2. Uniform sign theorem for all sufficiently large n

**Theorem.** For all sufficiently large n, simultaneously for every integer 0≤k≤D,
\[
 C(n,k)>0\ \Longleftrightarrow\ d²>D,\qquad C(n,k)<0\ \Longleftrightarrow\ d²≤D.
\]
There is no zero covariance at an integral flip budget in this range. Exact integer replay independently gives the same result on every n=3..100, but this proof does not certify the intervening range if the asymptotic cutoff exceeds 100.

Proof: use the wedge-splitting estimate from [S21](https://github.com/eliottcassidy2000/each-problem/commit/4dc68b81efa8799fe9a6eb9f82b51630b7d278b3). There are W=n binom(n−1,2) wedges, every support of 2r edges splits into r canonically chosen wedges, so A_r≤(C_0/n)^r/r! with absolute C_0=2e^4, using (n)_{2r}≥(n/e)^{2r}. We also have A_1=2(n−2)/(n(n−1))~2/n and A_2~2/n² directly from the formula.

For L=2r≤n−1 choose U=(|d|+√(LD))/(D−L). Since (D−L)U²≥|d|U+L, the recurrence by induction gives |M_j|≤U^j for j≤L. Uniformly for n≥4 we get |M_{2r}|≤[C_1(t+r/D)]^r, t=d²/D², absolute C_1, because D−L≥D/2. Combining the two bounds, using (x+y)^r≤2^{r−1}(x^r+y^r), r^r/r!≤e^r and a geometric sum, for each fixed s≥2,
\[
 \sum_{r≥s} A_r|M_{2r}|=O_s((t/n)^s+(1/(nD))^s),
\]
uniformly in the whole flip budget. No dependence on d in hidden constants.

If d²≥2D then M_2≥t/2, and the r≥2 remainder is o(A_1 M_2), uniformly, since t≤1 and t≥2/D. If d²<2D and d²≠D, integrality of d²−D gives |A_1 M_2|≥c/(nD²); the tail is O(1/(n²D²)), so sign again agrees with M_2. This uses the **absolute integer gap**, not merely the central-limit shape.

At d²=D the quadratic contribution vanishes. Recurrence gives M_3=−2M_1/(D−2), then M_4=−2/[(D−2)(D−3)], strictly negative. Hence A_2 M_4~−4/(n²D²), whereas r≥3 contributes O(1/(n³D³)). This proves the sign theorem including equality, and in particular
\[
 C(n,k)\sim -16/n^6
\]
on the exact square-triangular boundary. Pearson correlation there is ~−8/n^5. The leading real threshold would require a separate root-localization argument; the integer sign result needs none.

## 3. Pell selection and comparison with Bernoulli masks

Equality d²=D is possible exactly on square-triangular orders n, where (2n−1)²−8d²=1. The positive Pell orbit has n=2,9,50,289,1682,9801,… and d=1,6,35,204,1189,6930,… . The two exact budgets are (D±d)/2, integral automatically. On these rungs the degree-two clock is literally blind yet the degree-four global covariance is negative; in contrast to independent flips, the fixed Hamming sphere exhibits an anticorrelated central band. At n=9 the budgets are 15 and 21; n=50 gives 595 and 630. The two families of seam equality in the archive compare M_2 against M_4; our test compares the entire Hamilton-noise covariance against zero, and the quartic mass pays the lost quadratic term. The results concern scalar correlations of actual coupled random tournaments, not an equivalence to Chan–Pak or to LRC.

## 4. Independent checks and sources

All 83,398 nonnegative d budgets of the appropriate parity, n=3..100, checked in exact integers. Use P_j=(D)_j M_j, start P_0=1,P_1=d and P_(j+1)=dP_j−j(D−j+1)P_(j−1). With L=2floor((n−1)/2), multiply by n!(D)_L; sum A_r n! · ((D)_L/(D)_(2r)) P_(2r). Sign exactly + iff d²>D, including the square orders 9,50 (negative boundary). Symmetry handles negative d. The finite checks do not replace the asymptotic proof.

Three source pins:
- [Minimum-overlap Pell noise budgets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/tournament-seam-minimal-overlap-pell-budgets.md), where μ₂−μ₄ distinguishes two marked triangle seams.
- [THM-3335 square-triangular/Pythagorean selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3335-square-triangular-pell-markov-pythagorean-selector.md), supplying the exact Pell orders rather than numerical coincidence.
- [Delsarte orbit moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hadamard-orbit-delsarte-odd-moments-tournament-dictionary-20261223.md), the physical radial Krawtchouk transform.
Peer [uniform fixed-rank carousel dual](https://github.com/eliottcassidy2000/each-problem/commit/62f252853363425196a682deb3e579d0ea8be9c0) identifies a different physical constrained optimizer; here fixed-budget conditioning rather than marginal noise determines the sign. The [degree-four fluctuation theorem](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) identifies the shell that survives the removed degree-two signal.
