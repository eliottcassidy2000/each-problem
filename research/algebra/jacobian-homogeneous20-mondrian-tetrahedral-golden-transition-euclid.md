# The literal tetrahedral five-edge transition and a 20-variable restriction of the explicit cubic Jacobian example

## Source scope

The [pinned cubic-homogeneous construction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md) attributes the 3-variable seed to Alpöge–Fable and gives a 24-variable cubic homogeneous lift. The source's seed is in dimension three, not two. This note independently checks its determinant by exact 3×3 polynomial expansion (−2), and the following smaller homogeneous map by polynomial matrix powers and exact collision substitution. It does not claim a proof or disproof of dimension-two JC, a peer-reviewed announcement, or global minimality.

## 1. Four redundant linear coordinates: 24 → 20

Write u_i and H_i exactly as in [cubic_map.txt](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/cubic_map.txt). Four identities hold coefficientwise:

    H_7=3H_5, H_8=H_6, H_12=H_10, H_17=−2H_15.

Consequently G=I+H preserves the four linear readings u_7−3u_5, u_8−u_6, u_12−u_10, u_17+2u_15. Both published collision points lie on their simultaneous zero subspace V. Restrict to V, using the ordered free coordinates

    I = [1,2,3,4,5,6,9,10,11,13,14,15,16,18,19,20,21,22,23,24].

In general if a polynomial map preserves a linear quotient, choose coordinates (x,y) along the kernel and quotient. The map is (g_y(x),y), its Jacobian is block triangular, and det D_x g_y = det DG. When the preserved level is zero, homogeneity is also retained. Thus the restriction is a dimension-20 homogeneous cubic Keller map with identity linear part and a rational collision. This is a literal reduction, not simply dropping inactive terms or the homogenizer.

Here are its complete coordinate polynomials in the original index names (integer coefficients scaled by 6):

```
6H1 = -6*u14*u15*u24 -6*u21*u24*u24 -9*u23*u24*u24
6H2 = 18*u1*u3*u24 -6*u10*u11*u24 +18*u18*u24*u24 -18*u5*u6*u24
6H3 = -6*u10*u13*u24 +6*u19*u24*u24 +24*u2*u2*u24 +18*u22*u24*u24 -6*u4*u5*u24 -6*u6*u9*u24
6H4 = 12*u15*u16*u24 -6*u20*u24*u24
6H5 = 18*u2*u2*u24 +6*u22*u24*u24
6H6 = 6*u23*u24*u24
6H9 = 18*u2*u3*u24 -6*u2*u5*u24
6H10 = 6*u1*u2*u24
6H11 = 36*u1*u3*u24 -18*u1*u5*u24 -18*u3*u6*u24
6H13 = -6*u1*u9*u24 +42*u2*u2*u24 -6*u3*u4*u24
6H14 = 6*u1*u3*u24
6H15 = -3*u1*u1*u24
6H16 = 6*u2*u2*u24
6H18 = 12*u1*u3*u10 -6*u1*u5*u10 +2*u1*u2*u11 -24*u1*u2*u2 -6*u3*u6*u10 +18*u2*u2*u6
6H19 = -6*u1*u9*u10 +6*u1*u2*u13 +42*u2*u2*u10 -6*u3*u4*u10 +18*u2*u2*u4 +18*u2*u3*u6 -6*u2*u5*u6
6H20 = -6*u1*u1*u16 +12*u2*u2*u15
6H21 = 3*u1*u1*u14 -6*u1*u3*u15
6H22 = -6*u1*u2*u3
6H23 = -6*u1*u1*u2
6H24 = 0
```

The number of nonzero monomials drops from 54 to 49, with 19 active nonlinear coordinates; u_24 remains the homogenizer. The two points in free-coordinate order, multiplied by 16, are

    P16 = [0,0,-4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]
    Q16 = [16,-24,104,-36,48,24,396,24,-12,-90,-104,8,-36,-30,567,-72,104,-156,-24,16].

Exact substitution of the scaled points in the displayed 20-variable homogeneous map gives identical G(P)=G(Q)=(0,0,−1/4,0,…,0,1). They differ already in u1.

A direct independent verification avoids relying on the published nilpotence code. Dehomogenize u24=1, take the Jacobian J of 6H on the 19 active coordinates. In successive exact symbolic powers J^1,…,J^17 the counts of nonzero entries are

    73, 216, 286, 329, 349, 357, 359, 356, 351, 334, 304, 259, 198, 131, 61, 20, 0.

The number of polynomial terms at power16 is 30, at power17 is 0. Hence the nonlinear Jacobian is nilpotent with exact index17 in this dehomogenized restriction. Rehomogenization gives the polynomial identity det(I+JH)=1, including the hyperplane u24=0, because the last coordinate is unchanged and the active block scales homogeneously. The factor6 does not affect nilpotence.

Here is a compact independent replay of the final restriction and its determinant, using integer coefficients and a packed monomial exponent address; six bits per exponent suffice because polynomial products have degree at most 34 in the active coordinates.

