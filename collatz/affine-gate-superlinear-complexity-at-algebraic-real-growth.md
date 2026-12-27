# Equal-clock gate tapes: an algebraic real growth constant forces superlinear complexity

Let A>B>1 be coprime positive integers and let an infinite positive integer trajectory satisfy
\[
 Bx_{n+1}=Ax_n+C_n,\qquad C_n\in\mathcal A\subset\mathbb Z_{\ge0}
\]
for a fixed finite alphabet. Write λ=A/B, and put K=lim λ^(−n)x_n=x_0+A^(−1)∑ C_n λ^(−n)>0. Let P(k) count its distinct length-k carry factors. Then
\[
 \boxed{K\text{ algebraic }\Longrightarrow \lim_{k\to\infty}P(k)/k=+\infty.}
\]
In the constant-clock Collatz gate banks, A=3^12 and B=2^19. Carry and parity word determine one another: repeatedly read parity of the receipt, subtract the leading odd contribution if present, and divide by 2. Thus the conclusion counts genuine gate words, not a lossy projection.

## Repetition contraction

Set θ_n=Kλ^n−x_n. The tail formula bounds 0≤θ_n≤max(C)/(A−B). If length-k factors at i<j coincide then θ_(j+k)−θ_(i+k)=λ^k(θ_j−θ_i) by iterating the common affine itinerary. Consequently
\[
 |K(\lambda^j-\lambda^i)-(x_j-x_i)|\le D\lambda^{-k},
 \qquad D=\max(C)/(A-B).
\]

## An algebraic-multiplier separation lemma

For any fixed positive algebraic K, λ=A/B as above, and any ε>0, there are only finitely many i<j for which
\[
 \big\|K(\lambda^j-\lambda^i)\big\|_{\mathbb R/\mathbb Z}\le e^{-\epsilon j}.
\]
Multiplying the right side by a fixed constant is harmless. Here we use Schlickewei's rational-vector Subspace Theorem with real algebraic forms at infinity and rational coordinate forms at the finite places dividing AB; see the statement in [Evertse, The p-adic Subspace Theorem](https://pub.math.leidenuniv.nl/~evertsejh/dio2011-padicsubspace.pdf). No S-unit approximation result with irrational coefficients is needed as a second input.

To check the reduction, denote a nearest integer by N. Along a subsequence with gaps j−i unbounded, use the integral vector (U,V,W)=(A^j,A^iB^(j−i),B^jN). At infinity use U,V,K(U−V)−W. At each finite place dividing AB use the three coordinates. The products for U,V cancel completely, since they are units outside those places. The absolute error form at infinity has size at most B^j e^(−εj); the finite-place product for W is at most B^(−j) by integrality of N. Hence the full product is at most e^(−εj). The vector norm is O_K(A^j), so this meets the Subspace Theorem inequality for a sufficiently small fixed exponent. One rational plane contains infinitely many of these vectors. Since V/U=λ^(i−j)→0, that plane has a nonzero coefficient of W and gives W=bU+cV with rational b,c. Divide the approximation by λ^j to force b=K, then by λ^i to force c=−K. Thus the approximation becomes exact on that subsequence. If K is irrational this is already impossible; if K is rational, choose p|B. The coefficient A^j−A^iB^(j−i) is a p-adic unit, so K(λ^j−λ^i) has valuation v_p(K)−jv_p(B)<0 for large j, also impossible.

For a bounded gap, pass to one fixed s=j−i. The same proof uses just (A^j,B^jN) with the infinity error form K(1−λ^(−s))U−W. A rational line forces exact equality for infinitely many j. The same irrationality or valuation argument rules it out. This treats every infinite subsequence and proves the separation lemma.

If P(k)≤Ck along infinitely many k for some fixed C, compare the first floor(Ck)+1 positions to get a repeated factor with j≤Ck. Its approximation error is at most D exp(−j log λ/C). The indices j cannot stay bounded: repeated factors of unbounded length at one pair would force x_j−x_i divisible by B^k for every k (iterate the common itinerary and use gcd(A,B)=1), despite strict growth of x_n. This contradicts the separation lemma and proves the claimed limit. This also applies to the recurrence studied by [Stephan, §§5.2–5.4](https://arxiv.org/html/2609.19007v2), by taking A=3, B=2: the rational-vector product proves the algebraic multiplier branch directly for these rational powers.

## Separate conditional bridge: no automatic controllers in either gate bank

The recent [Dual-Place Mahler–Bernstein preprint, Theorem 2](https://hexagonmath.org/pdf/2612.07636) claims rational-value consistency between a finite place and infinity for a scalar rational Mahler series at a rational point contracting at both places, including singular points. The transfer here is conditional on that theorem, not an independent proof of its lifting argument. If the gate word were automatic in any integer base, then F(z)=∑ C_n z^n is a scalar Mahler series (finite kernel and elimination), convergent in both unit disks. At α=B/A the identity
\[
 F(\alpha)\text{ truncated after }n\text{ terms}=A(\alpha^n x_n-x_0)
\]
gives F_p(α)=−Ax_0 for p|B, and F_infty(α)=A(K−x_0)≠−Ax_0. The two places disagree. Thus the preprint claim would rule out every automatic controller on either palette, regardless of the state count or how the carry symbols are coded. The unconditional Subspace argument instead rules out linear complexity **when K is algebraic**; it does not establish algebraicity of K, nor force the unrestricted minimum positive seed of the finite gate banks to go to infinity.

Related atlas: [two-place primitive centers](https://github.com/eliottcassidy2000/abstract-structures/commit/bcf78c10502ae95e171e7f26eb30c4f851d2aee1), where separate local readings need not come from the same positive integer. Three archive comparisons: [the fourth subspace's cross-ratio mark](https://github.com/eliottcassidy2000/math/commit/17f1a3ee637263834ae3bf51c6872d9bc88f938c) keeps the ratio that selects the bounded-gap branch; [Witt inversion on binary tournament rank](https://github.com/eliottcassidy2000/math/commit/e89abc534f6ff8d22e3345cf42a36f3c95232920) uses the ambient rational/subspace incidence rather than an enumeration of words; [simultaneous vector-lamp repair](https://github.com/eliottcassidy2000/math/commit/42d7f5a9b9a40c4db88ede753ef69d2f17bb65bf) charges a shared obstruction rather than counting separate coordinate successes.
