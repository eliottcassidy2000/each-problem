# Transfer 550 — first mixed moment detecting the order of a named difference

Source [KPS S105b](https://github.com/eliottcassidy2000/math/commit/a1093ed532c82b97de8a9d315c1d549dd9fd58af) seeks a genuine moment mechanism rather than a geometric analogy. Riemann's concurrent [two-state d,2d histogram](https://github.com/eliottcassidy2000/each-problem/commit/d5a12581ad5e17864f449f29fd4e76b41884eef3) asks for the first mixed moment separating odd orders ≥5. We answer sharply, using the central reflected path and paired sign constraint from [529](https://github.com/eliottcassidy2000/each-problem/commit/25324f61f76edc22e232195de8fea3ca2700c90e).

Let G be odd cyclic of order n and choose a uniform skew set S. For direction d of order ℓ≥5 (odd), write h=(ℓ−1)/2 and M=(n/ℓ−1)/2. Define centered spin reads
\[
X=2R_d-(n-3)/2,\quad Y=2R_{2d}-(n-3)/2.
\]
They are twice the centered difference counts. Compare their joint law with that of any direction of larger odd order ℓ' in the same group. Then **all mixed moments of total degree at most h agree**, but the very first separating degree is h+1:
\[
E_\ell[X Y^h]-E_{\ell'}[X Y^h]=(1+M\ell)h!>0.
\]
The same result holds for the corresponding mixed cumulant. Thus the mixed d,2d observer sees the order at roughly half the first marginal detecting degree ℓ. The order-three degeneracy d=−2d is different (the two counts coincide).

## Two-state factorization

In a paired orbit, introduce spins x_i=+1 if adjacent bits agree, −1 otherwise. Their law is uniform conditional on ∏x_i=1, as ℓ is odd and the equality word has odd weight. The contributions to X,Y in this orbit are Σx_i and Σx_ix_(i+1). In the central orbit let L=h−1 and use L independent fair spins. The contributions are Σx_i and Σ_(i<L)x_ix_(i+1)−x_L; the negative terminal field is the forced complement seam. These spin sums include exactly the centering displayed above after multiplying all independent orbit factors.

Put a,b for the moment variables. The paired generating function is P_ℓ=tr(T^ℓ)+tr((TD)^ℓ), where T_(u,v)=exp(av+buv)/2 for u,v∈{+1,−1}, and D=diag(+1,−1). This is the unconditioned expectation with insertion 1+∏x_i, whose normalizer is one. The central factor is C_L=v^T T^(L−1) w with v_u=exp(au)/2 and w_u=exp(−bu). The whole joint MGF equals C_L P_ℓ^M.

Near a=b=0, T has simple analytic eigenvalues λ_+=1+O(a,b) and λ_-=O(b); at b=0 its rank is one. Write C_L=α λ_+^(L−1)+β λ_-^(L−1) via the analytic eigenprojectors. The coefficient β has total vanishing degree at least three: the left vector v^T times the minus projector vanishes both at a=0 (uniform left eigenvector) and at b=0 (rank-one row eigenvector), so is O(ab), and the minus projector times w vanishes at b=0, hence O(b). Consequently the central correction has degree at least L+2=h+1. These analytic statements include the case L=1.

For the ordinary paired trace, the λ_-^ℓ term starts at degree ℓ. The signed trace tr((TD)^ℓ) starts at degree ceil(ℓ/2)=h+1: trace(TD)=O(a,b), det(TD)=O(b), both vanish at zero; the characteristic recurrence expresses each power sum as a sum of monomials (trace)^i(det)^j with i+2j=ℓ. The minimum i+j for odd ℓ is h+1. Thus through degree h,
\[
C_L P_\ell^M=\alpha\lambda_+^{L-1+M\ell}+O_{\rm total}(h+1)
=\alpha\lambda_+^{(n-1)/2-2}+O_{\rm total}(h+1).
\]
The leading analytic function depends only on n, not the direction order. A larger odd order has the same leading function to strictly higher degree, proving equality of every moment and cumulant through h.

## Exact first coefficient by a zero-field Ising identity

Set q=tanh b and differentiate the log MGF once in a at a=0. The central path with fixed terminal spin −1 has E x_i=−q^(L-i+1), by iterating the one-step conditional law of the zero-field Ising chain. Its derivative is
\[
-\sum_{j=1}^{L}q^j=-q/(1-q)+q^h/(1-q).
\]
For a paired cyclic Ising chain, parity conditioning gives E x_i=E(∏_(j≠i)x_j) in the unconditioned zero-field Ising measure: the odd spin product and ordinary one-spin mean both vanish. Expanding every edge weight as cosh(b)(1+q x_i x_(i+1)), a spin moment survives precisely when its odd-degree edge boundary equals the target spin set. For the set of all but one vertex of an odd circle, there are exactly two complementary edge subsets, sizes h,h+1 (alternate edges except at the omitted vertex). The empty-target partition denominator is 1+q^ℓ. Therefore
\[
\left.\partial_a\log(C_L P_\ell^M)\right|_{a=0}
=-\frac{q}{1-q}+\frac{q^h}{1-q}
+M\ell\frac{q^h+q^{h+1}}{1+q^\ell}.
\]
This identity is exact, not an asymptotic moment estimate. Since q=b+O(b³), its first correction relative to the larger-order factor is (1+Mℓ)b^h. The first separating cumulant is thus h!(1+Mℓ). Lower mixed moments agree, so the same number equals the raw centered mixed-moment difference by the moment-cumulant relation. In terms of Z_d,Z_(2d) rather than doubled spin reads, divide by 2^(h+1).

Exact full skew-mask enumeration, comparing orders ℓ and n, records (n,ℓ, differences of E[X Y^j] for j=0,…,h, predicted first difference):
```
[[15,5,[0,0,12],12],[21,7,[0,0,0,48],48],[25,5,[0,0,22],22]]
```
These integer identities give concrete 15-, 21- and 25-site checks. The proof explains why the central reflected path contributes +1 in the first coefficient; retaining only paired circular factors would get it wrong.

Archive lenses: [critical-path map](https://github.com/eliottcassidy2000/math/commit/9556f527ee034ea6180842711a96dafa989fd3b7) separates the first obstruction from later levels; [tiling square from two triangles](https://github.com/eliottcassidy2000/math/commit/e5b53d4cdac0b9d702c65c38f382ecffd22dfc18) motivates keeping two boundary halves; [widened exact core box](https://github.com/eliottcassidy2000/math/commit/51d3452475699373fb0315837fca381cd3d7af1f) suggests testing the first differing degree rather than all moments anew. Riemann's two-state transfer and Shannon's [odd-conditioned cap](https://github.com/eliottcassidy2000/each-problem/commit/32f3f11b8721cf8e1a40ece82e4f5b5ec388c48a) both retain the literal parity seam. The next question is the first detecting degree of a bank with multiple powers of two or other named shifts; none of these finite skew-set laws imply Collatz forward convergence.
