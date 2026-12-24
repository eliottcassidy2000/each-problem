# Signed interval characters: exact radial root census and the missing reciprocal seam

**Theorem.** For integers p>q≥1 and g=gcd(p,q), put L=p+q and use the ordinary polynomial P(x)=x^L−2x^p+1 associated with the signed interval. All roots are simple. Exactly p−g lie strictly in the unit disk, q strictly outside, and g on the unit circle (the g-th roots of unity). After removing x^g−1, the noncyclotomic factor is coprime to its reciprocal. In particular the signed interval polynomial P/(x−1) has the exact census (p−g, g−1, q). This is a root-count distinction between the two block lengths that the even character alone cannot see.

The positive outside root is unique and has log modulus
    4r/L² + (8/3)r³/L⁴ + O(r⁵/L⁶), r=p−q, for r/L→0.
The root count holds at every finite p,q; the asymptotic applies near the balanced seam. No assertion about all adjacent equal-power splits follows.

## Roots and comparison

- [Signed interval norm palette](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_interval_norm_palette_20261209/README.md) splits the Laurent character into its even imbalance and odd block product, and identifies the exact cyclotomic factor. In the variable x=z², multiplying by 1−x gives P. We retain the whole root geometry here.
- [Second orientation at Petersen65](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/second_orientation_petersen_65_20261209/README.md) retains the two inverse charts rather than collapsing their signs.
- [Adjacent signed divisor dyadic boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_proper_divisor_dyadic_boundary_20261209/README.md) likewise separates a change at the distinguished boundary from an unmarked magnitude.
- Compare [S6053 pair entropy](https://github.com/eliottcassidy2000/each-problem/commit/664b538abba27d37782ea799b7222148c079c6ba) and the [peer's named spectrum entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c): a stable spectral head does not specify the marked root count or reciprocal pairing.

## 1. All-circle admission and radial transport

At |x|=1, P(x)=0 implies |1+x^L|=2. Equality in the triangle inequality forces x^L=1, and the original equation then forces x^p=1. Hence the unit roots are exactly x^g=1. At any such root P'(x)=(L−2p)/x=−r/x≠0.

Now deform only the coefficient, P_c(x)=x^L−c x^p+1, c>2. On the unit circle, |c x^p|=c>2≥|1+x^L|. Rouché's theorem gives exactly p zeros inside and q outside, counted with multiplicities. As c decreases to2 only the g displayed unit roots can reach the boundary. At a simple unit root, implicit differentiation with respect to c at2 gives dx/dc=x/(L−2p)=−x/r. Accordingly its log modulus has derivative −1/r<0: for c>2 each of these g roots was inside, not outside. The remaining roots vary continuously away from the boundary. Therefore P_2 has p−g inner and q outer roots. Removing the ordinary x=1 factor gives the claimed census for the signed-sum polynomial.

This proof uses the actual radial side of the transition instead of deducing a count from the unit root list. The sign is specific to p>q. Interchanging p,q reverses the radial census by reciprocity.

## 2. Exact reciprocal and multiple-root exclusions

The reciprocal is P*(x)=x^L−2x^q+1. Their difference is a nonzero monomial times (x^r−1). Every common root satisfies x^p=x^q and then (x^q−1)²=0, giving the g-th roots of unity and nothing else. They are simple in both polynomials. Thus gcd(P,P*)=x^g−1 over Q[x]. After removing it, there is no reciprocal pair of roots anywhere, even complex, or common irreducible reciprocal factor. In particular one cannot realize the two radial sets as a single unmarked reciprocal-orientation family outside the proper cyclotomic seam.

To exclude a repeated root of P, note x=0 is not a root. The derivative condition forces x^q=2p/L, and the polynomial condition then forces x^p=L/(2q). Raising these positive real values to powers p and q respectively would give
    (2p/L)^p=(L/(2q))^q.
Write β=(p−q)/L∈(0,1). The log difference of the two sides equals
    (L/2)[(1+β)log(1+β)+(1−β)log(1−β)]>0.
The bracket is zero at β=0 and its derivative is log((1+β)/(1−β))>0. Thus equality is impossible. All roots are simple.

## 3. The unique positive exterior root and small-imbalance height

For x=e^t>1, P(x)=0 is exactly cosh(Lt/2)=exp(rt/2). Set y=Lt/2, β=r/L. Then log cosh y /y=β. The left side strictly increases from0 to1, since the derivative numerator y tanh y−log cosh y is zero at0 and has strictly positive derivative y sech²y. This proves existence and uniqueness of the positive outer root at every p>q.

Expanding near y=0 gives log cosh y /y=y/2−y³/12+O(y⁵), with nonzero derivative at0. Series inversion yields y=2β+(4/3)β³+O(β⁵). Thus t=4r/L²+(8/3)r³/L⁴+O(r⁵/L⁶). Also log cosh y<y²/2 for y>0 (integrate tanh y<y), so t>4r/L² for every p>q. At fixed nonzero ratio β the positive root log is exactly 2y(β)/L, and at fixed r its distance to 1 begins at order L^-2. These are distinct height laws on two marked regimes; neither controls all complex moduli by itself.

For finite checks one may count polynomial roots numerically for small p,q, but the all-order proof is the elementary circle equality, Rouché and implicit derivative. For example (p,q)=(3,2) has two inner, two outer, and the single unit root; (6,4) has four inner, four outer and two unit roots. The second is just the substitution x↦x² of the first. Their noncyclotomic factors share no root with their own reciprocals.

The rigid radial census is a signed character property. It provides no proof that a physical square or higher-power row exists for fixed r, and no conclusion about the number of Fermat primes. It clarifies why even moments and an unmarked root phase list cannot replace the actual orientation of the polynomial chart.
