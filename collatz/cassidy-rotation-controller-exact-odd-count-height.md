# Exact odd-count lower height for an irrational contracting parity controller

**Proved, restricted family.** Extends the [Cassidy/Kempner length mask](https://github.com/eliottcassidy2000/each-problem/commit/7d608fddf23e8ef70c98f5654aaff41bde747f6e) and Euler's [uniform horizon exponent](https://app.slack.com/archives/C0CR5PHT4LR/p1798842916015949). Fix irrational beta and a proper arc J of length p<log_3(2), closed or half-open. For each phase theta let w_i=1_J(theta+i beta). If a positive integer x realizes N letters of this word under the shortcut Collatz map, with k odd steps, then
```
x >= c(beta,J) 2^N / 3^k.
```
The constant is uniform over phases, starting integer, and N. Therefore the least positive start over all phase words of length N has lower logarithmic rate log 2 - p log 3 and upper rate log 2 (every finite binary word specifies a unique residue mod 2^N). Unlike the rate statement alone this finite result keeps the exact odd count.

Proof. Uniform equidistribution of the irrational rotation for interval indicators follows by continuous upper and lower approximation and uniform geometric sums for individual Fourier modes. Hence for some A>=1, 0<lambda<1, every length-j interval mask subword has affine multiplier <=A lambda^j. For a realized prefix,
```
T^t(x) = (3^{k_t}/2^t)x + a_t,
0 <= a_t <= B=A/[2(1-lambda)].
```
Indeed each odd-step additive term 1/2 is propagated by the suffix multiplier, and the geometric bound sums all suffix lengths.

Take integer K>B+1. If x<=K, every realized later state is <=AK+B, so among M+1 successive states some repeats with a gap d in {1,...,M}, M=ceil(AK+B). For each such d the two translates J and J-d beta have a nonempty open symmetric difference, since the proper arc has no nontrivial rotational stabilizer. Every starting phase enters that open set within a common finite H_d by irrational minimality and compactness (open inverse translates cover the compact circle). Set H=M+1+max_d H_d. No x<=K can realize H letters: the two repeated integer states force identical future parity while the respective phases disagree within the observed horizon. Exact boundary hits cannot prevent the contradiction, because the selected symmetric difference is open away from both endpoints.

Now if N>H, at t=N-H the realized positive x_t must exceed K (otherwise it realizes H remaining letters). Thus
```
x >= (K-B)2^t / 3^{k_t}
  >= (K-B)2^{-H} 2^N/3^k.
```
For N<=H, x>=1 supplies the same form with c=min(1,K-B)2^-H. This proves the claim.

This uses exact physical integer repetition, not statistical independence or an artificially rounded trajectory. The original calibrated Cassidy projection has p approximately .0249, so it satisfies the strict drift hypothesis. It does not prove that any ordinary Collatz trajectory admits such a controller. For a general interval rotation the lower and upper logarithmic rates can remain different; deciding the precise least-height rate would require arithmetic control of the actual dyadic representative of the word.
