# Full rank-six symmetric determinant certificate for the noncommuting split 15-node example

2026-12-30. Strengthens [the noncommuting bijective norm-trace example](https://github.com/eliottcassidy2000/each-problem/commit/934829a5d8f4bce23e6fec23314d37cc17710f05): it actually admits a full rank-six symmetric determinant-minus-product representation with three smooth contact conics and twelve rank-one contact nodes. Thus these physical local chart guards alone do not force simultaneous diagonalization either. The marked triple and contact forms remain split over Q; transitivity and the actual common irreducible cubic-field action are **not** asserted.

## 1. The determinant identity

Use the rational cubic F of the preceding example, with coordinates (X1,X2,X3,u,v,z). Put
    U=X1+X2/2+7X3/9−2z/3,
    V=X1+X2+7X3/9−2z,
    d=−2X3/9+2z/3,
    t=(27X1+9X2+9X3)/2−9z.
Define the symmetric matrix
    M=[[-V,d,u],[d,−U,v],[u,v,t]].
The three contact forms are
    h1=X1+X2+X3−2z,
    h2=6X1+3X2+2X3−4z,
    h3=9X1+3X2+5X3−6z.
They are linearly independent. The exact identity is
    F=det M−h1 h2 h3/4.
The u,v coefficients are immediate from the determinant:
det M=t(UV−d²)+U u²+V v²+2d uv.
The remaining four-variable cubic identity is
    X1X2X3−2z²(3X1+X2+X3)+4z³
       =t(UV−d²)−h1h2h3/4.
This follows by coefficient expansion or by the exact BigInt interpolation check below (degree three in each variable, four values per coordinate).

The symmetric matrix coordinate map has rank six. Write a=M11,b=M22,d=M12,t=M33. Its inverse on the other four coordinates is
    z=((9/2)a−18b+27d−t)/24,
    X1=a−2b−3z+(7/2)d,
    X2=2(b−a)+(8/3)z,
    X3=3z−(9/2)d.
The other two entries M13,M23 are u,v directly. Thus this is not a lower-rank determinant chart.

## 2. Smoothness of the contact conics

In the four entries (a,b,d,t), the coefficients of the three h_i are
    h1 = (−7/8,−1/2,−1/4,−1/36),
    h2 = (−3/2,0,3,1/3),
    h3 = (9/8,−9/2,−9/4,5/12).
The trace-pairing symmetric coefficient matrices have half the d coefficient in their two (1,2) entries, and no other offdiagonal entries. Their determinants are respectively −3/256,−3/4,−675/256, all nonzero. Hence the three conics h_i(vv^T)=0 in the Veronese parameter plane are geometrically smooth.

## 3. The twelve actual outside nodes really are the contact blocks

Use the projected-base classification and invertible critical formula from the preceding example. In that example all coordinates z at p-p intersections are nonzero (if z=0 one checks directly the two remaining binary quadratics have no common projective root). Normalize z=1, so w=−2. For block p1=p2, write s=uv; then u²=−2,v²=4,s²=−8. Direct substitution of X_j=−c/(2q_j) gives
    X1=(s−2)/6,  X2=(4−2s)/3,  X3=(2+s)/2.
Thus h1=h2=0 and h3=2s≠0.

For block p1=p3, write b=v²; then uv=−4,u²+v²=2 and b²−2b+16=0. The same critical formula gives
    X1=−(2+b)/6,  X2=(4−b)/3,  X3=(2+b)/2.
Thus h1=h3=0 and h2=−b≠0.

For block p2=p3, write b=v²; then u²+2v²=6,7b+4uv=12 and 81b²−264b+144=0. The critical formula gives
    X1=13/6−9b/8,  X2=3b/2−2,  X3=9b/8−3/2.
Thus h2=h3=0 and h1=3b/2−10/3≠0 (b=20/9 does not satisfy the displayed quadratic).

At any of these twelve nodes F is singular and at least two h factors vanish, so the product gradient vanishes. Since M is an invertible linear coordinate chart, the gradient of det M vanishes in the full symmetric space; equivalently adj(M)=0 (the trace pairing is nondegenerate in characteristic zero). Therefore rank M≤1. The projective point is nonzero, so rank M=1. These are exactly four points in each of the three pairwise Veronese contact conic intersections. Conversely any such intersection produces a singular point of F by the same gradient identity. The three marked coordinate vertices of the original norm plane have every h_i nonzero; hence no other singularities lie in those intersections. The four rank-one parameter points per pair are distinct, which is already full Bézout length 4, so the pairwise conic intersections are transverse. There are no triple contact points. Thus the concrete split example satisfies the actual smooth/contact/nonzero-factor geometric guards, not just the abstract rank-one difference grid.

At the three marked outside vertices det M=h1h2h3/4≠0, as required for a full rank-six determinant chart.

## 4. Exact standalone identity replay

```js
let count=0n;
for(let a=0n;a<4n;a++)for(let b=0n;b<4n;b++)for(let c=0n;c<4n;c++)
 for(let u=0n;u<4n;u++)for(let v=0n;v<4n;v++)for(let z=0n;z<4n;z++){
  // (a,b,c) here are (X1,X2,X3); entries below are 18*M.
  let A=-18n*a-18n*b-14n*c+36n*z;
  let B=-18n*a-9n*b-14n*c+12n*z;
  let D=-4n*c+12n*z,T=243n*a+81n*b+81n*c-162n*z;
  let U=18n*u,V=18n*v;
  let det=A*B*T+2n*D*U*V-A*V*V-B*U*U-T*D*D;
  let F=18n*a*b*c+a*(18n*u*u+18n*v*v-108n*z*z)
   +b*(9n*u*u+18n*v*v-36n*z*z)
   +c*(14n*u*u+14n*v*v-8n*u*v-36n*z*z)
   -12n*z*(u*u-2n*u*v+3n*v*v)+72n*z*z*z;
  let H=(a+b+c-2n*z)*(6n*a+3n*b+2n*c-4n*z)*(9n*a+3n*b+5n*c-6n*z);
  if(det!==324n*F+1458n*H)throw Error("identity");
  count++;
 }
if(count!==4096n)throw Error("count");
console.log(count.toString()+" exact polynomial evaluations");
```
Here F in the code denotes 18 times the original cubic. The equality is exactly det(18M)=324·(18F)+1458 h1h2h3. Each side has individual degree at most three, so the grid establishes the polynomial identity, not just numerical agreement on examples.

## Scope

The cubic has exactly fifteen ordinary geometric nodes and a genuinely noncommuting bijective p-conic grid by the previous proof. This note verifies the additional local geometric rank-six contact representation. The marked triple and all three contact factors are Q-defined individually, and the parent has rational points (marked singular vertices). In particular it cannot by itself refute simultaneous diagonalization once a faithful transitive A5/S5-configuration or the common irreducible cubic field of the marked triple and contact factors is imposed. That field/global symmetry is now a genuine additional burden in such a proof; the local rank-six determinant-plus-product geometry alone is insufficient.

Related: [the hostile same cyclic cubic field diagonal chart](https://github.com/eliottcassidy2000/each-problem/commit/6e9b56cc79472581f9eb618dc84cd60c4a7775d5) illustrates a different local obstruction; this example controls noncommutation instead. No general negative rational-solubility or unrestricted PR theorem follows.
