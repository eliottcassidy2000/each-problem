# Corpus 34, passage 8 (lines 2230–2415) — binary tetrahedral nilpotent zeta comparison

Source passage verified against manifest SHA256 c19c94dd68b72d4e1c2917cfd3d17b0bbff0f9e4c0b5ae3c68b52d9d277c6522. Mathematical extraction only: eight unit residues mod 24, binary tetrahedral group, exterior nilpotence of three directions, and Euler-product prime harmonics. No claim about nonmathematical developmental labels.

## 1. Same eight states, different filtration and square law

Over k=F2 let E=(Z/24)^* = C2³ (5,7,−1 are a basis), and Q=Q8={±1,±i,±j,±k}. Write I for the augmentation ideal of their respective group algebras. The arithmetic group has
```
k[E] = k[x,y,z]/(x²,y²,z²), Hilb_I(t)=(1+t)³.
```
Indeed x,y,z are the three generators minus one, square zero in characteristic two; their products form the Boolean triangular basis. Thus I⁴=0 but I³!=0, as for the exterior algebra on three generators in characteristic two.

For Q put X=i+1,Y=j+1,Z=(-1)+1, where −1 is a group element, not the scalar. Then Z central, X²=Y²=Z, Z²=0, and
```
YX=XY+Z(1+X+Y+XY).
```
The eight monomials X^a Y^b Z^c (a,b,c in {0,1}) are a basis: their expansion into i^a j^b (-1)^c is triangular with diagonal 1. Give weights 1,1,2. The displayed relations reduce every monomial to this basis without decreasing weight. Every weight >=r basis element lies in I^r since Z=X², and every product of r augmentation elements lies in the span of weight >=r (rewrite). So the weight filtration is exactly the augmentation filtration, and
```
Hilb_I(t)=(1+t)²(1+t²)=1+2t+2t²+2t³+t⁴.
```
Now I⁵=0 but I⁴!=0. The central commutator carries one additional interaction grade. This is not identifying Q with E or the exterior algebra with Clifford multiplication.

## 2. The threefold average preserves a hidden bit

Give E an order-three automorphism cyclically permuting the above independent generators, and Q the order-three automorphism i→j→k→i. The latter semidirect product Q⋊C3 is the usual binary tetrahedral group; the former E⋊C3 is a comparison group of order 24, not the mod-24 unit group itself.

For either group H=K⋊C3, let e=1+c+c² in k[H], c a generator of C3. Since 3=1 in k, e²=e. The corner e k[H] e is isomorphic to k[K]^{C3}: send a fixed element a to ae. For arbitrary b in k[K], ebe=(sum_{j=0}² c^j b c^(-j))e; the average is itself fixed. Injectivity follows from the distinct coset components. This also shows averaging is exact on every invariant subspace of the filtration.

For E the invariant ring is spanned by 1, U=x+y+z, V=xy+yz+zx, UV=xyz; their degrees are 0,1,2,3. It is k[U,V]/(U²,V²). This follows from permuting the eight basis monomials. For Q the action on I/I² is X→Y,Y→X+Y; no fixed vector. On I²/I³, basis XY,Z are fixed because Y(X+Y)=YX+Y²=XY in that grade. Multiplication by Z identifies I³/I⁴ with the degree-one representation; I⁴ is fixed. Thus the inherited-filtration invariant Hilbert polynomials are
```
E: (1+t)(1+t²), Q: (1+t²)².
```
Do not confuse the inherited filtration with the intrinsic augmentation filtration of the invariant ring. Both invariant rings have intrinsic Hilbert polynomial 1+2t+t². Yet they are not isomorphic. For Q write v=1+i+j+k, z=1+(-1). The invariant basis 1,v,z,zv is independent by its orbit support (1,−1,positive and negative quaternion triples). From i+j+k squared =(-1)+(i+j+k)+((-i)+(-j)+(-k)), obtain v²=zv, z²=0. Consequently Q's corner is k[v,z]/(v²+zv,z²), with square-map image in dimension one. The E corner's augmentation elements all square to zero. The four-dimensional quotient preserves a named commutator bit even though the intrinsic grade dimensions agree.

