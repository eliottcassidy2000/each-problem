# S213: opposite-end Bernoulli convolution law for the binary cycle comb

[Archived S213 exact quadratic readout](https://github.com/eliottcassidy2000/math/blob/b950ae89a13d8ea1d4f77c630485689c6e1dfcfc/session213/cycle-to-path/PROOF.md) proves the cycle-complete comb's total-path spectrum is sparse and gives its exact negative pair interactions. We use that formula to determine its full limiting distribution over marked binary codes. Here H counts Hamiltonian paths; the m-bit parameter q is uniform among 0,...,2^m-1, with either auxiliary bit tau and either apex orientation v.

## Theorem

Put lambda=2/3, and let U,V be independent copies of the Bernoulli convolution

    Z=(1/3) sum_(j>=0) lambda^j E_j,
    E_j independent fair bits.

Then

    H/3^m converges in distribution to Y=2U(2-V).

The limit does not depend on tau,v (even if they vary with m or q). Its mean is 3/2, variance 51/100, and support exactly [0,4]. The maximum normalized path count tends to 4, not the inherited all-one ray's limit 2. The minimum tends to zero. Near-maximizers must have arbitrarily long leading one strings and trailing zero strings in the precise sense that H/3^m tends to 4 iff both these lengths tend to infinity.

In addition, with beta=log(2)/log(3/2),

    Pr(Y <= delta) = Theta(delta^beta),
    Pr(Y >= 4-delta) = Theta(delta^(2 beta))   as delta decreases to zero.

These are scale bounds for the limiting distribution, not a claim of an absolutely continuous density or a local limit at finite m. The code presentation, rather than distinct path count or unlabelled tournament class, is the sampling measure.

## Proof: factorization of the dominant pair interaction

Let epsilon_i be the bits, least significant first. Define the opposite-end registers

    U_m=(1/3) sum_(j=0)^(m-1) lambda^j epsilon_(m-1-j),
    V_m=(1/3) sum_(j=0)^(m-1) lambda^j epsilon_j.

Both lie in [0,1]. The archived formula is H=B0+sum L_i epsilon_i -sum_(i<j)W_(j-i)epsilon_i epsilon_j, with leading terms L_i=2^(m+1-i)3^i+lower and W_d=2^(m-d)3^(d-1)+lower (see pinned source for all corrections).

After division by 3^m, the leading linear contribution is exactly 4U_m. The leading quadratic contribution for i<j is

    2/9 lambda^(i+m-1-j) epsilon_i epsilon_j,

so its sum is the portion of 2U_m V_m for which the low-end and high-end indices have combined depth <m-1. Extending to the remaining rectangle introduces error bounded by (2/9) sum_(s>=m-1) (s+1)lambda^s = O(m lambda^m). All lower terms in the archived formula contribute O(m 2^m) in the unnormalized count: summing 2^(m-d) over all distances costs at most m*2^m, summing 2^(d-1) costs at most 2^m, the remaining adjacent interaction is O(m), and the linear corrections and constant sum to O(2^m). Therefore uniformly in every parameter,

    H/3^m = 2U_m(2-V_m) + O(m lambda^m).        (1)

Now truncate both registers to their first floor(m/2) bits. They use disjoint sets of independent source bits, and the remaining tails have size at most lambda^floor(m/2). Coupling independent infinite tails proves convergence even in bounded-Lipschitz distance O(lambda^floor(m/2)+m lambda^m). In particular bounded moments converge.

E[Z]=1/2 and Var(Z)=(1/9)(1/4)/(1-lambda²)=1/20, so E[Z²]=3/10. Independence yields E[Y]=3/2 and E[Y²]=4*(3/10)*(23/10)=69/25, giving Var=51/100. The two affine maps z→lambda z and z→1/3+lambda z have overlapping image intervals that cover [0,1], so the support of Z is the full interval. Independence and continuity give the support [0,4]. Taking a word with its upper half all ones and lower half all zeros yields U_m→1,V_m→0 and H/3^m→4. Since both registers are nonnegative and <=1, (1) forbids a larger limiting maximum. The all-zero word gives normalized limit 0.

The identity 4−2U_m(2−V_m)=4(1−U_m)+2U_m V_m implies maximum convergence exactly when U_m→1,V_m→0. A zero in any fixed leading position or a one in any fixed trailing position contributes a fixed positive defect. Conversely unbounded appropriate prefix lengths force both register limits by the geometric tail. This proves the near-extremal address condition.

## Endpoint orders

At scale delta, any Z<=delta forces the first j bits to vanish whenever (1/3)lambda^(j-1)>delta. Conversely forcing the first k bits to vanish ensures Z<=lambda^k. These integer thresholds differ by O(1) in length, giving Pr(Z<=delta)=Theta(delta^beta). Symmetry Z↔1−Z gives the same estimate at 1. Since 2U<=Y<=4U, the lower-tail exponent is beta. For the upper tail, 4−Y=4(1−U)+2UV. If this is <=delta<1, then U>=3/4 and V<=2delta/3; conversely both 1−U<=delta/8 and V<=delta/4 suffice. Independence gives exponent 2 beta. QED.

## Exact and numerical controls

A JS BigInt check on all four variants for all m=1..12 (32,760 inputs) evaluates the archived quadratic formula and verifies

    |H*3^m - 4*A*3^m + 2*A*B| <= 20(m+1)*2^m*3^m,

where A=3^m U_m and B=3^m V_m are exact integers. The maximum ratio relative to (m+1)*2^m*3^m was 3.25 in this finite check; this is not an asserted optimal uniform constant. Separately, a presentation sweep at tau=v=0 over all m=3..16 gives at m=16 normalized mean 1.5072315148, variance 0.5060265962, max 3.7971260808. These are controls from the inherited exact formula, not fresh Hamilton enumeration. Equation (1), not the numerical sweep, proves the asymptotic theorem.

## Dictionary and proof limits

- S204 had opposite-end dyadic uniform factors for a four-register tournament word. The cycle comb substitutes the overlapping 2/3 Bernoulli convolution; the same separation of opposite-end registers now arises from a ternary two-cover interaction, rather than uniform binary expansion.
- The 1/8 Collatz wedge and old 110 rail use a 9/8 rise. Here 3/2 is the inverse overlap scale and the endpoint exponent is log_{3/2}(2); this is an actual self-similar measure with explicit reciprocal rate, not a Collatz trajectory statistic.
- Prior Pi 6/7 Cantor support phase packing gives lower endpoint probabilities from forced digits; this carrier overlaps, so tail exponents do not settle density or normality. Distinguish independent opposite-end addresses from individual path counts.
- Littlewood S153's mixed triangle orbit price provides a related warning: the dominant mixed term must keep the named overlap. Here the resulting normalized product of independent *limiting* endpoint registers is exact in law despite finite correlations.

The archived zero-density upper bound for distinct values still holds. The distribution theorem does not provide a matching lower bound on distinct occupancy, a prime count, or Chan–Pak completeness.
