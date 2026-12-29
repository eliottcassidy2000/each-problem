# S327 — exact entropy asymptotic and nonzero odd-order determinant mean of nested tile squares

Source [S327](https://github.com/eliottcassidy2000/math/commit/d60aac1532e1557c88edaf49f6dcbb42a16d067f). This source proposes six numerical sequences from recursive coding, determinants and dark graph counts. The entropy rows are exact *conditional* values but the ratio omits the score weights; its square census uses the faulty mapping corrected in [S325](https://github.com/eliottcassidy2000/each-problem/commit/f179ff18d618a4498f0c27331398f7d7e853068b). The claimed dark sequence likewise has missing antipodal orbit factors (see [S317](https://github.com/eliottcassidy2000/each-problem/commit/062820fc4ff6f4752ae2da0db246cbdeead35240)). Here are two exact new sequence laws.

## 1. Binomial entropy and cumulative conditional savings

Let h_k=H(Bin(k,1/2)) in bits, h_0=0. The expected conditional rank length is b_k=k−h_k, by [S326](https://github.com/eliottcassidy2000/each-problem/commit/96c52b2db827cc4b4a1810d2585e0007a31526af). The fractional conditional saving h_k/k is nonincreasing. Indeed adding a fresh fair bit B to W_k gives h_(k+1)−h_k=I(B;B+W_k); adding an independent further fair bit is a noisy channel on this sum, so data processing makes the increments nonincreasing. The average of the first k increments is h_k/k. This proves the shape of the plotted sequence, without extrapolating a ratio from small levels.

The sharper fair-binomial expansion is
 h_k = (1/2)log₂(π e k/2) − 1/(12 ln(2) k²) + O(k^−3).
Notably there is no 1/k term. To derive it self-containedly, use natural logs for the moment. Put U=(2W_k−k)/k, x=(1+U)/2. The needed centered moments are E U²=1/k, E U⁴=3/k²−2/k³, E U⁶=15/k³+O(k^−4), E U⁸=O(k^−4), obtained by expanding powers of the sum of independent Rademacher variables and matching even multiplicities.

On |U|≤1/2, Stirling's formula with uniform O(k^−3) error gives
 k ln2−ln binom(k,W_k)
 = k[ln2−h(x)] + (1/2)ln(π k/2) + (1/2)ln(1−U²)
   + (4/(1−U²)−1)/(12k) + O(k^−3),
where h(x)=−x ln x−(1−x)ln(1−x). Outside this interval the original expression is bounded by k ln2 and the probability is exponentially small by Hoeffding (≤2e^(−k/8)), so no endpoint logarithm is evaluated. The convergent central expansions give:
- E k[ln2−h(x)] = 1/2 + 1/(4k)+1/(3k²)+O(k^−3), using U²/2+U⁴/12+U⁶/30 and remainder O(E kU⁸);
- E (1/2)ln(1−U²)=−1/(2k)−3/(4k²)+O(k^−3);
- E(4/(1−U²)−1)/(12k)=1/(4k)+1/(3k²)+O(k^−3).
The first-order coefficients cancel and the second-order sum is −1/12. Divide by ln2 for the claimed result.

For n vertices the total conditional score-side-information saving S_n=sum_(k=1)^(n−1) h_k has the exact asymptotic
 S_n= (1/2)log₂((n−1)!) + (n−1)/2 log₂(π e/2) + C + 1/(12n ln2) + O(n^−2),
where C=sum_(k≥1)[h_k−(1/2)log₂(π e k/2)] converges absolutely. The tail from k=n is −1/(12n ln2)+O(n^−2), explaining the plus sign in the partial sum. By Stirling the conditional compression ratio M/(M−S_n) equals
 1 + [log₂(n−1)+log₂(π/2)]/n + O(log² n/n²),
where M=binom(n,2). This tends to one at rate log(n)/n. It applies only when all row weights are genuinely provided for free; an unconditional uniform labeled code still needs exactly M bits of entropy.

## 2. Corrected determinant distributions at order-three square

Using S325's corrected shifted upper transpose, an independent pair of tilings gives all 512 binary 3×3 matrices exactly once. Exact enumeration of determinant and real rank:
{"d":{"0":338,"1":84,"2":3,"-1":84,"-2":3},"rr":{"0":1,"1":49,"2":288,"3":174},"rb":{"0":1,"1":49,"2":294,"3":168}}.
The determinant support includes ±2 (three matrices each) and the nonzero signs balance by swapping two rows, as they must for genuinely independent uniform matrix entries. In contrast the 64 compatible nested-prefix squares have
{"d":{"0":47,"1":11,"2":1,"-1":5},"rr":{"0":1,"1":13,"2":33,"3":17}}.
Their determinant signs do NOT balance. At odd size this is not an isolated numerical accident: the following closed formula computes their mean determinant exactly.

## 3. Exact determinant expectation in the compatible prefix model

For d≥1 let all lower triangular entries L_(j,i) (0≤i≤j<d) be independent Bernoulli(p) bits. Define M[i,j]=L_(i,j) for i≥j and M[i,j]=L_(j−1,i) for i<j. Thus a variable in lower row j<d−1 appears twice: in cells (j,i) and (i,j+1); last-row variables appear once. This is the compatible nested matrix from [S325](https://github.com/eliottcassidy2000/each-problem/commit/f179ff18d618a4498f0c27331398f7d7e853068b).

**Theorem, expectation over the real determinant.**
- Even d: E det M=0.
- Odd d=2r+1: E det M = r! p [p(1−p)]^r.
In particular for a fair chart it is r! / 2^(2r+1). Direct census through d=5 gives 1/2, 0, 1/8, 0, 1/16.

Proof. Center each random variable, so M=X+pJ with J the all-ones matrix. By column multilinearity the determinant terms using ≥2 mean columns vanish (equal columns); the all-centered term vanishes in expectation. Indeed in a nonzero expected product of centered entries each distinct variable must occur twice, since they are independent, mean-zero and appear at most twice in the matrix. A usable duplicate pair has i<j (otherwise both cells are in the same row), and its two column indices sum to one more than its two row indices: (j,i) and (i,j+1). If every selected entry were centered and paired, the total column index sum would exceed the row sum, impossible for a permutation. The all-centered expected determinant is therefore zero.

Every remaining term has exactly one mean entry and d−1 centered entries, so d must be odd for the centered entries to pair. For d=2r+1 label the unmatched mean row R and mean column C. Each of the r pairs raises column sum by one; hence R−C=r. Classify the paired row indices as L (smaller endpoint i) or H (larger endpoint j). The columns used by such a pair are i for its H row and j+1 for its L row; thus as a set, L indices stay unchanged and H indices shift by +1. There are r of each type. An H cannot be followed immediately by an L in adjacent indices, since their resulting column indices would collide, and index d−1 cannot be H (its duplicate would fall outside the matrix). The sole exception to adjacency of these labels is the unmatched row R. Consequently all indices after R are L; before R the pattern is an initial run of L followed by all r H, with the latter ending at R−1. Its first H index is C=R−r. Every H must be paired with a smaller L, which forces at least r L before that H run (none of the trailing L can serve), hence C≥r. Since R=C+r≤2r, C≤r. Thus C=r and R=2r, with L={0,...,r−1}, H={r,...,2r−1}.

There are exactly r! bijections matching the L rows to H rows. Each gives a determinant permutation with positive sign: the identity matching yields the cyclic shift i→i+r+1 mod (2r+1), an even permutation, and exchanging two partners changes both the two L-assigned columns and the two H-assigned columns by transpositions, preserving overall sign. Every matching contributes p times [p(1−p)]^r from the mean entry and the r independent centered squares. This proves the closed form, including r=0.

This is a determinant of the *literal nested-prefix carrier*, not a generic symmetric or independent square. Its odd-order expectation is positive for 0<p<1, even though the independent-square determinant distribution has symmetric signs. The factorial is forced by matching two named halves, which is the precise structural reason the naive sign-balance inference fails. It is not a numerical argument about a fifth Fermat prime or a proof of Chan–Pak.

Connections: [S325 rank-one and nested repetition law](https://github.com/eliottcassidy2000/each-problem/commit/f179ff18d618a4498f0c27331398f7d7e853068b), [S326 score-weight entropy bill](https://github.com/eliottcassidy2000/each-problem/commit/96c52b2db827cc4b4a1810d2585e0007a31526af), [S317 signed class determinant](https://github.com/eliottcassidy2000/each-problem/commit/062820fc4ff6f4752ae2da0db246cbdeead35240). Here the determinant's matching support is a direct physical consequence of the shifted upper triangle.

Independent reviews: PASS on the entropy expansion and summed remainder (including data-processing monotonicity), and separately PASS on the determinant pairing, sign and factorial enumeration.