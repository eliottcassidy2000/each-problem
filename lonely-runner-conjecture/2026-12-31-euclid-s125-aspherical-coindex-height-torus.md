# S125 correction: coindex, cup height and genuine torus circle factor

The [actual S125/THM-1385](https://github.com/eliottcassidy2000/math/commit/e0e62c04fff61b63a03eb71a954ffcdd6a670c6e) conflates three different invariants of a free involution X→X, with quotient Y=X/C2 and classifying w∈H¹(Y;F2):

- coindex = max{j: equivariant S^j→X},
- height = max{j:w^j≠0},
- index = min{j: equivariant X→S^j}.

They satisfy coindex≤height≤index, by pullback of the double-cover class. An odd map X→R^m is forced to have a zero when w^m≠0; a zero-free example is equivalent to an equivariant X→S^(m−1). These are not equivalent to the existence of a sphere mapping IN to X.

## 1. Correct coindex result

For a path-connected aspherical X with free involution and finite-dimensional CW-type quotient Y (e.g. compact smooth manifolds), Y is aspherical and its fundamental group Γ is torsion-free: the finite-dimensional contractible universal cover cannot be a free model of a nontrivial finite cyclic subgroup, which has nonzero cohomology in arbitrarily high degrees with its prime-field coefficients. If an equivariant S²→X exists, its descent RP²→Y would send the generator of C2 to an element mapping nontrivially onto the deck group, hence a nontrivial order-two element of Γ. Impossible. Connectedness gives an equivariant S¹→X by taking a path from x to its involute and the involuted path on the other semicircle. Thus coindex=1, as the source actually proves. Finite-dimensionality matters: a free contractible infinite-dimensional EC2 has arbitrarily large coindex. Disconnected covers need not have coindex≥1.

## 2. Height and index can still grow without bound

Use the explicit real Bott tower M_1=RP¹, M_j=P(1⊕γ_(j−1)), γ_j the tautological line on stage j pulled back when needed. Each stage fibers over M_(j−1) with circle fiber, so by the long exact homotopy sequence all π_i for i>=2 vanish. Let x_j=w1(γ_j). The standard real projective-bundle formula, explicitly recorded in [Kamishima–Masuda, Lemma 2.1](https://arxiv.org/pdf/0807.4263), gives
```
H*(M_n;F2)=F2[x1,...,xn]/(x1², x2²+x1x2,...,xn²+x_(n−1)xn).
```
The squarefree monomials form a basis by successive monic quadratic relations. Thus x_n^j=x_n x_(n−1)...x_(n−j+1) for 1<=j<=n (induction by the relation), and x_n^(n+1)=0. Take X_n the unit sphere bundle of γ_n, i.e. its connected double cover. The class x_n is nontrivial, already on the last RP¹ fiber. This compact aspherical X_n has free involution with coindex1 and height n. Every odd map X_n→R^n has a zero: if not, normalization gives an equivariant map to S^(n−1), whose quotient class has nth power zero, contradicting x_n^n≠0. An equivariant X_n→S^n exists by equivariant cellular extension over n-dimensional triangulation (sphere is (n−1)-connected), so index=n. All three invariants are exact. The counterexamples are even finite-dimensional flat-manifold covers, not just abstract Eilenberg–Mac Lane spaces. Replayed the monomial reduction through n=100, 5,150 (n,j) checks. This invalidates the general aspherical Borsuk-Ulam collapse in the archive, while leaving its sphere-inclusion obstruction valid.

## 3. The torus conclusion really is correct, for a different reason (even C_p)

Let X=T^n carry any free continuous C_p action for p prime; assume quotient has finite-dimensional CW type (as it does for a free action on the torus). Write its extension
```
1→Λ=Z^n→Γ→C_p→1.
```
Choose generator lift g, let A∈GL(n,Z) be its conjugation on Λ, w=g^p∈Λ. Then A^p=1, Aw=w. Put P=(1/p)(I+A+...+A^(p−1)), a projection onto the fixed subspace. PΛ is a lattice there (P has rational entries), and w∈PΛ. Torsion-freeness forces w∉pPΛ: if w=pPx, then (−x·g)^p=−pPx+w=0 in Λ, a nontrivial order-p element. Thus some integral linear functional λ on the lattice PΛ satisfies λ(w) not divisible by p. Multiply λ by a suitable unit mod p so λ(w)≡1 mod p. Define χ:Γ→Z by χ(x)=pλ(Px) for x∈Λ and χ(g)=λ(w). The conjugation relations hold since PA=P, and the pth-power relation because Pw=w. Hence χ is a homomorphism reducing modulo p to the actual deck quotient. Realize χ by a map Y→S¹=K(Z,1); lifting along the pth-power circle cover gives a map X→S¹ on which g acts by multiplication by exp(2πi/p) (deck group identification fixed by the generator). For p=2 this is the required zero-free odd map into R², so all three invariants equal 1 on a torus. For affine actions this is the same as a fixed integer character with a nonzero fractional translation; the lattice argument requires no affine realization assumption. It also covers p=3,5,7 with the standard rotating complex line, separating the true torus result from the false aspherical generalization.

No claim about arbitrary composite cyclic actions, LRC, or Collatz convergence. This is a correction and application of standard projective bundle topology and the exact extension lattice, not a priority claim.