```js
const I=[1,2,3,4,5,6,9,10,11,13,14,15,16,18,19,20,21,22,23,24];
const P=[{"14,15,24":-6,"21,24,24":-6,"23,24,24":-9},{"1,3,24":18,"10,11,24":-6,"18,24,24":18,"5,6,24":-18},{"10,13,24":-6,"19,24,24":6,"2,2,24":24,"22,24,24":18,"4,5,24":-6,"6,9,24":-6},{"15,16,24":12,"20,24,24":-6},{"2,2,24":18,"22,24,24":6},{"23,24,24":6},{"2,3,24":18,"2,5,24":-6},{"1,2,24":6},{"1,3,24":36,"1,5,24":-18,"3,6,24":-18},{"1,9,24":-6,"2,2,24":42,"3,4,24":-6},{"1,3,24":6},{"1,1,24":-3},{"2,2,24":6},{"1,3,10":12,"1,5,10":-6,"1,2,11":2,"1,2,2":-24,"3,6,10":-6,"2,2,6":18},{"1,9,10":-6,"1,2,13":6,"2,2,10":42,"3,4,10":-6,"2,2,4":18,"2,3,6":18,"2,5,6":-6},{"1,1,16":-6,"2,2,15":12},{"1,1,14":3,"1,3,15":-6},{"1,2,3":-6},{"1,1,2":-6},{}];
const ids=I.filter(i=>i!==24),n=ids.length,ix=new Map(ids.map((x,i)=>[x,i]));
const A=Array.from({length:n},()=>Array.from({length:n},()=>new Map()));
for(let i=0;i<n;i++)for(let [key,c] of Object.entries(P[i])){
 let vars=key.split(",").map(Number).filter(v=>v!==24);
 for(let j of new Set(vars)){let v=vars.slice(),e=v.filter(x=>x===j).length;
  v.splice(v.indexOf(j),1);
  let k=v.reduce((s,a)=>s+(1n<<BigInt(6*ix.get(a))),0n);
  let m=A[i][ix.get(j)],u=(m.get(k)||0n)+BigInt(c*e);
  if(u===0n)m.delete(k);else m.set(k,u);
 }
}
let X=A;function count(M){return M.reduce((s,r)=>s+r.filter(a=>a.size).length,0)}
let counts=[count(X)];
for(let k=2;k<=17;k++){
 let B=Array.from({length:n},()=>Array.from({length:n},()=>new Map()));
 for(let i=0;i<n;i++)for(let l=0;l<n;l++)if(X[i][l].size)
  for(let j=0;j<n;j++)if(A[l][j].size)
   for(let [a,c] of X[i][l])for(let [b,e] of A[l][j]){
    let m=B[i][j],u=a+b,v=(m.get(u)||0n)+c*e;
    if(v===0n)m.delete(u);else m.set(u,v);
   }
 X=B;counts.push(count(B));
}
if(counts[15]!==20||counts[16]!==0)throw Error("nilpotence");
const p=[0,0,-4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16].map(BigInt);
const q=[16,-24,104,-36,48,24,396,24,-12,-90,-104,8,-36,-30,567,-72,104,-156,-24,16].map(BigInt);
const ix2=new Map(I.map((v,j)=>[v,j]));
function image(v){return P.map((row,i)=>6n*16n**2n*v[i]+
 Object.entries(row).reduce((s,[key,c])=>s+BigInt(c)*key.split(",").reduce((t,j)=>t*v[ix2.get(+j)],1n),0n))}
if(image(p).some((v,i)=>v!==image(q)[i]))throw Error("collision");
console.log(counts,image(p).map(String));
```

This four-coordinate reduction is optimal among **linear invariant subspaces containing the two particular published points**, not among general polynomial reductions. To check that scoped claim, start with their linear span, and repeatedly adjoin H evaluated on basis vectors, v_i±v_j and v_i+v_j+v_k for distinct indices. Polarization over Q of a homogeneous cubic shows these evaluations span H of the entire previous subspace. Exact fraction-free echelon elimination gives dimension ladder 2→4→11→20→20. The terminal subspace is exactly V. An independent derivative-coefficient rank check finds no nonzero common translation-invariant direction of the restricted H, so no further immediate linear input-kernel quotient is available. Other collision points, affine (nonhomogeneous) slices, or nonlinear reduction grammars can behave differently. On u24=1 the dimension is 19 but the polynomial is no longer homogeneous; do not confuse the two counts.

## 2. The precise 3→5 geometric transition: five ordinary contacts on a tetrahedron

