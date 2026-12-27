# Uniform distinct-window bias gives a square-root logarithmic record-height correction
2026-12-27.

Let x_i be a hypothetical nonrepeating positive shortcut Collatz orbit, M(T)=max_{0<=i<T}x_i, L=ceil(log_2(M(T)+1)), alpha=1/log_2 3>1/2, H=H_2(alpha), beta=1/H=1.052680858607.... The earlier empirical entropy argument yields M(T)>= (1/2-o(1))T^beta. It misses a polynomial-in-L saving because the empirical L-window law is *uniform on a distinct set* of words, not an arbitrary biased distribution.

**Theorem.** There is an absolute c>0 such that every nonrepeating positive shortcut orbit has, for all sufficiently large T (threshold may depend on the seed),
M(T) >= c T^beta (log_2 T)^(beta/2).
Thus the ratio M(T)/T^beta tends to infinity, even though the limiting record exponent could still equal beta. This is a necessary condition on hypothetical nonrepeating orbits only.

Proof. If M(T)>T^2 the result is automatic. Otherwise L=O(log T). Distinct positive states give sum_{i<T}1/x_i<=1+ln T; exact log telescoping and x_T<=2M(T) yield initial T-bit odd frequency alpha+O(log T/T). The uniform distribution over the first T starting positions has each of its L coordinate marginals within O(L/T) of that frequency, so average Hamming weight is alpha L+O((log T)^2/T)=alpha L+o(1). These T parity words are distinct by finite parity bijection modulo 2^L. Let S be their set and w(v) weight of word v.

Set b=alpha L-1. For sufficiently large T,
(T/2) <= sum_{v in S}(w(v)-b) <= sum_{j>b}(j-b) binom(L,j).
Write m=floor(alpha L). Since b lies between m-1 and m, indices on the right start at m (or m+1 at boundary), and for j=m+i the charge j-b <= i+1. The successive binomial ratios (L-j)/(j+1) for j>=m are all bounded by any fixed q between (1-alpha)/alpha and 1 once L is large. Consequently the entire weighted tail is <=binom(L,m) sum_{i>=0}(i+1)q^i = binom(L,m)/(1-q)^2. Stirling's estimate (uniform for floor(alpha L)) gives binom(L,m)<=C_alpha 2^(LH)/sqrt(L). Therefore T<=C' 2^(LH)/sqrt(L). Taking binary logarithms and using L>=log_2(T+1) (T distinct positive states), obtain
L >= beta log_2 T + (beta/2) log_2 log_2 T - O(1).
Since M(T)+1>2^(L-1), the claimed lower bound follows. All constants may be chosen absolute because alpha is fixed; the small error threshold can depend on initial seed.

**Sharp abstract envelope.** This sqrt(L) improvement cannot be obtained by Shannon subadditivity alone, and is optimal for the abstract distinct-word mean-weight constraint: take every word of weight >=ceil(alpha L). Their average weight is >=alpha L and their cardinality is Theta_alpha(2^(LH)/sqrt L) by Stirling and the same geometric ratio. For exact mean target rather than lower target, optimal cardinality is found by descending Hamming layers and using a fractional (integer-rounded) final layer: each additional word should have maximum available weight. This is a finite linear optimization over word selection, not a model of actual orbit realizability. The proof does not claim Collatz can saturate the abstract envelope.

This refinement exploits a finite-population restriction lost when the named parity windows are replaced by an arbitrary entropy-maximizing biased Bernoulli law. It gives an unavoidable logarithmic surcharge without proving additional finite-block correlations or changing the exponent beta.