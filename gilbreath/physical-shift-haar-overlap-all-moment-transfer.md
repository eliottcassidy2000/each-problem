# Fixed integer shifts recover the Haar prime-overlap law in distribution and every positive moment

Extends the peer finite CRT shift variance and fixed-shift renormalization. This is a theorem about the deterministic modular singular products of finite gap-word supports, not a prime-tuple occurrence asymptotic.

Let A,B be fixed finite nonempty integer supports, individually admissible (neither occupies all classes modulo any prime), with sizes r,s. Let r_p=|A mod p|, s_p=|B mod p| and I_p(h)=|(A mod p)∩((B+h) mod p)|. Define
F_p(h)=(p−r_p−s_p+I_p(h))/μ_p,
μ_p=(p−r_p)(p−s_p)/p>0.
Under uniform h mod p, E F_p=1. For Haar-independent shifts h_p, define Z_Y=∏_{p≤Y}F_p(h_p). For integer h with no exact overlap A∩(B+h), define Z(h)=∏_p F_p(h), including zero if a local obstruction occurs.

**Theorem.** Z_Y converges in L^q for every fixed q≥1 to Z. As X→∞, the empirical law of Z(h) for integers |h|≤X excluding the finitely many overlaps h∈A−B converges weakly to the Haar law of Z. For each fixed real q>0,
(1/(2X+1))∑_{|h|≤X,h∉A−B} Z(h)^q → E[Z^q] = ∏_p E[F_p^q].
The same assertion holds for h∈[1,X]. No independence hypothesis for primes in the actual sequence is used.

Proof.
1. For p>max(span A,span B,2(r+s)), the local means are comparable to p, every |F_p−1|=O_{A,B}(1/p), and the overlap variance is at most E_p/p with E_p bounded by r²s². Thus E(F_p−1)²=O_{A,B}(p^-3). Taylor for positive q around 1 gives E F_p^q=1+O_q,A,B(p^-3); finitely many exceptional factors are harmless. The products are a mean-one nonnegative martingale bounded in every L^q, hence converge in those norms (use an exponent strictly larger than q). Moment identity follows. Also for large p, E|F_p−1|=O(rs/p²), so the tail is absolutely convergent almost surely.
2. For h∉A−B, p with I_p(h)>0 divide at least one nonzero integer a−b−h. If p>Y>2(r+s), log F_p(h)=O(I_p(h)/p+rs/p²). The divisor count bound #large prime divisors of d≤log|d|/log Y gives, uniformly for |h|≤X,
   |Σ_{p>Y}log F_p(h)| ≤ O_{A,B}(log(X+C)/(Y log Y)+1/Y).
   This proves convergence and uniform tail control. If an earlier factor vanishes, both truncated and full product are zero; no division by zero is needed.
3. Choose Y=log X/sqrt(log log X). The tail bound goes to zero and the primorial W_Y has log W_Y=O(Y)=o(log X), by Chebyshev's estimate. For any W_Y-periodic bounded function g, the mean over integers |h|≤X differs from its complete-period mean by O(W_Y sup|g|/X). Since F_p≤1+O(1/p) at large p, sup of the truncated product is at most Y^C (even summing over integers), so its q-th power meets this error bound. Removing the finitely many exact overlaps costs O(Y^{Cq}/X)=o(1). The uniform multiplicative tail error from step 2 transfers these moments to Z(h); the truncated means are bounded by step 1. For bounded Lipschitz test functions the same argument uses their bounded sup and the mean absolute multiplicative error, then Haar L¹ convergence. This proves the asserted weak convergence.

The excluded physical overlaps are essential: if h∈A−B with c>0 exact shared marks and no early zero, the unrenormalized product grows as (log Y)^c, so a pointwise statement for those h would fail. Their density among physical shifts is zero. This theorem justifies the stochastic Haar register as an *averaged* physical-shift law with a quantitative, growing cutoff; it does not turn it into a proof for a fixed prime-gap word.

## Energy does not determine the full shift law

For p>span(A)+span(B), assume p also exceeds the individual spans. The multiset of nonzero I_p(h) is exactly the integer cross-difference multiplicity list m(d)=#{(a,b):a−b=d}, augmented by p−#distinct differences zeroes. Thus every local moment and the full local histogram is computed by a sparse difference dictionary; small primes only need the reduced-support differences. CRT combines the local histograms by multiplicative convolution without enumerating shifts modulo W.

The second moment, or cross energy, is not enough to recover that histogram. Explicit supports
A₁={0,3,4,5}, B₁={0,1,3,4};
A₂={0,6,7,8}, B₂={0,1,2,3}
have equal 4×4 sizes, cross-energy Σ m²=32 in both cases, but first histogram (m=1,2,3): (3,5,1) versus (6,2,2). Their third sums are 70 and 76. Multiplying all supports by 30 makes every bank individually admissible: p=2,3,5 sees one class, p≥7 sees at most four. For p>330 the two local laws still have identical means and second moments but distinct third moments, exact difference 6/p before normalization. Hence the energy spectrum is insufficient for the full law even on admissible positive gap words.

Archive bridge: [guarded computation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md) keeps literal physical marks; [overlapping anchor likelihood](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/erdos25-overlapping-anchor-sharp-likelihood.md) separates CRT coordinate laws and shared observed tapes. Here the extra missing register is the full named difference histogram, not just its quadratic energy.
