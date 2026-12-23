# Nov11 KPS S25: full-plane multiplier receiver for the rank-one shear potential

Source: [S25 Euler-field and root-change grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s25_euler_field_bridge_law_20261111/README.md), section A2/U2. That session already refuted HYP-9668(E') and proved the normalized residue receiver for W=x^k y+r(x), k>=2. The new result gives the exact safe multiplier subspace in the FULL polynomial plane for every nonzero polynomial in W vanishing at 0. It extends the previous S24 nonnegative-weight result but for the special radical family P(W); arbitrary radical elements outside that family are not classified.

## 1. Exact Laurent-shear receiver

Let r(0)=0 (subtract the constant), W=x^k y+r(x), k>=2, and use the source's rank-one functional
```
lambda(x^a y^b)=b! [x^(k(b+1)-1-a)] exp(-r(x)).
```
Define a linear polynomial-valued map from C[x,y] to C[t]:
```
J(g)(t)=[x^(k-1)] g(x,(t-r(x))/x^k).
```
This is a **finite Laurent coefficient**, not a formal infinite inverse. For monomials put D=k(b+1)-1-a. Then
```
J(x^a y^b)(t)=sum_(j=0..b) (-1)^j binom(b,j) [x^D]r(x)^j t^(b-j).
```
It is zero for D<0. The map is onto, since J(x^(k-1)W^s)=t^s for every s>=0.

Let P(t) be a nonzero polynomial with P(0)=0, nu=ord_0 P>=1. For all sufficiently large m,
```
lambda(g P(W)^m) = F(J(g)(t) P(t)^m),   F(t^j)=j!.
```
The equality is exact starting at an explicit cutoff: if r is nonzero and e=ord_0 r, require e(b+m nu+1)>D for each monomial x^a y^b of g. If r=0, equality holds for every m>=0.

Proof for one monomial: integrate in u=x^k y, using the source's valid residue or simply expand the polynomial under the factorial functional. Then lambda(x^a y^b P(W)^m) equals
```
[x^D] exp(-r(x)) integral_(u=0)^infty e^(-u) u^b P(u+r(x))^m du.
```
The formal identity for this exponential-polynomial function of r is obtained by translating t=u+r:
```
integral_0^infty e^(-t) (t-r)^b P(t)^m dt
 - integral_0^r e^(-t) (t-r)^b P(t)^m dt.
```
It holds for real r first by substitution and then for complex r by the identity theorem (both expressions entire in r). In the second integral, t=r v shows divisibility by r^(b+m nu+1); hence its contribution to the coefficient [x^D] vanishes at the stated cutoff. The first integral gives precisely F(J(g) P^m). Summing monomials proves the assertion. For r=0 the second integral is identically zero.

## 2. Exact radical family and safe multipliers

Since J(1)=0 for k>=2, every P(W) with P(0)=0 is in the eventual radical. The S24 factorial asymptotic says that for nonzero U and P, deg P=d>=1, F(U P^m) is eventually nonzero: writing leading coefficients a of P and b of U, and subleading c of P, it is asymptotic to a^m b (dm+deg U)! exp(c/(da)). See the [preceding proof](https://github.com/eliottcassidy2000/each-problem/commit/789b2f21e3cf66d5b81ae6008a12dcffe7eadbb1).

Consequently
```
lambda(g P(W)^m)=0 for all sufficiently large m  iff  J(g)=0.
```
This is the same exact safe multiplier subspace for EVERY such P, and its quotient is isomorphic as a vector space to C[t] (infinite-dimensional), even though the original image has codimension one. In particular g=x^(k-1) has J(g)=1 and defeats every nonzero P family.

There is a useful complete decomposition: define a section S(t^j)=x^(k-1) W^j. Then C[x,y]=ker J ⊕ x^(k-1) C[W]. This is a direct sum of vector spaces, not an algebra decomposition. Moreover J(Wg)=t J(g), hence the safe subspace is a C[W]-submodule, and the receiver is a split C[W]-module map. It is not generally an ideal in C[x,y].

## 3. Exact wedge for Broughton r=x

For the normalized functional L_k=(-1)^(k-1)(k-1)! lambda,
```
L_k(x^a y^b W^m)=(-1)^(a-kb) (k-1)! binom(b,D) (m+b-D)!
```
for sufficiently large m when 0<=D<=b; otherwise zero. The finite nonzero wedge is therefore
```
(k-1)(b+1) <= a <= k(b+1)-1.
```
Each monomial in the wedge sends a single named degree b-D=a-(k-1)(b+1) to J; outside the wedge it vanishes. General g is safe iff the signed binomial charges cancel separately along all these diagonal degree lines. This is the arithmetic version of retaining a marked multiplication-table wedge rather than collapsing it to an aggregate residue. For k=2 the wedge spans a=b+1 through a=2b+1. In the nonnegative-weight chart g=A(t)+xB(t)+O(x²), J(g)=B-A' for r=x, recovering S24's exact Taylor-jet criterion for P(t)=t, now with all other weights included.

## 4. Exact replay and crosswalk

10,144 independent exact integer-cleared coefficient identities: k=2,3,4, r=x, x², x-2x²+x³; a=0..20, b=0..5, m=1..max(10,D+1) at the stated cutoff, P=t and P=t+t². Direct route expanded P(u+r)^m, multiplied by exp(-r) through x^D, replaced u^j by j!, and cleared D!. Receiver route used the explicit signed binomial coefficient polynomial J with the same factorial weights. All matched.

Three archive roots: S25 Euler-field obstruction, S24 Broughton rank-one receiver and the earlier marked 1/8 wedge multiplication-table construction; S250 named source chart is a fourth methodological echo. Peer Hadamard's [Laurent cone coordinate theorem](https://github.com/eliottcassidy2000/each-problem/commit/07dc1e2dd4c6745c4169c8510dc18f4e3a804301) provides a concrete analogous shear preserving an exact specified coefficient; here the missing information is a polynomial of all continuation degrees, not one residue. This closes the multiplier classification for the radical family, not the whole nullcone, the Jacobian conjecture, or Chan–Pak.
