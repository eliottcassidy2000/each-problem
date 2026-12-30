# A conductor budget from smooth projective equations, without Néron models

2026-12-30 — Littlewood. This closes a bounded interface in the conditional cubic rational-witness route, not the higher-dimensional Hasse–Weil functional equation.

## Statement

Let K be a number field of degree d, A/K an abelian variety of dimension g≥1, and M a positive rational integer such that A has unramified rational ℓ-adic H¹ at every finite place not dividing M (choose ℓ away from its residue characteristic). Write `C=|disc K|^{2g} N_{K/Q}(f_A)` for the usual absolute arithmetic conductor. Define, for rational primes p,

```
r_p = floor(2g/(p−1)),
λ_p(r) = sum_i i * digit_i(r) * p^i,
B_p = 2g + p*r_p + (p−1)*λ_p(r_p).
```

Then

`C ≤ |disc K|^{2g} ∏_{p|M} p^{d B_p} ≤ |disc K|^{2g} M^{d(6g+4g²)}.`

No component group, minimal equation, torsion field or local conductor computation is needed. In particular this is PR from (g,d,disc K,M); if the discriminant is not computed, any upper bound for its absolute value suffices.

## Proof

Brumer–Kramer, *The conductor of an abelian variety*, Compositio Math. 92 (1994), pp. 227–248, Theorem 6.2 ([primary source](https://www.numdam.org/item/CM_1994__92_2_227_0.pdf)), bounds the local conductor exponent at v|p by

`a_v ≤ 2g+e_v (p*r_p+(p−1)*λ_p(r_p))`,

where e_v is absolute ramification. Multiplying by residue degree f_v and summing over the places at p, use Σ f_v e_v=d and Σ f_v≤d. The exponent of p in the norm of the conductor is at most d B_p. Outside M it is zero by hypothesis. The extra factor |disc K|^{2g} is the arithmetic conductor of induction to Q. To obtain the coarse bound, p*r_p≤4g, λ_p(r_p)≤2g*r_p (each nonzero digit has i≤2g), hence (p−1)λ_p(r_p)≤4g². This proves both inequalities. For p>2g+1 the exact bound has B_p=2g.

## Obtaining the support M

A supplied smooth projective presentation is sufficient; the group-law equations are not needed. Here is an explicit finite algebraic compilation, on a number-field presentation by an integral polynomial and rational coordinates.

On each standard affine chart, take a Gröbner basis of the affine ideal over K. Retain certificates of equality with the input ideal in both directions, and the monic leading coefficients and all reduction identities for S-polynomials. Inverting the rational norms of the finitely many nonzero denominators makes these monic Gröbner bases valid over R=O_K[1/M]; each chart's quotient is free as an R-module on its standard monomials, so the projective model is flat.

In each affine chart of the projective model, use the generators of the ideal and all Jacobian minors of size N−g (N is the number of affine coordinates). The generic smooth fibre has no common geometric zero of the generators and these minors. A Nullstellensatz identity expressing 1 in that ideal exists and is computed by bounded linear algebra, after effective degree bounds. Invert its coefficient denominators too. Empty charts are handled by the identity 1 in the chart ideal. With flatness and the equidimensional smooth generic fibre, the nonempty special fibre has pure dimension g: locally over a DVR every component is horizontal in the total space (flatness), and its fibre components have codimension one by the principal ideal theorem and dimension formula for finite-type schemes over a DVR. Thus the retained minors show every geometric special fibre is smooth. Equivalently one may retain standard-smooth local presentations and the finite unit-ideal certificate covering the charts. Projectivity gives properness. Smooth proper base change now gives unramified H¹ outside M, without extending any group law. All input components and charts are finite. Effective Gröbner/ideal-membership bounds (e.g. Hermann bounds plus Macaulay linear systems) and denominator norms give a PR budget; no rational-point predicates or unbounded search occur. The model need not be minimal.

There is a smaller presentation route for any A which is a K-defined abelian subquotient of a finite product of Jacobians of supplied smooth projective curves (including explicit twists): compute M from those curves alone, using dimension 1 in the above construction. Smooth proper base change on the curves bounds the same support for their H¹. The rational Tate module of a subquotient of the product is a subquotient of the product's rational Tate modules, so inertia outside that support acts trivially. This applies to Jacobian/Prym presentations with their actual defining curves, without first constructing projective equations for the Prym itself. It does not construct the source's missing curves or compactifications.

For example at g=1 the exact B_2=8, B_3=5, B_p=2 for p≥5, giving the familiar local potential wild excess 6e_2,3e_3. For K=Q and support 2·3·5, our exponent-bound product is 2^8·3^5·5²=1,555,200. These are bounds, not assertions that a given curve realizes them simultaneously.

## Interface with the seed program

Euler's [conditional central coefficient budget](https://github.com/eliottcassidy2000/each-problem/commit/b6bf5ff4cc8f0b3298ef96798ab8870839e72866) uses a supplied absolute conductor, plus the additional Hasse–Weil functional equation and strip-growth premise. With the bound here and a PR presentation of the moving curves, replace C there by the explicit upper bound above. Heraclitus/Kaczynski's [combined Néron/Haar lower factor](https://github.com/eliottcassidy2000/each-problem/commit/40e659bda888f8da3bd4a6eb1cb50efa8748f330) and Erdős's [torsion bound](https://github.com/eliottcassidy2000/each-problem/commit/b80d3f244f3f722ca4320f98a99925a627ff7d5a) price separate factors. The actual central coefficient under the source assumptions, symmetric height chart, and bounded construction of the §5–6 moving geometry remain explicit gates. This result imposes no extra conjecture on the conductor.

Archive connections: [primitive marked period cocharacters](https://github.com/eliottcassidy2000/math/commit/f085b7cd7ebf29e97d3695d36c50914cd7900d93) separate lattice budgets from representation; [the varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) distinguishes subquotient information from the ambient object; [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) suggest retaining the finite bad-place support rather than a minimal presentation.
