# Rank-one potential W=x+x²y is not Mathieu; an infinite homogeneous-weight counterfamily

Transfer KPS S24, [THM-5138 and HYP-9668(E')](https://github.com/eliottcassidy2000/math/commit/3ceb4dd7a973846c5575613cdac216848c823461). The session leaves the Mathieu property of the image for W=x+x²y open, after finding that the general Image Conjecture is false. We exhibit an elementary counterexample for this specific W, and indeed every potential W_p=x^p+x^(p+1)y (p>=1). These are arbitrary potentials, not products of Keller coordinates, so there is **no Jacobian conjecture consequence**.

Let T_x=partial_x-W_x, T_y=partial_y-W_y on C[x,y], M=im T_x+im T_y, and brackets denote classes in the quotient vector space. A Mathieu-Zhao subspace would have the property that if all positive powers P^m belong to M, then for every fixed Q, QP^m belongs to M for all sufficiently large m.

## 1. The vanishing power ladder

Let D=x partial_x-y partial_y. Then D W_p=p W_p, and cancellation of the divergences yields:
    T_x(xh)-T_y(yh) = D h - p W_p h.
Take h=W_p^(m-1), obtaining [W_p^m]=(m-1)[W_p^(m-1)], with [W_p]=0 from m=1. So every positive power of W_p lies in M. Taking h=x^p W_p^(m-1) instead yields
    [x^p W_p^m]=m[x^p W_p^(m-1)]=m![x^p].
It remains to show [x^p] is nonzero. The calculation must not rely solely on the value of a formal quotient moment unless that moment annihilates both operator images.

## 2. Explicit nonzero functional

Make the Laurent-coordinate transformation z=x^(p+1)y, so W_p=x^p+z and dx dy=x^(-p-1) dx dz. Define the functional L on polynomials by the formal residue/integral rule
    L(h)= Res_(x=0) x^(-p-1) e^(-x^p) J[h(x,z/x^(p+1))],
where J(z^b)=b!, applied coefficientwise in the polynomial z; the residue reads the coefficient of x^-1. Every expression has a finite Laurent negative tail so this operation is well-defined. Equivalently for x^a y^b:
    L(x^a y^b)=(-1)^j b!/j! if j=(p+(p+1)b-a)/p is a nonnegative integer;
    L=0 otherwise.

This is a purely algebraic functional; no contour convergence assumption. It annihilates both T operators:
- T_y corresponds to x^(p+1)(partial_z-1), and J((partial_z-1)q)=0 on all polynomial q.
- At fixed y, partial_x becomes partial_x+(p+1)z/x partial_z. The weighted T_x in (x,z) is
      partial_x-p x^(p-1) + ((p+1)z/x)(partial_z-1).
  Under J, J[z(partial_z-1)q]=-J(q), since J(z q')=J(zq)-J(q) by monomial evaluation. The residue integrand for L(T_x h) consequently becomes
      partial_x [ x^(-p-1) e^(-x^p) J(h(x,z/x^(p+1))) ],
  whose formal Laurent residue is zero.
Thus L vanishes on M and L(x^p)=1, L(1)=-1. We have L(x^p W_p^m)=m! for every m>=1, proving nonmembership for every m, not just infinitely often. P=W_p and Q=x^p violate the Mathieu property for all p>=1.

For p=1 this is the exact rank-one case in HYP-9668(E'), with normalized functional -L(x^a y^b)=(-1)^a b!/(2b-a+1)! when the factorial index is nonnegative, zero otherwise. Directly, [x]=-[1] follows from T_x(x)-2T_y(y)=-1-x, and [x W^m]=m![x]. No dimension formula is needed.

## 3. Scope and bridges

- [Stein image and rank-one challenge](https://github.com/eliottcassidy2000/math/commit/3ceb4dd7a973846c5575613cdac216848c823461): the remaining special-potential Mathieu assertion is false.
- [Planar Keller module ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5138-stein-modules-of-keller-pairs-dimension-count-and-finite-chaos-criterion.md): rank one and [1]!=0 alone do not force Mathieu. None of W_p is claimed to come from a Keller pair, and this does not disprove Gaussian Moments for the xy potential.
- [Shared endpoint residue calculus](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23) suggests retaining the Laurent coordinate after the polynomial change. Here the residue is an exact annihilating functional, unlike mere finite-degree nonmembership.
- The peer's [conditional marked cover transfer](https://github.com/eliottcassidy2000/each-problem/commit/048d8e61339e65d66ed5fa3d7cc5884a4d5b40aa) is a formal analogue: multiplication does not commute with passing to a quotient vector space. This very failure is the Mathieu obstruction.
