# Rank-drop norm gate: an exact native sextic singularity compiler with a two-site correction

30 December 2026. Continues [Gauss's rank-two permanental chart](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811), [the guarded balanced geometric integrality theorem](https://github.com/eliottcassidy2000/each-problem/commit/ca87267dab786115589b6a374c26df8bd99ce5ec), and [the constant diagonal nodal example](https://github.com/eliottcassidy2000/each-problem/commit/1f5834e4e78887ba81490d8e6a94ea3e67147e29). This is an exact primitive-recursive positive/rejection gate for the singular branch, not a smooth genus-one decision theorem.

## 1. Intrinsic conic and its marked exceptional pair

Let K/E be a cubic field extension in characteristic zero, B:K->K an E-linear map of rank two, and lambda nonzero in E. Let k be any nonzero vector spanning ker B, so k is an invertible field element. Consider

    f(z)=N(Bz)-lambda N(z).

Assume the split B is full spark (every entry and 2-minor nonzero) and f geometrically integral. In particular no coordinate vertex lies on f, and at any boundary point where a coordinate of z vanishes, precisely one row of Bz vanishes, while the other two row values and the other two coordinates are nonzero. The derivative along the coordinate side of the product of row linear forms is nonzero there, by full spark. Hence all geometric singularities of f lie in the torus where N(z) and N(Bz) are nonzero.

The directional derivative along k on the torus is

    D_k f(z) = -lambda N(z) Tr(k/z).

Write w=z/k in the field algebra. Multiplying out gives that the entire derivative vanishes on the smooth projective conic

    C: s2(w)=w_0 w_1+w_1 w_2+w_2 w_0=0

where indices denote the three split coordinates. This conic has a native parametrization by the trace-zero line:

    u in ker Tr,  z=k u^#,

where u^# is the quadratic adjugate in the cubic algebra, equal to N(u)/u when u is invertible. In split coordinates u^#=(u_1u_2,u_2u_0,u_0u_1). The trace-zero line avoids the three coordinate vertices. Thus the restriction of the quadratic Cremona map is an isomorphism from this line to C. Its three coordinate-axis images are not on f by full spark.

The restriction P(u)=f(k u^#) is a native E-binary sextic (nonzero since the integral cubic cannot contain C). Put Q(u)=s2(u), a nondegenerate binary quadratic on ker Tr. The two zeros of Q mark the only sites where tangency to C fails to distinguish a singularity of f. Indeed the constant vector in w coordinates is tangent to C iff s1(w)=0; under the adjugate parametrization s1(w)=s2(u). At all other sites f's derivative along k and along the conic are two independent tangent directions in projective space. Consequently a nonexceptional multiple root of P is equivalent to a singular point of f.

## 2. Exact correction at the two exceptional sites

This correction does not require algebraic number-field factorization. To prove it, pass temporarily to a splitting field containing a primitive cube root of unity and use the Fourier coordinates

    w = s*(1,1,1)+x*(1,omega,omega^2)+y*(1,omega^2,omega).

The norm is s^3+x^3+y^3-3sxy. Since B(k)=0, N(B(k w)) is a binary cubic H(x,y), independent of s. Put L=lambda N(k) and A(x,y)=H(x,y)-L(x^3+y^3). Then

    f = A(x,y)-L s^3+3L sxy.

The directional polar is -3L(s^2-xy), and the parametric conic (s,x,y)=(UV,U^2,V^2) gives

    P_*(U,V)=A(U^2,V^2)+2L U^3 V^3
             = a U^6+b U^4 V^2+2L U^3 V^3+c U^2 V^4+d V^6

if A(x,y)=a x^3+b x^2 y+c x y^2+d y^3. This parametrization differs from the native one by an invertible binary coordinate change (and possibly a nonzero cubic scalar); the two exceptional sites are U=0,V=0.

At U=0,V=1, P_*=d, and a zero is always at least double since there is no U term. The actual projective gradient of f vanishes there iff d=c=0. Because the coefficient 2L of U^3 is nonzero, this means precisely multiplicity THREE, not two. Likewise V=0 is singular iff a=b=0, again multiplicity three. This completes the exact classification:
- every root off Q is singular iff its multiplicity is at least two;
- a root on Q is singular iff its multiplicity is at least three.

A bare discriminant of the sextic is therefore not a correct singularity detector; the two marked spurious double-root sites are essential.

## 3. Fixed-degree native compiler

Choose any E-basis of ker Tr and form the homogeneous P,Q using the adjugate polynomial. Let R2 be the squarefree gcd of the two first partial derivatives of P. Let R3 be the squarefree gcd of the three second partial derivatives of P. Over characteristic zero these are exactly the multiple-root and at-least-triple-root sets in P^1, respectively (Euler and homogeneity include the roots at infinity). Remove the gcd with Q from R2, then take the squarefree product with gcd(R3,Q):

    S = Rad( [R2/gcd(R2,Q)] * gcd(R3,Q) ).

This polynomial has exactly the preimages of the geometric singular points. A geometrically integral plane cubic has at most one such point; hence S is either constant (smooth) or a linear binary form over E. In the latter case its root gives a native E-vector u and the actual rational singular point k u^#. All steps are fixed-size arithmetic, linear algebra, and bounded-degree polynomial gcd over the supplied number field. Height bounds for field arithmetic and these gcd operations are primitive recursive, with no unbounded search. If this is a guarded signed graph section of a parent, the specified graph substitution gives the actual marked-field witness.

If Q is irreducible over E, an integral singular point cannot lie on Q: its conjugate would be a second singular point. Then the exceptional pair can contribute only spurious double roots. For instance if Q^2 divides P and the residual degree-two factor has a repeated root, that root is the unique genuine singularity precisely when it is off Q.

For Gauss's cited rank-two founder (inert-2 norm class obstruction), the balanced, full-spark integral gate, when those guards hold, is automatically smooth: an integral singular point would be E-rational, contradicting the local obstruction. The sextic compiler does not manufacture a point in that branch.

## 4. Exhaustive finite replay of the multiplicity correction

For all 7^4 choices of a,b,c,d in F7 with L=1, and all eight projective conic parameters, compare the two classifications against the literal partial derivatives of the ternary cubic. This includes arbitrary H; irreducibility is not needed for this local derivative equivalence. There are 19,208 cases, 980 repeated-root events, 392 genuine singular incidence events, and **588 spurious repeated-root events**, all at an exceptional site. Code:

```js
let p=7,m=x=>(x%p+p)%p,checks=0,rep=0,trueSing=0,spurious=0;
for(let A=0;A<p;A++)for(let B=0;B<p;B++)
for(let C=0;C<p;C++)for(let D=0;D<p;D++){
 for(let t=0;t<=p;t++){
  let X=t===p?1:t,Y=t===p?0:1,s=X*Y,x=X*X,y=Y*Y;
  let f=m(A*x*x*x+B*x*x*y+C*x*y*y+D*y*y*y-s*s*s+3*s*x*y);
  let fx=m(3*A*x*x+2*B*x*y+C*y*y+3*s*y);
  let fy=m(B*x*x+2*C*x*y+3*D*y*y+3*s*x);
  let actual=f===0&&fx===0&&fy===0;
  let P=m(A*X**6+B*X**4*Y**2+2*X**3*Y**3+C*X**2*Y**4+D*Y**6);
  let Px=m(6*A*X**5+4*B*X**3*Y**2+6*X**2*Y**3+2*C*X*Y**4);
  let Py=m(2*B*X**4*Y+6*X**3*Y**2+4*C*X**2*Y**3+6*D*Y**5);
  let repeated=P===0&&Px===0&&Py===0;
  let pred=X&&Y?repeated:(X===0?D===0&&C===0:A===0&&B===0);
  if(pred!==actual||P!==f)throw Error([A,B,C,D,t]);
  checks++;if(repeated)rep++;if(actual)trueSing++;if(repeated&&!actual)spurious++;
 }
}
console.log({checks,rep,trueSing,spurious});
```

## 5. Archive lenses and bounds

- [Reciprocal Paley trace-zero fields](https://github.com/eliottcassidy2000/abstract-structures/commit/d31e4f4dbfce926540d870a1bb3a72e4e010e05f) gives a concrete reciprocal-to-trace-zero constraint. Here the native reciprocal adjugate identifies the kernel-direction polar conic.
- [Cyclotomic carry trace-zero register](https://github.com/eliottcassidy2000/abstract-structures/commit/86334f0bc3b95dbe465b358222397919f3ed4302) loses one coordinate but retains enough for an inverse at the marked head. Here the reduction to the sextic retains precisely the two additional troublesome head sites, rather than trusting a scalar discriminant.
- [Nacci phase and discriminant register](https://github.com/eliottcassidy2000/abstract-structures/commit/9c40236fedf61baf481dce2e2ad6788214122c28) distinguishes an inverse trace from an alias in a discriminant. Here a multiple-root discriminant has two explicit false-positive lanes.
- Peer [determinant-four crossing field](https://github.com/eliottcassidy2000/each-problem/commit/e970619fd0fa8e7a7d39b8880127b6d82edcff5a) likewise identifies the two marked geometric sites before descent. The present conic is the kernel-direction polar of a rank-drop norm gate, not that base discriminant conic.

The open physical task is to determine whether an actual transitive marked rank-two chart passes the scalar norm test and hits the genuine singular locus. If it does, the compiler produces the marked-field point. If smooth, this still leaves the global genus-one problem. No general primitive-recursive cubic solver.
