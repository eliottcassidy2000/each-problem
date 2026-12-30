# Literal primitive/action charts from a bounded finite étale incidence, without a splitting scheme

2026-12-30. This supplies the input of [the integral good-model certificate](https://github.com/eliottcassidy2000/each-problem/commit/280cfd42de4e75fdcdac804b0c308ce25a4b23c0) and [derangement-lane Hilbert specialization](https://github.com/eliottcassidy2000/each-problem/commit/e6ab3ed9b5bcfdf56f306c5d60a4ab2b9cd73e08). Input: actual generic finite étale incidence over K(t_1,...,t_s), with its named action graphs if a Galois action is required. The incidence may be a Hilbert subscheme of projective spaces. No claim to manufacture the joint Galois closure from an arbitrary non-Galois incidence, or to construct the upstream compactification.

## 1. Put all generic sheets in one bounded affine chart

Let R=K(t), and X a reduced finite R-scheme of rank D, embedded in a product of projective spaces by the supplied equations. In a P^r factor, L_c=X_0+cX_1+...+c^r X_r fails at a geometric point for at most r values of c. Across the D geometric points, at most rD values fail. Choose c in {0,...,rD} by checking that X∩{L_c=0} is empty over Rbar. This is a finite algebraic test; no coordinate of a splitting field is computed. For multiple projective factors do this separately. The chosen affine chart contains every generic sheet; affine dehomogenization now gives the full rank-D finite algebra E=H⁰(X,O_X). If supplied equations are scheme-theoretic finite étale there is no radical issue; otherwise take the reduced finite algebra by bounded polynomial algebra. Generic rank is read, not inferred from a set of selected points.

A Gröbner basis over R of the finite zero-dimensional affine algebra gives standard-monomial basis e_1=1,e_2,...,e_D and multiplication matrices for the affine coordinate generators x_i. Effective Gröbner/elimination degree bounds over a field and exact rational-function arithmetic give PR bounds for this computation from the actual coefficient format. For example a Macaulay matrix at a universal Gröbner/ideal-membership degree computes the normal forms by row reduction, so bit sizes are bounded by minors over K[t]. This does not require factorizing characteristic polynomials into individual linear roots.

For each supplied named automorphism h, use its graph algebra E_h over R. First projection is the actual isomorphism onto X, so pulling back the e_i to E_h gives a basis. Pull back the target coordinate through the second projection and solve its coordinates in this basis. This computes h(x_i) in E, and then h on all basis elements. The action table can be tested by multiplying these D×D matrices, faithfully. A group permutation on abstract sheets alone is not a substitute for the supplied algebraic action graphs.

## 2. A one-dimensional separating bank

Write x_1,...,x_m for the affine generators. For any two distinct geometric sheets, some generator differs, so the polynomial

  sum_(i=1)^m c^(i-1) (x_i(P)-x_i(Q))

is nonzero of degree ≤m-1. Thus for z_c=sum_i c^(i-1)x_i, at most (m-1)binom(D,2) integers fail to separate at least one pair. Try c=0,...,(m-1)binom(D,2). If m=0 then E=R (D=1), use z=0. Otherwise test squarefreeness of the degree-D characteristic polynomial of the multiplication matrix M_z by the gcd with its derivative. It is squarefree iff z separates all sheets, since E⊗Rbar≅Rbar^D and M_z is diagonal there. No splitting of the algebra is involved.

For the first successful c, its monic characteristic polynomial f(Z) has degree D and E≅R[Z]/(f). This works for products of separable fields as well, not merely fields. In a geometrically connected component over its actual constant field C, a primitive integral polynomial F(t,Z) obtained by clearing denominators and removing coefficient content is absolutely irreducible, by the regular extension argument. If E is not geometrically connected one cannot claim that F is absolutely irreducible. Factor the generic characteristic polynomial over R if needed to recover direct field components and their idempotents; selecting a particular geometric constant component requires the actual constant field/pointing information. Nothing here constructs a splitting closure just to read generators.

## 3. Exact degree ledger for the common denominator

Take a common denominator q(t) for the multiplication matrices of all x_i and coordinates of all supplied h(x_i) in the standard basis. Enlarge B so that q and every numerator entry have t-degree ≤B. Such q,B are computed by the above rational-function linear algebra. Define N=qM_z. Then
  f(Z)=q^(-D) det(qZI-N).
The integral polynomial det(qZI-N) has every coefficient of t-degree ≤DB and Z-degree D. Taking primitive part cannot increase the t-degree.

The Krylov matrix P=[1,z,...,z^(D-1)] in the e_i basis is invertible. Clear the k-th column by q^k, obtaining P̃=[e_1,N e_1,...,N^(D-1)e_1]. Its k-th column has t-degree ≤kB. Therefore det P̃ has t-degree at most B D(D-1)/2. For an element v with coefficient vector r/q and r entries of degree ≤B, its coefficient in front of z^k is

  a_k = q^k (det P̃_k(r))/(q det P̃),

where P̃_k(r) replaces the k-th column by r. Its numerator has degree ≤kB+(sum_{j≠k} j+1)B = (D(D-1)/2+1)B. Denominator q det P̃ has the same bound. For original generators with coordinates from standard basis one may widen q to include them, and for h(z)=sum c^(i-1)h(x_i) the same q suffices. Thus the comparison coordinates x_i(z) and every named h(z) are read in the *same* primitive chart with uniform denominator and degree O(D²B), not by a per-root reconstruction. Over number fields, coefficient heights have a PR bound from the determinant expansion (D! products of coefficient polynomials and fixed rational function arithmetic). A determinant can be computed by bounded elimination instead of expanding it.

This also proves a literal localization identity: invert q, det P̃, the separability discriminant of the monic f, the chosen affine chart denominators, and the denominators of the original defining and comparison identities. The Cayley–Hamilton identity, comparison coordinates and inverse maps are equalities in the actual generic quotient and hence have finite certificates after clearing denominators. Use bounded ideal membership and module coordinate solves to write those certificates. At the resulting principal open, the primitive algebra and the original finite étale incidence coincide; if additional vertical components were originally present, include the finite certificate excluding them after generic localization. For a full named Galois action, apply the integral good-model compiler to the now explicit h(z), including the pairwise difference norms. This bounds the actual bad integer and the geometric twist format; it does not assume all primes retain separated sheets.

## 4. Elementary examples

The étale algebra Q[X,Y]/(X²-2,Y²-3) has rank 4; z=X+cY separates for every nonzero integer c (no equality of ±sqrt2±c sqrt3), and c=0 collides in two pairs. Its degree-4 characteristic polynomial is Z⁴-2(2+3c²)Z²+(2-3c²)², the primitive comparison chart without adjoining either square root. The deck operations x→-x and y→-y are recovered by the same Krylov solve. This demonstrates why the characteristic-polynomial squarefree test is enough even when the field has nontrivial Galois closure generally.

For a split algebra Q^D, a finite grid of affine point coordinates may have many collisions for a first chosen generator; the one-dimensional polynomial bank still separates every pair within the stated bound, even when no original coordinate individually does. The argument uses exact sheets only geometrically to prove a deterministic test, not to enumerate them.

## Scope

Given bounded equations of the supplied actual Hilbert incidence and action graphs, production of primitive/action/comparison charts and the good-prime exception bank is PR. The method avoids constructing all ordered sheets or their splitting algebra; it does not supply a named action on a non-Galois incidence without its Galois closure, choose the source's arithmetic component without a mark, or bound the higher-genus non-torsion seed. It is an effective chart interface for Astra §§7 and 9 rather than a new general cubic-solubility theorem.
