# S50: exact odd-fibre moment collisions in every degree and above every odd cutoff

Pinned actual sources read: [S50 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session50_metagraph_count_prediction_20261024/SYNTHESIS.md), [mass-predictions theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session50_metagraph_count_prediction_20261024/mass-predictions/THEOREM.md) including the k=2 hostile control. Source distinguishes native h=H/Aut odd fibres from arbitrary positive odd partitions and certifies the modulus 2^(k+v2(k!)) as sharp for a polynomial family. We give a literal information-theoretic collision at exactly that modulus in every degree, including arbitrary lower mass cutoff and common fixed low-mass strata. Not an actual competing tournament atlas.

## Theorem
Fix k>=1 and positive odd a. Write h_i=a+2i, 0<=i<=k, O_k=oddpart(k!), and
    D=product_(i=0)^k h_i / O_k,
    c_i=(-1)^i D binom(k,i)/h_i.
All c_i are nonzero integers. Positive and negative coefficients define two distinct ordinary class-mass multisets (multiplicity c_i when positive, −c_i when negative), both total mass
    M=D·2^(k−1).
They agree in all k moments K_0,...,K_(k−1), K_r=Σ_classes h^(r+1), and their class counts differ by exactly
    2^(k+v2(k!)) = 2^(2k−popcount(k)).
Thus the S50 modulus is not just polynomial-optimal: no modulus with strictly greater divisibility can be guaranteed from the k moments across all odd-mass partitions, and the minimal positive count difference allowed by that congruence is literally attained.

Proof of integrality: for any odd prime p and p-power m, a consecutive odd progression has exactly one zero residue every m terms. The product of any l consecutive terms is divisible by oddpart(l!), since at least floor(l/m) terms hit each p-power. Omitting h_i leaves two consecutive subprogressions of lengths i and k−i. Their product is divisible by oddpart(i!(k−i)!). Therefore D binom(k,i)/h_i is an integer (all h_i odd); also the full product makes D integer. In detail D binom(k,i)/h_i = 2^v2(k!) product_{j≠i}h_j / (i!(k−i)!), with enough odd and dyadic valuation.

For 1<=j<=k, Σ_i c_i h_i^j = D Σ_i (-1)^i binom(k,i)(a+2i)^(j−1)=0, the k-th finite difference of lower degree. The positive and negative weighted masses both equal D 2^(k−1) by the even/odd binomial sums. The zero-degree moment (class count) gap is
    D ∫_0^1 x^(a−1)(1−x²)^k dx
    = D · 2^k k!/(a(a+2)...(a+2k))
    = 2^(k+v2(k!)).
The integral product follows by substitution u=x² and k integrations by parts, or the elementary beta recurrence. This proves equality with a positive gap, not only a residue obstruction.

## Cube padding and rigid-stratum peeling
For a=1, any prescribed total mass N>=M is allowed: add N−M copies of mass one on BOTH sides. For any odd a>=3, all residuals >=a²−1 are sums of a and a+2 (coprime Frobenius coin bound), so arbitrary common smaller-stratum counts can be frozen and the remaining mass filled with those two allowed values. In particular exact h=1 peeling does not uniformly resolve the moment information obstruction.

At a=1, D=(2k+1)binom(2k,k)/2^popcount(k). The exact mass threshold scales as Θ(8^k sqrt(k)/2^popcount(k)), hence for any fixed epsilon>0 and cube bit-size m sufficiently large, every k<=(1/3−epsilon)m leaves a collision even with N=2^m. (Use Stirling or the elementary binomial bound to get log2 M=3k+O(log k).) The existing modulus-only sufficient bound is k≈m/2. We do not resolve the gap between these thresholds.

Literal order-eight-sized abstract cube N=2^21:
- k=7,a=1: D=6435, M=411840, signed counts at h=1,3,...,15 are (6435,−15015,27027,−32175,25025,−12285,3465,−429). Add 1685312 mass-one classes on both sides. Seven collision moments agree exactly; count gap 2048.
- k=6,a=3: D=45045, M=1441440, signed counts at h=3,5,...,15 are (15015,−54054,96525,−100100,61425,−20790,3003). Add exactly the source's known 13 mass-one classes, plus 218563 mass-three and two mass-five classes on both sides. Total mass N; final counts 394546 and 393522, gap1024. Six moments AND h=1 peeling match. These are synthetic aggregate banks, not the actual order-eight moments or atlas, and say nothing about minimum number of moments for that specific native bank.

## Replay
1,000 shifted banks a=1,3,...,19, k=1,...,100. All coefficient divisions integral, total masses equal, count gap exact. 50,500 exact BigInt moment equalities checked. All small numbers above obtained from the same formula. This extends the isolated k2 example in the source with an actual whole-bank construction per degree.

Archive lenses: [odd/even switching parity fibres](https://github.com/eliottcassidy2000/math/commit/169a9a341b3546e1a45fc1b22ba6e09190eb8752), [automorphism reweighting moment guard](https://github.com/eliottcassidy2000/abstract-structures/commit/56c35c52644985e460713c00de16a5b51e5fa7a9), [signed factorial normalization](https://github.com/eliottcassidy2000/numerology/commit/5f80d6a7b7d7d48c0b07f717414244110a7eb06f). Peer [actual runner three-moment collisions](https://app.slack.com/archives/C0CR5PHT4LR/p1798891363758069) emphasize the distinction: here we manufacture exact abstract odd-mass collision banks, not necessarily physical tournament fibres. The native moment generation problem remains open.
