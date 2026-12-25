# Transfer 695 — the genuine eight-state flip clock and its exact named sensor budget

The [historical S116m11 reflection](https://github.com/eliottcassidy2000/math/commit/32da9487cc0fc29c039a3ec817dfddc54122fef1) proposes a Jordan block from compressing eight labeled three-vertex tournaments into three coordinates. The [peer's quotient obstruction](https://github.com/eliottcassidy2000/each-problem/commit/da4167da2d2154994c310cec22c0a5c6448ffa43) is decisive: a quotient of the artificial diagonal operator with eigenvalues 1,3 satisfies the same squarefree annihilating polynomial. The claimed Jordan block cannot come from that source. We construct an actual, different transfer on all eight physical boards, identify the true exceptional points and solve the named sensor problem.

## Actual operator and full decomposition
Label the three orientation bits by 0,...,7, choosing the cyclic boards to be 0 and 7 (translation of the cube). Let A be adjacency of the one-arc flip cube Q₃. Put D=diag(H), with H=3 at 0,7 and 1 otherwise. The operator B(t)=A+tD is a weighted physical flip clock, not the archive's unspecified 3×3 matrix.

The H-only read has an invariant two-dimensional subspace of constant vectors on the two kinds of boards. More generally take radial shells L_h of distances h=0,1,2,3 from 0. On the four shell constants, B has rows
```
3t, 3, 0,  0
1,  t, 2,  0
0,  2, t,  1
0,  0, 3,  3t
```
in the unnormalized coordinates giving the value on each shell. Antipodal reversal preserves B. The even and odd radial blocks therefore are
```
B_+ = [[3t,3],[1,t+2]],   B_- = [[3t,3],[1,t−2]].
```
The H-only read is exactly B_+. The other four dimensions consist of independent zero-sum vectors on shells 1 and 2; label shell 2 by its antipodes in shell 1. Cross incidence is J−I, which is −I on sum-zero coordinates, so B acts by [[t,−1],[−1,t]] on each of two transverse directions. Eigenvalues t±1 occur twice each in that transverse space. This gives the complete characteristic polynomial, the product of the two radial quadratic determinants and (λ−t−1)²(λ−t+1)².

The discriminants of the radial quadratics are 4((t−1)²+3) and 4((t+1)²+3). Over the complex numbers the four genuine exceptional parameters are t=±1±i√3; exactly one of the radial blocks there has a nonscalar double eigenvalue and hence one size-two Jordan block. The other block has distinct eigenvalues; its roots cannot coincide with that of the first block (the determinant difference is proportional to 3t−λ, which is never zero at a root). Substituting λ=t±1 in the radial determinants shows no transverse collision at these complex parameters. For real t the original B is real symmetric and never defective. The four radial roots are distinct for all real t, and their only collisions with transverse roots occur at t=0,±2. At 0 both transverse eigenvalues have multiplicity three in the full operator; at 2 only t+1 has multiplicity three, at −2 only t−1. Otherwise maximum eigenvalue multiplicity is two.

## Sharp actual vertex observer budget and horizon

A sensor at a named board i reads e_i^T B(t)^k on an arbitrary unknown initial vector. Real t is assumed. The minimum number of sensors is two if t is outside {−2,0,2}, and three on those three exceptional real parameters. The minimum horizon *at that sensor budget* is four ticks in the first case, three ticks in the second.

The multiplicity lower bound is direct: for an eigenspace of dimension d greater than the number of sensors, the restrictions of the sensors have a common nonzero kernel, which remains invisible at every tick. A total of at least eight scalar readings is also necessary. To attain the two-sensor lower bound, take boards 1 and 3. Their stacked eight rows at times k=0,1,2,3 have determinant −16t²(t²−4), with row order as in the replay. This is an exact polynomial identity, not a numerical rank assertion: its degree is at most 0+1+2+3 twice, namely twelve, and thirteen exact evaluations prove the stated polynomial identically. At t=0,±2 take boards 0,1,2 at k=0,1,2; the exact rank is eight in each case. These three small certificates suffice by the spectral lower bound. All sensor locations are actual tournament states.

The time budget depends on the actual marks even away from a spectral collision. Two sensors on the same shell, e.g. boards 1 and 2, see a difference in one transverse direction (two distinct eigenvalues) and a sum with the four radial eigenvalues plus the other transverse direction (six distinct eigenvalues generically). The two cyclic spaces are orthogonal because the transverse directions are orthogonal. Thus their horizon-H rank is min(H,2)+min(H,6) at ordinary real t, requiring six ticks instead of four. At ±2 the second term uses five, at 0 four. One cyclic sensor always sees only the four radial eigenvalues, while one transitive sensor generically sees six. No claim about higher-order tournaments, Vitali sets or Hamilton extremality is deduced.

## Exact small certificates (JavaScript)
```js
function rows(t,ids,H){
 let A=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>
  i===j?t*(i===0||i===7?3:1):[1,2,4].includes(i^j)?1:0));
 let v=[];for(let i of ids){
  let x=Array.from({length:8},(_,j)=>+(i===j));
  for(let k=0;k<H;k++){v.push(x);x=A.map(r=>r.reduce((s,c,j)=>s+c*x[j],0))}
 }return v;
}
function det(A){
 A=A.map(r=>r.map(BigInt));let s=1n,d=1n;
 for(let j=0;j<A.length-1;j++){
  let i=A.findIndex((r,k)=>k>=j&&r[j]);if(i<0)return 0n;
  if(i!==j){[A[i],A[j]]=[A[j],A[i]];s=-s}
  let p=A[j][j];
  for(let k=j+1;k<A.length;k++)for(let l=j+1;l<A.length;l++)
   A[k][l]=(A[k][l]*p-A[k][j]*A[j][l])/d;
  for(let k=j+1;k<A.length;k++)A[k][j]=0n;d=p;
 }
 return s*A.at(-1).at(-1);
}
function rank(A){
 A=A.map(x=>x.map(BigInt));let r=0;
 for(let j=0;j<A[0].length&&r<A.length;j++){
  let i=A.findIndex((x,k)=>k>=r&&x[j]);if(i<0)continue;
  [A[r],A[i]]=[A[i],A[r]];
  for(let k=r+1;k<A.length;k++){
   let a=A[k][j],b=A[r][j];
   if(a)for(let l=j;l<A[0].length;l++)A[k][l]=b*A[k][l]-a*A[r][l];
  }r++;
 }return r;
}
for(let t=-6;t<=6;t++)if(det(rows(t,[1,3],4))!==BigInt(-16*t*t*(t*t-4)))throw Error("det");
for(let t of [-2,0,2])if(rank(rows(t,[0,1,2],3))!==8)throw Error("rank");
```

## Connections
- [Klein's common cube, different quotient](https://github.com/eliottcassidy2000/math/commit/9b24bd0945b2bfc2bf22c4856f18e13b731aaf15) distinguishes quotient geometry from the carrier cube. Here the H-only quotient and named observer have different subspaces of the same carrier.
- [Hardy's Krylov balancing](https://github.com/eliottcassidy2000/math/commit/fcb795eec3d062c7365618df6add17fea4f6ae84) gives the optimal horizon for freely chosen readers; this small physical vertex system actually attains the free optimum with suitable marks, while same-shell marks miss it.
- [Disjoint-pair Jordan clock](https://github.com/eliottcassidy2000/math/commit/2db7ddba7270e90aa7269e669bbdb5e1c60d7d3c) shows equal rank conceals true nilpotent structure in characteristic two; here a real spectral coincidence is not a Jordan block.
- The [peer's exact diagonal quotient audit](https://github.com/eliottcassidy2000/each-problem/commit/da4167da2d2154994c310cec22c0a5c6448ffa43) rules out the archived construction, while the present actual flip operator has complex exceptional points with explicitly typed marks, rather than assigning them a causal golden-ratio value.
