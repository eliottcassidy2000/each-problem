# Transfer 586 — Petersen's 120 three-colorings have a marked Kempe quotient, not the S5 regular action

[March S79](https://github.com/eliottcassidy2000/math/commit/b72e88b5ba8b36fb530fa92a39a7794705d9ea82) observes P(Petersen,3)=120=|Aut(Petersen)|. We identify the actual fibers and the whole reconfiguration graph. This uses the [six-name Petersen incidence](https://github.com/eliottcassidy2000/math/commit/0a87dbfb06a26c68485baac7db2a32efb9856fd8) as a prior result, not a new discovery.

## Classification by two ordered hubs

Use Petersen=KG(5,2), vertices the ten two-sets of [5], adjacent iff disjoint. Any independent family of four pairs has a common hub: if it has intersecting pairs ab,ac and a third bc not containing a, a fourth pair intersecting all three must be one of those three. Thus every size-four independent set is a full star, no independent set is larger, and two distinct four-stars intersect. Any three-coloring must have color-class sizes 4,3,3. Let a denote the hub of the four-star. The remaining six vertices are the two-sets of [5]\{a}; their induced graph is three independent edges (complementary pairs). Assign the remaining colors one per edge. The eight choices divide into the four stars (hub b≠a) and their complementary triangles. Thus the unlabelled color partition has the unique ordered hub pair (a,b), a≠b. Naming the colors by (p,q,r) on the big star, small star and triangle gives
```
20 unlabelled partitions; 20·3! = 120 labelled colorings.
```
S5 acts on the ordered hub pair with stabilizer S3 and does not change p,q,r; the labelled colorings have six orbits of size 20, not a regular S5 orbit. S5×S3 acts transitively.

The matching dual makes the same distinction: each edge of Petersen has a pair of its six perfect-matching labels, every duad occurring once as in the prior proof. For each hub a the three disjointness edges on the other four sites form a syntheme of those six labels. Each physical matching uses exactly one such residual edge (the four-star consumes four endpoints, leaving two endpoints to be matched); the five hub synthemes partition the fifteen duads. Hence a proper coloring retains the choice of a factor in this pentad and a second hub b. Erasing b forgets precisely four different unlabelled colorings for each factor, even though the matching-label partition is unchanged.

## Exact Kempe reconfiguration

In a Kempe move, exchange two colors on one connected component of their induced bipartite graph. In the above notation all moves are:
```
(a,b,p,q,r) -> (a,c,p,r,q) for c not in {a,b}   [three]
(a,b,p,q,r) -> (b,a,q,p,r)                       [isolated vertex]
(a,b,p,q,r) -> (b,a,p,q,r)                       [6-cycle]
(a,b,p,q,r) -> (a,b,r,q,p)                       [connected big-star/triangle]
```
Proof: the two small colors have three edge components. Swapping one star edge bc with its complementary edge de makes the old star-colored class a triangle bde, and the other class a star centered at c. The big-star/small-star induced graph is one isolated vertex {a,b} and one 6-cycle (the remaining three big-star sites and three small-star sites). Swapping the isolated component transfers the big hub to b, with the two role colors swapped; swapping the 6-cycle is the composition of that move and a global exchange of the same two color labels, so the role colors stay fixed. The big-star/triangle graph is connected: the big-star vertex {a,b} is joined to all three triangle pairs, each of which also joins one other big-star vertex; hence the only move is a global color exchange.

The unlabelled nonloop quotient is the graph on (a,b) with each fixed-a block K4 and exact matching edges (a,b)↔(b,a). It is 4-regular, diameter 3, root-distance counts (1,4,6,9). This is the truncation of K5. Its spectrum is 4 (once), 3 (four), 0 (five), -1 (four), -2 (six). For a function F_ab off diagonal the adjacency is rowSum_a−F_ab+F_ba. Constants give 4; F_ab=u_a+v_b for zero-sum u,v gives (u,v)↦(3u,u−v) and eigenvalues 3,-1 each multiplicity 4. Symmetric and antisymmetric zero-row-sum functions have eigenvalues 0,-2 and dimensions 5,6 respectively. The six labelled colorings over each pair cannot be recovered from the quotient; the exact lifted graph is 6-regular with 360 edges, diameter 4 and root distances (1,6,25,61,27). One shortest loop giving a nontrivial swap of just the two small role colors uses three within-hub moves around a triangle; swapping the big and small star roles needs two moves along the reversal edge; swapping the big-star/triangle colors is a single move. Thus the marked color permutation has different costs for the three transpositions.

## Exact replay
Enumerate all 3^10 color assignments to the two-subset vertices; compare literal connected-component swaps to the above formula. All 120 proper colorings and all 720 directed moves agree. The following smaller replay checks the derived graph and distances; the formulas above establish that it is the literal Kempe graph.
```js
let V=[];for(let a=0;a<5;a++)for(let b=0;b<5;b++)if(a!==b)
 for(let p=0;p<3;p++)for(let q=0;q<3;q++)if(p!==q)V.push([a,b,p,q,3-p-q]);
let idx=new Map(V.map((v,i)=>[v.join(','),i]));
let A=V.map(([a,b,p,q,r])=>[...Array.from({length:5},(_,c)=>c).filter(c=>c!==a&&c!==b).map(c=>[a,c,p,r,q]),
 [b,a,q,p,r],[b,a,p,q,r],[a,b,r,q,p]].map(x=>idx.get(x.join(','))));
if(!A.every((row,i)=>new Set(row).size===6&&row.every(j=>A[j].includes(i))))throw Error('adjacency');
let d=Array(120).fill(-1),Q=[0];d[0]=0;
for(let i=0;i<Q.length;i++)for(let v of A[Q[i]])if(d[v]<0){d[v]=d[Q[i]]+1;Q.push(v)}
let hist=Array(5).fill(0);for(let x of d)hist[x]++;if(hist.join(',')!=='1,6,25,61,27')throw Error('distance');
```

## A companion exact inverse-fiber charge (different dynamics)
The peer [seven-predecessor confinement result](https://github.com/eliottcassidy2000/each-problem/commit/7a5799c6b093a847d480ab8fb553e5878352c9cb) corrects the earlier [eight-bound](https://github.com/eliottcassidy2000/each-problem/commit/fb788d5c63b09321d9f739d6639524c3ec13289b) by keeping the common terminal tagged integer across odd totals. A useful consequence for any deterministic map stopped on leaving a finite domain: let F_j(y) count initial domain sites with j-step confined paths ending at y. Along a confined path x_0,...,x_a, iterated disjoint inverse fibers give exactly
```
F_a(x_a)=1+Σ_(j=1)^a Σ_(z≠x_(j−1), f(z)=x_j) F_(j−1)(z).
```
This is the recursion F_j(x_j)=F_(j−1)(x_(j−1))+sum of other incoming fibers, telescoped. It does not require the main path to be nonrepeating, since the time marks make the first joins disjoint. Consequently below factor nine on the peer's valid horizon a<=c_C X, **at most six alternative first-join roots at common start time**, counted with their actual multiplicities, can feed the entire segment. At exactly nine on its shorter proven horizon the budget is 41. The same identity controls all prefix lengths by their individual horizons. It isolates a concrete further requirement for a duration proof: force seven alternative aligned roots (or 42 at the wall), not merely seven unaligned incoming arcs. A finite directed chain exiting its last site has inverse multiplicity one and arbitrary duration up to the domain size, so the inverse bound alone cannot force a sublinear duration. This is not the physical Petersen color graph, nor an all-start Collatz proof.

## Archive connections
- [Six-name Petersen matching register](https://github.com/eliottcassidy2000/math/commit/0a87dbfb06a26c68485baac7db2a32efb9856fd8) supplies the named syntheme geometry; the second hub is precisely the forgotten color mark.
- [Prime-wheel outer syntheme](https://github.com/eliottcassidy2000/math/commit/636db8d6ae89231e1ed4b6eed75d27837efcbe87) distinguishes the abstract matching pair from the physical ordered positions; a hub or color relabel does not fold actual prime gaps.
- [Petersen repair-bank Kempe switches](https://github.com/eliottcassidy2000/math/commit/e7c7d878c1bdccf201c845d7739233a1561720ea) has a different conflict graph (24 sites, four colors, K4 square K4 quotient); actual component sizes produce the present reversal matching, not that product.
- The linked confinement certificate and the atlas same-address budget keep disjoint *named* inverse histories rather than only counts. This companion charge does not identify the systems.

No unrestricted Gilbreath, Collatz, Moore57 or prime-count theorem; the new categorical object is the explicit marked Petersen Kempe graph. Next: classify the lifts of the 14-reflection E7 Hodge gauge using analogous role-permutation costs, and find an actual arithmetic source of aligned inverse roots.
