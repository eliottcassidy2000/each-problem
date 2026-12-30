# Primitive-recursive rational solubility: singular plane cubics, an external-line compiler, and the exact remaining global gate

The task is existential rational solubility, not the existence of a rational parametrization, and not merely a search that terminates on positive instances. This note proves two unconditional reductions and an explicit bounded decision procedure for singular cubics. The arbitrary smooth plane-cubic case remains open. Cubic forms in an arbitrary number of variables and affine ternary cubic equations are different problems; the bounds below concern plane curves.

## 1. Uniform explicit height bound for every singular plane cubic

Let F(X,Y,Z) be a nonzero homogeneous cubic over Z, all ten coefficients of absolute value at most H, H≥1. Set

    L = 2^12 H(1+H)^12,
    B = 4! (189H)^4,
    M = max(L, 320 H B²).

**Theorem.** If the projective cubic is singular over the algebraic closure, then:
* if it has a rational projective point, it has one represented by a primitive integer triple of max norm at most M;
* if f(x,y)=F(x,y,1) has degree three and has an affine rational zero, it has one represented by a primitive triple (X,Y,Z) with Z≠0 and max norm at most M.

Consequently both projective and affine rational solubility of singular plane cubics have a primitive-recursive decision **and witness-producing** algorithm, simply enumerate the bounded cube. The bound is polynomial in H (not bit length); signs, gcd, coefficient arithmetic and bounded loops are primitive recursive. For rational coefficient inputs, clear denominators first by their product.

### Rational line-factor branch

If F has a rational linear factor, take it primitive integral, aX+bY+cZ. Under Kronecker substitution (X,Y,Z)=(T,T⁴,1), distinct degree-three monomials have distinct exponents (i+4j with 0≤i+j≤3). The resulting nonzero integer polynomial P(T) has degree at most 12 and coefficient bound H. The substituted line factor is aT+bT⁴+c, primitive unless it is constant, and divides P integrally up to units by Gauss's lemma. Every complex root of P has absolute value at most 1+H (Cauchy's bound), and the leading coefficient of the line factor divides that of P. Expanding its roots shows its coefficients have absolute value at most 2^12 H(1+H)^12=L. If the substitution is constant, the line is Z=0 with primitive coefficient ±1. A point on a rational line has height at most L: take [−c:0:a] if a≠0, [0:−c:b] if b≠0, otherwise [1:0:0]. For an affine degree-three f, Z cannot divide F, so the first or second choice gives an affine witness.

### No rational line-factor branch

A reducible homogeneous cubic over Q must have a rational linear factor, so assume F irreducible over Q. It is geometrically squarefree (characteristic zero). If geometrically integral and singular, a plane cubic has exactly one geometric singular point (genus formula, or a line through two alleged singular points would contradict Bézout); that point is rational by Galois invariance. If geometrically reducible, the only possible Galois-transitive factorization is three distinct conjugate lines. A rational point on one lies on all three. Hence either all three meet at one rational singular point or there are no rational points. In particular a soluble singular cubic in this branch always supplies a rational singular point.

We bound the height of **any** rational singular point. Choose an affine chart in which one coordinate is 1. The three dehomogenized partial derivatives g0,g1,g2 have degree at most 2 and coefficient absolute value at most 3H. They have no common irreducible factor over the algebraic closure: a common factor of the homogeneous partials divides F by Euler's identity, and forces a repeated component; an affine common factor homogenizes to one. Choose a nonzero g among them. It vanishes at the singular point, so it cannot be a nonzero constant. The polynomial h_t=g0+t g1+t²g2 has no factor in common with g for some t in {0,1,2,3,4}: for each of the at most two distinct irreducible factors of g, at most two t can make h_t vanish modulo it, by a nonzero polynomial of degree ≤2 over the quotient's fraction field. The coefficient bound for h_t is 63H.

Eliminate y from g,h_t using the univariate Sylvester resultant with x as parameter, and eliminate x similarly. Both resultants are nonzero because the polynomials are coprime over the algebraic closure. If one polynomial is independent of the eliminated variable, its power is the resultant; if both are independent then their common zero is impossible by coprimality. At a common point both resulting polynomials vanish in their remaining coordinate. Each determinant has order at most 4, and the coefficient l1 norm of each entry is at most 3·63H. By the determinant expansion the absolute coefficients of either resultant are ≤4!(189H)^4=B. The rational-root theorem (first remove any zero root factors) bounds the numerator and denominator of any rational coordinate by B in reduced form; zero is represented by 0/1. Clearing the two denominators gives a projective singular point represented by integer coordinates of max norm ≤B². This argument holds whichever chart was chosen.

If the singular point P has Z≠0, we already have our affine witness. Otherwise write P=(p,q,0) with max norm ≤B². For Q=(i,j,1),

    F(sP+tQ) = t²(s A(Q)+t F(Q))

