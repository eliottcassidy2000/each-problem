# S5979 — full overshoot-phase staircase and logarithmic saving for actual future minima

[Source: tensor parity and rank budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_tensor_rank_budget_20261209/README.md). The source already proves the critical entropy bound for every forward-invariant injective set, including divergent orbits, and unconditional reciprocal summability. S5974 extended it uniformly to finite simple segments. No novelty is claimed for this recovered result. Here refine the *record-minimum* subpopulation with the sharper all-prefix count from S5970, and resolve the full terminal odd-count distribution rather than just its mass. These are exact counting statements, not a uniform descent proof.

## 1. Record minima cost one extra logarithm

Let γ=H₂(α), α=log2/log3, λ=2^γ. On an actual divergent orbit let S_j=o_j log3−j log2. As in the source, reciprocal summability implies S_j→+∞. Thus there are infinitely many distinct times j which are strict future minima of S (equality at distinct times impossible by unique prime factorization). From each such start every relative coefficient prefix survives; it lies in the pure tree. A distinct source lying in [2^k,2^(k+1)) has exactly one of the C_k allowable parity words by the dyadic bijection. S5970's uniform theorem C_k=Θ(λ^k/k^(3/2)) consequently gives

# {actual future coefficient-minimum starts ≤X} = O(X^γ/(log(2X))^(3/2)).

The same upper bound holds for actual future-HEIGHT minima on a nonrepeating infinite orbit, because their next k steps cannot descend below the start. The earlier first-slope-crossing polynomial bias bound ensures that for all sufficiently large starts n∈[2^k,2^(k+1)), a coefficient drop by k is already a true descent. Thus these starts too lie in the same pure-word shell. No assumption that all trajectory nodes are minima, or that these bounds are attained by a real orbit. In a finite simple path, apply the same test only to minima with at least k subsequent observations; at most k terminal positions lack that horizon in each shell, a negligible O(log² X) added to the count through X.

Summing the marked bound on shells, the reciprocal sum of such future-minimum starts above X is O(X^(−(1−γ))/(log(2X))^(3/2)). It saves an exact logarithm against the source's all-orbit tariff. This gives a finite certificate budget for the record spine; other vertices may require their own allocation.

## 2. Exact terminal odd-count receiver, including every phase jump

Set t=log(α/(1−α)), σ²=α(1−α). Let C_(n,r) count length-n pure survivor words with exactly r odd symbols. Normalize a_(n,r)=λ^(-n)C_(n,r). The quantity d=r−α n is the terminal surplus above the coefficient wall. Regard a_n as a finite atomic measure on d≥0 with these masses; a_0 is the atom at 0. Let b_n measure have masses λ^(-n)binom(n,r)/n at d>0. The bivariate Sparre Andersen/Spitzer identity yields

A(z)=exp_* B(z), n a_n=Σ_{i=1}^n i b_i * a_(n−i),

