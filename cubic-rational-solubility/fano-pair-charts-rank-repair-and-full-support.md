# Rank loss in the Fano chart gives a seed; full rank forces a single diagonal cubic model

Assume the [global seven half-hyperplane Fano theorem](https://github.com/eliottcassidy2000/each-problem/commit/61096f819ea556bd90704d97885590f5db7163f2) and its pairwise skew seven paired secants. The fourteen nodes form one orbit and span P⁵. Let k be the rank of the seven hyperplane forms. The following deductions use the actual incidence, not just the abstract design.

## Rank k≤5 gives a rational point

Over the geometric field let V be the six-dimensional ambient vector space and map it to seven coordinates by evaluating the seven forms. Write R⊂(k̄⁷)* for the space of relations. For each Fano triple T of coordinate positions, the corresponding paired secant is sent into the coordinate subspace supported on T. Its two endpoints have all three supported entries nonzero, because they lie on exactly the complementary four hyperplanes. In particular the restricted relation space R|_T has rank ≤2. This rank is constant by transitivity on the seven paired secants. If it were ≤1, every pair of coordinate restriction functionals on R would be dependent (each pair occurs in a Fano triple), so dim R≤1, contrary to k≤5. Thus every paired secant maps to a single projective point. Each therefore meets the common kernel in exactly one projective point.

The seven resulting points are distinct by skewness and form a degree-seven orbit on X. Also k≥3: for k=2 any two distinct form lines are independent, and a node on four hyperplanes would lie on all seven, contrary to the marked incidence. Thus the common kernel is a rational projective space of dimension 5−k≤2. A line with all seven marks is contained in the cubic. For a plane, an irreducible cubic section and a second cubic through the seven marks yield degree-two residual by Bézout; a reducible rational section has a rational linear factor, and an identically zero section is immediate. All operations are bounded. So only k=6 remains under the global Fano hypothesis.

## In rank six, no squarefree coefficient can vanish

Use the normalized chart Σ x_i=0 from the global Fano proof. The paired secants are the seven sum-zero coordinate-triple lines, and their two corners are distinct singular points each. The equation has a unique representative on this chart which is a sum of the 28 squarefree non-Fano triple monomials. Indeed the 21 root points e_i−e_j belong to the secants. Their evaluations give 21 independent linear conditions on cubics of the six-dimensional chart, as seen by testing x_i²x_j, each supported on exactly one such pair of root indices. The 35 squarefree triple monomials on seven coordinates give independent representatives of the surviving space: if a squarefree cubic equals (Σx_i)Q, inspecting cubes and repeated-index terms gives Q=0. Vanishing on each Fano line deletes its triple coefficient.

For a Fano triple T, the four derivatives in the complementary directions restrict to four binary quadrics on the sum-zero coordinate line. Each vanishes at its two distinct marked nodes, so they are all proportional. Their 4×3 coefficient matrix of non-Fano coefficients, in the independent products x_i x_j for i,j∈T, has rank ≤1. Its nonzero support is either empty or a rectangle.

The transitive Fano action has a Singer 7-cycle. The 28 triples split into four orbits, so support is specified by one mask of four bits. Label the vertices by the nonzero elements of F₂³ and take the Singer multiplication defined by the polynomial t³+t+1. Label the four orbits by the representatives {1,2,4}, {1,2,6}, {1,2,7}, {1,3,7}, in this order, using binary labels 1,…,7. For T={1,2,3}, rows 4,5,6,7 and columns missing labels 1,2,3, the orbit-label array is
```
0 2 0
3 1 0
2 1 1
3 3 2
```
Of its 15 nonzero masks only the full mask gives a rectangle (testing the four row supports for equality after discarding empty rows suffices). Therefore every coefficient is nonzero.

## Exact multiplicative rigidity

For the 28 coefficient variables, the seven rank-one block screens impose binomial relations from the 2×2 minors. Their integer exponent matrix has 21 unit pivots and no residual rows (replay below), so over an algebraically closed field its solution is a connected torus of dimension seven. The products c_ijk=u_i u_j u_k satisfy the equations and form a rank-seven subtorus: the 28×7 incidence matrix has Gram matrix 8I+4J. Thus these products exhaust the solution. The only ambiguity in the u_i is a common third root of unity: comparing two triple products with the same pair shows any two u_i/u_j are 1 in the multiplicative kernel, since there are pairs completing both triples to non-Fano triples. Consequently the projective tuple [u_1:…:u_7] descends in the permutation chart. After coordinate scaling, X is a hyperplane section of the fixed polynomial Σ_(non-Fano triples) z_i z_j z_k, with the actual Galois permutation on the Fano marks retained. This is a restricted seven-coordinate model, not a rational witness in rank six.

## Unit-pivot replay
```js
const T=[],F=[];
for(let i=1;i<=7;i++)for(let j=i+1;j<=7;j++)for(let k=j+1;k<=7;k++)
 ((i^j^k)?T:F).push([i,j,k]);
const key=x=>x.slice().sort((a,b)=>a-b).join();
const ix=new Map(T.map((x,i)=>[key(x),i])), rows=[];
for(const t of F){
 const pairs=t.map(x=>t.filter(y=>y!==x));
 const o=[1,2,3,4,5,6,7].filter(x=>!t.includes(x));
 const p=(i,j)=>ix.get(key([...pairs[i],o[j]]));
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
  const row=Array(28).fill(0);
  row[p(i,a)]++;row[p(j,b)]++;row[p(i,b)]--;row[p(j,a)]--;
  rows.push(row);
 }
}
let r=0;
for(;r<28;r++){
 let seen=false;
 for(let i=r;i<rows.length&&!seen;i++)for(let j=r;j<28;j++)if(Math.abs(rows[i][j])===1){
  [rows[i],rows[r]]=[rows[r],rows[i]];
  for(const row of rows)[row[j],row[r]]=[row[r],row[j]];
  for(let s=r+1;s<rows.length;s++){
   const v=rows[s][r]/rows[r][r];
   for(let c=r;c<28;c++)rows[s][c]-=v*rows[r][c];
  }
  seen=true;break;
 }
 if(!seen)break;
}
if(r!==21||rows.slice(r).some(a=>a.slice(r).some(Boolean)))throw Error('not saturated');
```