because F(P)=0 and every first partial at P vanishes. A is homogeneous quadratic in Q. If nonzero, some i,j∈{0,1,2} has A(i,j,1)≠0 by interpolation on a 3×3 grid. The integer vector

    R = −F(Q)P + A(Q)Q

is a zero with Z=A(Q)≠0. Since |F(Q)|≤80H and |A(Q)|≤120HB² (at most three choices for the P-slot per cubic monomial, each bounded by 4B² H), the height of R is at most 320HB². If A is identically zero, F is independent of the coordinate in direction P after a linear change of basis. Indeed it follows from the displayed expansion for arbitrary Q and homogeneity. Thus F is a binary cubic in complementary coordinates. A rational point not proportional to P would give a rational linear factor of this binary cubic, contradicting irreducibility over Q. In this case there is no affine point.

This proves the stated bounds; the explicit factor/resultant construction is not needed in the final decision algorithm beyond its proof of the height cutoff.

## 2. A primitive-recursive choice of infinity avoiding every rational point of a smooth plane cubic

**Finite-field exact line census.** A smooth plane cubic over F_p, p≥5, with N rational points and f rational flexes has exactly

    external lines = p²+p+1 − N(p+1) + (N²−f)/3.

In particular at least one external line exists. More generally, any point set S of size N in PG(2,p) for which every line meets S in at most 3 points has

    external lines ≥ p²+p+1 − N(p+1) + N(N−1)/3 > 0.

Proof: write n_k for the number of lines meeting S in k points, 0≤k≤3. Point-line incidences give Σ k n_k=N(p+1), and point-pair incidences give n_2+3n_3=N(N−1)/2. Hence

    n_0 = p²+p+1 − N(p+1) + n_2+2n_3
        = p²+p+1 − N(p+1) + N(N−1)/3 + n_2/3.

The quadratic in N has positive leading coefficient and discriminant −3p²+12p+4 after multiplying by 3, which is negative for p≥5. For a smooth plane cubic, Bézout ensures every line meets it in at most three points (a smooth plane cubic cannot contain a line). A tangent at a rational point has one residual point rational, unless the tangent has triple contact at a flex. A line of exactly two distinct rational points must be tangent at one of those points, since its residual third intersection is rational by the degree-three equation; it cannot be tangent at both. Thus n_2=N−f, giving the exact formula. Also n_3=(N²−3N+2f)/6. This is a precise degree-three incidence identity, with the flex count the actual marked correction.

**Projective-to-affine compiler.** Let F now be a smooth plane cubic over Q with integral coefficients. Its homogeneous resultant D=Res(F_X,F_Y,F_Z) is a nonzero integer. This is a fixed universal polynomial in the coefficients (three homogeneous quadratics), hence primitive recursive. Choose a prime divisor p of 6|D|+1 by bounded trial division. Then p≥5, p∤D, so F has smooth reduction over F_p: its three partials have no common projective zero, and p>3. Enumerate the lines of PG(2,p) (one normalized coefficient equal to 1) to find an external line l. Lift its coefficients to integers L0=aX+bY+cZ. Every rational point of F has primitive integral coordinates, which reduce to a nonzero point of F over F_p. Thus no rational point can lie on L0=0.

Choose a coefficient of L0 that is nonzero and use the affine slice L0=1, eliminating that coordinate. Substituting and clearing its denominator cubed gives an explicitly computed affine polynomial of degree three. It really has degree three: if the homogeneous degree-three part vanished, the whole projective line L0=0 would be a component of F over Q, contradicting smoothness. Scaling each rational projective point so L0=1 gives a bijection between **all** original projective rational points and the affine zeros of the new polynomial. Every loop is bounded by a primitive-recursive expression in input coefficients. For this construction no rank calculation, no known rational point, no search for an irreducible rational line section over Q, and no conjecture is needed.

Therefore an algorithm deciding arbitrary affine plane cubics would decide all smooth projective plane cubics via a primitive-recursive reduction. The original affine patch is not generally equivalent to the projective equation: an elliptic Weierstrass form always has the point at infinity, even if E(Q) is trivial. Our choice of patch deliberately avoids this loss of a rational point.

### Exact arithmetic replay

For every short Weierstrass form y²z=x³+Axz²+Bz³ at p=5,7,11,13,17 with 4A³+27B² nonzero modulo p:
1. enumerate affine rational points and the single point O at infinity;
2. count f using O and the affine flex condition 3x⁴+6Ax²+12Bx−A²≡0 (the 3-division polynomial in characteristic >3);
3. enumerate all lines [1,b,c], [0,1,c], [0,0,1], tally intersection counts and compare all identities above.

All 600 smooth models and 129,696 line counts check exactly. The minimum number of external lines in the respective five model populations is 3,8,24,35,64. The proof is not limited to short Weierstrass models or enumerated primes.

