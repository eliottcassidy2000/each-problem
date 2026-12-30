# S279 / transfer 649 — primitive physical affine cube: exact gap law and Cantor limit

Source stable S245, Nov10, chronological index5296 (649/5415), frozen math pin 7aa86d85a019c1b5744e217af7c38e608234b470. Read [THM-5117](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5117-physical-cut-switches-reversal-cancellation-and-primitive-sparse-cubes.md), [5118](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5118-synchronized-source-blocks-and-palindromic-defect-inverse.md) and [5119](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5119-commuting-gap-projections-and-fixed-apex-run-budget.md). We refine the first actual source construction. The source proves a 2^k-point affine cube of strong tournaments of order 7k+1 whose coefficient gcd is 2 and minimum spacing is 50*37^(k-2). The following is the entire gap law, not just its minimum.

Let k>=2, S=37^(k-2), coefficients c_1=-74S, c_2=124S, and for i>=3
c_i=S t_i, t_i=b_(i-1)/37^(i-2),
where b_1=124, h_1=13, h_(j+1)=37h_j, b_(j+1)=704b_j+14492h_j. Define λ=37/704 and B=271104/667, Q=188396/271104. Solving the recurrence gives
b_j=B 704^(j-1) -(188396/667)37^(j-1).
Thus t_i=B λ^(-(i-2)) -188396/667 (i>=2).

## 1. Exact finite histogram

Put g_i=t_i-74-sum_(j=2)^(i-1)t_j for i>=3. The sorted physical cube has nearest-neighbor gap sizes (in units S):
* 50 with multiplicity 2^(k-2);
* 74 with multiplicity 2^(k-1);
* g_i with multiplicity 2^(k-i) for i=3,...,k.

Proof: replace the negative coefficient by its magnitude by translating the entire cube, so the first two positive coefficients 74S,124S yield gaps 74S,50S,74S. Every later coefficient is greater than the whole previous span: t_3=275692/37>198, and t_(i+1)> (704/37)t_i>19 t_i. Inductively the previous span is <2t_(i-1), starting at i=3. A new coefficient produces two identical sorted stacks separated by one gap c_i minus the previous span. All prior gaps double their multiplicities, proving this list, with sum 2^k-1. The g_i are strictly increasing and distinct from 50,74, since the factor >19 dominates the partial sums. In particular g_3=268366/37. The exact physical counts are not arbitrary integer sums: each choice is inherited to be an actual strong tournament in the source.

Direct BigInt sorting of all cubes k=2,...,15 checked all 65,518 consecutive gaps against the formula. A compact recurrence replay uses sorted lists V=[0]; append V+c_i and merge, then count gaps. At k=3 the raw sizes are 1850 multiplicity2, 2738 multiplicity4, 268366 multiplicity1.

## 2. Count-weighted local limiting gap law

Select one consecutive gap uniformly (not a length-weighted point). Divide its size by S. As k grows the limiting gap law has atoms 50 (mass 1/4), 74 (mass 1/2) and g_i (mass 2^-i), i>=3. Total variation convergence follows by removing the geometrically small missing tail and renormalizing. Since
g_i ~ B (1-2λ)/(1-λ) λ^(-(i-2)),
the tail probability is comparable to x^-α with α=log(2)/log(704/37)=0.2352953216389... . Hence moments of order q>=0 are finite exactly for q<α. For q=α the finite histogram moments grow linearly in k; for q>α they grow geometrically with ratio λ^-q/2. This follows by substitution into the geometric atom weights. These are exact count-weighted statistics; selecting a uniform integer in the full range instead would give a different, length-biased result.

## 3. Macroscopic marked Cantor distribution

Subtract the source cube's constant location and divide by B*704^(k-2). Write the positive-choice bits in reverse order ξ_j, j=0,...,k-2, and the first bit ξ_* for the original negative coefficient. The normalized value is exactly
sum_(j=0)^(k-2) ξ_j λ^j - λ^(k-2) [ Q sum ξ_j + (74/B) ξ_* ].
The correction is O(k λ^(k-2)), uniform over every physical choice. Couple with independent infinite fair bits. The limiting distribution and its support are those of the series Z=sum_(j>=0) ξ_j λ^j, with an explicit uniform error O(k λ^(k-2)). Since λ<1/2, the two similarity branches z↦λz and z↦1+λz have disjoint compact images. At depth m the 2^m intervals have diameter λ^m/(1-λ) and positive gaps proportional to λ^m. Covering by cylinders gives dimension ≤α; the uniform measure assigns mass 2^-m to each, and an interval of radius comparable to λ^m meets a bounded number, so mass ≤C r^α and the dimension is ≥α by the elementary mass distribution argument. Thus the support has exact Hausdorff dimension α. The primitive gcd-2 stock has an exponentially sparse, fully specified fractal support, not an approximate interval.

The same α governs microscopic gap moments and the macroscopic support geometry, but these are different scale limits. This is a precise discrete→continuous bridge for the physical integer family, not a statement about the transcendence of Cassidy's constant or Hardy's conjecture.

Archive connections: [the Basel packet coordinates](https://github.com/eliottcassidy2000/math/blob/f93477091486c02ba244ce88eb2148f7fa92d459/05-knowledge/hypotheses/HYP-2229-basel-pi-family-carrier.md) distinguish the moment from the carrier; [the two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md) separates the microscopic correction from the full coordinate; [gap-weighted Gilbreath decoding](https://github.com/eliottcassidy2000/math/commit/6fa96248ead3feef9f92cee372addacb9d86b482) motivates distinguishing weight by count from weight by phase mass. The peer's [actual GLn rank debt and compression budget](https://github.com/eliottcassidy2000/each-problem/commit/8b3338eb361f1b6f934b2deaf54506b5b54e5a8b) likewise distinguishes recovering the hidden coordinates from scalar coincidences.

Next: do nonuniform orderings of these physical modules reduce the largest gap exponent without destroying primitiveness? This theorem does not cover arbitrary switch architectures and does not establish Chan–Pak.
