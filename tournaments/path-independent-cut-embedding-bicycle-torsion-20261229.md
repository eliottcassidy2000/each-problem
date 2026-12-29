# A path-independent cut embedding survives exactly as bicycle torsion

**Scope.** This addresses the cut-embedding intersection handed off in [boxeph S157](https://github.com/eliottcassidy2000/math/commit/57f3c4f72c38c906145033dfcbbbd337a509f187), with the cycle-space realization used by the fixed-spine tiling chart. It is not the coordinate subspace supported on mandatory Hamilton arcs, which [S158](https://github.com/eliottcassidy2000/math/commit/213e516d695339df9472878980ab5f8ff9f5717f) separately analyzes. The distinction is essential: the latter can vanish even when this intersection is nonzero.

Fix an arbitrary orientation of the edges of K_n and let R be a commutative ring with identity. Write B for the oriented vertex-edge incidence, Z=ker B for the circulation module, C=im B^T for the cut module. For each undirected Hamilton path P, define E_P(C) as the image in Z of the cut values on all chords outside P, extending along the path by the unique tree correction that balances every vertex. Equivalently,

    V_P={z in Z: z agrees with B^T a off P for some a in R^n}.

Tree correction exists and is unique over R by leaf elimination. The order-two case is literally the XOR fundamental-cycle chart. Here the marks of the different paths all live in the same physical edge module; do not identify their coordinate bits by an arbitrary path ordering.

## Theorem

For n>=5,

    intersection_P V_P = Z ∩ C ≅ Ann_R(n)^(n-2).

Here Ann_R(n)={a∈R:na=0}; for R=Z/m this is (Z/gcd(n,m))^(n-2). For n>=6, **two explicit Hamilton paths suffice**, independently of the coefficient ring; at n=5 three suffice over every ring and three are necessary over F_2 (indeed over fields of characteristic not 5). At n=3,4 the intersection is all of Z. At n=2 it is zero.

Proof of the two-path claim: suppose P,Q are edge-disjoint and H=K_n−(P∪Q) is connected. For z∈V_P∩V_Q, choose vertex potentials a,b whose cuts reproduce its chords. Then B^T(a−b) vanishes along H, so connectedness makes a−b constant. Their cuts coincide everywhere. Since P,Q are edge-disjoint, every edge is outside at least one of them. Thus z equals their common cut on all edges. The reverse containment is immediate.

Explicit start at n=6, P=(0,1,2,3,4,5), Q=(0,2,4,1,3,5), whose common complement is the connected tree with edges 03,04,05,15,25. Add the next vertex at distinct available endpoints of the two paths. They remain edge-disjoint and the common complement contains its previous connected graph with the new vertex connected to all old vertices except the two chosen ends. This proves the claim for every n>=6.

At n=5 take paths 01234,01324,02134. Their chord complements contain the following signed circuits (edge names omit orientation; orient each circuit cyclically):

    02,04,24 ; 03,04,13,14
    03,04,34 ; 02,04,12,14
    01,04,14 ; 03,04,23,24.

If z belongs to the corresponding V_P then its pairing with each of these circuits is zero. Private edge pivots 13,34,12,01,23 certify the last five circuits other than the first triangle, as one checks by inspection; edge 02 is the remaining pivot after elimination. The unpivoted edges 03,04,14,24 form a tree. Therefore these six circuits are an integral unimodular basis of the circulation lattice, and remain a basis over every R. Pairing zero against every fundamental cycle forces z to be a cut: integrate its edge values along that tree, then the chord circuit equations guarantee the extension. Thus the three-path intersection is Z∩C.

Finally, the complete-graph Laplacian BB^T=nI−J. Normalize a_0=0; the equation BB^T a=0 says sum a_i=0 (read row zero) and n a_i=0 for all i. The n-1 remaining entries are in Ann_R(n), with the last fixed as the negative sum of the others. This parametrizes the cut uniquely since equality of cuts implies potentials differ by a constant, already normalized at 0. It proves the claimed ring/module structure. In particular the integral intersection over Z is zero; reduction modulo m can create a bicycle, whose order is exactly gcd(n,m)^(n−2). Over F_2 the dimension is zero at odd n and n−2 at even n.

Minimality at n=5 in characteristic not 5: each V_P has dimension4, since the chord complement is connected. Inside dim Z=6, two subspaces have intersection dimension at least2, not the target zero. At n>=6 any single V_P has dimension n−1 over every field (same connected-complement observation), strictly larger than the target, so two is sharp. For n=3,4 the chord complement is a forest and arbitrary edge values on a forest extend to vertex potentials, making V_P=Z directly. These are coefficient-specific small-order exceptions, not an all-order zero law.

## Replay

```js
function bank(n){
 if(n===5)return [[0,1,2,3,4],[0,1,3,2,4],[0,2,1,3,4]];
 let p=[0,1,2,3,4,5],q=[0,2,4,1,3,5];
 for(let x=6;x<n;x++){let a=p[p.length-1];p.push(x);if(q[q.length-1]===a)q.unshift(x);else q.push(x);}
 return [p,q];
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0;
for(let mod of [2,3,4,5])for(let n=5;n<=Math.min(12,Math.floor(Math.log(75000)/Math.log(mod))+1);n++){
 const ps=bank(n),pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 const edge=new Map(pairs.map(([i,j],s)=>[i*n+j,s])),norm=x=>((x%mod)+mod)%mod,images=[];
 for(let p of ps){
  let E=p.slice(1).map((b,i)=>[p[i],b]);
  let inds=E.map(([a,b])=>edge.get(Math.min(a,b)*n+Math.max(a,b))),pe=new Set(inds),set=new Set;
  for(let a=0;a<mod**(n-1);a++){
   let x=Array(n).fill(0),u=a;for(let i=1;i<n;i++){x[i]=u%mod;u=Math.floor(u/mod);}
   let z=Array(pairs.length).fill(0),d=Array(n).fill(0);
   for(let i=0;i<pairs.length;i++)if(!pe.has(i)){const [s,t]=pairs[i],v=norm(x[t]-x[s]);z[i]=v;d[s]-=v;d[t]+=v;}
   for(let j=0;j<E.length;j++){const [s,t]=E[j],v=norm(d[s]);z[inds[j]]=s<t?v:norm(-v);d[s]-=v;d[t]+=v;}
   if(d.some(v=>norm(v)))throw Error("not cycle");set.add(z.join(""));checks++;
  }
  images.push(set);
 }
 let a=[...images[0]].filter(s=>images.every(t=>t.has(s))).length;
 if(a!==gcd(mod,n)**(n-2))throw Error("size");
}
console.log(checks); // 399546
```

Three archive roots: [S157 path-independent embedding handoff](https://github.com/eliottcassidy2000/math/commit/57f3c4f72c38c906145033dfcbbbd337a509f187), [S158 forced-arc coordinate intersection](https://github.com/eliottcassidy2000/math/commit/213e516d695339df9472878980ab5f8ff9f5717f), [S20 binary cut/cycle split](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5). [Atlas observer degree](https://github.com/eliottcassidy2000/abstract-structures/commit/eded63c5689adf396ba2985534653876aa67f5b6) uses another finite cut/cycle measurement. [Gauss's integral Cayley Smith split](https://github.com/eliottcassidy2000/each-problem/commit/9c268573087a83ba0810a26d365d2ed17b3c6b8c) is a useful parallel: the choice of integral versus residue ring changes what a quotient retains. [Lagrange's joint binary blindness](https://github.com/eliottcassidy2000/each-problem/commit/a16e3b93faa13b2a34b928c743b619060129a6a1) is a distinct observation map where the even-order intersection matters. Next: restrict the path bank to actual Hamilton paths of a fixed nontransitive tournament; two edge-disjoint paths with connected complement suffice, but not all strong tournaments supply such a bank. No general Chan–Pak or Collatz conclusion.
