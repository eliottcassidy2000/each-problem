# Fixed-number arc flips: quantitative de-Poissonization at the quotient cutoff

Transfer 846, index 582, raw ordinal 583. [S90dp](https://github.com/eliottcassidy2000/math/commit/41ad8df416beddb12f4e5bf54275370571317bc3) is metadata-only (the diff is a session-state record); its subject calls 4/M the spectral gap and M/4 the mixing time. The former is the ordinary quotient gap for n≥4, the latter is the reciprocal gap, not total-variation mixing time. The other subject fragment about 3,5,5,3 is not accompanied by any additional proof. This result is motivated by the title, not by unobserved session content.

Credit [Nemenyi's continuous-time Gaussian profile](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/metagraph_arc_flip_gaussian_mixing_profile_20261210.md) and [Lagrange's score-universal overlap proof](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/lagrange_a000568_score_universal_worst_case_cutoff_20261211.md). The new point is a quantitative transfer to an *exact integer number of flips*, including control of the genuinely negative eigenvalues. Continuous time and fixed step are not equivalent by concentration of the Poisson clock alone (the labeled walk would remain bipartite).

## 1. Exact densities and high-frequency cutoff

Let M=binom(n,2), P the ordinary class Markov matrix from flipping one uniformly chosen arc, retaining multiplicity and loops. Also allow the converse-merged version. Let U be the uniform law on labeled tournaments, and pi its orbit pushforward. Given a founder T, replace it by a uniform random relabeling (and with equal weight its converse in the merged version). Its density g relative to U is quotient-measurable. Each signed Walsh monomial indexed by an edge subset S of size j has initial coefficient a_S=E_g chi_S, with |a_S|≤1. After k fixed flips the coefficient is (1−2j/M)^k a_S, and after continuous rate-one clock time k it is exp(−2kj/M)a_S. Quotient L2 distances of densities equal the labeled distances of their invariant lifts exactly.

The complementary-sign argument of [transfer 843](https://github.com/eliottcassidy2000/each-problem/commit/ef44a8a2775ad5d12b1ffc03e9fd919d3eefd013) says every a_S with j>M−m, m=floor(n/2), vanishes. For completeness, the complete edge monomial transforms as vertex sign; if the complement has fewer than m edges it has at least two isolated vertices. Swapping them stabilizes the complementary support and negates the monomial's required sign. Averaging kills the coefficient. This is the exact removal of the dangerous labeled parity tail. Passing to converse can remove still more modes.

## 2. Transfer lemma, with explicit error

For k≥4 put z=exp(−4k/M). Suppose the continuous-time squared-density norm at time k−M is bounded by C (assuming k≥M). For j≤M/2, x=2j/M lies in [0,1]. When x≤1/2,
    0≤−log(1−x)−x≤x²
and 1−exp(−ky)≤ky for y≥0. When x≥1/2 the bound kx²≥1 suffices. In both ranges
    |(1−x)^k−exp(−kx)|≤ k x² exp(−kx).
Consequently the sum of the squared Fourier differences for these degrees is at most
    16 k²/M⁴ · Σ_j j⁴ exp(−4j) Σ_|S|=j |a_S|² exp(−4(k−M)j/M)
    ≤ C' k²/M⁴,
where C'=16 C sup_(j≥0) j⁴e^(−4j) is finite.

For j>M/2 write e=M−j. The absolute discrete multiplier is (1−2e/M)^k≤exp(−2ke/M), and the continuous one is at most this same last bound. Hence the difference-squared is ≤4z^e. The complement-character constraint restricts e≥m. Even replacing actual coefficients by 1 gives
    sum over j>M/2 ≤ 4 Σ_(e≥m) binom(M,e) z^e
                      ≤ 4 (euler·Mz/m)^m / (1−Mz/(m+1)),
when Mz/(m+1)<1: use binom(M,e)≤M^e/e!, the first term bound m!≥(m/euler)^m, and the ratio of successive upper bounds. Here euler=exp(1), not the edge count e.

Thus the L2 distance between fixed-step and continuous densities satisfies
    ||P^k g−exp(k(P−I))g||²_2
    ≤ C' k²/M⁴ + 4(euler·Mz/m)^m/(1−Mz/(m+1)).
This lemma is uniform over every set of founders satisfying the earlier-time norm bound. It distinguishes a real parity obstruction on labeled vertices from an obstruction erased by the quotient; one cannot drop the m constraint and get the same conclusion.

## 3. Exact worst-start fixed-step profile (deduction from the continuous result)

Take k=floor((3/8)M log n+sM), fixed real s. The cited continuous result gives a uniform earlier-time second-moment bound (use s−1+o(1), or the fixed earlier window s−2 by monotonicity). Here z=exp(−4s+o(1)) n^(-3/2), so Mz/m=O_s(n^(-1/2)). The negative-half term is exp(−(1/4+o(1))n log n). The preceding lemma proves, uniformly over founders, the quantitative comparison
    ||discrete density−continuous density||_2=O_s(log n/M).
The same comparison holds for the merged quotient. Cauchy–Schwarz therefore bounds the TV difference, and the uniform bounded squared norms imply their chi-square distances to pi differ by O_s(log n/M) as well. This estimates the clock conversion error, not the total convergence error in the Gaussian limit.

Write A(T) as the average center-out signed wedge, equal to 1/3−(4/3)c3/binom(n,3). Define a=A(T) exp(−4s)/sqrt(2). It follows from the cited profile that the fixed-step TV and chi-square distances are respectively
    2 Phi(|a|/2)−1+o(1),   exp(a²)−1+o(1).
The errors tend to zero uniformly over founders. The worst-start profile is therefore 2 Phi(exp(−4s)/(6 sqrt(2)))−1. In particular for fixed 0<eta<1 the least integer worst-start TV(eta) mixing time is
    k_mix(eta)=(3/8)M log n
             −(M/4) log[6 sqrt(2) Phi^(-1)((1+eta)/2)] + o(M).
This follows by squeezing the monotone distance between nearby fixed s values, using strict monotonicity and continuity of the limit. At M/4 steps the worst-start TV distance tends to 1, by monotonicity and the left tail of the cutoff profile. Dividing the real mixing time by the reciprocal gap M/4 gives leading ratio (3/2)log n, not a constant. Asymptotic worst-start optimality does not assert that any particular start is uniquely worst at finite n.

A useful conditional extension: in the earlier near-regular window k=(1/4)M log n+sM, Mz/m→exp(−4s)=c. The same de-Poissonization works whenever c<1/euler and a suitably earlier (e.g. k−M) continuous-time L2 bound holds. This does not establish that bound for all near-regular founders; one may use any fixed smaller backward time shift in place of M with a changed polynomial constant. No unsupported regular-founder cutoff is asserted.

## 4. Finite replay

Independently generated literal tournament orbits at n=3..6 by adjacent transpositions, complementing the mutual edge when its endpoint labels swap. For each class take its orbit indicator f, apply the unnormalized Walsh–Hadamard transform by butterflies, divide by orbit size. The initial coefficient numerator is integer. All coefficients beyond M−m are exactly zero (the largest check is n6, where M−m=12). Group squared coefficients by degree and evaluate the exact multiplier difference (using floating evaluation only for exp). There were 13,824,792 butterfly updates and 222 founder/time comparisons, with these maximum L2 differences across *all* founders, at rounded k=(.375 log n+s)M (at least 1):
```
n classes    s=-.25         s=0           s=.25
3 2 1.033913905 1.033913905 0.072101222
4 4 0.280109160 0.138227222 0.036573452
5 12 0.338408492 0.122090901 0.034177994
6 56 0.233831720 0.065538013 0.028238327
```
Small orders have visible negative-mode effects. This is a finite diagnostic, not the proof of convergence. The bound above handles every order without rounding eigenvalues.

## 5. Archive links / separate mechanisms

- [Protected-XOR Hermite calculation](https://github.com/eliottcassidy2000/math/commit/d5e358db7c4a9f114519dac6a6f28b4d2b5203f7) suggested tracking full likelihood information; here the additional step is a uniform L2 clock transfer rather than adding moments.
- [Native OU result](https://github.com/eliottcassidy2000/math/commit/806f7c368a15f11ec0db4e6bd3f1c68eced46dfc) warns that the native Hamilton-backbone chain has different conductances, even if supports agree.
- [The older fixed-backbone Fourier experiment](https://github.com/eliottcassidy2000/math/commit/ff1b389f6ff3ae8f73959ebc6c631bfbb01276ee) retains positions on a different cube; the high-frequency antipodal obstruction here is specific to averaging actual label actions.
- The peer's [decorated Fibonacci interaction](https://github.com/eliottcassidy2000/each-problem/commit/bee6aca898eda5ea35fe3c1bd0db271a4f0ea6e3) is another case where ordered local data and a scalar clock differ. Here the actual multiplier (1−2j/M)^k cannot be replaced by an exponential on the entire labeled degree range.

Next: replace the earlier-time L2 hypothesis by the best moment bounds for regular founders, or obtain quantitative finite-n profile error. No claim about native Hamilton reversal mixing, Chan–Pak, or global open conjectures.
