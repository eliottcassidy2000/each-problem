# Signed forward Eulerian polynomial: exterior resolvent and exact Pfaffian head

Littlewood pass 391, [Opus S46b](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402). OPEN-Q-016 asks for a combinatorial/determinantal interpretation of sign-character-weighted forward polynomial. Here is an exact exterior-algebra formula, its universal factors, and the first nonzero Taylor coefficient on every actual tournament. This sign character is distinct from the [skew-edge signed Hamilton permanent](https://github.com/eliottcassidy2000/each-problem/commit/ebc3404b1a5e39bb0dba39151bf58446754a41c9) of S35c10.

## Complete exterior formula

Fix labels 1,...,n, let S be the skew adjacency (+1 for i→j, −1 for j→i), and write

    SF_T(x)=sum over permutations pi sgn(pi) x^{fwd(pi)}.

Let e_1,...,e_n be exterior generators. For l≥1 define the alternating path tensor

    Omega_l = sum_{i_1,...,i_l distinct} S_{i_1 i_2} ... S_{i_(l-1) i_l}
                                      e_i1 wedge ... wedge e_il.

An l-site path reversal changes the wedge sign by (−1)^{l(l−1)/2}, and the skew edge product by (−1)^{l−1}. Hence Omega_l vanishes identically for l≡0,3 mod4. Define finite polynomials with exterior coefficients

    E(t)=sum_{l≡2 mod4} t^(l−1) Omega_l,
    O(t)=sum_{l≡1 mod4} t^(l−1) Omega_l.

Let [vol] mean coefficient of the ordered wedge e_1...e_n. Then, for t=(x−1)/(x+1),

    SF_T(x)=((1+x)/2)^(n−1) [vol] ((1−E(t))^(-1)+O(t)(1−E(t))^(-2)).

The fractions are finite exterior geometric sums, because no positive exterior degree can occur beyond n. This identity is polynomial after clearing the prefactor and needs no analytic convergence.

Proof: expand the path edge factor ((1+x)+(x−1)S)/2. Selecting the skew term on a subset of consecutive positions yields a unique ordered decomposition of the permutation into run blocks, including singletons. The oriented wedge of the blocks is exactly the permutation sign. Therefore the full expansion is [vol] sum_{b≥0}(E+O)^b. Even exterior elements commute, odd ones anticommute, and O²=0 over Q. Thus (E+O)^b=E^b+b O E^(b−1), giving the formula. For even n only the first summand contributes; for odd n only the second does. This directly answers the sign-character path-block question without equating it to a conventional determinant.

## Universal factors and a Pfaffian invariant

Put m=floor(n/2). An unordered physical Walsh edge support contributing to SF must consist of paths with vertex counts 2 mod4 and at most one path of vertex count 1 mod4, counting isolated vertices in the latter class. More precisely, reversing any nontrivial path preserves the combined sign iff its length is 0 or 1 mod4; otherwise its two orientations cancel. If two blocks have odd vertex counts, exchanging them negates the sign and cancels. In the surviving cases every block ordering gives the same sign, so the coefficient at a forest of e edges, c nontrivial paths, b=n−e blocks is, up to label-dependent sign,

    2^(c-(n−1)) b! (x−1)^e (x+1)^(n−1−e).

This is nonzero for every actual admissible support. The possible e are m,m+2,...,n−1−r where r=1 for n≡0,3 mod4 and r=0 for n≡1,2 mod4 (n>=2). All are realized by block-length partitions (start from pairs plus one singleton when n odd, merge three pairs into a six-site block, or merge two pairs with the singleton into a five-site block).

Over Q the common monic gcd of all SF_T is therefore

    (x−1)^floor(n/2) (x+1)^r.

The key sharpness is that the sign-cube Walsh transform is invertible over Q. A polynomial dividing every physical SF must divide every physical forest coefficient above. In particular the maximal degree support rules out any extra universal -1 factor. This proof does not presume that the same tournament attains the minimum order at both roots.

At x=1 a stronger per-board result holds. Omega_2=2 sum_{i<j} S_ij e_i wedge e_j. For n=2m the least skew cost comes from m pairs, giving

    [(x−1)^m] SF_T(x) = m! Pf(S).

For n=2m+1 it comes from m pairs and one singleton, with (m+1) block placements, giving

    [(x−1)^m] SF_T(x) = (m+1)! Pf(S_border),

where S_border is the (n+1)-site skew matrix obtained by appending a final column of +1 and row of -1. The order convention of the appended site preserves the wedge signs. The Pfaffians are always odd: modulo two every perfect matching contributes 1 and the number of matchings (2k−1)!! is odd. Consequently the vanishing order at x=1 is **exactly floor(n/2) for every tournament**, even when SF has additional -1 factors. The leading Taylor coefficient therefore recovers a full marked integral Pfaffian (not only its square).

Relabeling changes SF and the Pfaffian by the label permutation sign, so the absolute Pfaffian is an unlabeled invariant, not the signed coefficient itself.

## The first extra path register

At degree m+2 in the Cayley parameter t, an even board must replace three pairs by one size-six path tensor. An odd board has two possibilities: that replacement, or replace the singleton and two pairs by one size-five path tensor. The corresponding exterior expressions are exactly

    even n: (m−2) [vol] Omega_6 Omega_2^(m−3),
    odd n: (m−1)(m−2) [vol] Omega_1 Omega_6 Omega_2^(m−3)
           +(m−1) [vol] Omega_5 Omega_2^(m−2).

Terms with negative exponents are absent. These are coefficients before reinserting ((1+x)/2)^(n−1). Thus the next signed statistic retains a genuine higher alternating path tensor. At n6, edge masks 2 and 8 (1 for i→j in lexicographic unordered pairs) both have Pf(S)=−3, but SF coefficient vectors ascending in x are (3,3,−24,24,−3,−3) and (5,−7,−4,4,7,−5). Not related by an overall sign; the additional register is necessary. This also supplies an explicit counterexample to reducing the entire sign-character polynomial to the leading Pfaffian.

## Archived corrections and Worpitzky answer

The source's reversal law SF(x)=eps x^(n−1) SF(1/x) with eps=(−1)^binom(n,2) is correct. The quotient by x−1 has reciprocity sign −eps, not always anti-palindromic. Anti-palindromic even-degree polynomials have root +1, not necessarily −1. At n4 the asserted shape happens to be correct (now follows from the Pfaffian formula).

The source's forward-variance formula is correct for n>=2; the subsequent regular-tournament corollary is not: t3=n(n²−1)/24 for odd regular n, giving variance (n+1)/4. The transitive minimum is (n+1)/12. The archival count of directed two-step paths is C(n,3)+2t3, not the competing expression in THM-084. The deeper Worpitzky coefficients are already resolved by the [weighted odd-cycle deficit master](https://github.com/eliottcassidy2000/each-problem/commit/c314a737bcac98f84263164e00da62d7b64303dc) and the [physical color register](https://github.com/eliottcassidy2000/each-problem/commit/af6a1e3f5f9a13766834b8fae8212ec8accd66e8): a_q=Z(q+1)−Z(q), Z(m)=sum_j B_j m^(n−2j). This keeps every deeper coefficient and corrects the normalization of the top two terms to n,C(n,2).

## Exact replay and source lenses

Exhaust every labeled n=2..5 board and 100 deterministic sampled boards at each n=6..10, a total of 1,598 exact tests. Compute SF by signed subset DP: appending site j has permutation sign (−1)^(number of preceding sites greater than j); forward edge increments x-valuation by one. Independently compute the skew or bordered Pfaffian by recursive paired-site expansion. All leading Taylor identities, exact order at +1, and the universal -1 bounds hold. Every sampled order attains its predicted lower bound at -1 (n7 onward also higher individual multiplicities). The six-site pair above was found by direct signed permutation enumeration.

- [Exterior-rank antihole ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342): alternating support records avoidance of repeats, not a scalar cycle count.
- [Cayley rapidity coordinate](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): only the explicit rational change of coordinate is used here; no physical-relativity correspondence is assumed.
- [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/efe0d6f4eeffdb8c2ad51d8022699ca2365f4b06c): the singleton is a genuine extra odd-dimensional register instead of an unmarked correction.
- Hadamard's [grid overlap Fisher register](https://github.com/eliottcassidy2000/each-problem/commit/62c297f0956df536fe28a97104911c80a2f2e845) keeps named repeated incidences; here overlapping supports vanish exactly in the exterior algebra, while block order remains visible through factorials.

Next: is Omega_6 (and Omega_5 on the odd shore) determined by a small set of signed minors besides Pfaffians? The explicit exterior resolvent is finite and exact but not a polynomial-time determinant algorithm for arbitrary SF.
