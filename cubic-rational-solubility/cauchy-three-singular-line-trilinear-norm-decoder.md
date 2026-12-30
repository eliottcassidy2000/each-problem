# Three conjugate singular lines: trilinear tensor to a norm equation or a rational plane

December 30, 2026. Closes the full-span trilinear branch in [Parmenides's three conjugate singular line reduction](https://github.com/eliottcassidy2000/each-problem/commit/2acd45e2de686a30e8ce9a0538148257c9644b8e), subject to the earlier primitive-recursive cyclic norm solver. The tensor classification is elementary and independent of the smooth cubic case.

Let X={F=0} in P5 over Q, and suppose three distinct singular lines form one Galois orbit, with their three two-dimensional vector spaces forming a direct sum V=V1⊕V2⊕V3 after splitting. A cubic monomial cannot contain two factors from one block: all first derivatives vanish identically on that singular line. Therefore F is trilinear in these three blocks, a 2×2×2 tensor. The singleton blocks give a degree-three étale algebra E acting on V by the corresponding orthogonal idempotents; transitivity makes E a field, V is a two-dimensional vector space over E. This can be recovered by linear descent of block projectors in End_Q(V).

Flattening in any block gives a pencil of 2×2 bilinear forms on the other two. The flattening ranks are the same by Galois transitivity.

## Degenerate tensors supply rational linear spaces

If the rank is one then all three ranks are one, F is decomposable, and the three canonical covector kernels correspond to a descended nonzero E-subspace of dimension one. The resulting rational projective plane lies in X.

Otherwise all flattening ranks are two. The determinant binary quadratic of a pencil cannot vanish identically: a two-dimensional vector space of rank-at-most-one 2×2 matrices must have a fixed left or right factor (take two independent rank-one matrices and inspect their sum). That would force another flattening to have rank one.

If that binary quadratic has a double geometric root, it has a unique rank-one slice (rank zero is impossible by injection). All three blocks have such a distinguished line by transitivity. To see the restriction to their direct sum is identically zero, choose the first double-root slice as A=[[1,0],[0,0]], and the other slice B=[[a,b],[c,d]]. The determinant of tA+sB is ts d+s² det B, so double root s=0 forces d=0, bc≠0. The three distinguished input lines are x=(1,0), y=(0,1), z=(0,1), as exact determinants of the other two pencils show. Substitution gives F(x,y,z)=0. Their direct sum is a Galois-invariant vector three-space, so it descends to a rational plane in X. This includes the W-state tensor degeneracy and does not require any Brauer splitting.

## Distinct-root tensor supplies a cubic norm equation

If the determinant has two distinct geometric roots, the two corresponding independent matrices have rank one. In each other block their covector factors must be independent (otherwise the determinant identically vanishes). Hence
```
F = a1(x) b1(y) c1(z) + a2(x) b2(y) c2(z)
```
with each pair of factor covectors independent. The unordered pair of decomposable tensor summands is intrinsic, since the first-block determinant roots recover the two rank-one slices and the factors are uniquely determined up to scalars; repeating this in other blocks recovers the same two summands. Thus after a field extension K/Q of degree at most two the summand labels are fixed even if the three physical blocks are permuted.

Over K, E_K=E⊗K is still a cubic field (degrees coprime). The three factor lines of a chosen summand form one equivariant E_K-linear covector line on the two-dimensional E_K-vector space. Pick a nonzero basis vector of that line; its norm tensor has exactly the same factor lines, so the actual summand differs from the norm by a nonzero scalar in K. Do this for both summands. Their covectors are independent, giving an E_K-linear change of variables so
```
F = a Norm_{E_K/K}(u) + b Norm_{E_K/K}(v),   a,b∈K*.
```
Since E_K is a field, a nonzero projective point exists iff -b/a is a norm from E_K. A point corresponds to v=1 and u an actual norm representative; one zero coordinate alone cannot solve the equation.

If E_K/K is cyclic, apply the existing bounded cyclic norm solver (or a verified PR norm-decision and witness routine). Otherwise take the quadratic discriminant extension L/K. E_K L/L is cyclic cubic, so apply the same solver there. A negative answer over L implies a negative answer over Q. A positive answer supplies a point over a tower of at most two quadratic extensions of Q; the cubic quadratic-secant descent gives a Q-point after two steps. This handles the ordinary norm obstruction (e.g. inert prime with norm valuation divisible by three) rather than pretending trilinearity automatically gives a rational point.

All geometric operations used in this fixed-size tensor chart can be done by bounded algebraic-number factorization of quadratic pencils, linear solves and rational descent. The field and block orbit are supplied or extracted from the finite singular-line component scheme. For the norm-solving interface and a complete PR Boolean proof, the relevant arithmetic routine must itself be primitive recursive; see the existing project degree-three CSA/cyclic norm work [Erdős's bounded compiler](https://github.com/eliottcassidy2000/each-problem/commit/b56c467b1bef1db5a1e2e0eba1026a558657f30c). This note does not reprove its global arithmetic bounds.

## Scope

This decides the full-span orbit of exactly three singular lines, conditional on the bounded norm interface. Other line/conic configurations, isolated 3-divisible node orbits, and unrestricted smooth cubic decision remain separate. In the distinct-root case the form may genuinely be insoluble; in the double-root or rank-one case there is a rational plane.

Three archive mechanisms: [norm forms before selecting](https://github.com/eliottcassidy2000/math/commit/161c107e26e713d121f090e18e3c6f4556bf0f51), [two-coordinate cross-incidence rigidity](https://github.com/eliottcassidy2000/math/commit/e577a417978af0124df7a0758f3ceba6a1f016be), [the hidden mixed tensor direction](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35). Keep the unique summands and literal factor covectors before attempting to descend just the discriminant.
