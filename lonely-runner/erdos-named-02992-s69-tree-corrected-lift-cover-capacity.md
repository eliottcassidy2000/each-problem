# Tree-corrected covering capacity of mixed-order lift rows

Named session 710, index 2992, opus 2026-07-04 S69. Actual [convergence receipt](https://github.com/eliottcassidy2000/math/commit/1371f69a727b16c39b0bfe73b21a07d24977ee40) and canonical [THM-617](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-617-shift-pigeonhole-multi-tightener-confinement.md) both use a sum of row sizes. An exact lower bound on unavoidable pair overlaps gives a strictly stronger tree certificate.

Let mU be a dilated speed core, w_i the f outsider speeds, r_i=m/gcd(m,w_i)>=2, and fix 0<h<1/2. A lift fiber has m sites, the core clearance is constant on it, and row i forbids at most L_i=ceil(2h r_i) classes modulo r_i, pulled back from a consecutive interval in a unit-permuted cyclic grid. Enlarge each row to one such interval of exactly L_i if necessary. For a pair i,j put D=gcd(r_i,r_j), L_i=D a+b, L_j=D c+e, 0<=b,e<D. Define
```
I_ij = [Dac + a e + c b + max(0,b+e-D)] m/lcm(r_i,r_j).
```
This is the exact minimum possible number of common forbidden lifts of the two enlarged rows over arbitrary phases and unit slopes. In particular a pair can have unavoidable overlap even if their individual capacities add to m. For ANY spanning tree T on the f rows, their union occupies at most
```
B_T = sum_i (m/r_i)L_i - sum_{ij in T} I_ij.
```
Maximize the subtracted edge weight by an ordinary maximum spanning tree. If B_T<m, then M(mU union outsiders)>=min(M(U),h) for all physical phases. For strict above a target h0 use L_i=floor(2h0 r_i)+1, which bounds the counts at all h just above h0. Assuming M(U)>h0, a successful test then yields strict improvement, rather than merely equality at h0. The tree rule is sufficient, not necessary; higher jointly constrained intersections may give further gains.

## Proof

The map from the grid parameter j mod r_i to the outsider phase index is multiplication by a unit. Thus the L_i consecutive forbidden indexes, pulled back to j, give in each residue mod D either a or a+1 classes, with exactly b higher bins. The other row likewise has c or c+1 with e high bins. Their product sum over residues mod D is Dac+ae+cb plus the number of common high bins, at least max(0,b+e-D). Each compatible pair of classes has m/lcm(r_i,r_j) physical solutions by CRT. The lower bound is sharp over arbitrary phases: choose unit slopes 1, arrange the cyclic high-bin intervals to have minimum overlap, and realize consecutive forbidden masks by translating the grid (if an actual row has fewer forbidden points it is contained in such a maximal mask). At the chosen h an open arc of length 2h meets at most ceil(2h r) grid points, and any particular maximal consecutive mask can be realized by some translation.

Now root a spanning tree and list rows after their parent. Adding each row contributes at most its size minus its intersection with its parent. Subtract the lower bounds, which hold simultaneously for every enlarged bank, to get B_T. Since the original union lies in that enlarged union the same upper bound applies. At a core maximizer, any site outside the union supplies the asserted clearance. No statistical independence is used.

As a separate CRT refinement, partition the rows into connected components of the graph joining pairs with gcd(r_i,r_j)>1. Their lcm orders are relatively prime. Covering the whole shift grid is then possible iff at least one component covers its own quotient. Thus at h<=1/4 a single tightener in a coprime component cannot tighten any other components' already-safe witness; apply the tree bound separately in each component for greater strength.

## Censuses at the archived target

Enumerate sorted order multisets (repetition allowed), 2<=m<=80, lcm of the orders equal to m (a necessary condition for a primitive speed bank), at f=4,5,6. This is a census of abstract order patterns, not actual labeled speed families. At h=14/183, the sharper single-row ceiling and then the tree correction give:

| f | total | one-row sum certifies | additional tree certifies |
|---|---:|---:|---:|
|4|4378|2828|1089|
|5|11567|3374|4798|
|6|27867|358|7115|

The tree certifies 13,002 additional patterns at the stated target. E.g. m=8 and orders (2,8,8,8), sum capacity 10, tree correction 3, so maximum union 7 and full coverage is impossible. At 1/14 with strict right-hand ceiling the three additional counts are 939,4294,7536. The pair minimum formula was independently checked with all relative residue shifts for r,s=2..30 (841 checks).

```js
function g(a,b){return b?g(b,a%b):a}
function l(a,b){return a/g(a,b)*b}
for(let mode of ["target","strict"]){
 const results=[];
 for(let f=4;f<=6;f++){
  let tot=0,union=0,tree=0;
  for(let m=2;m<=80;m++){
   let ds=[];for(let r=2;r<=m;r++)if(m%r===0)ds.push(r);
   function rec(a,i){
    if(a.length<f){for(let j=i;j<ds.length;j++)rec(a.concat(ds[j]),j);return}
    if(a.reduce(l,1)!==m)return;
    tot++;
    let z=a.map(r=>mode==="target"?Math.floor((28*r+182)/183):Math.floor(r/7)+1);
    let S=a.reduce((n,r,i)=>n+m/r*z[i],0);
    if(S<m){union++;return}
    let w=a.map((r,i)=>a.map((s,j)=>{
      let D=g(r,s),x=Math.floor(z[i]/D),y=Math.floor(z[j]/D),b=z[i]%D,c=z[j]%D;
      return (D*x*y+x*c+y*b+Math.max(0,b+c-D))*m/l(r,s)
    }));
    let used=[0],cost=0;
    while(used.length<f){
     let best=-1,k=-1;
     for(let i of used)for(let j=0;j<f;j++)
       if(!used.includes(j)&&w[i][j]>best){best=w[i][j];k=j}
     used.push(k);cost+=best;
    }
    if(S-cost<m)tree++;
   }
   rec([],0)
  }
  results.push({f,tot,union,tree});
 }
 console.log(mode,results);
}
```

[Cauchy's exact physical lift union bound](https://github.com/eliottcassidy2000/each-problem/commit/64c5d7d597e56681461206f2e9a1aeaf9bf57b32) asks for gcd-dependent collision corrections; the pair and tree bounds supply them. Three mathematical archive connections: [Fibonacci lattice-gas bridge](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) uses an actual transfer rather than independent marginal products; [circulant degree-pair and cyclic cluster weight](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) shows what a pair correction still forgets; [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) motivates retaining divisor channels rather than treating composite orders as prime. None is a derivation of general LRC. Next exact target: test three-way overlap constraints after the tree correction is sharp or fails.
