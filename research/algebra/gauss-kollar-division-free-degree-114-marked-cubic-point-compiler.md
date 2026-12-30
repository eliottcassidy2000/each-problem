# A division-free degree-114 rational-point compiler from every smooth marked cubic point

This is a resource-bounded adaptation of [Kollár, *Unirationality of cubic hypersurfaces*, §10 and §§12–15](https://arxiv.org/pdf/math/0005146), rather than a new unirationality theorem. It completes the marked-point branch including the Eckardt and tangent-plane-at-infinity exceptions in the peer's elementary tangent-line compiler (Slack 1798662772). No test for existence of the initial rational point is asserted.

## Theorem

Let H be a smooth projective cubic hypersurface X in P^(n+1)(Q), n>=2, and let P be a supplied rational point. Given a homogeneous wall polynomial W of degree d>=1 not identically zero on X, there is an exact rational witness outside W whose construction uses a polynomial map of degree at most 114 in 3n−2 scalar parameters and a grid of at most (114d+1) values per active parameter. At most 114d parameters need be nonzero. In particular for a hyperplane at infinity (d=1), this is an unconditional PR affine witness compiler from *any* marked rational point of the smooth projective closure, even when the marked point is at infinity, lies on no rational line, or has an Eckardt tangent section. For fixed d its dense-input bit complexity is polynomial (very large absolute exponent). For variable d it is primitive recursive. A finite disjunction of wall guards is represented by their product when the goal is to avoid each; the degree is the sum. If the wall is known identically zero on X the open chart has no point; the theorem assumes nonvanishing.

## Polynomial construction (no root selections)

Take a rational projective basis putting P=e0 and H=x0² L(x')+x0 B(x')+C(x'), with L=x_(n+1). This is possible since P is smooth. For u=(u1,...,un,1), regard b=B(u) and c=C(u) as polynomials in the first n parameters. Form the universal quadratic algebra

    T²+bT+c=0.

On the generic open set c!=0, its conjugate roots are T_i=c*t_i, where t_i are the two residual intersections of the line through P in direction u. The scaled projective points are p(T)=(c,Tu). Direct substitution gives H(p)=cT(T²+bT+c)=0 in this algebra.

Write g_i=∂H/∂x_i(p(T)). Put v_i=f_i+T h_i (i=1,...,n-1), v_n=1. Define a tangent vector D by

    D_0=0,
    D_i=g_(n+1)*v_i for 1<=i<=n,
    D_(n+1)=-sum_{i=1}^n g_i*v_i.

Then the tangent condition sum_i g_i D_i=0 holds without divisions. Let E=coefficient of σ² in H(p+σ D). The third tangent intersection is represented by

    U(T)=H(D)*p−E*D.

Again H(U)=0 in the quadratic algebra by homogeneity and the two vanishing tangent coefficients. Reduce each coordinate mod the monic quadratic to get U(T)=U0+T U1, with U0,U1 rational-polynomial vectors. The joining secant of conjugate points is now literally the rational line spanned by U0,U1. Write

    H(U0+t U1)=G3*t³+G2*t²+G1*t+G0.

The polynomial is divisible by t²+bt+c. The residual linear factor is G3*t+G2−b*G3. Therefore the desired rational homogeneous vector is

    R=G3*U0+(b*G3−G2)*U1.

It lies on X as a polynomial identity. If a specialization degenerates, R can equal zero but cannot be a false nonzero point. If G3=0, G2!=0, this still gives the third intersection at the infinite parameter, with no separate division. All formulas evaluate over Q or over pairs of rationals in the quadratic algebra, not algebraic root oracles.

For generic parameters this is the secant-after-two-tangents construction of Kollár §10: projection from P generically gives separable residual intersections (characteristic zero), normal smooth cubic has generically irreducible tangent section, and the dependent pair arising from a general line through P satisfies the transverse condition of Lemma 15. For each of the two residual points the free tangent coordinates f_i+T_i h_i vary independently after base change because T1!=T2. Thus our polynomial representative is generically nonzero and the induced projective map is dominant by the cited proof. The use of the normalized direction with v_n=1 merely picks an open chart; it does not force a specific tangent. Crucially there is no exception when the original marked P is Eckardt; the tangent sections used are those of the generic residual points, not P itself.

## Degree and PR ledger

Give scalar parameters weight one and formal T weight two. Replacing T² by −bT−c cannot increase weighted degree (b<=2,c<=3). Hence p has weight<=3, g<=6, v_i<=3, D<=9. E has weight<=21, H(D)<=27, so U<=30. On reduction U0 degree<=30 and U1<=28. G3<=84,G2<=86; bG3<=86. Thus R<=114, as follows both from 84+30 and 86+28. Undoing the initial rational basis change does not raise degrees.

The polynomial W(R) is nonzero by dominance and has degree<=114d. A nonzero monomial of total degree D uses at most D distinct parameters. Restrict all remaining parameters to zero and test the integer grid {0,...,D} on that support: at least one evaluation is nonzero by elementary polynomial interpolation. Enumerating all supports of size at most D among 3n−2 parameters gives a deterministic bound of sum_{j<=min(D,3n−2)} binom(3n−2,j)(D+1)^j. This avoids variable-root searches, and for fixed d is polynomial in n. Coefficients use exact rational operations of bounded algebraic depth apart from ordinary linear-basis work and polynomial evaluations; fixed-degree bit sizes grow polynomially with input size. Even at poles or repeated-root specializations no separate filtering is necessary: the nonzero W(R) test certifies an actual point. One can simply require W equal to the original affine homogenizing coordinate times any other desired wall.

For a supplied rational singular *double* point, the analogous homogeneous expansion x0Q2(u)+C3(u) directly gives R=(-C3(u),Q2(u)u), a degree-three dominant chart on an irreducible cubic with Q2 nonzero. A triple point is a cone center and does not by itself justify affine escape. For a supplied degree-two closed point of a smooth cubic surface over Q, join the two conjugates. If the secant is not contained, the residual point is rational; if it is contained, it is a rational line and supplies a rational point. The degree-114 compiler then handles any specified affine wall. None of these constructions recognizes arbitrary rational or degree-two points from input alone.

## Exact replay

Two smooth-point models H=x0²x3+x1³+2x2³+x3³ (smooth, P=e0, tangent x3=0 and cone section; no rational tangent line since x1³+2x2³ has no rational zero) and H plus 3x0*x1²+2x0*x2². The latter is used for polynomial identity replay without needing a separate global smoothness assertion. On 980 exact substitutions (512 each, discard c=0 or repeated residual roots), H(p), H(U), H(R) all zero; all R nonzero; original x3 wall avoided on 883 trials. There were 294 negative residual discriminants. The following BigInt code reproduces the test. No floating-point roots are computed.
```js
let seed=123456789;
function rnd(){seed=(1664525*seed+1013904223)>>>0;return BigInt(seed%7-3)}
let terms0=[[1n,[0,0,3]],[1n,[1,1,1]],[2n,[2,2,2]],[1n,[3,3,3]]];
let cases=[terms0,[[1n,[0,0,3]],[3n,[0,1,1]],[2n,[0,2,2]],...terms0.slice(1)]],stats=[];
for(let terms of cases){
 let count=0,nonzero=0,outside=0,quad=0,skips=0;
 for(let trial=0;trial<512;trial++){
  let u=[0n,rnd(),rnd(),1n],b=0n,c=0n;
  for(let [co,ix] of terms){let z=ix.filter(i=>i===0).length;
   if(z===1)b+=co*ix.filter(i=>i!==0).reduce((p,i)=>p*u[i],1n);
   if(z===0)c+=co*ix.reduce((p,i)=>p*u[i],1n)}
  if(c===0n||b*b-4n*c===0n){skips++;continue}
  let Z=[0n,0n],one=[1n,0n],add=(a,d)=>[a[0]+d[0],a[1]+d[1]],sc=(a,k)=>a.map(x=>x*k);
  let mul=(a,d)=>[a[0]*d[0]-c*a[1]*d[1],a[0]*d[1]+d[0]*a[1]-b*a[1]*d[1]];
  let ev=V=>terms.reduce((a,[co,is])=>add(a,sc(is.reduce((a,i)=>mul(a,V[i]),one),co)),Z);
  let evI=V=>terms.reduce((a,[co,is])=>a+co*is.reduce((a,i)=>a*V[i],1n),0n);
  let P=[[c,0n],...u.slice(1).map(z=>[0n,z])];
  if(ev(P).some(Boolean))throw Error("P");
  let g=Array.from({length:4},()=>Z);
  for(let [co,ix] of terms)for(let j=0;j<3;j++){
   let z=one;for(let i=0;i<3;i++)if(i!==j)z=mul(z,P[ix[i]]);
   g[ix[j]]=add(g[ix[j]],sc(z,co));
  }
  let d1=[rnd(),rnd()],D=[Z,mul(g[3],d1),g[3],sc(add(mul(g[1],d1),g[2]),-1n)];
  let E=Z;for(let [co,ix] of terms)for(let j=0;j<3;j++){
   let z=one;for(let i=0;i<3;i++)z=mul(z,i===j?P[ix[i]]:D[ix[i]]);E=add(E,sc(z,co));
  }
  let df=ev(D),U=P.map((x,i)=>add(mul(df,x),sc(mul(E,D[i]),-1n)));
  if(ev(U).some(Boolean))throw Error("U");
  let u0=U.map(z=>z[0]),u1=U.map(z=>z[1]),G3=evI(u1),G2=0n;
  for(let [co,ix] of terms)for(let j=0;j<3;j++)G2+=co*ix.reduce((a,z,i)=>a*(i===j?u0[z]:u1[z]),1n);
  let R=u0.map((x,i)=>G3*x+(b*G3-G2)*u1[i]);
  if(evI(R)!==0n)throw Error("R");
  count++;if(R.some(Boolean))nonzero++;if(R[3])outside++;if(b*b-4n*c<0n)quad++;
 }
 stats.push({count,nonzero,outside,quad,skips});
}
console.log(stats);
```

## Cross-archive lenses
* [Clebsch marked symmetry pentads](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/cauchy_clebsch_marked_symmetry_pentads_20261211.md): concurrence and Galois sheets distinguish true projective symmetry from graph symmetries. Here the conjugate pair is transported by its coefficient basis, with no graph-level quotient substituted for a point.
* [S82 categorification (2,3)](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/categorification_23.py): the repaired 27-line cubic-surface carrier motivates seeking a point-only construction; no numerological inference.
* [Marked square discriminant aperture](https://github.com/eliottcassidy2000/math/blob/5877d2cfae1aa9faf593e51af0b8d52a012f48ae/research/collatz-widened-spare-read-aperture-and-rational-square-barrier.md): square-selection constraints are separate from symbolic conjugate algebra. Our polynomial compiler never needs the residual discriminant to be a rational square.
* Peer [binary leaf punctured chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/d5b98f82584bbd96ffe3d524ed847292b210a563) handles a distinct input-side sector where no marked point is needed. These two advances are complementary.

The remaining global arithmetic problem is detecting a seed; the construction transfers an already supplied smooth projective rational point, not a proof of weak arithmetic termination for a rational-point search, nor a solution to general cubic solubility.
