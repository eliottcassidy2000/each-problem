# KPS Nov11 S24: rank-one Stein Mathieu counterexample, including the prescribed W=x+x²y

[Archive THM-5138](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5138-stein-modules-of-keller-pairs-dimension-count-and-finite-chaos-criterion.md) leaves HYP-9668(E') open: rank-one potential, nonzero class of 1, specifically W=x+x²y. [The prior homogeneous-sector transfer](https://github.com/eliottcassidy2000/each-problem/commit/dfab53ad87f931dd13fd5625493ef2a810f7e929) derived its exact functional and classified homogeneous powers, leaving mixed weights open. Here an explicit mixed-weight witness refutes the stated Mathieu implication, and the same mechanism applies to every W=P(x)+x^p y, p>=2. This is deliberately NOT a Keller-pair counterexample or a proof concerning JC(2). For the Image Conjecture formulation see [Zhao 2010](https://doi.org/10.1016/j.jalgebra.2010.04.022); the archive already records failure of the unrestricted conjecture, and the new point is this **rank-one, nonzero-vacuum** regime.

## 1. Immediate answer to E'

Let W=x+x²y, t=x²y and M=Im(∂x−1−2xy)+Im(∂y−x²) in C[x,y]. The inherited rank-one normalized functional is

    L(x^i y^j)=(-1)^i j!/(2j+1−i)! if i<=2j+1,
               0 otherwise.

In the weight d=i−2j notation, L(x^d t^j)=(-1)^d j!/(1−d)! if d<=1, zero otherwise. Now take the potential itself:

    f=W=t+x,      g=x.

For all m>=1, expanding f^m and reading the weight cutoff leaves exactly two terms:

    L(f^m)=L(t^m)+m L(x t^(m−1))=m!−m (m−1)!=0.

But for gf^m only its weight-one term survives:

    L(x f^m)=L(x t^m)=−m! !=0   for every m>=1.

Since ker L=M, this is an explicit counterexample to the Mathieu property despite dim(C[x,y]/M)=1 and [1]≠0. It uses two adjacent weights and shows why the homogeneous-sector result alone could not settle the radical. Moreover W has no critical point: W_y=x² would force x=0 and then W_x=1.

## 2. General principal-part isomorphism

Fix an integer p>=1 and arbitrary polynomial P(x), W=P(x)+x^p y. Let D_y=∂y−x^p and D_x=∂x−P'(x)−p x^(p−1)y. They commute. Define the residue functional

    Lambda(x^i y^j) = j! [x^(p(j+1)−1−i)] exp(−P(x)),       (1)

taking negative-index coefficients as zero. Then the full rank-one result holds:

    C[x,y]/(Im D_x+Im D_y) ≅ C, via Lambda.

Proof (elementary, no twisted comparison theorem). First quotient by Im D_y. The relations x^i y^j ≡ j x^(i−p)y^(j−1) for i>=p reduce uniquely to the monomials 0<=i<p, j>=0, with monomials x^i at i>=p vanishing. More precisely the map x^i y^j -> j! x^(i−p j) modulo x^p C[x] annihilates D_y and sends the displayed normal monomials bijectively, up to their nonzero factorial factors, to the basis of the Laurent quotient C[x,x^−1]/x^p C[x]. Hence the kernel is exactly Im D_y.

Commutation makes D_x descend. On Laurent powers x^e the descended operator is ∂x−p/x−P'(x): the ∂x term and −p x^(p−1)y term combine to (e−p)x^(e−1). This preserves x^p C[x]. Multiply by x^−p to identify the quotient with the principal parts C[x,x^−1]/C[x]. The descended operator becomes ∂x−P'(x). Multiplication by the invertible formal series exp(−P(x)) is a well-defined automorphism of principal parts (only finitely many negative terms survive) and conjugates this operator to ordinary ∂x. Its image is exactly span{x^−2,x^−3,...}; the one-dimensional cokernel reads the residue coefficient of x^−1. Undoing the coordinate maps yields (1). In particular it is surjective, since Lambda(x^(p−1))=exp(−P(0)) is nonzero. QED.

Thus every such potential has one-dimensional Stein space, not just the special monomial case. The criterion [1]≠0 is precisely A:=[x^(p−1)]exp(−P(x))≠0. If P'(0)≠0 the gradient of W never vanishes, since W_y=x^p vanishes only on x=0.

## 3. All p>=2 fail Mathieu, including nonzero vacuum

Put t=x^p y and B=exp(−P(0)), A as above. Define

    f=t−(A/B)x^(p−1),     g=x^(p−1).

Both are literal polynomials over C. Because p−1>0, the only surviving terms of f^m in (1) have named exponent weight 0 or p−1; a weight >=2(p−1) is strictly above p−1 and vanishes. Consequently for all m>=1,

    Lambda(f^m)= A m! − (A/B) B m(m−1)! = 0,
    Lambda(g f^m)= B m! != 0.

So M is never Mathieu for p>=2. This continues to work if A=0; there [1]=0 gives an additional simpler obstruction. If P(x)=a x with a!=0, then A=(-a)^(p−1)/(p−1)! is nonzero, and W has no critical point. Hence rank-one, nonzero vacuum and no critical point still do not imply the Mathieu condition. For p=2, P=x, Lambda(1)=−1, which matches Section1 after normalization.

The formula also supplies every-degree witnesses f_q=t^q−(q A/B)x^(p−1)t^(q−1), q>=1, with Lambda(f_q^m)=0 and Lambda(g f_q^m)=B(qm)!: the first-order binomial coefficient exactly cancels the adjacent factorial. The cutoff at p−1 is essential; the proof does not extend to p=1 by formal substitution.

No conjectural Keller map is needed. In the original example W=x(1+xy), the two irreducible nonconstant factors, up to constants, are x and 1+xy; their Jacobian determinant is x, not a nonzero constant. Thus it does not supply the product of shifted coordinates of a Keller pair. The existing criterion JC(2) iff the appropriate Keller-pair Stein kernels are Mathieu is unaffected. The toy intermediate rank-one implication is false and should not be used as support for JC.

## 4. Exact check and three archive lenses

The coefficient computation for the required example is independent of numerical truncation: for f^m, the t^m term gives m!, the x t^(m−1) term gives −m!, all x^j t^(m−j), j>=2, vanish. In the general family the exact residue is the certificate. No analytic integration or positivity is assumed.

- [Opus S262 recursive Burnside](https://github.com/eliottcassidy2000/math/commit/defe607f71a90abe5428d96994bed620d278b7b1): a fixed comparison arc can recover a marked quotient without proving all objects equal. Here an exact change of principal-part coordinate, not a scalar dimension count, exposes the whole cokernel.
- [KPS S3 two exceptional pairs 12/24 versus 7/21](https://github.com/eliottcassidy2000/math/commit/e9c4fbf8b242f97c19373a8f0c14d81b983710c7): the 2-term correspondence is a method, not evidence that distinct forcing problems are identical. The two surviving weight modes here *are* an exact cancellation giving a counterexample.
- [KPS S131 2-jet expansion](https://github.com/eliottcassidy2000/math/commit/4c4b702c3407e4991ecd998c147979c2aad0d89a): formal graded consistency does not certify wildness. In our case two actual weight slots remain after the cutoff; we prove nonvanishing of a multiplied power without assuming a particular coordinate pattern in any Keller counterexample.

Next tests: characterize the full eventual-power radical for this family (it is bigger than the positive-weight subalgebra), or isolate additional geometric hypotheses genuinely required by the Keller-pair product. The exact mixed-weight example settles HYP-9668(E') in the negative. No claim about resolution of planar JC itself.
