# Transfer 629 — S70: repeated triangles add a literal cycle space

[Archived S70](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391) conflated different path conventions. Its eigenspace Betti uniformity already fails at H0 of every connected tournament (one-dimensional, trivial character). Here is a clean formula for the first possible convention difference in chain groups.

Fix any tournament T and root v. Write O=v-out, I=v-in. Form bipartite graph B_v on O and I with edges o-i exactly if o->i. Discard isolated vertices or count them in both |V| and components. Then
`Omega_3^regular(T) = Omega_3^distinct(T) ⊕ (direct sum_v Z_1(B_v))`
as free abelian groups of allowed degree-three chains (not a claimed splitting of chain complexes). In particular the dimension difference equals sum_v (|E(B_v)|-|V(B_v)|+components(B_v)) and the additional Smith pivots of the forbidden constraints are all units.

Proof: a non-distinct regular allowed 3-path necessarily is v,o,i,v around a directed triangle (no consecutive repeats or reciprocated arcs). Its interior deletions make forbidden faces (v,i,v) and (v,o,v), with opposite signs. First and last faces are allowed. No forbidden face from a distinct path can contain repeated endpoints. Therefore these constraints split as a direct independent sector for each repeated root; the new columns are exactly the signed incidence vectors of bipartite edges. The kernel is the integral cycle lattice. First/last allowed faces however enter the true differential, so no homology splitting follows. This proves the exact difference without floating point ranks.

For DRT order n=4t-1, each B_v is t-regular bipartite on m=2t-1 per shore: common directed triangle count on an arc is t. It is connected because any nonempty component has >=t vertices per shore, so two components cannot fit. Difference per root is mt-2m+1 = m(t-2)+1. For Paley7 it is 1, Paley11 6, Paley19 28. For regular carousel the cross board is a connected staircase with m(m+1)/2 edges, so difference per root is (m-1)(m-2)/2. For transitive boards it is zero. The first discrepancy can occur on just five vertices, e.g. a root with two outneighbors both dominating two inneighbors.

Verified by exact raw boundary rank for every labeled tournament on 3,4,5 vertices:
```json
[{"n":3,"tot":8,"nonzero":0},{"n":4,"tot":64,"nonzero":0},{"n":5,"tot":1024,"nonzero":120}]
```
Replay for the graph sector:
```js
function repeat(R){let n=R.length,E=0,c=0,V=0,by=[];for(let r=0;r<n;r++){let O=Array.from({length:n},(_,i)=>i).filter(i=>R[r]>>i&1),I=Array.from({length:n},(_,i)=>i).filter(i=>R[i]>>r&1),P=Array.from({length:n},(_,i)=>i),A=new Set(),e=0;function find(x){while(P[x]!==x){P[x]=P[P[x]];x=P[x]}return x}for(let u of O)for(let v of I)if(R[u]>>v&1){e++;A.add(u);A.add(v);P[find(u)]=find(v)}let k=new Set([...A].map(find)).size;by.push(e-A.size+k);E+=e;V+=A.size;c+=k}return {E,V,c,rank:E-V+c,by}}
```
This corrects the archived geometric growth law and explains why a distinct-path calculation cannot certify actual regular path homology at higher degrees.