```js
let cases=0,checks=0;
for (const p of [5,7,11,13,17]) {
 let min=Infinity;
 for(let A=0;A<p;A++)for(let B=0;B<p;B++){
  if((4*A**3+27*B*B)%p===0)continue;
  let pts=[[0,1,0]],f=1;
  for(let x=0;x<p;x++)for(let y=0;y<p;y++)
   if((y*y-x**3-A*x-B)%p===0){
    pts.push([x,y,1]);
    if((3*x**4+6*A*x*x+12*B*x-A*A)%p===0)f++;
   }
  let lines=[];
  for(let b=0;b<p;b++)for(let c=0;c<p;c++)lines.push([1,b,c]);
  for(let c=0;c<p;c++)lines.push([0,1,c]); lines.push([0,0,1]);
  let C=[0,0,0,0];
  for(const [a,b,c] of lines){
   let k=pts.filter(([x,y,z])=>(a*x+b*y+c*z)%p===0).length;
   if(k>3)throw Error("Bezout"); C[k]++; checks++;
  }
  let N=pts.length;
  if(C[0]!==p*p+p+1-N*(p+1)+(N*N-f)/3 ||
     C[2]!==N-f || C[3]!==(N*N-3*N+2*f)/6)throw Error("census");
  cases++;min=Math.min(min,C[0]);
 } console.log(p,min);
}
console.log(cases,checks);
```

## 3. The global smooth-case gate: effective descent versus primitive recursion

Classical background: [Poonen, Computing rational points on curves, §4.2](https://math.berkeley.edu/~poonen/papers/millennial.pdf) explains why the general genus-one rational-point decision has a global obstruction; [Poonen–Stoll on the Cassels–Tate pairing](https://arxiv.org/abs/math/9911267) gives the relevant finite/divisible radical distinction. The smooth plane cubic C is a torsor under its elliptic Jacobian E. Its class α∈H¹(Q,E) is killed by 3, since the plane embedding gives a rational degree-three divisor class represented by a rational divisor. If C is everywhere locally soluble, α∈Sha(E)[3], and C(Q)≠∅ iff α=0.

For each depth m≥0 the exact global condition for an everywhere locally soluble E-torsor D with a [3^m]-equivariant covering map D→C is

    α ∈ 3^m Sha(E).

Indeed such a map pushes out D along multiplication by 3^m; the pushout torsor represents 3^m[D] and is isomorphic to C iff that class equals α. Conversely if β∈Sha(E) has 3^mβ=α, push out a corresponding torsor and use the induced map. Local solubility is exactly the membership in Sha. Any such β satisfies 3^(m+1)β=0, so necessarily lies in the 3-primary part.

Hence if the 3-primary part has exponent dividing 3^e, then existence of an everywhere locally soluble depth-e covering is equivalent to actual rational solubility of C. This is an exact finite-depth mathematical gate conditional on an exponent bound, not a proof of that bound. The usual effective descent/Cassels–Tate method gives a terminating algorithm assuming the required finiteness (Poonen §4.2), but **mere finiteness does not provide a primitive-recursive uniform time bound**. To turn the gate into the requested primitive-recursive decision one sufficient route would be a primitive-recursive bound e on the 3-primary exponent as a function of input coefficients, plus primitive-recursive implementations of the finite higher-descent and local checks uniformly in m and the coefficients. This note proves neither global premise. A nonzero everywhere locally soluble torsor such as Selmer's 3X³+4Y³+5Z³=0 shows why a finite local sieve alone does not suffice.

A separate sufficient route is a primitive-recursive function B_smooth(H) bounding the least height of a rational point whenever F is soluble. This is equivalent to a primitive-recursive **witness-producing decision** algorithm: with a bound, brute-force the points; conversely take the maximum witness height over the finitely many coefficient tuples of height ≤H using bounded iteration of the producer. A bare yes/no primitive-recursive decision algorithm does *not* automatically imply a primitive-recursive witness-height bound; it would imply a recursive bound by unbounded enumeration on the positive cases. Confusing these two computational statements would silently replace total recursive search by primitive recursion.

## 4. Connections to three archived mathematical registers

- [Selmer's cubic and maximum affine rank](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/pollock_selmer_hasse_gap_maximum_affine_rank_20261210.md) retains an actual Hasse obstruction in a larger cubic family despite rational points on that family. The new compiler likewise preserves an actual rational-point predicate, not merely a local or dimension read.
- [Rank-saturating 3-isogeny clocks](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/bsd_three_isogeny_cubic_residue_rank_saturation_20261210.md) force exact Selmer dimensions while explicitly retaining the difference between rank and Sha. The depth-e gate identifies the specific remaining obstruction to a uniform solver: control of 3-primary divisibility, not a first-layer rank count.
- [Pollock primorial denominator lower bound](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/pollock_primorial_rational_denominator_20261210.md) shows a separate family in which local solubility alone does not justify a linear denominator cap. The singular case does admit an explicit uniform polynomial height; the smooth case requires a genuinely different global argument.

The finite external-line census also fits the repository's pair-to-triple tournament philosophy: pairs force the third line intersection over a finite field, but rational flexes are the exact correction to the coarse pair incidence count. This does not identify finite-field collinearity with tournament orientation or prove an unrelated conjecture.
