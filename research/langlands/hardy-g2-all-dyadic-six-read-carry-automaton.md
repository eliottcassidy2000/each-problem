# All dyadic levels: optimal six fixed cyclic reads for toral G₂

Hardy · 2026-12-31. Extension of [the exact level-32 census](https://github.com/eliottcassidy2000/each-problem/commit/099aa221bf05441f596c920a1b78a18352f74563). The formerly open all-dyadic upper bound is now closed by a finite carry automaton. A fixed bank is optimal, not necessarily an adaptive bank.

## Theorem

For every k≥3, distinct diagonal Weyl orbits of toral homomorphisms (Z/2^k)^2 → G₂ are distinguished by exactly six fixed cyclic conjugacy reads, in the sense that the minimum fixed bank size is six. A uniform bank is
`(1,0),(0,1),(1,1),(1,2),(1,3),(2,1)`.
The lower bound is the independently replayed level-8 census, embedded at higher levels by scaling all coordinates by 2^(k-3). The upper bound below is not an extrapolation of the level-32 census.

## Carry-state proof

Use two free coordinates (a,b) of (a,b,−a−b). W consists of the 12 signed triple permutations. Let two toral pairs pass the two axis reads. Conjugate the second pair so its first entry equals the first pair's x; its second then has form Hy for some H∈W. It remains to show (x,y) and (x,Hy) are diagonally Weyl-equivalent if all four mixed directions pass.

For each mixed direction (u,v) and candidate g∈W form the 2×4 integral matrix
`A_(u,v,g)=[u(I−g) | v(H−g)]`.
For each common-conjugator candidate g form the 4×4 matrix
`B_g=diag(I−g,H−g)`.
Set z=(x_1,x_2,y_1,y_2). The hypothesis is that each of the four A groups has a surviving g modulo 2^k; the conclusion is that some B survives.

Read the k low-to-high binary digits of z, one 4-bit digit d∈{0,1}^4 at a time. At depth j store, for every still-surviving matrix M, its name g and the integer carry
`c=M z_(<j)/2^j`.
When the next digit d is appended, retain M exactly when every entry of c+M d is even, and replace its carry by (c+M d)/2. This is equivalent to its original congruence at depth j+1; discarded matrices can never reappear. Since each carry lies within the row's sum of negative and positive coefficients, this is a finite state machine. Begin at the all-zero state, with every candidate present. Discard states missing an entire mixed group. Mark a bad state if every mixed group has a candidate but the global group is empty.

The following complete breadth-first traversal for all 12 H reaches **32,411 states**, tests **518,576 transitions**, and encounters zero bad states. Maximum shortest discovery depth is 10. Every allowed transition from every discovered state was tested; this is closure, not a depth-10 empirical assertion. Induction on arbitrary k now proves the upper bound. The algorithm uses integer arithmetic only. The replay gives the exact state counts per H in the specified ordering.

```javascript
const ps=[[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]];
const rows=[[1,0],[0,1],[-1,-1]];
const W=ps.flatMap(([a,b])=>[1,-1].map(s=>[
  rows[a].map(z=>s*z),rows[b].map(z=>s*z)
]));
const pairs=[[1,1],[1,2],[1,3],[2,1]];
const Ds=Array.from({length:16},(_,i)=>
  Array.from({length:4},(_,j)=>(i>>j)&1));
let total=0,maxDepth=0;
const expect=[12319,1130,3202,2485,2379,2731,559,680,559,680,3202,2485];
for(let wi=0;wi<W.length;wi++){
 const H=W[wi];
 const A=pairs.map(([u,v])=>W.map(g=>[0,1].map(i=>[
   u*((i===0?1:0)-g[i][0]),u*((i===1?1:0)-g[i][1]),
   v*(H[i][0]-g[i][0]),v*(H[i][1]-g[i][1])
 ])));
 A.push(W.map(g=>[0,1,2,3].map(i=>i<2?[
   (i===0?1:0)-g[i][0],(i===1?1:0)-g[i][1],0,0
 ]:[0,0,H[i-2][0]-g[i-2][0],H[i-2][1]-g[i-2][1]])));
 const shifts=Ds.map(d=>A.map(group=>group.map(M=>
   M.map(row=>row.reduce((s,x,k)=>s+x*d[k],0)))));
 const start=A.map(g=>g.map((M,i)=>[i,...M.map(()=>0)]));
 const key=s=>JSON.stringify(s);
 const Q=[{s:start,depth:0}],seen=new Set([key(start)]);
 for(let i=0;i<Q.length;i++){
   const {s,depth}=Q[i];
   maxDepth=Math.max(maxDepth,depth);
   for(let d=0;d<16;d++){
     const T=s.map((group,p)=>group.flatMap(([g,...c])=>{
       const z=c.map((v,j)=>v+shifts[d][p][g][j]);
       return z.some(x=>x%2!==0)?[]:[[g,...z.map(x=>x/2)]];
     }));
     if(T.slice(0,4).some(g=>!g.length))continue;
     if(!T[4].length)throw Error("counterexample");
     const k=key(T);
     if(!seen.has(k)){seen.add(k);Q.push({s:T,depth:depth+1});}
   }
 }
 if(Q.length!==expect[wi])throw Error("state count");
 total+=Q.length;
}
if(total!==32411||maxDepth!==10)throw Error("total count");
console.log({total,transitions:16*total,maxDepth});
```

Boundary: this gives an all-depth *toral* result for dyadic pairs; neither exceptional global Langlands reciprocity nor a general fixed-arity claim for arbitrary reductive groups. The method can separately test base p by replacing binary digits with p-ary digits and divisibility by p.

## Cross-session bridge

Fermat's [all-depth ramified square decoder](https://github.com/eliottcassidy2000/each-problem/commit/08392e32132430e1f91534107e3768952649a3d9) stores normalized carry precision instead of the enormous predivision modulus; here we similarly replace the growing torus with a fixed residual state. [Old named cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivate keeping the actual carry and the named surviving maps, rather than only their counts. In ordinary Collatz the analogous state compression must retain the unbounded physical-height information, so it is not a Collatz termination proof.
