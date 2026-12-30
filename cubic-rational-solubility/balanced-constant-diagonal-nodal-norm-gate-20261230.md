# The balanced norm gate can be a nodal integral cubic: exact constant-diagonal classification

30 December 2026. This answers the next question after [all reducible balanced norm gates were excluded](https://github.com/eliottcassidy2000/each-problem/commit/ca87267dab786115589b6a374c26df8bd99ce5ec).

## 1. Complete constant-diagonal singularity test under the physical guards

Let K/E be cyclic cubic of characteristic zero. Assume the balanced normalized physical matrix V has constant diagonal t, offdiagonal entries 1, with the full-spark V and B, invertible squared-coordinate map, and no triple discriminant crossing guards of the preceding theorem. Let

    Delta=(t-1)^2(t+2),
    a=t^2+1, b=t+1, r=a-b,
    lambda=Delta^2/2, k=a+2b.

The actual unsigned cofactor map B has diagonal a, offdiagonal b. The norm-ratio cubic f=N(Bz)-lambda N(z) is geometrically integral by the previous theorem. In split coordinates it is symmetric, because Bz_i=r z_i+b s1, with elementary symmetric coordinates s1,s2,s3. Expanding gives

    f=(r^3-lambda)s3 + r^2 b s1 s2 + a b^2 s1^3.

The S3 action permutes geometric singular points. An integral plane cubic can have at most one geometric singularity, for example from its arithmetic genus one and the normalization genus formula. Hence any singular point must be an S3-fixed projective point. The only common eigenline of the permutation representation of S3 on three coordinates is the constant line (the sign representation is not present: a vector anti-invariant under (01) has coordinates (u,-u,0), and cannot also be anti-invariant under (12)). Thus the only possible singular point is [1:1:1]. Conversely, by symmetry all three partial derivatives there are equal, and Euler's identity in characteristic zero implies all vanish iff f(1,1,1)=0. This is exactly k^3=lambda.

The scalar polynomial factors completely:

    2(t^2+2t+3)^3-(t-1)^4(t+2)^2
      =(t+1)^2(t+5)^2(t^2+2).

The t=-1 case violates total nonsingularity. For t=-5, the actual g_i all vanish at (1,1,1), since g_i at that site equals (t+1)(t+5)/(2t+1). Hence under the physical guards the norm gate is singular **if and only if t^2+2=0**.

## 2. The remaining singularity is an ordinary rational node, not a hidden cusp

At t^2=-2, a=-1, r=-t-2 and k=2t+1. In affine local coordinates z_i=1+w_i, sum w_i=0, the first-order terms vanish. Because lambda=k^3, the local quadratic term is

    k(r^2-k^2) (w_0 w_1+w_1 w_2+w_2 w_0).

Here r^2-k^2=9; the binary quadratic is nondegenerate in characteristic zero. Thus [1:1:1] is an ordinary double point of an integral, geometrically rational cubic. The constant line is an E-point of the actual descended projective norm gate: it corresponds to z=1 in K. The graph substitution x=-kappa Bz with kappa=2/Delta then gives an E-point of the parent, since the physical identity F=2 kappa N(z)-kappa^3 N(Bz) vanishes. This is a finite explicit witness, not an appeal to genus-one decidability. Its tangent splitting fields may differ from E (the binary split quadratic has discriminant -3 in these geometric coordinates), but that is irrelevant to the rational node itself.

An E not containing a square root of -2 has no singular constant-diagonal norm gate under these guards. This says nothing about nonconstant conjugate diagonal entries.

## 3. Actual arithmetic chart at t=sqrt(-2), with all geometric guards certified

Take E=Q(sqrt(-2)), K=E(theta) where theta^3+theta^2-2theta-1=0. The latter polynomial is irreducible over Q by the rational-root test and has discriminant 49, hence generates a cyclic cubic field disjoint from E. The split V with constant diagonal t and all offdiagonal entries 1 is equivariant for the native cubic field action.

At the split prime 43, t reduces to 16 and theta to the three distinct roots 8,15,19. The physical arithmetic coefficient construction is exactly [Gauss's fifteen-node chart](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811); its ten Macaulay ranks certify the common-zero exclusions over characteristic zero. The actual replay gives:
- det V=8, cofactors diagonal 40, offdiagonal 28;
- det D=29, Q=D^-1 diagonal9, offdiagonal32;
- B diagonal42, offdiagonal17, det B=28, every 2-minor nonzero;
- each det q_i=14, each det g_i=5;
- three pair-pencil discriminants 17;
- all ten degree-four Macaulay ranks are 15: one triple-g and nine g-pair/q tests.

These guards therefore hold in the specified arithmetic cyclic chart. In particular the conics are geometrically smooth, meet pairwise transversely, have no triple common zero, and no q contains a discriminant crossing. The parent has the fifteen ordinary isolated nodes as in the cited chart construction. The norm gate is still singular, but its singularity supplies the marked E-point. This is NOT a full physical transitive fifteen-node Singer/Petersen realization; the three original axes form a separate Galois orbit. The actual quintic marked field need not contain sqrt(-2). It is a genuine guarded countermodel to a universal nonsingularity assertion, and a scope-correct positive singular-section example.

## 4. Exact replay

The following uses the physical coefficient and Macaulay computation of Gauss, now on the constant founder. Results above were replayed at both roots 16 and 27 of t^2+2 in F43. The polynomial factorization is an integer identity, and the finite calculation certifies nonvanishing of minors, not global density.

```js

const p=43, mod=x=>(x%p+p)%p, inv=x=>{x=mod(x);for(let i=1;i<p;i++)if(mod(x*i)===1)return i;throw Error("zero")};
const det=A=>mod(A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]));
const transpose=A=>A[0].map((_,j)=>A.map(r=>r[j])), mm=(A,B)=>A.map(r=>transpose(B).map(c=>mod(r.reduce((s,x,i)=>s+x*c[i],0))));
const cof=A=>A.map((r,i)=>r.map((_,j)=>{let a=[0,1,2].filter(k=>k!==i),b=[0,1,2].filter(k=>k!==j);return mod((-1)**(i+j)*(A[a[0]][b[0]]*A[a[1]][b[1]]-A[a[0]][b[1]]*A[a[1]][b[0]]))}));
const inverse=A=>transpose(cof(A)).map(r=>r.map(x=>mod(x*inv(det(A)))));
const V=[[16,1,1],[1,16,1],[1,1,16]],O=i=>Array.from({length:3},(_,j)=>Array.from({length:3},(_,k)=>j!==k&&j!==i&&k!==i?1:0));
const M=[0,1,2].map(i=>mm(transpose(V),mm(O(i),V)));
const D=V.map((r,j)=>r.map((_,i)=>mod(M[i][j][j]*inv(2)))),Q=inverse(D);
const B=V.map((r,j)=>r.map((_,i)=>M[i][(j+1)%3][(j+2)%3]));
const Bq=mm(B,Q);
const Qm=Q.map(r=>r.map((x,i)=>r.map((_,j)=>i===j?x:0)));
const G=Bq.map((r,i)=>r.map((x,j)=>r.map((_,k)=>j===k?x:j!==i&&k!==i?1:0)));
const mons=d=>{let a=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)a.push([i,j,d-i-j]);return a};
const poly=A=>{let c={};for(let i=0;i<3;i++)for(let j=0;j<3;j++){let m=[0,0,0];m[i]++;m[j]++;c[m.join("")]=mod((c[m.join("")]||0)+A[i][j])}return c};
const rank=A=>{A=A.map(r=>r.map(mod));let r=0;for(let c=0;c<A[0].length&&r<A.length;c++){let k=A.findIndex((x,i)=>i>=r&&x[c]);if(k<0)continue;[A[r],A[k]]=[A[k],A[r]];let v=inv(A[r][c]);A[r]=A[r].map(x=>mod(x*v));for(let i=r+1;i<A.length;i++){v=A[i][c];A[i]=A[i].map((x,j)=>mod(x-v*A[r][j]))}r++}return r};
const mac=A=>rank(A.flatMap(f=>mons(2).map(m=>{let rr={};for(let [k,v] of Object.entries(f)){let t=k.split("").map((x,i)=>+x+m[i]).join("");rr[t]=mod((rr[t]||0)+v)}return mons(4).map(k=>rr[k.join("")]||0)})));
const combine=(A,B,t)=>A.map((r,i)=>r.map((x,j)=>mod(x+t*B[i][j])));
function disc(A,B){let c0=det(A),c3=det(B),u=mod(det(combine(A,B,1))-c0-c3),v=mod(det(combine(A,B,-1))-c0+c3),c2=mod((u+v)*inv(2)),c1=mod(u-c2);return mod(c2*c2*c1*c1-4*c3*c1*c1*c1-4*c2*c2*c2*c0-27*c3*c3*c0*c0+18*c3*c2*c1*c0)}
let gp=G.map(poly),qp=Qm.map(poly),pairs=[[0,1],[0,2],[1,2]],cross=pairs.flatMap(([i,j])=>qp.map(q=>mac([gp[i],gp[j],q])));
const result={V,detV:det(V),cofV:cof(V),detD:det(D),Q,B,rankB:rank(B),detB:det(B),detQ:Qm.map(det),detG:G.map(det),G,pairDiscs:pairs.map(([i,j])=>disc(G[i],G[j])),triple:mac(gp),cross};

console.log(result);

```

## 5. Connections

- [Frobenius nine-node grid support](https://github.com/eliottcassidy2000/abstract-structures/commit/c369250cd8d3eeb76d9eba1a66159f6a6e6c225e) keeps the named smooth-residue certificate distinct from the global arithmetic. Here the split reduction certifies the parent guards while the explicit node, independently, certifies a global marked point.
- [Binary quadratic polar rank and octal distinction](https://github.com/eliottcassidy2000/abstract-structures/commit/cf290d45d2cd99d850f9153cd9849dffd80d179b) keeps rank and radical apart. In the local nodal expansion the binary form has rank two, distinguishing an ordinary node from a cusp even though first derivatives vanish.
- [Tangent-anchor cyclic covers](https://github.com/eliottcassidy2000/abstract-structures/commit/e75b0fc9a35b001f24fe12d17156b3806f420023) emphasizes marked tangent information; here geometrical tangent splitting does not obstruct the actual descended constant-line point.
- [Heron signed cofactor criterion](https://github.com/eliottcassidy2000/each-problem/commit/ca87267dab786115589b6a374c26df8bd99ce5ec) eliminates reducibility while the [peer's determinant-four binary crossing audit](https://github.com/eliottcassidy2000/each-problem/commit/e970619fd0fa8e7a7d39b8880127b6d82edcff5a) keeps the field of actual crossing points. This example proves integrality cannot be upgraded blindly to smoothness.

Next: for nonconstant normalized diagonal t_i, find the discriminant locus of the physical norm-ratio plane cubic. An integral singular member has a unique geometric singular point, automatically defined over the base, and so is an immediate bounded positive test. Smooth members still require the genuinely unresolved genus-one global witness bound. No general primitive-recursive cubic decision theorem.
