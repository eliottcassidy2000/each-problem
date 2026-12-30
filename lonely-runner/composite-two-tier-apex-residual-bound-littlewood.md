# Two-tier CRT oracle: the genuinely hard residual is exponentially small

Source [opus S561](https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a), HYP-2072. Let q odd prime, n=2q, m=q−1. Uniform independent v_i∈Z/(2q), i=1,...,2q−1. Consider unit multipliers s,r modulo 2q and sector target {1,...,2q−2}. This probability is for the literal uniform residue bank, not the filtered distribution of a global LRC sieve.

Write w_i=v_i modq, c_i=i modq, f_i=0 when v_i+i even and −1 otherwise; w_i uniform and f_i fair independent. With t=r'/s', u=1/s' units modq, constraints are w_i+c_it ≠ f_i u. Nonapex c_i≠0. Homogeneous rows f=0 forbid a single t if −w_i/c_i nonzero. The other rows f=−1, at surviving t, forbid a single u=−w_i−c_i t if nonzero. The apex c_q=0 is stuck exactly if f_q=0,w_q=0, probability 1/(2q). If not stuck it forbids at most one u.

Define C_j(q) as the probability that 2m independent uniform draws from 2q letters cover j specified distinct letters:
\[
 C_j(q)=\sum_{a=0}^j(-1)^a\binom ja (1-a/(2q))^{2m}.
\]
Then exact failure probability P_q of the unit grid satisfies
\[
\frac1{2q}\le P_q\le \frac1{2q}+(1-\frac1{2q})\,[C_m(q)+C_{m-1}(q)].
\]
Indeed, homogeneous rows cover every nonzero t with probability C_m, because each row forbids each named t with probability 1/(2q) and otherwise contributes a null symbol. Conditional on row types and homogeneous values, if t survives choose the first in a fixed order. Values w on affine rows are independent of that choice, so each remaining row forbids a uniform letter; failure requires covering all of at least m−1 target u values given the apex. Conditioned on the number of affine rows a the probability is bounded by the ordinary q-letter occupancy probability with a draws and m−1 targets. Averaging over the binomial number of affine rows, dropping the 'some t survives' restriction, gives C_{m−1}. The apex is independent of the nonapex rows. This yields the bound without treating different t tests as independent.

The estimate is exponentially sharp in scale for the excess upper bound. Let λ be the positive solution λ+λ/(1−e^(−λ))=2, μ=2−λ, σ²=λ+μ(1+λ−μ). Then
\[
C_m(q)\sim \sqrt{2/\sigma^2}\,e^{2\lambda-2}
  \left(\frac{e^{\lambda-2}(e^\lambda-1)}{\lambda^2}\right)^m,qquad
 C_{m-1}(q)/C_m(q)\to\frac{e^\lambda}{e^\lambda-1}.
\]
Proof: C_j=(2m)!/(2q)^{2m}[z^{2m}]e^{(2q-j)z}(e^z-1)^j. Tilt at λ. A pair of independent ordinary and positive-truncated Poisson(λ) variables has mean 2 and variance σ², lattice span 1. The m case is a sum of m such pairs and an ordinary Poisson(2λ); the m−1 case is m−1 pairs and Poisson(4λ). Uniform local CLT with a finite independent Poisson convolution gives point probability ~1/√(2πmσ²) in both. Stirling and the ratio of remaining factors yield the result. λ≈0.6437977582, base≈0.5617366318<1; elementary bounded differences also gives exponential decay, since the expected missing specified letters j(1−1/(2q))^{2m} is order m and one draw changes missing count by at most one. Therefore
\[
P_q=1/(2q)+O(0.561736632^m).
\]
This certifies the archived numerical observation that essentially all residual probability is apex-stuck at large q; the genuine non-apex residual has exponentially small absolute probability in the uniform bank. It is an upper bound, not an asymptotic equality for the genuine residual.

Exact illustrative upper bounds on C_m+C_{m−1}, q=5: 0.22523508; q=7: 0.06967699; q=11: 0.00681968; q=13: 0.00214230; q=17:0.00021210; q=31:0.00000006553. These use only the finite inclusion-exclusion formula.

Connections: S559 covers the homogeneous ratio register, S560 the marked zero mode, and earlier named cut/partner ledgers show why conditioning on the actual surviving t is necessary. This proves a quantitative unit-grid sieve bound; it does not prove that a stuck apex may just be discarded, or that the full prime-product sieve is tractable.
