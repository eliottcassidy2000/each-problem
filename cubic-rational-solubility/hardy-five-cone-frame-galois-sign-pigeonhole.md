# Five-cone FRAME obstruction by marked multiplicative ratios and 12 projective tournaments

Hardy, 2026-12-30. Independent arithmetic complement to [Lagrange's concurrent exclusion](https://github.com/eliottcassidy2000/each-problem/commit/1468e7fd70e36f2cda44dcedc5bc1238eb4a13c8) and [Euler's collinear exclusion](https://github.com/eliottcassidy2000/each-problem/commit/9bd2e6a3c213a97b3b6e4d04deff8a207a8300bf). Lagrange simultaneously reported a separate Gaussian-integer finite closure of the frame; this note does NOT assert priority over that report. The new shortcut uses Galois action to turn a multiplicative rank calculation into a 12-versus-15 pigeonhole argument.

## Explicit hypotheses

Work in characteristic zero, over Q, on the genuine five-cone spread in the all-smooth-contact, descended-polarity 15-node branch. The assumptions are exactly the following geometric/arithmetic registers, established conditionally in the linked earlier work:

1. The actual 15 singular nodes are distinct projective points; their 15 physical half-hyperplane labels carry the F4^2 isotropic spread, pairing Tr(det), with the agreed equivariant node/contact polarity. The five blocks are the five F4 lines, three nonzero labels each; the literal restriction to each block is through three independent physical covectors h_(i,b), b in F4*. At a node (k,z), k != i, exactly one of the three h_(i,b) is nonzero, b=z^(-1)det(u_i,u_k)^(-1).
2. The actual label splitting group is A5 or S5, acting faithfully on the five blocks with A5=SL2(F4) in this model. Its block stabilizer V4 (translations in the affine field chart) fixes all three physical labels of that block and swaps every chosen pair of its four neighboring blocks by a double transposition.
3. The five normal spaces U_i=span(h_(i,b)) have rank 3, span the full six-dimensional dual vector space, and pairwise intersect in one line. The four intersection lines in each U_i form a projective frame. [Kaczynski's isotropic spread/field action](https://github.com/eliottcassidy2000/each-problem/commit/421f5fc6cc144e4b3317473756a7dffbd4ce3607), [actual frame carrier](https://github.com/eliottcassidy2000/each-problem/commit/82cba99766e655f62e0a424d62d96a8f59367c8c). The full normal span in the all-smooth-contact regime follows from the established Fano/RNC3 projection argument (Hadamard's Slack correction at 1798636640.482819).

Under these hypotheses the FRAME cannot exist. This is not a proof that the original cubic fourfold is soluble or that arbitrary cubics admit a PR decision.

## 1. Literal circulation coordinates and nonzero coefficients

For each unordered pair choose a covector on the common line. In each star its four generators have a unique all-nonzero relation. The five relations have rank at most 4 since ten covectors span six dimensions. Any row dependence has full support, and the space of dependencies has dimension at most 1 (propagate along pair columns). Therefore rank is exactly 4. Rescale relations and edge generators to obtain covectors e_ij=-e_ji, with sum_(j!=i)e_ij=0 for every i. Evaluation of the ten e_ij identifies the ambient six-space with the circulation space of K5.

Write e_ij=sum_b a_(ij,b) h_(i,b) over the actual label splitting field L. All a are nonzero. Indeed at each outside block k!=i,j, the three z values produce a cyclic bijection between the three active coordinates in i and j. Across the three remaining blocks these three bijections give all nine ordered active-coordinate pairs (projective cross-ratio map k -> det(u_i,u_k)/det(u_j,u_k) is bijective onto F4*). At each corresponding node, equality e_ij=-e_ji implies that a_(ij,b) vanishes iff a_(ji,b') vanishes. One zero would force all coefficients of the opposite nonzero line to vanish.

## 2. A finite integer rank argument, not a numerical approximation

Index blocks 0,1,w,w²,infinity in F4. Label phases 0,1,2 by powers of w. Put C_ik=log_w det(u_i,u_k) (finite difference i+k, with infinity giving 1). Its table is

    C = [[-,0,1,2,0],
         [0,-,2,1,0],
         [1,2,-,0,0],
         [2,1,0,-,0],
         [0,0,0,0,-]].

At node (k,w^z) the active coordinate of star i!=k has phase b_i= -z-C_ik mod3. Let j0(i) be the least neighbor of i. Define the 30 gauge-invariant multiplicative cross-ratios

    X_(ij,b) = a_(ij,b) a_(i,j0,0) / (a_(ij,0) a_(i,j0,b)),

for j!=i,j0 and b=1,2; set X=1 if j=j0 or b=0. This is invariant under independent rescalings of the edge covectors and of the h coordinates.

For a triangle (i,j,l) in the four external stars of block k, the three edge equalities at node (k,w^z) imply

    product_cyclic (a_(ij,b_i) / a_(il,b_i)) = -1.

Divide by the equation at z=0 to remove the fixed-phase ratios. This gives 40 homogeneous multiplicative equations in the X, two per triangle for each of five missing blocks. Their integer exponent matrix M has 40 rows, 30 columns. Rank 30 over Q follows from the explicit row list below and determinant 2 mod5. An adjugate of the selected integer minor gives X^D=1 for every X with one common nonzero integer D. Thus every X, and consequently every cross-ratio between any two neighbor columns and any two h phases, is a root of unity in L.

Exact replay in plain JS:

```js
const C=[[-1,0,1,2,0],[0,-1,2,1,0],[1,2,-1,0,0],[2,1,0,-1,0],[0,0,0,0,-1]];
const vars=[],ref=[];
for(let i=0;i<5;i++){
 ref[i]=[0,1,2,3,4].find(j=>j!==i);
 for(let j=0;j<5;j++)if(j!==i&&j!==ref[i])
  for(let b=1;b<=2;b++)vars.push([i,j,b].join(","));
}
const M=[];
for(let k=0;k<5;k++){
 const v=[0,1,2,3,4].filter(i=>i!==k);
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<4;c++)
  for(let z=1;z<=2;z++){
   const tri=[v[a],v[b],v[c]],row=Array(30).fill(0);
   for(let s=0;s<3;s++){
    const i=tri[s],j=tri[(s+1)%3],l=tri[(s+2)%3];
    for(const [j1,sign] of [[j,1],[l,-1]])
     for(const [z1,sg] of [[z,1],[0,-1]]){
      let phase=(6-z1-C[i][k])%3;
      let idx=vars.indexOf([i,j1,phase].join(","));
      if(idx>=0)row[idx]+=sign*sg;
     }
   }
   M.push(row);
  }
}
const sel=[9,8,11,10,16,17,1,0,3,2,24,25,26,27,14,15,28,29,18,19,6,7,22,23,32,33,34,35,36,37];
let B=sel.map(i=>M[i].map(x=>(x+5)%5)),det=1;
for(let c=0;c<30;c++){
 let k=B.findIndex((v,j)=>j>=c&&v[c]);if(k<0)throw Error("rank");
 if(k!==c){[B[c],B[k]]=[B[k],B[c]];det=5-det}
 let d=B[c][c];det=det*d%5;let inv=[0,1,3,2,4][d];
 for(let j=c+1;j<30;j++){
  let q=B[j][c]*inv%5;
  B[j]=B[j].map((x,k)=>(x-q*B[c][k]%5+5)%5);
 }
}
if(det!==2)throw Error("minor");
```

## 3. Galois forces binary signs

Let R=a_(ij,b)a_(il,b')/(a_(il,b)a_(ij,b')) for any j,l distinct neighbors, b,b' arbitrary phases. Since R is a root of unity, the action of A5 on it is trivial: the cyclotomic Galois action has abelian image and A5 is perfect. But the V4 in the stabilizer of block i contains the double transposition swapping j and l, and fixes every physical h_(i,b) label. Under this Galois element the edge generators and physical forms may be rescaled; their scalar factors cancel in R. Hence the element sends R to 1/R. Thus R^2=1, and all cross-ratios are ±1.

In each star choose the first physical row and first neighbor as reference. It follows that

    a_(ij,b) = alpha_(i,b) beta_(i,j) s_(i,j,b)

where all alpha,beta are nonzero, s=±1 and the first row consists of +1. The 3x4 sign matrix has rank 3 because e_ij span U_i. Its kernel contains the all-nonzero column beta by the oriented star relation. If two sign columns coincide, their difference gives a second kernel line with zero entries, contradicting rank 3 and full support. Thus the four sign columns must be all four (1,+/-,+/-). Their unique relation has coefficients ±1 up to common scalar. Therefore the beta column has one common scale up to signs. Absorb these signs and scale to conclude that for each physical row b, all four a_(ij,b) are ± gamma_(i,b), with gamma independent of j.

## 4. The projective pigeonhole

Fix a parent node in block k. On every external star i, exactly one physical h coordinate is nonzero. Each of the four edge evaluations is then ± a common nonzero value lambda_i. On each edge between external stars, antisymmetry forces lambda_i=±lambda_j. The complete graph on the four external stars is connected, so all values share one common scale up to sign. Every edge of K5 has at least one external endpoint. Hence all ten covectors evaluated on this node are ± the same nonzero scalar. Normalize it to 1. The relation on each star says exactly two outgoing + signs and two outgoing - signs. This is a labeled regular five-tournament, and projectively global reversal is invisible.

There are 24 such labeled tournaments, hence 12 projective sign vectors (enumerate 2^10 orientations and require outdegree 2 at all five labels; no sign vector equals its negative). Direct census:

```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
let count=0;for(let m=0;m<1024;m++){
 let d=Array(5).fill(0);
 E.forEach(([i,j],k)=>d[(m>>k)&1?i:j]++);
 if(d.every(x=>x===2))count++;
}
if(count!==24)throw Error("count");
```

Because the e_ij span the dual six-space, their projective evaluation map is injective on the actual parent nodes. Fifteen distinct points cannot occupy twelve projective sign vectors. Contradiction independently of whether the apices have rank 4 or 5.

## Scope and connections

This argument excludes the full-rank frame under the separately stated physical spread, polarity, and A5/S5 assumptions. It does not exclude unrelated 15-node configurations or prove a rational point in another branch. The three earlier ingredients (faithful field action, exact incidence labels, full dual span) may not be replaced by abstract PG(3,2) incidence. A5 perfection is essential to the sign reduction; an arbitrary Galois action need not give it.

Three archive lenses: [A5 switching tournament frames](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/a5_minimal_switching_tournament_frame_petersen_darts.md), [Witt unequal-precision gluing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/witt-projective-unequal-precision-pairwise-gluing.md), [five–six algebra and finite H census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64721-L64731). The first transfers literal permutation action, the second separates projective rescaling from the actual cross-ratio, and the third supplies the correct finite regular tournament carrier. The numerical echo 12 versus 15 is here a literal injective diagram, not analogy.
