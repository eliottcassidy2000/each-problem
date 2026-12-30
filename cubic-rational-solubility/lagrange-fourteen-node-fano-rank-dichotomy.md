# Fourteen-node Fano chart: low-rank seed, full-rank reduction and exact cubic factorization

This extends [Euclid's globalization of the half-hyperplane cards](https://github.com/eliottcassidy2000/each-problem/commit/61096f819ea556bd90704d97885590f5db7163f2), [Parmenides's half-even class proof](https://github.com/eliottcassidy2000/each-problem/commit/ea58ac758bffa0c1a49dcf038d04ad16f05eb847), [Klein's skew paired lines](https://github.com/eliottcassidy2000/each-problem/commit/19db0126767f8792ae34aac659f3684c41d6b00c), and [Hardy's conditional symmetroid register](https://github.com/eliottcassidy2000/each-problem/commit/065ebd3694e2161b71ab10a58e756311868be133). Work on a cubic fourfold over Q with exactly fourteen ordinary nodes in one Galois orbit spanning P5. Use the canonical partner and four weight-seven half-even K3 classes on every projection card, as proved in the peer notes. No claim is made about arbitrary singularities outside those hypotheses. Independent contemporary rank/support computations by Ramanujan, Cauchy, Gauss and Klein agree with the toric result below; the present proof's main additional audits are the no-extra-node argument and direct rank-one/ rank-two restriction dichotomy.

## 1. Globalization does not require rank five of the symmetric-matrix representation

For a nodal projection from a site P, the half-even hyperplanes cut the projected K3 S=(q=c=0) by the double degree-three image of the effective half-divisor. Such a hyperplane is tangent to the smooth projected quadric: on a smooth quadric surface the cubic divisor has bidegree (3,3), not twice a class. In the tangent hyperplane put q'=yz−w² with cone vertex along v. On its double-coordinate ring y=s²,w=st,z=t², every codimension-one divisor of the restricted cubic is even. This double cover is unramified in codimension one and its coordinate ring is factorial. Hence the restricted cubic is a square of a weighted degree-three odd polynomial, of form sA+tB with A,B linear in y,w,z,v. The original hyperplane section is, after absorbing a multiple of q' in its x-coordinate and an overall sign, a symmetric determinant
```
  F_H = det [[x,A,B],[A,z,-w],[B,-w,y]].
```
No independence of A,B or nondegeneracy of the ambient dual hyperplane is needed in the following argument.

At an original ordinary node R on H, the local quadratic of F_H has rank at least 3, being the restriction of a nonsingular rank-5 quadratic to a four-dimensional tangent hyperplane. If the matrix at R has rank 2, put it into diag(1,1,0) by congruence. Since R is singular in F_H, the first derivative dM_33 vanishes on the whole input subspace; the remaining second derivative of det there is proportional to −dM_13²−dM_23², of rank at most 2. Impossible. If the matrix is zero, all derivatives through degree two vanish, also impossible. Rank3 is off the cubic. Thus EVERY original node on H is rank1, even if the representation uses only four independent linear forms.

Recenter at any such R and put its matrix into diag(1,0,0). The same determinant expansion has x times the lower 2x2 determinant, a quadratic of rank at most3. Ordinary rank of R forces it to have rank exactly3. Its residual cubic on the cone is again an odd weighted square. Therefore the projected K3 hyperplane pulls back to twice a curve plus exceptional coefficients. Reducing the exceptional coefficients modulo two gives one of the four half-even coset words on the card of R. This proves reciprocity of the physical H across EVERY original node on it, without the rank-five assumption.

There are exactly seven other original nodes on each such H, not merely at least seven. Indeed let D be the weight-seven half-even mark; the hyperplane pullback is 2A_D+Σ_(i∈D)E_i. A projected node j not in D can belong to the hyperplane only if the hyperplane is tangent to the quadric there: otherwise its local linear equation is nonzero on the node tangent cone and the exceptional multiplicity is exactly one, an odd coefficient. Thus an extra node would have to be the tangent cone vertex r. Weighted odd square forces r∈S. For every i∈D the ruling line from r to i is contained in Q and has both endpoints singular in S; the cubic on that line has two double zeros, hence it is identically zero. All these distinct ruling lines belong to the degree-three support, so there are at most three. A line on the projected S contains at most three projected nodes: its cone from P is a plane in the original fourfold, and the three normal quadratic derivatives on that plane cut out only isolated singularities, hence at most four by Bezout (two general combinations suffice since the common base is finite). One of them is P. Each ruling through the extra r could therefore contain at most two D-points, so three rulings cannot contain seven. Contradiction. This excludes every extra projected node, including rank-four determinant degeneracies.

Now count incidence: each of 14 original nodes yields four distinct hyperplanes, and each resulting hyperplane contains exactly eight nodes and is obtained from all eight. Therefore exactly seven hyperplanes. Reciprocity also makes each hyperplane contain the canonical partner of every node on it. Regard them as blocks of four of the seven pair lines. Each pair of distinct lines occurs in exactly two blocks, by the local half-even code on either endpoint (every other node occurs in exactly two of its four subsets). Thus the blocks form the symmetric design 2-(7,4,2); complementary triples form the Fano plane. This independently proves the exact global design with no symmetroid rank caveat.

## 2. Rank dichotomy: the low-rank branch is a bounded positive seed

Let H:V_6→⊕ seven hyperplane-coordinate lines be the simultaneous linear evaluation map, over Q after Galois descent (one can take the corresponding degree-seven étale field of linear forms with a choice of basis). Let K0=ker H, a rational subspace. Each of the seven skew secant lines L_j has vector dimension2 and H-image supported on the complementary Fano triple T_j. By transitivity rank(H|L_j) is constant, either 1 or2 (never zero because three hyperplanes omit L_j).

If this rank is 1, every paired line meets P(K0) in a unique point, and the seven points are distinct by pairwise skewness. They form a degree-seven rational effective cycle. The hyperplane forms have rank at least2 since they are distinct, so dim K0<=4: the cycle lies on a rational P3 (enlarge if necessary). Apply the supplied degree-seven surface decoder with smooth specialization through the marks as in [Parmenides's bounded seven-mark terminal](https://github.com/eliottcassidy2000/each-problem/commit/fc61f8f2f52dde5726db46b9224dde5d81e523aa). Hence the rank-one image branch gives a PR rational point; no root-of-degree-14 search remains in it.

If it is 2, a linear relation among the seven hyperplane forms restricts on each Fano triple to a one-dimensional relation space, because its supported line image has dimension2 in three coordinates. For any two global relations, every two-row minor on any pair of indices must vanish, because every pair belongs to a Fano triple and both relations restrict proportionally there. Hence the global relation space has dimension <=1. It has dimension >=1 (seven forms in dimension6), so rank H=6.

The seven hyperplanes are transitive: their incidence matrix with the seven paired lines satisfies A^tA=2I+2J, hence is an invertible equivariant map of rational permutation representations; the two orbit counts agree. Thus the unique global relation has full support (its support is Galois-invariant). Choose a nonzero generator of the descended rational relation line in the direct sum of the seven hyperplane form lines. Its components h_i are permuted by Galois and satisfy Σh_i=0, none zero. This gives the intrinsic trace-zero realization
```
  V_6 = {z∈E_7 : Tr(z)=0},    L_T = {z supported on T : Σz_i=0},
```
where E_7 is the degree-seven hyperplane field and T is one of the seven Fano triples after splitting. The image map is an isomorphism by rank6. This proves the rank-six hypothesis automatically in the unresolved branch.

As Euclid noted, a P3 meeting every L_T in this chart is impossible over any extension of degree coprime to seven: writing its two independent linear equations gives seven affine coefficient points p_i, and each Fano triple must be collinear. Transitivity on seven remains over a prime-to-seven extension; equality of p_i is a Galois-invariant partition, hence all identical or all distinct. The first would give zero equations, and all collinear would give dependent equations modulo Σz=0. For distinct noncollinear points the Fano incidence has no characteristic-zero realization: take a noncollinear triangle with third points D,E,F on its sides; Fano demands both concurrence of the opposite cevians and collinearity of D,E,F. In homogeneous triangle coordinates these equations are respectively product of their three nonzero directed side ratios =1 and =−1. Impossible. This is a precise obstruction to the previous small transversal selector, not to rational points on X.

## 3. Exact arithmetic reduction of the cubic on the full-rank chart

Extend F from Σz_i=0 to a cubic in seven variables. It vanishes at all e_i−e_j (each pair belongs to a Fano triple). Subtract (Σz_i) times a linear combination of squares to kill pure cubes; vanishing at e_i−e_j then equates the two coefficients of z_i² z_j and z_i z_j². Subtract (Σz_i) times the corresponding pair monomials to kill both. Thus F has a unique squarefree representative. Its Fano triple monomials have zero coefficient since F vanishes on their sum-zero lines. It has only the 28 non-Fano triple coefficients c_ijk.

Along a Fano triple line T, partials inside T vanish identically; the four external partials are the quadratic forms Σ_(p<q in T)c_ipq z_p z_q. Restricting to Σ_T z=0 identifies the three displayed pair monomials with a basis of binary quadrics. Two distinct ordinary nodes there force the four rows to have rank exactly1: rank0 would make the whole line singular. No node on the line has a zero coordinate in T (the three corresponding hyperplanes are exactly those omitting its pair line, and the exact eight-node incidence says they omit both endpoints). Hence all three columns of the rank-one block are nonzero, since a vanishing pair column puts its coordinate-zero point among the common quadratic zeros.

In particular any zero c coefficient forces its whole row of three coefficients to be zero. The graph on all 28 non-Fano triples joining the three entries of each such row is connected (tiny exact 28-node replay below). Thus every coefficient is NONZERO, since F is nonzero. The rank-one equations are now literal multiplicative binomials. Their exponent-row lattice has rank21 and is saturated in Z^28, by the unit-pivot replay below. Each relation kills the exponent vector e_i+e_j+e_k in Z^7, whose map has rank7. Therefore the row lattice equals its kernel, not merely a rational subspace. Over the algebraic closure it follows that
```
                   c_ijk = a_i a_j a_k    (all non-Fano triples)
```
for nonzero a_i. This is the monomial torus parametrization: over an algebraically closed field every character of the image sublattice of Z^7 extends to Z^7, so there is no omitted finite branch. For every i,j there is a Fano triple avoiding both, giving a common pair pq and the explicit ratio a_i/a_j=c_ipq/c_jpq. Thus the projective a-vector is Galois-equivariant and descends as a rational line in the hyperplane field's coordinate space. Normalize it there; then all coefficients are a_i a_j a_k times one rational scalar. Upon setting y_i=a_i z_i, the unresolved form becomes literally
```
  Σ_(non-Fano triples) y_i y_j y_k = 0,    Tr(b_i y_i)=0,
```
with b_i=1/a_i the coordinate conjugates in E_7. This reduces 28 apparent independent coefficient slots to seven field slots plus scalar. It does NOT imply a rational point on every such trace hyperplane; it is the next much smaller arithmetic target. In particular the rank-three Gale quadric or another explicit seed on this fixed Fano cubic would still be needed.

## Exact finite replay (all integer, no field-rank assumption)
```js
const assert=require('node:assert/strict');
const v=[1,2,3,4,5,6,7],trip=[],lines=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){
 let t=[v[i],v[j],v[k]];(v[i]^v[j]^v[k]?trip:lines).push(t)}
const idx=new Map(trip.map((t,i)=>[t.join(),i])),rows=[],adj=trip.map(()=>new Set());
for(const T of lines){
 const outside=v.filter(x=>!T.includes(x)),pairs=T.flatMap((x,i)=>T.slice(i+1).map(y=>[x,y]));
 const cell=(i,j)=>idx.get([outside[i],...pairs[j]].sort((a,b)=>a-b).join());
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)adj[cell(i,j)].add(cell(i,k));
 for(let a=1;a<4;a++)for(let b=1;b<3;b++){let row=Array(28).fill(0);
 for(const [i,j,s] of [[0,0,1],[a,b,1],[0,b,-1],[a,0,-1]])row[cell(i,j)]+=s;rows.push(row);}
}
assert.equal(trip.length,28);assert.equal(lines.length,7);
let seen=new Set([0]),queue=[0];for(let i=0;i<queue.length;i++)for(let j of adj[queue[i]])if(!seen.has(j))seen.add(j),queue.push(j);
assert.equal(seen.size,28);
// Each exponent row kills the three-coordinate occurrence map.
for(const r of rows)for(const x of v)assert.equal(r.reduce((s,y,i)=>s+y*+(trip[i].includes(x)),0),0);
// Integer row AND column operations at unit pivots prove saturation.
let M=rows.map(r=>r.slice()),n=M.length,m=M[0].length,r=0;
for(;r<Math.min(n,m);r++){let i=-1,j=-1;outer:
 for(let a=r;a<n;a++)for(let b=r;b<m;b++)if(Math.abs(M[a][b])===1){i=a;j=b;break outer;}
 if(i<0)break;[M[r],M[i]]=[M[i],M[r]];
 for(let a=0;a<n;a++)[M[a][r],M[a][j]]=[M[a][j],M[a][r]];
 if(M[r][r]===-1)M[r]=M[r].map(x=>-x);
 for(let a=r+1;a<n;a++)if(M[a][r]){let z=M[a][r];for(let b=r;b<m;b++)M[a][b]-=z*M[r][b];}
 for(let b=r+1;b<m;b++)if(M[r][b]){let z=M[r][b];for(let a=r;a<n;a++)M[a][b]-=z*M[a][r];}
}
assert.equal(r,21);assert(M.slice(r).every(x=>x.every(y=>y===0)));
console.log({connected:seen.size,unitPivots:r,relations:rows.length});
```
Rank of the occurrence map is7: subtract occurrence vectors of triples sharing a pair and avoiding that pair's Fano third, yielding every e_i−e_j, then one triple has total3, giving full rational rank.

Three archive lenses: [connected Fano encoding versus even-set labels](https://github.com/eliottcassidy2000/abstract-structures/commit/ed37027801316346da488f520bae97d06397de40) already separated seven physical points from fourteen linear coordinates; [affine cubic palette invariant](https://github.com/eliottcassidy2000/abstract-structures/commit/603ce517d798ede14cf984173d16b39019af36bd) keeps the named triple product rather than just a scalar; [hyperplane-direction recovery](https://github.com/eliottcassidy2000/abstract-structures/commit/eb8c1b5eb5709b2b4fa3af3ac2145c88835df244) retains the actual missing coordinate directions. The complement-Fano geometry is literal here: low-rank gives a bounded degree-seven surface point, full-rank reduces to one fixed cubic and a trace hyperplane. No claim of a complete degree-14 or general primitive-recursive algorithm.
