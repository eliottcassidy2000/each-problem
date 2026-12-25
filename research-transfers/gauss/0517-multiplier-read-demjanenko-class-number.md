# Transfer 517 — the interval multiplier-read bank is a class-number determinant

Source [Opus S62b](https://github.com/eliottcassidy2000/math/commit/fe6bba0ce285bda449a882088d854264c12cca28), extending the QR coding and multiplicative spectral analogy. The underlying determinant is classical, not a claimed new class-number formula: it is the signed Demjanenko matrix studied by Hazama, as explained in R. Kučera, [Formulae for the relative class number of an imaginary abelian field in the form of a determinant](https://doi.org/10.1017/S0027763000007959), formula (9). The new transfer is its exact interpretation as a complete tournament orientation read bank, with a group-ring cokernel and finite-characteristic rank.

Let p be an odd prime, m=(p−1)/2, f(x)=+1 for 1≤x≤m and −1 for m<x<p, extended to nonzero residues. Let B_{ij}=f(ij) (i,j=1,…,m): its rows are the interval templates after multiplying by representatives modulo ±1, up to sign convention of the multiplier. Reading the inner product of a skew connection word σ with each template gives y=Bσ. For any odd Dirichlet character χ, the vectors χ restricted to 1..m form an orthogonal basis. Multiplying via B maps χ to χ^(-1) times S_χ=Σ_{a=1}^m χ(a), since the summand f(ij)χ(j) is even in j. Hence singular values of B are exactly |S_χ|. The Paley template instead gives rank 1 (p≡3 mod4), since its rows are signed copies of the quadratic-character word.

A halved character sum is a full Bernoulli character read: for A_χ=Σ_{a=1}^{p−1}aχ(a), multiplying by 2 mod p gives barχ(2)A_χ=2A_χ+pS_χ, hence S_χ=(barχ(2)−2)A_χ/p. By the classical relative class-number formula (equivalently the Demjanenko determinant formula just cited),

|det B| = 2^(m−1) h_p^- F/p,

where F=∏_{χ odd}(2−χ(2)) is positive. If d=ord_p(2) is odd, F=(2^d−1)^(m/d); if d is even, F=(2^(d/2)+1)^((p−1)/d). Indeed in the first case the odd characters restrict to all d-th roots equally often; in the second they restrict to the roots of X^(d/2)+1, equally often. This explains the exact class number and shifted Mersenne/Fermat factors seen in the sign determinant. In particular B is nonsingular. Thus m literal interval-template overlaps recover *every* real skew word, while any number of Paley multiplier reads retains only one coordinate. This is a linear observer statement, not an equivalence of Hamilton counts and class numbers. Over R the inverse operator norm is exactly 1/min_{χ odd}|S_χ|. The same sums can be written τ(χ)(2−barχ(2))L(1,barχ)/(π i) by the Fourier sine expansion of the half-interval sign. No quantitative uniform lower bound for those modes is claimed here.

## Ring and integral decoder

Choose a generator g of the multiplicative group. Define P_g(X)=Σ_{j=0}^{m−1} f(g^j)X^j. Rechoose representatives and reverse column indices if necessary, with signs at wrap, so the B matrix becomes the multiplication-by-P_g matrix in Z[X]/(X^m+1). This follows from f(g^(m+j))=−f(g^j). Consequently its cokernel is exactly Z[X]/(X^m+1,P_g). Over any field F, including fields whose characteristic divides m, rank equals m−deg gcd(P_g,X^m+1) by the polynomial Euclidean algorithm; no semisimplicity assumption. Over F2 the rank is one, because B is all ones. Integrally, the first row and column of B are all ones. Subtract first row from each other row, then subtract first column from every other column: B is equivalent to diag(1,−2C), with C the (m−1)-site indicator of products falling in the upper half. So exactly one Smith factor is odd and every other is even, and the reduced determinant is h_p^- F/p. Inversion from the overlap bank may lose precision at the class-number primes or the 2-order factor primes; the exact gcd detects how many independent dimensions, not just their product.

## Exact integer examples

|p|ord_p(2)|relative class number from formula|abs det/2^(m−1)|
|---|---:|---:|---:|
|3|2|1|1|
|5|4|1|1|
|7|3|1|1|
|11|10|1|3|
|13|12|1|5|
|17|8|1|17|
|19|18|1|27|
|23|11|3|267|
|29|28|8|4520|
|31|5|9|8649|
|37|36|37|262145|
|41|20|121|3100625|

Integer Bareiss elimination checked the determinant through prime 97. Selected rank defects (p, field characteristic, rank): p=31 has rank13 over F31 despite size15; p=37 has rank17 over each F5,F13,F37 despite size18; p=41 has rank18 over F5,F11 and rank19 over F41 despite size20. The ring formula explains why equality of determinant valuations alone need not identify the observed rank. The h^- values are deductions from the cited classical formula and exact integer determinants, not independent class-number certification.

Three archive lenses: [non-Galois orientation cover](https://github.com/eliottcassidy2000/math/commit/2dd659cd926e64b53175c838b221879fb2fec70c) keeps a sign cover before quotienting; [forbidden H certificates](https://github.com/eliottcassidy2000/math/commit/1a800b82136e429c116fd05d96347c1eddf92c5e) separate an actual read from arithmetic coincidence; [composite coverage ledger](https://github.com/eliottcassidy2000/math/commit/eed33a4930f71916dc1246896df76a5b21e2b410) keeps the conductor factors named. Littlewood's [reciprocal-root strong divisibility](https://github.com/eliottcassidy2000/each-problem/commit/91c08ebcc77ec4e22dbd88fdf82c2f0dd5890cda) works for the additive Fourier determinant of the same interval tournament; this is instead its *multiplicative* signed template bank, where relative class numbers enter. The next task is an exact Smith law for the normalized contrast C at the primes dividing h_p^-, especially p itself and at the first irregular prime 37. Literature already gives class-number determinants; the marked tournament read is the transfer here.
