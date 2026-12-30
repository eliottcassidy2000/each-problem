# Independent one-prime audit: actual concurrent Petersen generic cyclic norm obstruction

This verifies the [rank-15 generic norm obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3d90c8d1db7f9a31e653802ed02ab33e898e30be) on the specific concurrent diagonal Petersen chart, using the peer's V4-invariant projector idea independently at the conjugate split residue of 61. No determination of the characteristic-zero Picard number, Tate surjectivity, or Artin–Tate comparison is needed. The conclusion concerns this exact generic cyclic norm / specified Pfaffian architecture, not specialized P3 sections or rational points on the fourfold.

## Exact actual twist

From the [concurrent normal form](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2), write the K3 double sextic t²=D, D=c²+4 product Q_i/v with c=c0 xyz and diagonal Q. The symplectic V4 even sign change quotient resolution Z is the six-line double plane W²=XYZ G(X,Y,Z), where X=x²,Y=y²,Z=z²,W=txyz, and G=c0²XYZ+(4/v) product Q_i. Thus the scalar of G is part of the actual twist.

Use the conjugate parameter p0=17, omega=13 mod61 (2p0²+5p0+8=0), v=33, c0=21, Q rows
  (57,36,12), (45,15,56), (34,9,41).
Their literal product identity gives
  G=29(X+20Y+27Z)(X+41Y+58Z)(X+52Y+3Z) mod61.
The scalar 29 is nonsquare, so omitting it gives the wrong twist in this normalized gauge. All 20 triple determinants of the six branch line normals are nonzero. Resolution therefore specializes smoothly, with 15 rational ordinary crossings. Both sheets over each Q_i line are W=±c0 XYZ: these too are rational on the actual twist. The known 18 independent algebraic classes downstairs (old six invariant directions upstairs transferred by the degree-four quotient, plus the twelve quotient exceptional curves) are fixed by Frobenius.

## Exact residue counts

Character sums on P²(F61), P²(F3721) are 74,12918, giving resolved counts 4772,13918296. Subtracting the eighteen known positive q-eigenvalues gives residual traces -48,5476, hence e2=(2304-5476)/2=-1586. Poincare reciprocity and e2!=0 force determinant sign +. The actual residual polynomial is

    (T+61)^2 (T²−74T+3721).

The normalized roots of the last quadratic cannot be roots of unity, since their sum 74/61 is rational nonintegral. Thus on *all geometric divisor classes* reduction Frobenius after dividing by 61 has only +/-1 eigenspaces, and the + eigenspace is exactly the known 18-dimensional rational subspace. This is an upper-bound argument using the injectivity into cohomology, not a claim that the negative eigenspace must be algebraic.

Replay for actual counts:
```js
const p=61,m=x=>(x%p+p)%p,g=[[1,20,27],[1,41,58],[1,52,3]],scalar=29;
let leg=Array(p).fill(-1);leg[0]=0;for(let i=1;i<p;i++)leg[m(i*i)]=1;
let S=0;for(let x=0;x<p;x++)for(let y=0;y<p;y++)S+=leg[m(scalar*x*y*g.reduce((a,l)=>m(a*m(x+l[1]*y+l[2])),1))];
let q=p*p,chi=new Int8Array(q);for(let a=0;a<p;a++)for(let b=0;b<p;b++)chi[a*p+b]=leg[m(a*a-2*b*b)];
let S2=0;for(let a=0;a<p;a++)for(let b=0;b<p;b++){let cx=chi[a*p+b];if(!cx)continue;for(let c=0;c<p;c++)for(let d=0;d<p;d++){let s=cx*chi[c*p+d];if(!s)continue;for(let l of g){s*=chi[m(a+l[1]*c+l[2])*p+m(b+l[1]*d)];if(!s)break}S2+=s}}
```
Every infinity point contributes zero. The corrected loop sums exactly 74 and12918 as above; scalar29 is a square over F3721.

## Integral projector proof

Work over Z_(3). The old invariant lattice upstairs is M=<2>⊕<-8>^3⊕A2(-2), determinant valuation1 at3. It is already saturated at3 in its rational span: an integral index divisible by3 would lower determinant valuation by at least two. This holds independently of the Picard rank.

Specialization injects the geometric divisor lattice and is equivariant for a decomposition-group Frobenius lift. On divisor classes the reduction Frobenius has finite order, and by the actual polynomial it has only the two signs above. Thus its projectors (1±Frob)/2 preserve the 3-local specialization image. The + projector maps into the rational span of the already known 18 downstairs classes. Under the degree-four V4 quotient, push-pull identifies the invariant rational lattice upstairs with the orthogonal complement of the twelve quotient exceptional classes downstairs. This identification is integral at 3: resolve the rational quotient map, use the exceptional orthogonal projection (exceptional squares -2), and divide the push-pull factor by four. All correspondences specialize equivariantly. The + projection on this invariant image is therefore into M_Q upstairs, and its integrality plus the saturation argument shows that its image is exactly M_(3).

The +/- reduction eigenspaces are orthogonal because Frobenius is an intersection isometry. Hence the map to old M is the orthogonal projection on the characteristic-zero V4-invariant Picard lattice, integral at3. The cyclic descent operator sigma need not commute with the chosen decomposition-group Frobenius; it preserves M and its orthogonal complement, so it commutes with this unique orthogonal projection. Averaging over V4 also commutes with sigma, which permutes the sign flips. This applies to a marked arithmetic twist of this same geometric chart preserving the subgroup and named three-cycle.

If D0=(sigma−1)A in geometric Pic, average and project integrally, giving D0=(sigma−1)A_old in M_(3). But on its orthogonal A2(-2) summand sigma cycles D0,D1,D2=−D0−D1, so sigma−1 has determinant3 and D0 generates its nonzero Z/3 cokernel. Contradiction. The cited generic norm-to-divisor-class implication now excludes the specified generic cyclic norm and Pfaffian. The geometric projection argument is independent of whether the actual Picard rank is 18,19 or 20, and no additional class in the negative sector can clear the 3-primary defect.

This uses classical specialization and Poincare reciprocity, not a finitistic IΣ1 verification. It leaves specialized rational sections, different Pfaffian architectures, and unrestricted cubic rational solubility open. Related archived mechanisms: [cyclic norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09), [anti-invariant returns](https://github.com/eliottcassidy2000/math/commit/c98315480734ca0f516499f7f22fb9fc2f21ac48), [even-node code](https://github.com/eliottcassidy2000/math/commit/8eec897260a294bcaed1b545298ce1e42f9f5465).
