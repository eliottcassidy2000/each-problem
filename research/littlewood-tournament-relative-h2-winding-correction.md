# Relative H2 is not zero: sharp connecting-map correction and highly connected witnesses

Transfer 406/5413, pinned index 142, [Opus March S42](https://github.com/eliottcassidy2000/math/commit/23f9620b3aae0781335bd04214fe973be17b0d38). Source convention: distinct-vertex paths; the integral witness below works also in regular GLMY. The archive's Paley P11 numerical eigenspace ranks are retained as numerical evidence only: Betti numbers do not establish a wedge-of-spheres homotopy equivalence.

## Correct the quotient, not just the rank

Write C=Ω(T), D=Ω(T-v), B=im ∂, Z=ker ∂. The archived relative script computes the image of Z2(C) in C2/D2 as its relative kernel. In fact

    Z2(C/D) = {x ∈ C2 : ∂x ∈ D1}/D2.

The omitted cycles lift to chains with nonzero old boundary. There is an exact sequence (over every field, and integrally as groups)

    0 → H2(C)/im H2(D) → H2(C/D)
      → ker[H1(D) → H1(C)] → 0.

The archive computes only the first term, so even a precise zero there is not a relative acyclicity certificate. Over a field the correction to the archived Betti calculation is exactly dim ker of the named H1 inclusion. This is also the discrepancy in the earlier H2 induction route. If the last group is free, the short exact sequence splits as groups. The appropriate sufficient induction target is injectivity of the connecting map δ, not universal vanishing of its domain.

## Integral family, connectivity tending to infinity

Let Q be the interval tournament on Z/(2m+1), m≥2, with forward steps 1..m. Add a vertex v, with v→O, I→v, where O contains {0,m,2m}, |O|=m+1, I is the complement. The three named sites make a directed triangle (steps m,m,1). For example take the remaining m−2 smallest unused sites.

Claim: H1(Q;Z)=Z, H1(T;Z)=0, and H2(T,Q;Z) has Z as a direct summand. The parent has vertex connectivity exactly m.

Proof: every arc of Q can be replaced modulo transitive-triple boundaries by its consecutive forward path (split a step s≥2 into 1 and s−1). Thus every 1-cycle is represented by an integral multiple of the once-around polygon. To prove it has infinite order, assign each arc its forward step; every allowed transitive-triple boundary has sum zero. Any forbidden-endpoint 2-path belongs to the fixed-endpoint mediator block; its two steps sum to the forward residue of that endpoint pair in {m+1,...,2m}, independently of the mediator. The generators of Ω2 are transitive triples and differences of two paths sharing forbidden endpoints, so all Ω2 boundaries have step sum zero. On cycles step sum is a multiple of 2m+1, and dividing by this number gives the integral winding homomorphism. The triangle (0,m,2m,0) has winding +1. This proves the child claim in both path conventions, since tournament 2-paths cannot repeat a vertex.

Let z be that triangle's edge cycle. The literal cone q=(v,0,m)+(v,m,2m)+(v,2m,0) lies in Ω2(T) and ∂q=z. In the relative complex q is a cycle and δ[q]=[z]=1. Consequently q generates a split infinite cyclic summand, over Z, even without knowing H2(T). No numerical rank argument is needed.

For the parent H1 assertion, relative 1-chains have the n incident arcs as a basis. Reorient incoming basis elements with a minus sign so all relative boundaries have the same sign at v. The relative 1-cycle lattice is their zero-sum lattice. For a pair on one shore their transitive triple through v gives the difference of the two corresponding basis elements. Both shores are thus internally connected in this relation graph. An edge i→o (i∈I, o∈O) yields the transitive triple i→v→o and joins the two groups. Such an edge exists: otherwise every o has all m members of I as outneighbors and therefore no remaining outneighbor in O, contradicting regularity of Q. Thus relative H1 is zero integrally. The long exact sequence says H1(Q) surjects onto H1(T). The cone kills its generator, so H1(T)=0.

After deleting fewer than m vertices from Q, every surviving consecutive pair in circular order has gap at most m, hence the circular Hamilton cycle survives. If v survives fewer than m deletions in T, both shores still contain a site, so v joins the strong core. Deleting I isolates the indegree-zero v, giving equality of connectivity m. In particular no fixed strong-connectivity threshold implies relative H2 vanishes. At m=2 this produces a six-vertex parent; at m=3 an eight-vertex parent. This is **not** an absolute H2 counterexample.

## Exact small-field replay

For fixed degree d, let F_d be the raw boundary rows for forbidden faces; P_d(v) all allowed faces containing v. Then dim Ω_d=|A_d|-rank F_d and rank ∂^rel_d=rank stack(F_d,P_d(v))-rank F_d, because the induced boundary is exactly restriction to the allowed v-rows on ker F_d. Hence

    b2rel = dim Ω2(T) - dim Ω2(Q) - rank ∂2rel - rank ∂3rel.

Exhaustive labeled pairs in both GF(2) and GF(3), no floating arithmetic, distinct paths:
- n=4: 240 relative zero, 16 relative rank one (256 marked pairs).
- n=5: 4280 relative zero, 840 relative rank one (5120 marked pairs).
In every case tested parent H2=0 and the nonzero relative ranks occur precisely when H1(child)=1 and H1(parent)=0. First lexicographic edge-mask witness at n4: mask 2, v=3 (arc i→j for bit 1 in lexicographic i<j), at n5 mask 4, v=4. Family m=2,3 has relative rank 1 and parent H2=0 in both fields, H1 parent zero and child one independently checked for m=2..8. These finite rank checks do not assert all-order absolute vanishing.

Replay JavaScript (plain integer modular row elimination):
```js
function rank(cols,p=2){let B=new Map();for(let c of cols){while(c.size){let k=Math.min(...c.keys()),x=c.get(k);if(!B.has(k)){let inv=1;while(x*inv%p!==1)inv++;for(let [i,v] of c)c.set(i,v*inv%p);B.set(k,c);break;}for(let [i,v] of B.get(k)){let z=((c.get(i)||0)-x*v)%p;if(z<0)z+=p;if(z)c.set(i,z);else c.delete(i);}}}return B.size;}
function calc(A,p,rel=false){const n=A.length,paths=[[...Array(n).keys()].map(i=>[i])];for(let d=1;d<=3;d++)paths.push(paths[d-1].flatMap(t=>[...Array(n).keys()].filter(i=>!t.includes(i)&&A[t.at(-1)][i]).map(i=>[...t,i])));function rs(d,v=-1){const ok=new Set(paths[d-1].map(t=>t.join(','))),ids=new Map();let F=[],R=[];for(let t of paths[d]){let f=new Map(),r=new Map();for(let i=0;i<t.length;i++){let u=t.filter((_,j)=>j!==i),key=u.join(','),a=ok.has(key);if(a&&(v>=0&&!u.includes(v)))continue;if(!ids.has(key))ids.set(key,ids.size);let k=ids.get(key),sgn=i%2?p-1:1;r.set(k,sgn);if(!a)f.set(k,sgn);}F.push(f);R.push(r);}let f=rank(F,p);return [f,rank(R,p)-f];}let [f2,r2]=rs(2),h1=paths[1].length-n+1-r2,dim2=paths[2].length-f2;if(!rel)return {h1,dim2};let [f3,r3]=rs(3),h2=dim2-r2-r3;let rr=[];for(let v=0;v<n;v++){let child=A.filter((_,i)=>i!==v).map(row=>row.filter((_,i)=>i!==v));let c=calc(child,p);let d2=rs(2,v)[1],d3=rs(3,v)[1];rr.push({rel2:dim2-c.dim2-d2-d3,child:c.h1,d2,d3});}return {h1,h2,rr};}
function board(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)A[(mask>>k)&1?i:j][(mask>>k)&1?j:i]=1;return A;}
for(let n=4;n<=5;n++){
 let hist={};
 for(let mask=0;mask<2**(n*(n-1)/2);mask++){
  let A=board(n,mask),a=calc(A,2,true),b=calc(A,3,true);
  if(JSON.stringify(a)!==JSON.stringify(b)||a.h2!==0)throw Error("rank");
  for(let r of a.rr){hist[r.rel2]=(hist[r.rel2]||0)+1;
   if(r.rel2!==+(a.h1===0&&r.child===1))throw Error("correction");}
 }
 console.log(n,hist);
}
```

## Cross-index and next test

- [S54 relative acyclicity and LES decomposition](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753): the connecting map is physical old-boundary charge, not a quotient rank surplus.
- [S58 ghost cycle obstruction](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9): deleting a vertex is not a chain projection. Restriction of allowed rows implements the quotient, not a chain retraction.
- [S55 zero inclusion with equal Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9): ranks of named inclusions, not Betti counts, are the requisite correction.
- [Ramanujan's five-site cone comparison](https://github.com/eliottcassidy2000/math/blob/740910138f692bab834740fcaf8371b170abd6b8/research/ramanujan-paley-five-site-homogeneous-cone-comparison-h2.md) addresses absolute H2; here one cone is a nonzero relative class because its boundary is a child winding generator. These are compatible.
- Prior [H1 deletion-deck result](https://github.com/eliottcassidy2000/each-problem/commit/06dae59840fe410c3d98834f2b07bfba8bb70733) provides a complementary finite-deck diagnostic.

Next: for these marked balanced extensions, can the kernel of δ be proved zero by an explicit relative cycle repair, without assuming absolute H2=0? That is the correct induction question. No unrestricted H2 theorem or Paley homotopy theorem claimed.
