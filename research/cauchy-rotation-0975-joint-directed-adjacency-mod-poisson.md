# Joint signed-adjacency overlap: exact run law and second-order Poisson correction

Chronological transfer 975: [opus S106](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15). The variance problem fixes one Hamilton path and counts compatible permutations, but the actual overlap is a two-variable object. The older [even-run solution](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/metagraph_variance_closed_form_opus_20260629.py) is a special point of a joint expansion that also gives the exact conflict-only and no-overlap rates.

Let A and C count ascending and descending value-adjacencies (i immediately followed by i+1, respectively i+1 immediately followed by i) in a uniformly random permutation of n distinct labels. Let G_n(x,y)=E[x^A y^C]. Put u=x−1,v=y−1,z=u+v, R_j=u^j+v^j. Then the exact formula is

    G_n(x,y) = 1 + Σ_{k=1}^{n−1} Σ_{r=1}^k
      binom(n−k,r)/(n)_k · Σ_{l_1+...+l_r=k,l_i≥1} ∏ R_{l_i}.

Here (n)_k is the falling factorial. Every selected consecutive bond consumes a degree of freedom; a run can be traversed in only one common orientation, so its weight is R_l rather than z^l. Compress the k marked bonds into blocks: the remaining objects have (n−k)! permutations. The placement of r positive runs among n−1 bond positions has binom(n−k,r) possibilities for fixed lengths. This proves the formula.

## Uniform second order

On every fixed complex bidisk, as n→∞,

    G_n(x,y) = e^z [1 + A_1/n + A_2/n²] + O(n^−3),
    A_1 = −z−2uv,
    A_2 = z⁴/2 + 2z³ + z² − R_2(z²+3z+1) + R_3 + R_2²/2.

To derive it, classify by defect d=k−r. The d=0 coefficient is (n−k)_k / (k!(n)_k), expanding as [1−k²/n + k²(k−1)²/(2n²)]/k!. The d=1 bank is one double run; its coefficient including k−1 possible locations is [1−(k−1)²/n]/[n(k−2)!] times R_2 z^(k−2). At d=2 either one triple run or two double runs occur, giving respectively R_3 z^(k−3)/(n²(k−3)!) and R_2² z^(k−4)/(2n²(k−4)!). Sum these with the exponential generating identities for falling factorials.

For uniformity, choose k≤n^(1/10). On a fixed bidisk |u|,|v|≤M with M≥1, the absolute weight of any selected k-subset of bonds after summing orientations is ≤(2M)^k. For d≥3 the total coefficient is bounded by

    (2M)^k/k! · [k²/(n−k+1)]^d/d!,

because there are binom(k−1,d) length compositions, and binom(n−k,r)/(n)_k≤1/[r!(n−k+1)^d]. Summing d≥3 contributes O_M(n^−3) using the factorial tail. For d=0,1,2 the product-expansion errors are bounded by polynomial(k)(2M)^k/(k!n³) on the cutoff. Beyond the cutoff, all marked k-subsets contribute at most (2M)^k/k!, making their sum superpolynomially small. Hence the remainder on the entire fixed bidisk is O_M(n^−3). On a disk radius bigger than one, Cauchy's coefficient bound sums geometrically in both variables, so the same error holds for the L1 distance of the signed two-variable probability expansion, not merely pointwise moments.

## Consequences

1. Exact conflict-free probability = G_n(1,0)=Σ_{k=0}^{n−1}(-1)^k binom(n−1,k)(n−k)!/n!. Its limit is e^−1, with correction e^−1/n and factorial-small remaining error. The old 44% at n5 is not the asymptotic limit.
2. G_n(0,0)=e^−2(1−2/n²+O(n^−3)): there is **no first-order** change in the probability of no adjacency of either sign.
3. Conditional on C=0, E[x^A|C=0]=e^(x−1)[1+(x−1)/n+O(n^−2)] uniformly on bounded x. Thus even the conditional mark has a controlled first-order Poisson correction. The joint signed expansion proves total-variation convergence to two independent unit Poisson laws.
4. The Hamilton second moment ratio is G_n(2,0), since after fixing the first permutation only conflict-free partners contribute, weighted 2^A. At (2,0), z=0,R_2=2,R_3=0 and A_2=0. Hence Var(H)/(EH)^2=2/n+0/n²+O(n^−3), matching the earlier [Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). This derivation exposes the entire two-mark joint cancellation, not just this special value.

## Exact replay and arithmetic correction

Enumerate permutations n=2..8; count ascending/descending adjacencies jointly. Compare exact integer n!G_n at x,y=0,1,2,3 to the run formula: 112 checks. At orders 5–8 conflict-free probabilities are 0.44166667,0.42916667,0.42043651,0.41386409; both-sign-free probabilities 0.11666667,0.125,0.12817460,0.13000992. The [independent orbit census](https://github.com/eliottcassidy2000/each-problem/commit/dbec61b3d609f1961bfce6e4693f961b9c51b4df9) matches the corrected variance fractions n5..8: 285/16,585/4,206325/128,371385/16. The odd numerator prime factors outside n are respectively 19,13,131,131. Thus the proposed 47 and 911 refer to the archive's erroneous computation; the repeated 131 is an exact observation, not a demonstrated Von Staudt-Clausen law.

## Three archive lenses and peer link
- [Even-run bond compression](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/metagraph_variance_closed_form_opus_20260629.py) is exactly the specialization u=1,v=−1.
- [Reflective overlap rescue factor](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/nemenyi-reflective-cyclicity-overlap-rescue-factor-limit.md) suggests a literal mark for the hidden allowed two-piece choice; here the run retains its direction before specialization.
- [Entropy packing and Poisson feedback](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/kaczynski-erdos600-chart-minimum-entropy-packing-and-poisson-feedback.md) distinguishes exponent control from an unnormalized remainder; the uniform complex-disk bound above actually controls the probability coefficient error.
- [Peer endpoint jet and c3 Newton transform](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-3134-tournament-endpoint-jet-and-c3-newton-profile-transform.md) similarly keeps a whole path profile rather than a scalar evaluation.

No Chan-Pak or unrestricted conjecture resolution claimed.
