# Pure-blue labeled / marked-path measures and Hamilton-height fluctuation

Source: the all-order pure-blue SCC classification, https://github.com/eliottcassidy2000/each-problem/commit/f8f26f314f2f145ffdfb9a2290ad43c3bce5545e ; class-height enumeration https://github.com/eliottcassidy2000/each-problem/commit/8f5f8e2ef26eadeb034950cbf9daecd85fabd50f ; Hadamard's independent fixed-prefix/suffix proof https://app.slack.com/archives/C0CR5PHT4LR/p1798858990271359 . The strong founders are 1,C3,C5 and each class is w C reverse(w), with outer letters 1,C3 and middle empty,1,C3,C5. The classification concerns reversal anti-automorphisms of every Hamilton path, not Hamilton-count extremality.

Let j count triangle pairs. The automorphism group is the direct product of automorphism groups of named SCCs, since SCC order is intrinsic and cannot be permuted. Aut(C3)=3, Aut(C5)=5 for the regular five-tournament (rotation group; fixing one vertex fixes both named two-site shores in their transitive orders). Thus |Aut|=9^j times center factor 1,1,3,5. Hamilton path count H=9^j times center factor 1,1,3,15. The latter follows by concatenation along the SCC chain.

Consequently the **exponential generating function of labeled pure-blue boards, with real Hamilton moment s**, is

 F_s(x) = Σ_{n>=0} x^n/n! Σ_{T on [n], PB} H(T)^s
        = [1+x+3^(s−1)x^3+(15^s/5)x^5] / [1−x²−9^(s−1)x⁶].

Proof: each isomorphism class has n!/|Aut| labelings; weight H^s/|Aut| factors over the palindrome. In particular s=0 is the labeled EGF (outer pair weight 1/9), and s=1 the board-plus-marked-Hamilton-path EGF (outer weight 1 and C5 center weight3). At fixed n, each non-C5 class has exactly one Hamilton-path chart modulo automorphism, each C5-center class exactly three. This gives the all-order marked-chart count (1+x+x³+3x⁵)/(1−x²−x⁶), distinct from ordinary class count. In the path-marked labeled model, all half-words of a fixed center are uniform over classes; in the uniformly labeled PB model they are exponentially tilted against triangle pairs.

## Asymptotic Hamilton-height law

For u>0 let ρ(u)∈(0,1) solve ρ+uρ³=1. Set
 μ(u)=(1−ρ)/(3−2ρ),
 σ²(u)=ρ(1−ρ)/(3−2ρ)^3.
At n=2r or 2r+1, under uniform PB isomorphism classes take u=1; under uniform labeled PB boards take u=1/9; under uniform labeled PB board-with-path pairs take u=1. In all three models,
 (j−μ(u)r)/sqrt(σ²(u)r) converges in law to N(0,1).
Since log H=j log 9 + a bounded center contribution, the same statement gives the Gaussian limit of log H after multiplying center and scale by log 9.

Proof: the half-word coefficient generating function is 1/(1−z−u z³); the odd-order center introduces a positive polynomial numerator in z, with coefficients depending on the measure but not on j. Mark j by v, replacing u by u v. At v=1 the denominator has a simple unique root ρ of minimal modulus: |z+uz³|≤|z|+u|z|³, and equality at modulus ρ implies both terms aligned positively, forcing z=ρ. The root and residue are analytic for complex v near 1 by implicit differentiation, with uniform exponential remainder from the other roots. Thus the moment generating function has exponential part [ρ(u)/ρ(u e^t)]^r times an analytic prefactor converging to 1 at t=0, uniformly near t=0. Differentiate log ρ: −d logρ/d logu=μ, dμ/d logu=σ². Expanding at t=iξ/sqrt(σ²r), subtracting the mean term, gives exp(−ξ²/2), proving the asserted CLT. This also proves mean μr+O(1), variance σ²r+O(1).

Numerically:
- uniform labeled: ρ=.91490784153366, μ=.07271688505396, σ²=.04858520842865; log H/n→.07988766351395 in probability.
- uniform class or path-marked labeled: ρ=.68232780382802, μ=.19425400402459, σ²=.04956151754045; log H/n→.21340983594440.
Thus conditioning on an actual Hamilton path changes the leading Hamilton-height exponent, even in this rigid family. In the uniformly labeled PB model E[H^s] is exactly the ratio of [x^n]F_s to [x^n]F_0. Its exponential rate per vertex is (1/2)log(ρ(1/9)/ρ(9^(s−1))) for fixed real s. There is no interpretation of this restricted law as a theorem for all tournaments.

The labeled density among all tournaments is exactly n![x^n]F_0 / 2^binom(n,2). In particular this class occupies a vanishingly small fraction even while its internal heights have the nontrivial law above.
