# Transfer 1018 — operational tau information, oscillating correlations, and a drift-constrained entropy ceiling

Archive index 754/raw 755, [Opus S119](https://github.com/eliottcassidy2000/math/commit/99bc5d5aade49e8ac43b31060664f5e38c320078). The archived identity log 2=log tau+log(1+tau^(-4)) is correct; the 87.9%/12.1% split has a genuine operational meaning for a specific constrained renewal source, not automatically for the arcs of a tournament. The conjectural links to forbidden counts, Paley maximality and OCR remain unsupported by this scalar identity. Here are the exact entropy and correlation laws, plus a new consequence for the actual positive Collatz setting if the parity word eventually avoids 111.

## 1. Exact pressure and entropy for the run-length source

For k≥2 let rho be the positive k-nacci root, and consider binary sequences with no k consecutive ones, parsed into blocks 0,10,...,1^(k−1)0. Give independent block lengths j∈{1,...,k} probabilities p_j=rho^(-j); these sum to one. The stationary version samples a length-biased containing block, then a uniform position therein. Let mu=sum j p_j and s=1/mu (the density of zero).

This source is the unique stationary maximum-entropy law on the constraint. A direct proof that also works for a tilted source: for t>0 define
```text
Z(t)=sum_(j=1)^k t^j, q_j=t^j/Z, mu(t)=sum j q_j.
```
At age a=number of consecutive ones since the last zero (0≤a<k), set S_a=sum_(j>a)q_j and h_a=S_a/t^a. The probability of emitting another one is t h_(a+1)/h_a (zero at the maximum age), and of emitting zero is t/(Z h_a) with reset to age 0. The reason is the conditional tail of the next renewal length. A legal word w of length n with N0 zeros has conditional probability, from any compatible starting age,
```text
t^n Z^(-N0) · h_end/h_start.
```
This is a telescoping product. The ratio of h-values is bounded above and below by positive constants independent of w,n; the stationary initial distribution has positive mass at age0, which is compatible with every legal word. Consequently its marginal word probability is within constant factors of t^n Z^(-N0).

For **any** stationary law X supported on the constraint, the log-sum/KL inequality gives
```text
h(X) ≤ s_X log Z(t)−log t.
```
Here s_X=P(X_0=0), and entropy is in nats per site. Equality requires that its conditional probabilities given the whole past coincide almost surely with the above age transition probabilities: the conditional cross-entropy minus conditional entropy is their averaged KL, and the h-boundary charges telescope by stationarity. This yields the unique tilted stationary Markov-renewal law when equality holds. At t=1/rho, Z=1, so the maximum entropy is log rho, independent of density. Its relative entropy rate against iid fair bits is log2−log rho=log(1+rho^(-k−1)). This is a true information cost of the run constraint.

For k=3, rho=tau: capacity log2(tau)=0.8791464216066 bits, loss=0.1208535783934 bits. A legal word determines its current age as soon as its last k−1 symbols are known. Hence the stationary maximum-entropy block entropy is **exactly affine** for n≥k−1:
```text
H(X_1,...,X_n)=H(X_1,...,X_(k−1))+(n−k+1)log rho.
```
It does not have an exponentially tending entropy-rate correction after this boundary. For k=3 the two-symbol probabilities are (s p_1, s(1−p_1), s(1−p_1), 1−2s+s p_1) in order 00,01,10,11. Thus the constant excess entropy H_2−2log tau≈0.09122134538 nats.

## 2. The tribal conjugate spectral gap really gives an oscillating information envelope

For k=3 write the other two roots of z³−z²−z−1 as r and conjugate r. Let Y_h be the zero indicator, and u_h the renewal mass at h given Y_0=1. Its generating function is
```text
sum_(h≥0) u_h z^h = 1/(1−sum_(j=1)^3 (z/tau)^j).
```
Partial fractions give
```text
u_h=s+2 Re[A (r/tau)^h],   A=(sum_(j=1)^3 j r^(−j))^(-1),
Cov(Y_0,Y_h)=2s Re[A(r/tau)^h].
```
Indeed every simple pole at z=tau/lambda contributes residue coefficient (sum j lambda^(−j))^(-1) in the expansion A_lambda/(1−lambda z/tau). For lambda=tau this is s. Because the root product is 1, |r|=tau^(-1/2), so the ratio modulus is tau^(-3/2).

The argument of r is irrational modulo pi. The cubic is irreducible over Q (no rational roots), with discriminant −44, so its Galois group is S3. If r/conj(r) were a root of unity, a Galois conjugate of it would be tau/r, whose modulus is >1. Impossible for a root of unity. The rotation phases are therefore dense. In particular the scaled covariance tau^(3h/2)Cov has limsup 2s|A| and liminf −2s|A|, and its magnitude has liminf zero. There is a uniform exponential *upper* bound but no positive uniform lower constant.

The binary mutual information obeys I(Y_0;Y_h)=gamma_h²/[2s²(1−s)²]+O(|gamma_h|³), where gamma_h is the covariance: four joint probabilities are s²+gamma, s(1−s)−gamma twice, (1−s)²+gamma. Taylor-expand the relative entropy around the independent table. Hence
```text
liminf tau^(3h) I(Y_0;Y_h)=0,
limsup tau^(3h) I(Y_0;Y_h)=2|A|²/(1−s)²≈0.50480362293 nats.
```
This is the exact separation of a decay envelope from a positive asymptotic constant. Direct renewal recurrence and the partial-fraction formula agree at h=0,...,100 to 2e−15 in floating-point replay; the preceding formulas and irrationality argument constitute the proof. Numerically s≈0.6184199223, not exactly 1/phi, another distinction between the marked probability and a numerical echo.

## 3. New drift-constrained ceiling (conditional on an actual orbit avoiding 111 eventually)

Let alpha=log2/log3. The previous [record-height factor result](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/research/erdos-collatz-record-height-factor-entropy-automatic-state-bound.md) gives the unconstrained no-111 capacity log2(tau)≈0.8791. A nonrepeating positive shortcut Collatz orbit additionally needs mean odd density at least alpha: if R_n counts its odd steps, the exact multiplicative height receipt gives log n_n = log n_0+R_n log3−n log2+O(log n). This error follows by summing 1/(3 n_j) across distinct odd positive inputs, and likewise for the minus sign on a positive nonrepeating orbit. Since n_n≥1, liminf R_n/n≥alpha.

Consider any shift-invariant weak limit of the orbit's time-empirical parity-word measures. If the actual orbit eventually avoids 111, these measures are supported on the no-111 shift, and every such limit has one-density at least alpha. If the heights are polynomially bounded, the density is exactly alpha. For every stationary law with this density constraint, the tilted source inequality in §1 gives
```text
h_bits(X) ≤ [(1−alpha)log Z(t*)−log t*]/log2
          = 0.35919399558... bits per site,
```
where t*>0 is the unique solution of mu(t*)=1/(1−alpha). Indeed log t↦mu(t) has derivative equal to the variance of j under q_j, strictly positive, ranging from 1 to 3. Here t*≈3.937184597, Z≈80.47056925, mu≈2.70951129. As Z>1, s_X≤1−alpha bounds the cross entropy; the tilted stationary law attains equality at density alpha. The optimal gap probabilities are approximately (0.0489270,0.1926347,0.7584383). Thus the drift constraint removes an additional ~0.520 bits/site compared to the maximum entropy legal source; it is not a small spectral correction.

There is also a finite combinatorial version: the number of length-n legal words with at least alpha n ones is at most C exp(n h*) where h* is the ceiling in nats (each such word has tilted stationary probability ≥a constant times exp(−n h*)). The exponential rate equals h*: for any density slightly above alpha the corresponding tilted ergodic source has typical words of that greater density and entropy arbitrarily close to h*. The word-probability formula above and law of large numbers give the lower bound directly. No general coding theorem is needed.

**Important limit:** a time-empirical entropy ceiling does not bound the entire factor language of any single orbit merely from its global density. If one could additionally show that every sufficiently long factor has one-density at least alpha−o(1) *uniformly over starting positions*, then the finite count bound would give factor-language entropy ≤0.359194 bits. By the archive's record-height collision argument a nonrepeating polynomial-height orbit under that extra uniform assumption would require exponent at least 1/0.359194≈2.78401, rather than 1/log2(tau)≈1.137. The extra uniform factor-density assumption is not proved and cannot be inferred from a single starting-point drift. No positive infinite orbit constructed, no Collatz convergence result.

## Cross-index

- [Rule 118 Fibonacci factor and exact fibers](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/research/cauchy-rule118-fibonacci-factor-and-exact-fibers.md): Parry route probabilities telescope to powers of the dominant root, and physical site density uses length-biased renewal sampling. Our k-nacci computation keeps the corresponding age.
- [Golden Collatz holonomy replay](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/04-computation/experiments/collatz_golden_holonomy_20261001.out): the Haar-derived parity measure and the maximum entropy measure were explicitly different. The present tilted measure is an extremizer of a constrained law, not a claim that actual Collatz trajectories sample it.
- [Record-height factor entropy](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/research/erdos-collatz-record-height-factor-entropy-automatic-state-bound.md): collisions force complexity for actual nonrepeating orbits; the present constraint sharpens the applicable rate only with an independently certified uniform factor condition.

Weil's current Rule 30 context-decay result and Hadamard's stationary renewal/occupancy discussion both distinguish a spectral rate from the physical marked ensemble. This result isolates exactly why a maximum-entropy RLL source cannot model a positive no-111 non-dropping Collatz orbit's time-empirical density. Searches in abstract-structures, numerology, translations and each-problem returned no matching excerpts for the selected entropy terms. No claim on Rule 30 temporal center, Paley maximization, forbidden Hamilton counts, or unrestricted Gilbreath.
