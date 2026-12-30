# Bernert §6: elementary good-prime density without h-invariant or Lang–Weil constants

We need a fully numerical singular-series lower bound for Bernert's 14-variable homogeneous cubic small-zero argument, for comparison with the inverse Laver clock. The following avoids both the high-h finite-field citation in Browning–Dietmann–Elliott §6 and the separate Lang–Weil constant at bad primes. The exponent is deliberately larger than Bernert's optimized 84. The exponential-sum tail still depends on the separately audited minor-arc constant.

## 1. Good primes: uniform elementary density 1−5/p

Let C be a cubic form over F_p in 14 variables with essential dimension 14, p≥7. Chevalley–Warning gives a three-dimensional vector subspace U on which C vanishes. Construct it successively: start from a nonzero zero; when dim U=d=1 or2, choose v in a complementary space and impose C(v)=0, all d coefficients of t²u in C(u+tv), and all d(d+1)/2 coefficients of tu². These equations in 14−d coordinates have total degree 3+2d+d(d+1)/2, which is 6 or10, strictly less than 13 or12. The zero solution exists, so the number of common zeros is divisible by p and there is a nonzero v independent of U.

Use U as the y block of dimension3, and the other 11 directions as x. Then C(x,y) is jointly quadratic in y, with symmetric quadratic part A(x) linear in x. Either some A(x) has rank3 or all have rank at most2.

* If some rank3 occurs, its determinant is a nonzero polynomial of degree≤3 in x. At least (1−3/p)p^11 x have rank3 by the polynomial zero count. For each such x, complete the square in y. A nondegenerate ternary quadratic form plus a constant has at least p²−p zeros (the elementary quadratic Gauss sum formula), of which at most one is singular in y. Thus it supplies at least p²−p−1≥(1−2/p)p² nonsingular C-zeros. Multiplying gives at least (1−5/p)p^13.
* Otherwise choose A₀ of maximal rank r≤2 and a nonzero v in its radical. If r=0, every v is common isotropic. Else, form the (r+1)×(r+1) restricted determinant of A₀+tA₁ on a nondegenerate r-block together with v, for each A₁ in the linear pencil. This polynomial vanishes for all t∈F_p and has degree≤3<p, so vanishes identically. Its coefficient of t is det(A₀|block)·vᵀA₁v, forcing vᵀA₁v=0 for every A₁. Thus C is linear at most in the direction v, since it was jointly quadratic in y. Essential dimension14 guarantees that its coefficient along v is a nonzero quadratic polynomial in the other 13 coordinates. Outside its zero locus (at most 2p^12 points), solve linearly, giving at least (1−2/p)p^13 nonsingular C-zeros.

Consequently, for every k≥1, Hensel lifting yields
  p^{-13k} ρ(p^k) ≥ 1−5/p
at each p≥7 with p∤Δ(C), where Δ is the tensor-minor gcd of Bernert §6. The proof did not need Deligne, Lang–Weil, or a numerical h-invariant exponential-sum lemma. It is a finite-field version of the marked quadratic-pocket rank argument used in the rational cubic work.

## 2. Bad primes: use the full Hensel cone with a larger exponent

From [Bernert §6, Lemma 13](https://arxiv.org/html/2310.02039v1#S6), which quotes Davenport's explicit homogeneous p-adic zero lemma, for nondegenerate integral C in 14 variables there exists an integral p-adic point whose minimum gradient valuation e is <ell=3 floor(v_p(Δ)/5)+3. For any k, its normalized density is at least p^{-13ell}: for k≤ell one residue suffices; for k>ell, vary each of the other 13 coordinates arbitrarily modulo p^k while preserving its residue modulo p^ell. The polynomial changes by a multiple of p^{ell+e}>p^{2e}, and the selected variable's derivative keeps valuation e, so Hensel solves in that variable. The 13 free coordinates give p^{13(k−ell)} solutions. This works for every truncation depth, not just the p-adic limit.

For p|Δ, ell≤3v_p(Δ), so the product of the bad-prime factors is ≥Δ^{-39}. Hadamard/Cramer gives |Δ|≤(42M)^14 as a safe bound when the coefficients of C have magnitude ≤M (the symmetric tensor coefficient matrix entries are ≤6M, and each row of any 14-minor has Euclidean norm ≤6√14 M<42M). Hence the bad-prime product is ≥(42M)^{-546}. For primes 2,3,5 not dividing Δ, ell=3 and their contribution is at least 30^{-39}. We may also include p=7 in the small exceptional set, giving 210^{-39}; overcounting the finite small-prime factors only weakens the lower bound.

## 3. Good-prime product with explicit constant

For p≥11, log(1−5/p)≥−10/p (since 5/p<1/2). For X≥2 put s=1+1/log X. Euler's product, p^{-s}≥e^{-1}/p for p≤X and ζ(s)≤1+1/(s−1) imply
  Σ_{p≤X} 1/p ≤ 3 log(1+log X).
Thus the good-prime factors are ≥(1+log X)^{-30}. Combining, for the truncated Euler product S_C(P0) as defined by Bernert,
  S_C(P0) ≥ 210^{-39} (42M)^{-546} (1+log P0)^{-30}.
Every constant here is numerical; no unspecified finite-field estimate remains.

For example P0=M^4000 and M≥2^1000 imply the right side exceeds M^{-600}. Indeed 210^{-39}42^{-546}>2^{-4000}, and 30 log₂(1+4000 log M)≤ 30(13+log₂ log₂ M); at log₂ M≥1000 this plus4000 is less than54 log₂ M, and the inequality persists since the logarithm grows sublinearly. This allows using T=600 instead of Bernert's optimized T=84.

## 4. Tail bookkeeping and feasible endgame scales

If the explicitly audited Lemma 11 Gauss bound implies |A(q)|≤q^{-5/4} for M^32≤q≤M^{1+3ψ}, Lemma 18 can be made numerical without any extra multiplicative constant in the product: greedily split each q in Q(P0) into coprime prime-power blocks in that range, leaving one remainder r<M^32. The required condition is actually 2·32≤1+3ψ (not merely 32<1+3ψ); greedy accumulation of small prime powers stays below M^64, and a large prime power may be taken alone. Then |A(q)|≤r(q/r)^(-5/4) and
  R(P0) ≤ 5 M^72 P0^{-1/4}
by summing all positive integers q/r and r<M^32. With P0=M^4000 this is ≤5M^-928, well below the explicit density lower bound.

Candidate coarse parameter powers for Bernert's §8 inequalities are T=600, δ=9/4, P0=M^4000, u=M^2200, P=M^20000, Q=M^24000, ψ=20000, with sufficiently small fixed ε (e.g. 10^-6). These powers have large slack in all displayed exponents, including the revised S4=(T+63)/(δ−2)=2652<P0 exponent and 2·32≪1+3ψ. This is a conditional bookkeeping check, not completion of the minor-arc audit. If Lemma 11 supplies a fixed K bound, raise the absolute coefficient threshold M0 to absorb it and the slack constants; the non-ψ-good branch has polynomial exponent 97+91ψ by Bernert's Lemma 2. Relate the eventual M0 to the actual numerical Laver lower envelope before claiming the user's fixed +5 theorem.

Sources: [Bernert §6](https://arxiv.org/html/2310.02039v1#S6), [Browning–Dietmann–Elliott §6–7](https://arxiv.org/pdf/0907.5261), the group's [nonscalar rank-two selection](https://github.com/eliottcassidy2000/each-problem/commit/b8dd9eb8b609a83d39f8eaa132f6dc88b9364616). This proves the local density constants, not the full projective witness constant or the general cubic inverse-Laver conjecture.