where multiplication of coefficient measures is convolution in surplus and addition of word lengths. The standard scalar identity (see [Bauer–Godrèche–Luck, appendix A](https://arxiv.org/abs/cond-mat/9905252)) applied to a Bernoulli parameter weighted by a variable x proves the polynomial identity in odd-count variable; evaluating every positive x suffices. Thus the marked relation is exact, not an independence assumption about an arithmetic trajectory.

For any FIXED M>0, uniformly over attainable d=r−αn in (0,M], endpoint Stirling gives

i b_i(d) = e^(−t d)/sqrt(2πσ² i) · (1+O_M(1/i))

for d in the matching i-lattice. Define the cumulative amplitude on the actual real surplus axis

F(D) = e^(−tD)/sqrt(2πσ²) · Σ_{j≥0} Σ_{d'<D} a_j(d') exp(t d')    (D>0).

Then **uniformly for 0<d≤M on the n-lattice**,

n^(3/2) a_n(d) = F(d) + O_M(n^(-1/2)).

The strict inequality in F is intentional: a zero terminal surplus in a nonempty block is impossible for irrational α. At a given n,d and j<n, d−d' automatically belongs to the required (n−j)-lattice, so every positive such difference is legal as a binomial endpoint, for large n−j. No averaging over a notional independent random phase.

Proof: use the exact recurrence as in S5970. For j≤n/2, replace sqrt(n)(n−j)b_(n−j)(d−d') by e^(−t(d−d'))/sqrt(2πσ²), with uniform error O_M((j+1)/n); otherwise both are zero if d'≥d. The total a_j mass is O(j^−3/2) from S5970 (derived directly by the convolution bound). Thus the error sum is O_M(n^−1/2). For i=n−j≤n/2, the entire j measure mass is O(n^−3/2); Σ_i i ||b_i||=O(sqrt n), so the tail contributes O(n^−1/2) after sqrt n scaling. The omitted F tail also costs O(n^−1/2) by summability. This proves the claim including near-boundary d→0+.

**Dense marked staircase and exact decoder.** On every compact subinterval of (0,∞), exp(tD)F(D) is an increasing bounded pure-jump cumulative function (uniform convergence of the positive measures). Each admissible (j,r) contributes a unique real label D=r−αj, since α irrational. The right-limit minus left-limit jump of F there is EXACTLY a_(j,r)/sqrt(2πσ²). These labels are dense in (0,∞): for each nonnegative integer h the minimum feasible surplus δ_j=ceil(αj)−αj is dense in (0,1), and for large j, δ_j+h remains feasible (take all odds first). Thus the full weight-refined count table can be reconstructed from the amplitude jumps on a real staircase. The scalar profile in S5970 reads only sum over r at each j; this sharper receiver retains the entire terminal deficit distribution. Summing F across the matching integer-spaced surplus lattice gives the earlier amplitude G({αn}) by geometric summation (use the strict phase convention at a coincident endpoint).

## 3. Conditional endpoint distribution is tight, with explicit phase dependence

For any η∈(0,t), exponentially weight the atomic measures by exp(ηd). The weighted b_n has total O(n^−3/2) by the same first binomial term and geometric tail ratio (tilt changes the exponent from t to t−η>0). The exponential convolution identity and the one-largest-part argument in S5970 show weighted total a_n=O(n^−3/2). Its unweighted mass is bounded below by c n^−3/2 (S5970), hence among pure survivor words the probability of surplus≥M is O_η(e^(−ηM)) uniformly in n. In particular their endpoint slope 3^d has a tight limiting phase-dependent law, not an unbounded hidden multiplicative factor.

Along any sequence with θ_n={αn}→θ off the dense orbit {αj}, the limiting conditional distribution is on d=1−θ+h, h=0,1,..., with probability F(d)/G(θ), from the uniform compact refinement and tightness. At a marked phase use the appropriate one-sided limits: the amplitude's genuine jumps cannot be averaged away. This concerns uniform full-cylinder WORDS, not time frequencies sampled along a single orbit. The future-minimum bound in section 1 is only an upper bound on actual records inside that dictionary.

## Replay

Exact bivariate recurrence checks all 3,320 word-weight coefficients through n=80, independently computing pure words by the elementary Pascal recurrence with the prefix wall. The n10 nonzero counts at r7,8,9,10 are 30,25,8,1 (total64, agreeing with the scalar data). A separate floating DP through n=5000 found the predicted terminal-phase variation; at n=5000, least surplus≈.351232, actual normalized count≈1.01081, truncated F≈1.00405; next surplus≈1.351232 yields 2.11667 versus 2.08131. These finite numerical comparisons are illustrative, not a proof of the error.

```js
const N=80;let choose=[[1n]],A=[[1n]],F=[[0n]],p3=[1n];
for(let i=1;i<=N;i++)p3.push(3n*p3[i-1]);let checks=0;
for(let n=1;n<=N;n++){let C=Array(n+1).fill(0n),U=Array(n+1).fill(0n),V=Array(n+1).fill(0n),T=1n<<BigInt(n);
 for(let j=0;j<=n;j++){C[j]=(choose[n-1][j]??0n)+(choose[n-1][j-1]??0n);
  if(p3[j]>T){U[j]=(A[n-1][j]??0n)+(A[n-1][j-1]??0n);V[j]=C[j]}}
 choose[n]=C;A[n]=U;F[n]=V;
 for(let r=0;r<=n;r++){let z=0n;for(let i=1;i<=n;i++)for(let j=0;j<=i;j++)if(j<=r&&r-j<=n-i)z+=F[i][j]*A[n-i][r-j];if(z!==BigInt(n)*U[r])throw Error("moment recurrence");checks++}
}
console.log(checks,A[10].map(String));
```

Structural roots: S5970's phase-only density and natural boundary, S5974's exact debt extremizer versus typical tilted height, S5972's two-probe continuation table. Littlewood's golden stem microcanonical local Gaussian is a complementary physical count; Cauchy's exact weighted section strata also separate aggregate counts from named alphabets. Lagrange independently recovered the earlier critical entropy packing estimate; the new result here is the sharper selected-record tariff and weight-resolved uniform phase decoder. No absence of positive integer survivor follows from these counting estimates.