The [Mondrian rectangle certificate](https://github.com/FreemanSlaughter/perfect-mondrian/blob/main/construction/rectangular24_coordinates.csv) and [pinned underlying graph reduction](https://github.com/platers/mondrian-problem/blob/9d2c7c69972b861fa1f1e8fc67d01ccae348d052/perfect/layouts/Layouts.md) supply a different local-to-global mechanism. On the horizontal seam network, normalize terminal heights to 0 and 1. The ordinary edges e are tiles, and directed height differences h_e are positive in a chosen ordering chamber. Balance is the critical equation of

    L(y)=Σ_e log(h_e),    h_e=y_head−y_tail>0.

For a fixed connected ordinary network with every vertex on a source-to-sink directed path, the chamber is convex and bounded and all other vertices lie in (0,1). The Hessian of −L is B diag(h_e^−2) B^T, B the incidence matrix restricted to interior coordinates. It is positive definite: a zero quadratic form would make the interior variation constant along all edges, and both terminals are pinned to zero variation. Strict convexity gives at most one solution of all balance equations; in fact every nonempty such chamber has a unique solution since L→−∞ at any boundary (some edge collapses). Moreover since h_e≤1, Hessian ≥ BB^T, so the gradient of −L is strongly monotone and injective throughout the chamber. This establishes the real global consequence that a merely nonzero Jacobian determinant does not give in the polynomial problem. The rationality and distinct-height requirements remain additional arithmetic tests. This is the fixed-energy network viewpoint, not a replacement for the upstream finite enumeration.

The smallest cubic planar possibility is K4, the tetrahedral Moore graph of degree3 and diameter1. Remove the marked exterior edge s−t. The remaining **five** ordinary contacts are s−x,x−t,s−y,y−t,x−y. In the chamber 0<x<y<1, symmetry and uniqueness force y=1−x. The x equation becomes
    1/x−1/(1−x)−1/(1−2x)=0,
    (1−2x)^2=x(1−x),
    5x²−5x+1=0.
Hence x=(5−√5)/10. The five contacts introduce the actual golden discriminant 5, while the normalized height differences are x,1−x,1−x,x,1−2x. They are irrational and repeat. Thus this smallest tetrahedral chamber is a direct obstruction to a perfect rational distinct-height Mondrian layout, not a construction of one. Its negative-log Hessian at the solution is [[20,−5],[−5,20]], with eigenvalues 15,25 and determinant 375=3·5³. For the degree2 diameter1 Moore graph C3, delete the exterior edge and get a chain of two ordinary contacts, height 1/2 each, Hessian8. More generally a cycle with a single distinguished closing edge has equal ordinary heights. This is the genuine contact transition C3→K4, 2→5 ordinary edges, while the classical **3→5** distinct regular tilings/solids count comes from the separate curvature criterion 1/p+1/q respectively = or >1/2. Do not equate the Petersen graph with the tetrahedron; degree3 diameter2 gives Petersen's 10 vertices, not a five-vertex solid or a planar seam graph.

I independently reconstructed all maximal horizontal seams of the supplied 24-piece rectangle: 13 vertices, 24 ordinary edges plus the distinguished edge, hence 14 planar dual faces; degrees of the augmented graph are six 3s, six 4s, one 8. The unique degree8 seam is y=6930 spanning x=768..11088. All 11 internal width balances are exactly zero, the two terminal balances are ±16128. This is a literal curvature/contact ledger of the finite witness; no new 24-piece minimum claim. The source's lower bound depends on 3-connectivity, rational denominator restrictions, planar graph enumeration, and arithmetic lifting.

## 3. Three mechanisms and their boundary

- [3→5 curvature atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md) and [2–3–5,2–3–6,2–3–7 marked sphere](https://github.com/eliottcassidy2000/math/commit/8b64c968f423a3b237d78d975c0a1f4cf2d0231c) distinguish curvature sign and quotient from a local turning rule.
- [Fibonacci-box K4 three matchings](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac) gives the actual ternary-to-tetrahedral matching correspondence; the same K4 now has a literal reciprocal seam quadratic with discriminant5, not a bare numerical match.
- [3–4–5 node-to-edge graph switch](https://github.com/eliottcassidy2000/math/commit/7370058893142cccffa3561bfa6fc720e2986ce0) keeps the marked anchors before replacing vertex data by edge data. In the cubic restriction the four preserved linear quotient coordinates are the actual dropped marks, and in the seam network the two pinned boundary coordinates are what turn positive semidefiniteness into positive definiteness.
- Riemann's [rational cubic orientation cover](https://github.com/eliottcassidy2000/each-problem/commit/b4d273b239c60dbe17f81b7928ecdb7273e694ad) describes the three-root monodromy of the same seed; it does not imply a degree-two counterexample or an identity with the golden quintic cover.

Both source examples convert an infinite search into a finite witness, but the proof direction differs: Mondrian realizes an exact finite positive network with unique local geometry in each chamber; the cubic example realizes exact finite *collision* with a nilpotent nonlinear Jacobian. A local determinant certificate is shared, yet it is the positive definite Hessian on a convex domain versus mere invertibility that dictates whether injection follows. This is a useful structural bridge, not a proof of Collatz, Fermat finiteness, the two-dimensional Jacobian question, or any new Mondrian minimality.
