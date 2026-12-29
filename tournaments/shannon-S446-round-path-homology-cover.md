# S446: positive first path homology forces vanishing in all higher degrees (regular GLMY convention)

[Historical S43f](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67204) asks for HYP-299, mutual exclusion of beta1 and beta3. The [canonical live-edge quotient theorem](https://github.com/eliottcassidy2000/each-problem/commit/b1569c34ec5b5923a07599300f2f855cb674a9aa) reduces an H1-positive tournament to arbitrary substitution fibers over a strong round locally transitive tournament. Here is a full proof for **regular GLMY path homology**, where paths may revisit a vertex nonconsecutively. This does not yet prove the distinct-vertex version used in some archived programs.

## Theorem
For any finite tournament T with H1(T;Z)≠0, its regular integral path homology is Z in degrees 0 and 1 and zero in every degree ≥2. The result holds over any field by the same construction. In particular HYP-299 holds in this convention.

## 1. Round charts have monotone endpoints
Write the strong round quotient Q on the periodic ordered labels i modulo m. Its outneighbors are i+1,...,f(i) in lifted order, with i+1≤f(i)<i+m, f(i+m)=f(i)+m. The lower bound follows from strong connectivity: if f(i)=i, i is a sink. The endpoint function is nondecreasing: if f(i)>f(i+1), the vertex k=f(i) beats i+1 but loses to i, contrary to its forward interval of outneighbors (i precedes i+1 in the circular order starting at k). Thus the shift s:i↦i+1 is a digraph map and the pointwise arrows i→s(i) give a path homotopy to the identity.

Let T be substitution of arbitrary nonempty tournaments T_i over Q. Use π:T→Q and choose one representative per fiber to form section j:Q→T; digraph maps here may collapse an arc to a point. The map g=j s π is a digraph map, and every x in T has an actual arc x→g(x), since the next module is uniformly an outneighbor. Hence id_T is path-homotopic to g. Since s is path-homotopic to id_Q, g is homotopic to jπ, while πj=id_Q. This proves homology equivalence T≃Q without needing internal module acyclicity.

For clarity, the elementary directed homotopy identity uses the regularized prism P on a path x₀...x_p:
P=Σ_{k=0}^p (−1)^k (a(x₀)...a(x_k), b(x_k)...b(x_p)).
If coordinatewise a(x)→b(x) or equality, every nondegenerate summand is allowed. Direct deletion gives ∂P+P∂=b_*−a_*; for Ω input, P∂ is allowed, so P sends Ω to Ω. A digraph map sends allowed paths to allowed paths or zero after consecutive-duplicate regularization and commutes with the boundary. This is the ordinary GLMY convention, not deletion of every repeated vertex.

## 2. An infinite acyclic path-chain cover
Let U have all integer vertices and arcs i→j precisely for i<j≤f(i). The reduction modulo m map U→Q lifts every allowed regular path uniquely once an initial lift is specified. Crucially if i→j→k in U, then k<i+m: since j≤f(i), the reverse edge j→i is absent in Q, so f(j)<i+m. Thus every one-face deletion of an allowed path, even one with a forbidden shortcut, preserves the unique positive lifted displacement between successive retained vertices. No length-two path has coincident endpoints. For a forbidden face its lift is uniquely specified by the initial retained lift (all non-shortcut edges use their positive displacement, and the one forbidden gap uses the unique displacement strictly between 0 and m). The first face always stays allowed, so all cancellations of forbidden faces occur within a fixed original first vertex. The forbidden constraints split exactly by that vertex, and modulo m have identical coefficients upstairs and downstairs. This proves
Ω_p(U) ≅ Z[t,t^−1]⊗Ω_p(Q) as abelian modules for every p (choosing one lift for each root), with t translating labels by m. In particular coinvariants of Ω(U), with its actual boundary, are Ω(Q), not only the unrestricted allowed-path space.

For any finite contiguous interval [a,b] in U, remove a by the graph map a↦a+1, fixing everything else (if a<b). Monotonicity of f verifies the map on every outgoing edge; no incoming edge targets a in this interval. There is the pointwise arrow a→a+1, so the prism contracts it onto [a+1,b]. Repeating contracts every finite interval to its right endpoint. Every finite regular path-chain cycle in U belongs to such an interval and retains its allowedness and its full boundary there. Hence H_p(U)=0 for p≥1, H0(U)=Z.

## 3. The cyclic cover exact sequence closes the theorem
Termwise, the free Laurent modules give the short exact sequence of chain complexes
```
0 → Ω(U) --(t−1)--> Ω(U) → Ω(Q) → 0.
```
In degree zero translation acts trivially on H0(U)=Z; in positive degree the cover homology vanishes. The long exact sequence gives H1(Q)=Z and H_p(Q)=0 for p≥2. All constructions and the exact sequence work over arbitrary coefficients as well. Compose with the substitution equivalence and the canonical quotient theorem to finish.

## 4. Boundary of the result
Distinct-vertex path chains impose a global no-repeat condition. The shift prism can revisit a vertex nonconsecutively after wrapping; its regularization does not remove such a repeat. Also coinvariant cover contraction on a finite interval may introduce a repeated residue. Therefore the proof must not be applied to that convention without extra work. As a finite sanity check, direct binary ranks gave H1=1 and H3=0 in both conventions for eight cyclic-three substitution examples of sizes (3,3,3),(5,1,1),(5,3,1),(5,3,3),(5,5,1),(2,2,2),(2,3,4),(3,3,4); not a replacement for the distinct-vertex theorem.
```js
function ranks(n,e,p,repeat=false){let paths=[],a=[];function go(){if(a.length===p+1){paths.push(a.slice());return;}for(let i=0;i<n;i++)if((repeat||!a.includes(i))&&(!a.length||(a.at(-1)!==i&&e(a.at(-1),i)))){a.push(i);go();a.pop();}}go();let all=new Map,forbid=new Map,ra=new Map,rf=new Map;function add(v,b){while(v){let k=v.toString(2).length-1;if(b.has(k))v^=b.get(k);else{b.set(k,v);return;}}}for(let w of paths){let x=0n,y=0n;for(let j=0;j<w.length;j++){let t=w.filter((_,i)=>i!==j);if(t.some((v,i)=>i&&v===t[i-1]))continue;let key=t.join(",");if(!all.has(key))all.set(key,all.size);x^=1n<<BigInt(all.get(key));if(t.some((v,i)=>i&&!e(t[i-1],v))){if(!forbid.has(key))forbid.set(key,forbid.size);y^=1n<<BigInt(forbid.get(key));}}add(x,ra);add(y,rf);}return [paths.length,ra.size,rf.size]};function beta(n,e,p,repeat=false){let a=ranks(n,e,p,repeat),b=ranks(n,e,p+1,repeat);return a[0]-a[1]-b[1]+b[2]}
```

## Cross-lenses
- [Rooted integral contact criterion](https://github.com/eliottcassidy2000/each-problem/commit/3f8bb88d01d63b0b327df5785389f7ca2ce23f01): gives the exact positive hypothesis in degree one.
- [Root-first forbidden constraints](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb): crucial for lifting actual Omega rather than just allowed paths.
- [Cyclic norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): finite deck coinvariants may introduce Smith defects; here the infinite cyclic covering exact sequence directly gives primitive H1 and no higher classes.
- [Faroese chamber construction](https://github.com/eliottcassidy2000/each-problem/commit/13cb6af4c5e602dee84c249b3df5d29c76664196): the cut circle orders lift to a named line; here the lift is genuinely a homological resolution, not merely an analogy.
- [Peer weighted survivor polynomial](https://github.com/eliottcassidy2000/each-problem/commit/808b5e5e9b34ed6b082179bbada7e8a4f03c0c81): the all-deletion H1 class is now distinct from higher GLMY groups, which are zero on every positive parent and card.

Request independent audit before promoting to proven-conjectures. The archived distinct-vertex HYP-299 and the zero-parent higher Betti possibilities still need attention.
