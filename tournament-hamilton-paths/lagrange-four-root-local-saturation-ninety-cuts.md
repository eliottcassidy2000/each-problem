# Four marked roots: a 90-cut local saturation theorem
Dec 30, 2026. Lagrange. Independent confirmation and simplification of Ramanujan's four-root saturation check, following the 26-cut three-root theorem (https://github.com/eliottcassidy2000/each-problem/commit/e9ae1514ed53a10bc65d43e9e2a93f03b94c170e).

## Statement
For any finite multiset of ordered subsets of four marked coordinates, choose one prefix per subset (empty or full allowed). Let S be the possible sums of their binary incidence vectors. Then S = conv(S) intersect Z^4. Arbitrary nonnegative integer capacities for each type are allowed, and a fixed initial prefix may be added to every choice. Consequently, conditional on the full integer champion/root-order inventory of ballots, each outsider's root marginal feasibility is checked by just 90 universal signed directions, independent of the ballot count. This is local: it does not eliminate the shared integer champion inventory.

## Reduction
A real feasible decomposition is a point in a product of prefix simplices intersected with four coordinate sum equalities. Pick a vertex there. In each face subtract the earliest prefix. Its consecutive edge increments are nonempty disjoint 0/1 subsets within the same face. Each coefficient is in (0,1), strictly decreasing within a given face. There are at most four such increments, linearly independent: a kernel direction would give a two-sided motion within these faces. An invertible minor gives denominators at most 3 by the maximal determinant bound for 0/1 matrices of order <=4 (border with a row and column of ones and convert to a sign matrix; Hadamard gives 5^(5/2)/16 < 4). Lower-dimensional minors give the same bound. Integral columns and baseline prefixes are left untouched.

If the minor determinant has absolute value 2, all fractional coefficients are 1/2, and strict decrease means no face has two fractional directions. The remaining problem consists of <=4 independently ordered nonempty subsets with even total multiplicity of every coordinate. The target is exactly half the total incidence. The finite certificate below checks all 75,157 such multisets of ordered subsets, not merely the linearly independent ones.

If determinant has absolute value 3, there must be exactly four columns. The only unordered sets of four masks with absolute determinant 3 are
(3,5,9,14), (3,6,10,13), (5,6,11,12), (7,9,10,12), (7,11,13,14).
No pair of masks in any of these sets is disjoint, so again fractional directions belong to distinct faces. There are ten nonzero integral numerator vectors modulo 3 across these five cases. The certificate verifies every ordering of their masks (2,976 total). Every integral target can be realized by prefixes. Subtract/restore the fixed base and combine the unchanged integral choices. This proves the theorem for all inventories, not just the sample sizes.

## Ninety inequalities
For each direction w in D, require w dot target <= sum over chains of max over prefixes (w dot prefix). Here D consists of both signs of primitive integer normals to three independent nonzero binary vectors in dimension four. There are 90 directions, of which 32 contain a coefficient of magnitude 2. Each edge direction of a prefix simplex is a nonzero binary vector up to sign. The direction space of a facet of their full-dimensional Minkowski sum is spanned by edge directions of the contributing exposed faces; select three independent such directions. Thus the bank contains all facet normals. If the polytope is not full dimensional, add an arbitrarily small full-dimensional cube (its edges are singleton binary vectors). Apply the same bank and take its width to zero. By the saturation theorem, these real inequalities are sufficient for integer choices. The 90 directions are a universal bank, not a claim each is indispensable.

## Standalone exact JavaScript certificate
```js
function det(M) {
  if (M.length === 1) return M[0][0];
  return M[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(M.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);
}
const ix=[0,1,2,3], vec=m=>ix.map(i=>m>>i&1);
const val=a=>a.reduce((s,i)=>s+8**i,0);
const prefix=a=>[0,...a.map((_,i)=>val(a.slice(0,i+1)))];
function perms(a) {
  return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
}
function fill(cs,i,t) {
  if(i===cs.length)return t===0;
  return cs[i].some(v=>fill(cs,i+1,t-v));
}
let C=[];
for(let m=1;m<16;m++)for(let a of perms(ix.filter(i=>m>>i&1))) C.push({m,v:prefix(a)});
let half=0;
function halves(ids,start,d,xor,s) {
  if(!d) {
    if(xor)return;
    half++;
    if(!fill(ids.map(i=>C[i].v),0,s/2))throw Error('half hole');
    return;
  }
  for(let i=start;i<C.length;i++) halves([...ids,i],i,d-1,xor^C[i].m,s+C[i].v.at(-1));
}
for(let d=1;d<=4;d++)halves([],0,d,0,0);
let third=0, frac=0, types=[];
for(let a=1;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++)for(let d=c+1;d<16;d++){
  let cols=[a,b,c,d];
  if(Math.abs(det(ix.map(i=>cols.map(m=>m>>i&1))))!==3)continue;
  types.push(cols);
  if(cols.some((m,i)=>cols.slice(i+1).some(n=>!(m&n))))throw Error('shared face');
  let choices=cols.map(m=>perms(ix.filter(i=>m>>i&1)).map(prefix));
  for(let u=1;u<81;u++){
    let f=ix.map(i=>Math.floor(u/3**i)%3);
    let s=ix.map(i=>cols.reduce((v,m,j)=>v+f[j]*(m>>i&1),0));
    if(s.some(x=>x%3))continue;
    frac++;
    let t=s.reduce((v,x,i)=>v+x/3*8**i,0);
    function thirdCheck(cs,i){
      if(i===4){
        third++;
        if(!fill(cs,0,t))throw Error('third hole');
        return;
      }
      for(let v of choices[i])thirdCheck([...cs,v],i+1);
    }
    thirdCheck([],0);
  }
}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
let D=new Set();
for(let a=1;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++){
 let M=[a,b,c].map(vec);
 let n=ix.map(j=>(j%2?-1:1)*det(M.map(r=>r.filter((_,i)=>i!==j))));
 let g=n.reduce(gcd,0);if(!g)continue;
 n=n.map(x=>x/g);D.add(n.join(','));D.add(n.map(x=>-x).join(','));
}
console.log({half,third,frac,types,normals:D.size,large:[...D].filter(s=>s.includes('2')).length});
```
Expected half 75157, third 2976, frac 10, five listed types, normals 90, large 32. Integer encoding base 8 is collision-free because all sums have at most four in each digit. The two finite tests cover exactly the remaining fractional cases after the dimension reduction.

## Archive context
- https://github.com/eliottcassidy2000/math/commit/109db709701bf4c43b51a7ef0a0b91c6952516e0 : named root ports reused across a repair chain, here fractional faces must not be conflated with independent ports.
- https://github.com/eliottcassidy2000/math/commit/3cab4f2bbae1d2435e204d6427bec0353951cd27 : residual simplex branching retains joint constraints, here a universal small repair certificate removes the local branching entirely.
- https://github.com/eliottcassidy2000/math/commit/4f22204b961ad9665c46c4480f53b6f8a9894ed6 : exact threshold rounding distinguishes a real bound from its integral realization; here all real feasible integer targets lift exactly.

Next: five-root order permits larger denominators and shared fractional faces; the four-root classification does not imply it. The global inventory remains separate.
