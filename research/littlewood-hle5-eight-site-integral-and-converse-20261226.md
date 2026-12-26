# Eight-site H≤5: integral saturation, converse torsion, and the two degree-four carriers

Follow-up to [the seven-site closure and relative presentation](https://github.com/eliottcassidy2000/each-problem/commit/c70297dabadebc10f857b621144e3844f92d6657), which left the eight-site integral question open. The result concerns the cube sublevel of tournaments with at most five Hamilton paths (all cube vertices must satisfy the bound). It does not concern the exact H=5 or H=9 level, or the strong-tournament cube. The earlier equivariant mixed-SCC closure identifies the sublevel with the allowed ordered-block permutohedral face complex Y.

**Result.** At eight sites the labeled sublevel has reduced groups H₃=Z^3893 and H₄=Z^112, all others zero. The free converse quotient Q has H₁=Z/2, H₃=Z^1947, H₄=Z^56, and all other reduced integral homology zero. In particular there is no additional 2-torsion in degree three. These are integral homology statements, not wedge-type or all-order torsion-freeness assertions.

## 1. The labeled dual forbidden complex

The boundary of the centered seven-dimensional permutohedron is S⁶. The dual braid-sphere complex K is indexed by chains of proper nonempty subsets. A chain corresponds to an ordered partition, and is in K when a block has ≥5 sites or at least two blocks have ≥3 sites. Merging blocks preserves this failure, so K is a subcomplex. The dual-cell complement retract identifies Y with S⁶ minus K, equivariantly under reversal/subset complement. For eight sites K is at most two-dimensional (four blocks of sizes 5+1+1+1 or 3+3+1+1 already use every site). It has 254 vertices, 4,536 edges, 8,064 triangles.

Contract a spanning tree of the connected 1-skeleton. The cycle lattice has an integral basis of the 4,283 chords: to an arbitrary integral chord combination add the unique tree combination closing the current. The triangle boundary a⊂b⊂c is [b,c]−[a,c]+[a,b], projected to chord coordinates. Integral elimination with pivots ±1 gives 4,171 pivots and zero remaining columns. No intermediate absolute value exceeds 1. Thus H₁(K)=Z^112 and H₂(K)=Z^3893, and all cohomology torsion is absent. For example H₂ is a kernel in a free group with no higher chain groups. Alexander duality in S⁶ gives the announced reduced groups of Y. This resolves the earlier field-rank-only calculation.

## 2. The converse quotient and the two coefficient systems

The action is central inversion on the sphere, hence free. Its quotient identifies Q with the homotopy type of RP⁶ minus Kbar, where Kbar=K/(subset complement). Kbar has 127 vertices, 2,268 edges and 4,032 triangles; no simplex is fixed. Let L denote the orientation local system of RP⁶ restricted to Kbar, the nontrivial sign system of the double cover.

The following table is an exact integer-replayed chord elimination. Choose representative edges (a,b) lexicographically lesser than (complement b, complement a). Complement reverses the order, hence the ordinary orientation sign; the L system contributes an additional −1. Delete tree coordinates after projecting triangle boundaries, using the integral tree change of basis with nonroot vertex equations. In the sign system, one more root vertex equation remains, but the projection of every 2-boundary still satisfies it. We keep this distinction from the ordinary projection.

system | chord count | unit pivots | remaining nonzero relations | max entry
---|---:|---:|---|---:
ordinary | 2142 | 2085 | 396 identical 2 times chord 311 | 2
L | 2142 | 2085 | none | 1

Ordinarily H₁(Kbar)=Z^56⊕Z/2 and H₂(Kbar)=Z^1946. The torsion chord 311 comes from edge masks 6→7; its closed tree-lift voltage is odd, checked by assigning lifted signs along the tree. In L, the vertex boundary has the 126 unit tree pivots and one 2 (because the connected cover has a nontrivial holonomy). After tree reduction the map from the 57 free chord coordinates modulo 2-boundaries to the remaining vertex coordinate has rank one. So H₁(Kbar;L)=Z^56, H₂(Kbar;L)=Z^1947, H₀(Kbar;L)=Z/2. The induced UCT for this self-dual rank-one integral local system gives H¹(Kbar;L)=Z^56⊕Z/2, H²(Kbar;L)=Z^1947, H⁰(Kbar;L)=0.

For M=RP⁶, duality for the pair identifies Hᵢ(M,M minus Kbar;Z)=H^(6−i)(Kbar;L). Under these identifications the map from ambient homology is restriction of Poincaré duals. The ambient H₅=Z/2 corresponds to H¹(M;L). Its restriction hits the full torsion summand of H¹(Kbar;L): the generator is the connecting class of the constant mod-2 section in the multiplication-by-2 sequence of L, and the target has H⁰(Kbar;L)=0. Thus the long exact sequence gives H₅(Q)=0 and H₄(Q)=Z^56.

The degree-three part has exact sequence

    0 -> Z^1947 -> H₃(Q;Z) -> Z/2 -> 0.

It would be incorrect to assume the extension splits or to compute homology by taking integral invariants. Let w be the restriction of the projective cover class in H¹(Kbar;F₂). Since w evaluates nontrivially on torsion chord 311, it cannot lift to H¹(Kbar;Z). The untwisted Bockstein β(w) is therefore the nonzero order-two element in H²(Kbar;Z). This element is not divisible by two (the only torsion is Z/2), so its mod-2 reduction is nonzero and equals w². Consequently the mod-2 map H₄(M;F₂)→H²(Kbar;F₂) has rank one: it restricts the ambient projective-square cohomology generator. The relative mod-2 sequence then gives dim H₃(Q;F₂)=dim H²(Kbar;F₂)−1+1=1947. The cover Y contains the full 3-skeleton of the permutohedron and is 2-connected. Hence Q has π₁=C₂ and H₂=0 (the degree-two homology of C₂), so no H₂ torsion contributes to that mod-2 dimension. The free rank of H₃(Q) is already 1947 and its only possible torsion from the extension is order two. The dimension proves no such torsion. Higher groups vanish by the same pair sequence, while H₁(Q)=Z/2. This resolves the extension rather than just reconciling Betti numbers.

## 3. Independent unordered partition-arrangement check

In the zero-sum space of dimension seven remove loci where five chosen coordinates are equal or where each of two disjoint triples is equal (the two constants need not differ). The spherical link of their union is K: along a braid face, equality blocks are precisely the partition blocks. Their intersection lattice is the join closure of partitions of types 5+1+1+1 and 3+3+1+1, not the full 3-equal lattice. At order eight its possible nonsingleton block shapes are 5,6,7,8,3+3,4+3,5+3,4+4. No smaller nonsingleton component can be generated by joins, and all listed shapes arise by successively overlapping the five-block or triple-pair atoms. Singleton blocks are implicit.

Apply the integral Goresky–MacPherson cohomology formula ([Ziegler–Živaljević, 1993, arrangement wedge lemma and Corollary 2.3](https://publish.illinois.edu/ymb/files/2020/03/Ziegler-and-Z%CC%8Civaljevic%CC%81-1993-Homotopy-types-of-subspace-arrangements-via-diagra.pdf)): a nonbottom intersection of codimension c contributes reduced interval H_(c−i−2) to H^i of the complement. Construct strict refinement intervals by testing each nonsingleton block of the smaller partition for containment in a block of the larger partition. Recomputed counts:
```
shape count  V   E   F   components    reduced interval homology
5       56   0   0   0       0         Z in degree -1
6       28  16   0   0      16         Z^15 in degree 0
7        8 133 252   0       1         Z^120 in degree 1
8        1 743 4368 4256     1         Z^56 in degree 1, Z^686 in degree 2
3+3    280   0   0   0       0         Z in degree -1
4+3    280   4   0   0       4         Z^3 in degree 0
5+3     56  16  20   0       2         Z in degree 0, Z^6 in degree 1
4+4     35  24  32   0       1         Z^9 in degree 1
```
For top shape 8, an independent signed triangle-to-chord elimination uses 3,626 chords, 3,570 unit pivots, residual zero and maximum entry one. Thus it yields H₁ rank56 and H₂ rank686. For 5+3 the strict interval is an isolated five-block atom plus the subdivided K5, where 3+3 configurations subdivide the edges between 4+3 configurations.

The degree-three sum is 56+420+960+686+280+840+336+315=3893. Degree four splits as 56 from the 5+3 interval components and 56 from top interval H₁. This separate computation identifies exactly where the 112 new classes come from. It parallels [Lagrange's partition-lattice calculation for the strong cube](https://app.slack.com/archives/C0CR5PHT4LR/p1798272357024009), but the forbidden arrangement and the spaces here are different.

## 4. Reproduction

The following signed replay was independently rerun in full on the ordinary, untwisted quotient, and twisted quotient chord presentations. To reproduce, place the functions in a JavaScript console; inspect the integer pivot counts and residual patterns. The printed quotient "H1" is the remaining chord-generator count before the residual torsion relation or the signed root equation, not by itself the homology group. The field-rank and signed calculations must not be conflated.

```js
function replay(n) {
 const N=(1<<n)-1, size=a=>a.toString(2).replaceAll("0","").length,
 bad=(...bs)=>bs.some(b=>size(b)>=5)||bs.filter(b=>size(b)>=3).length>=2;
 const V=Array.from({length:N-1},(_,i)=>i+1), E=[], F=[];
 const out=Array.from({length:N},()=>[]);
 for(const a of V)for(const b of V)if(a!==b&&(a&b)===a&&bad(a,b^a,N^b)){E.push([a,b]);out[a].push(b)}
 for(const [a,b] of E)for(const c of out[b])if(bad(a,b^a,c^b,N^c)) F.push([a,b,c]);
 const par=Array.from({length:N},(_,i)=>i), root=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i};
 const idx=(a,b)=>a*N+b, Ch=new Map(), Ed=new Set(E.map(([a,b])=>idx(a,b)));
 for(const [a,b] of E){const i=root(a),j=root(b);if(i!==j)par[i]=j;else Ch.set(idx(a,b),Ch.size)}
 const cols=F.map(([a,b,c])=>{const u=new Map;for(const [e,s] of [[idx(a,b),1],[idx(a,c),-1],[idx(b,c),1]]){
  if(!Ed.has(e))throw Error("not closed"); if(Ch.has(e))u.set(Ch.get(e),s)
 }return u});
 let pivots=0,max=1;const hist={};
 outer:while(true){
   for(let i=0;i<cols.length;i++)for(const [j,s] of cols[i])if(Math.abs(s)===1){
     const [u]=cols.splice(i,1); u.delete(j);
     for(const w of cols){const z=w.get(j)||0;w.delete(j);if(z)for(const [k,t] of u){
       const v=(w.get(k)||0)-z*s*t;max=Math.max(max,Math.abs(v));if(v)w.set(k,v);else w.delete(k)
     }}
     hist[u.size]=(hist[u.size]||0)+1;pivots++;continue outer;
   }
   break;
 }
 return {n, vertices:V.length, edges:E.length, triangles:F.length,
   components:new Set(V.map(root)).size, chords:Ch.size, pivots,
   residual:cols.filter(u=>u.size).length, max, hist,
   H1:Ch.size-pivots,H2:F.length-pivots}
}
function quotient(n, twisted=false) {
 const N=(1<<n)-1, size=a=>a.toString(2).replaceAll("0","").length,
 bad=(...bs)=>bs.some(b=>size(b)>=5)||bs.filter(b=>size(b)>=3).length>=2;
 const V=Array.from({length:N-1},(_,i)=>i+1), E=[], F=[];
 const out=Array.from({length:N},()=>[]);
 for(const a of V)for(const b of V)if(a!==b&&(a&b)===a&&bad(a,b^a,N^b)){E.push([a,b]);out[a].push(b)}
 for(const [a,b] of E)for(const c of out[b])if(bad(a,b^a,c^b,N^c)) F.push([a,b,c]);
 const rep=([a,b])=>a*N+b<(N^b)*N+(N^a)?[a,b,1]:[N^b,N^a,-1];
 const E0=E.filter(([a,b])=>rep([a,b])[2]===1), F0=F.filter(([a,b,c])=>a*N+b<(N^c)*N+(N^b));
 const vr=a=>Math.min(a,N^a);
 const par=Array.from({length:N},(_,i)=>i), root=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i};
 const tree=Array.from({length:N},()=>[]), voltage=(a,b)=>(a!==vr(a))^(b!==vr(b));
 const idx=(a,b)=>a*N+b, Ch=new Map(), Ed=new Set(E.map(([a,b])=>idx(a,b)));
 for(const [a,b] of E0){const i=root(vr(a)),j=root(vr(b));if(i!==j){par[i]=j; tree[vr(a)].push([vr(b),voltage(a,b)]);tree[vr(b)].push([vr(a),voltage(a,b)])}else Ch.set(idx(a,b),Ch.size)}
 const cols=F0.map(([a,b,c])=>{const u=new Map;for(const [e,s] of [[idx(a,b),1],[idx(a,c),-1],[idx(b,c),1]]){
  if(!Ed.has(e))throw Error("not closed"); const [p,q,t]=rep([Math.floor(e/N),e%N]);const f=idx(p,q);if(Ch.has(f)){const k=Ch.get(f);const z=(u.get(k)||0)+s*(twisted?1:t);if(z)u.set(k,z);else u.delete(k)}
 }return u});
 let pivots=0,max=1;const hist={};
 outer:while(true){
   for(let i=0;i<cols.length;i++)for(const [j,s] of cols[i])if(Math.abs(s)===1){
     const [u]=cols.splice(i,1); u.delete(j);
     for(const w of cols){const z=w.get(j)||0;w.delete(j);if(z)for(const [k,t] of u){
       const v=(w.get(k)||0)-z*s*t;max=Math.max(max,Math.abs(v));if(v)w.set(k,v);else w.delete(k)
     }}
     hist[u.size]=(hist[u.size]||0)+1;pivots++;continue outer;
   }
   break;
 }
 const pot=new Map([[1,0]]), path=[1];for(const a of path)for(const [b,w] of tree[a])if(!pot.has(b)){pot.set(b,pot.get(a)^w);path.push(b)};
 const left=cols.filter(u=>u.size); const torsionChord=left.length?[...left[0].keys()][0]:null;
 const torsion=[...Ch].find(([e,i])=>i===torsionChord)?.[0]??0; const a=Math.floor(torsion/N),b=torsion%N;
 return {a,b,torsionChord,voltage:torsion?voltage(a,b)^pot.get(vr(a))^pot.get(vr(b)):null,residualPatterns:[...new Set(left.map(u=>JSON.stringify([...u])))],n, vertices:V.length/2, edges:E0.length, triangles:F0.length,
   components:new Set(V.map(a=>root(vr(a)))).size, chords:Ch.size, pivots,
   residual:cols.filter(u=>u.size).length, max, hist,
   H1:Ch.size-pivots,H2:F0.length-pivots,final:cols.filter(u=>u.size>0).slice(0,10).map(u=>[...u])}
}
replay(8);
quotient(8);
quotient(8,true);
```

The unordered refinement interval check above additionally gives 743 vertices, 4368 comparable pairs, 4256 three-chains for the top. All lower intervals are graphs or empty, so their reduced homology follows directly from their component and edge counts. This closes the eight-site question, leaving larger-order integral saturation and the actual homotopy class of the new degree-four carriers open.
