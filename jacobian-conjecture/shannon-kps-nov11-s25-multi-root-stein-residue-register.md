# S25 transfer: the exact multi-root Stein register and a CRT Mathieu obstruction

Source: [KPS November 11 S25, THM-5147/5148](https://github.com/eliottcassidy2000/math/commit/920a6b615b312a08adbeb24588f2334bc577be9d). The archived single-root obstruction is extended here to **arbitrary polynomial coefficients of the linear y term**. The O/Z/J block grammar and bounded-spine misses remain as credited in the source; this transfer does not claim Chan–Pak coverage.

## Theorem (over C)
Let W=P(x)+a(x)y with a nonzero polynomial. Write a=c product_i (x-r_i)^{p_i}, with distinct r_i, and let D_x=partial_x-W_x, D_y=partial_y-W_y. The quotient C[x,y]/(im D_x+im D_y) has dimension exactly the number of distinct roots of a. Explicit independent coordinates are
```
L_i(x^k y^j)=j! Res_{x=r_i} x^k exp(-P(x))/a(x)^{j+1} dx.
```
Here exp(-P) means its local Taylor expansion. If a has ANY multiple root, this image is not Mathieu-Zhao: there exist polynomial f,g for which every sufficiently large f^m has all coordinates zero, but g f^m has a nonzero coordinate for every m>=0. This holds whether or not 1 belongs to the image. If a is constant the quotient is zero and the image is the whole ring. No assertion about the Mathieu property for nonconstant squarefree a is made.

**Proof of rank.** Put R=C[x,1/a]. First divide by D_y using x^k y^j -> j! x^k/a^j in R/a C[x]. The relation a y^j = j y^{j-1} modulo im D_y proves well-definedness and surjectivity. For injectivity, reduce from the highest y degree j>0 by division of its coefficient by a; the remainder has degree below deg a. If the rational image has no denominator, multiplying by a^j and reducing modulo a forces that remainder zero. Induction leaves a polynomial, whose kernel is precisely a C[x]. The constant-a case has no remainder at any stage. The induced D_x is partial_x-a'/a-P', as is checked on x^k y^j. Multiplication by 1/a is an isomorphism onto R/C[x] and conjugates this operator to partial_x-P'. Partial fractions split R/C[x] into the direct sum of finite principal parts at r_i; this operator preserves each. Multiplication by exp(-P) in each principal-part module (discard regular terms) is invertible and conjugates to partial_x. Derivatives of principal parts span exactly the poles of orders >=2, leaving one residue coordinate per root. This proves the exact joint register and independence over C, not just an upper bound.

## Simultaneous vanishing and an asymmetric witness
For every repeated root r_i, write a=(x-r_i)^p_i u_i with u_i(r_i) nonzero. Choose polynomials B,h via ordinary polynomial CRT:
- At a repeated root impose B = P-P(r_i)+log(u_i/u_i(r_i)) mod (x-r_i)^p_i, and h=1 modulo the same power. The truncated log is a finite polynomial in the local coordinate.
- At a simple root impose B=0 and h=0 modulo x-r_i.
Set f=h(x)(a(x)y+B(x)). For a repeated root, evaluating L_i on powers of f gives the formal exponential generating function
```
sum_{m>=0} L_i(f^m) z^m/m!
 = Res exp(-P) exp(z h B)/(a(1-z h)) dx
 = R_i(z)/(1-z),
R_i(z)=Res exp(-P) exp(z B)/a dx.
```
The first equality expands the y powers using their factorial transform. R_i is polynomial of degree <=p_i-1 because B(r_i)=0. Also R_i(1)=0 since exp(B-P)/u_i is constant modulo (x-r_i)^p_i. Hence the generating function is a polynomial of degree <=p_i-2. At a simple root the same first expression is independent of z, because h vanishes there and the pole is simple. Thus L_i(f^m)=0 simultaneously for m>=max(1,max_i(p_i-1)). 

Select one repeated root r with exponent p. Choose g by CRT to be (x-r)^(p-1) modulo (x-r)^p there and zero modulo every other root power. The identical generating function becomes exp(-P(r))/u(r)/(1-z) at that marked root, and zero at every other root. Therefore L_r(g f^m)=m! exp(-P(r))/u(r) !=0 for every m. This explicitly defeats eventual multiplication, not merely a dimension heuristic.

Example a=x^2(x-1)^2, P=x: B=2x^3-x^2-x, h=1, g=x(x-1)^2. Rank two, both coordinates of f^m vanish for m>=1, and L_0(gf^m)=m!, L_1(gf^m)=0. There are no affine critical points since W_y=a, and W_x=1 at either root. For a general a, W has no affine critical point iff every root is repeated and P'(r_i)!=0 at each (or a constant). At a simple root choose y=-P'(r_i)/a'(r_i) to get a critical point. Thus absence of affine critical points does not limit the rank to one: choose arbitrary many distinct double roots and P=x.

## Typed links and scope
- [S6 May27 directed-cycle independence polynomial](https://github.com/eliottcassidy2000/math/commit/dbeff8add17fd389bf5f859981bdbcb12d345152): the named directed cycles cannot be collapsed to their support. Likewise the residue at each distinct pole is retained separately before mixing. This is a structural analogy, not a Hamilton identity for Stein polynomials.
- [S131 June23 Farey K33 product ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48196-L48209): multiplicative payload is not a replacement denominator; here the total degree of a likewise cannot replace the distinct-root count.
- [S66 October27 half-grid ideal classes](https://github.com/eliottcassidy2000/math/commit/fbc89240231927f0eb6d1039d4006fd60d8b08d6): an extra grid has distinct local and global meanings; here the local residue decomposition is actually global via partial fractions and CRT. No class-number analogy is used as proof.
- Peer [AP marked Farey tents](https://github.com/eliottcassidy2000/each-problem/commit/69152f722999951e2d15ce38f1346f0d25693f73): local marked slopes add in positive measure; unlike those slopes the independent residues can be forced to vanish one by one by CRT. Peer [coarse suffix splice](https://github.com/eliottcassidy2000/math/commit/62eb68dac2ebc6043bda51943cadca6e17347769) likewise keeps a fine register until its coarse output is computed.

New result is an elementary extension of the archive's single-root computation (also [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/3bf60d94af4e07527cef1a48c3f509b73bb8f011)); no Jacobian conjecture, unrestricted image conjecture or Chan–Pak theorem is inferred. Next sharp question: the Mathieu property for squarefree coefficients, even when P takes distinct values at the roots.