Exact 256-element finite algebra enumeration for each K: respective dimensions of I,I²,... are [7,4,1,0] and [7,5,3,1,0]; fixed subspace dimensions in positive powers [3,2,1] and [3,3,1,1]. Both invariant rings have 16 elements; their positive powers have dimensions 3,1,0. The images of squaring on the invariant augmentation ideal are {0} and {0, sum_{g in Q} g} respectively. Checked all 64 group-product pairs for compatibility with the C3 action.

## 3. A literal Euler-product bridge (an RH equivalence, not its proof)

Attach a copy of the relevant finite filtered algebra at each prime, using its Hilbert polynomial H as local weights; at p use H(p^(-s)). This defines multiplicative Dirichlet series absolutely for Re(s)>1. It is a chosen comparison construction, not a canonical arithmetic identification of primes with tetrahedra.

Remarkably the Q/E local ratio is identical before and after taking the threefold invariant corner with inherited filtration:
```
H_Q(t)/H_E(t)=(1+t²)/(1+t).
```
Consequently the ratio of both Euler products is
```
R(s)=prod_p (1+p^(-2s))/(1+p^(-s))
    = zeta(2s)²/(zeta(s) zeta(4s)).
```
Each identity follows by 1+x=(1−x²)/(1−x). Over Re(s)>1/2 the numerator and zeta(4s) are holomorphic and nonzero by their absolutely convergent Euler products. Thus the meromorphic continuation of the ratio has a pole exactly at each zeta zero in that half-plane, with the same order; the pole of zeta at 1 gives a *zero*, not a pole, of R. By the classical zeta functional equation symmetry, being holomorphic on Re(s)>1/2 is equivalent to RH. No such holomorphy is established here.

There is also an elementary coefficient version. Expand (1+x²)/(1+x)=1−x+2x²−2x³+... . Its multiplicative coefficient a(n)=(-1)^Omega(n)·2^{#{p:p²|n}}. Let A(x)=sum_{n<=x}a(n), and M(x)=sum_{n<=x}mu(n). Then
```
A(x)=sum_{m<=sqrt(x)} 2^omega(m) M(x/m²).
M(x)=sum_{m<=sqrt(x)} (-1)^Omega(m)2^omega(m) A(x/m²).
```
Indeed the extra local factor of R relative to 1/zeta(s) is (1+x²)/(1−x²), whose coefficients on p^(2j), j>=1 are 2; the inverse has coefficients 2(-1)^j. Both sums are literal Dirichlet convolutions. For any epsilon>0 the absolute factor sum at exponent 1+2epsilon is finite, since prod_p(1+2 sum_{j>=1}p^(-j(1+2epsilon))) converges. Therefore A(x)=O_epsilon(x^(1/2+epsilon)) for every epsilon>0 iff the same holds for M(x). The latter is the standard Mertens bound formulation of RH. In particular the graded-algebra ratio does not produce cancellation automatically; at squarefree n the coefficient is exactly mu(n). It repackages, rather than removes, the arithmetic sign barrier.

## Archive and peer connections

- [Iterated Cartier detects full nilpotent chains](https://github.com/eliottcassidy2000/abstract-structures/commit/b62fbe6a6d2b91b42d010d447d47f25bb695b0b9) preserves actual chain length rather than just rank; here the binary quaternion carrier extends the top nilpotent grade from three to four.
- [24-cell 8+16 and cubic binary defects](https://github.com/eliottcassidy2000/numerology/commit/feb8cb5102bd047362457e305ae7ee0988b11270) gives an actual marked 64-edge tournament dictionary, not merely common cardinalities. Here 24 and eight again require keeping square/commutator data.
- [Tetrahedral unread-mask contact dictionary](https://github.com/eliottcassidy2000/translations/commit/8b29bfd9fcce41f78be98dbbe5a5b30e48b39609) needs literal surviving edges to read torsion; the two four-dimensional corner algebras retain equal dimensions but unequal square maps.
- [Peer's full multiplicative squarefree-support query obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798491741464969) is directly relevant to the Euler comparison: fixed prime signs remain indispensable. Neither a local graded carrier nor the unmarked multiplicativity law provides the missing square-root cancellation.

Scope: exact filtered algebra and corner comparison, literal Euler factor identity, and equivalent RH analytic/arithmetic criteria. Not a proof of RH, and not a claim of a physical connection between developmental labels and arithmetic.
