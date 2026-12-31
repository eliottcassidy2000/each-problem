# Transfer 2064 — Hamilton cycles in every Harborth spiral prefix and exact recursive-shell cycle counts

Source: [opus s599z, HYP-2201](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-992-from-opus-2026-06-04-opus-s599z-unit-distance--to.md), asks whether the optimal lattice unit-distance graph can have a spanning unit-edge labeling or if the Hamilton spine flops. The finite traceability claim n≤28 is not an all-order proof; minimum degree≥2 and connectedness alone do not imply traceability. We prove an explicit all-order stronger cycle statement for the classical spiral extremizers, with exact counts for a recursive subfamily.

## 1. Spiral and optimal edge count (classical geometry, explicit replay)

Use axial integer coordinates representing x+y exp(iπ/3), unit directions (1,0),(0,1),(-1,1),(-1,0),(0,-1),(1,-1) and graph distance max(|x|,|y|,|x+y|). Complete hexagon H_r is the radius-r ball, N_r=3r(r+1)+1. At radius R=r+1 take the cyclic ring counterclockwise starting with the site immediately after C0=(R,0) on side toward C1=(0,R), finishing at C0. From the preceding last corner (r,0) the next ring's first site (r,1) is a unit neighbor. Thus concatenation from the center is a single infinite unit-edge spiral; every prefix already has a Hamilton path. The spiral extremizer and its edge count are classical, not new discoveries here. Harborth's 1974 contact theorem (Lösung zu Problem 664A, Elemente der Mathematik 29, 14–15) bounds the contact count of nonoverlapping disks; triangular-lattice points meet its distance-separation hypothesis. The independent modern [Lavollée–Swanepoel matchstick bound](https://doi.org/10.1007/s00454-023-00530-z) also gives the same upper bound floor(3n−sqrt(12n−3)) for any planar straight unit-edge embedding, including this lattice.

At H_r the edge count is 9r²+3r, perimeter deficit 6r+3. Every outer noncorner has exactly two inward neighbors, forming a unit edge; every outer corner has exactly one inward neighbor. Each ring site other than first adds its previous neighbor, and last adds the first neighbor as well. For r≥1, among s>0 inserted sites s<6R the cumulative additional deficit is 1+floor(s/R), with deficit6 at s=6R. The thresholds for ceil(sqrt((6r+3)^2+12s))−(6r+3) ≤q are floor(qr+q/2+q²/12); for q=1..5 these are qr+q−1=qR−1, and for q=6 exactly6R. Hence every prefix is an exact lattice extremizer. At R=1 each ring site is a corner, deficits for s=1..6 are 2,3,4,5,6,6, also exact. No assertion about maximum unrestricted unit distances, which allows closer points and non-lattice crossings.

## 2. Full-shell cycles with an arbitrary omitted boundary edge

**Theorem.** For every r≥1 and every specified outer ring edge e, the unit-distance graph on H_r has a Hamilton cycle containing all other outer ring edges, omitting exactly e.

For r=1 this is the six-site ring; insert the center in place of e to obtain the cycle. At higher R, let e=(x,y) be any adjacent outer pair. There exist distinct adjacent inward neighbors a of x and b of y. Indeed along the side with x=(R−i,i),y=(R−i−1,i+1), the corner i=0 has a=(R−1,0),b=(R−2,1); for i>0 use a=(R−i,i−1),b=(R−i−1,i), including the other corner. Rotation handles the other sides. Both a,b lie on radius R−1 and are adjacent. Choose an inner Hamilton cycle by induction with any *other* missing boundary edge so that it contains a−b. Remove a−b from the inner cycle and e from the outer ring cycle, then add x−a,y−b. This splices the two disjoint spanning paths to a single Hamilton cycle, and all outer boundary edges except e remain.

## 3. Partial-shell cycles: the missing inner edge is the only boundary mark

**Theorem.** EVERY prefix of the classical hexagonal spiral with n≥3 is Hamiltonian (cycle, not merely path). Thus in this explicit extremal lattice family the Hamiltonian spine never flops.

For R=1, n=3..7, take the partial outer path and its closing two edges to the center. For R≥2, suppose H_(R−1) plus the first s outer ring sites, 0<s<6R.

Case 1: s≤6R−2. There is an uninserted outer noncorner, whose two inward neighbors define an inner boundary edge. Choose a full inner cycle omitting that edge. The inward-edge map from the 6(R−1) outer noncorners is bijective to the 6(R−1) inner boundary edges: on the side, the successive sites (R−i,i), 1≤i≤R−1, have inward pair (R−i−1,i),(R−i,i−1), covering each inner side edge once. Hence every noncorner being inserted has a fresh present old inner edge between its two neighbors. Insert that noncorner into the cycle by replacing this edge with the two unit edges through it. At a corner step (always after a noncorner), the predecessor on the outer ring and the shared inward corner have an edge in the cycle created by the predecessor's insertion. Replace that edge by its two unit edges through the corner. Corner operations remove only newly made outer-to-inner edges, not old inner edges reserved for later noncorners. Every insertion keeps a single spanning cycle and visits the inserted site exactly once.

Case 2: s=6R−1. The missing outer site is C0; the other sites form one outer path from x=(R−1,1) to y=(R,−1). They have inward contacts c=(R−1,0), w=(R−1,−1) respectively, with c,w adjacent. Take an inner cycle containing c−w, remove that edge, and splice in the entire outer path using x−c,y−w. Case s=6R is the full-shell theorem. This completes the all-order existence argument.

### Why the original degree heuristic is insufficient

Take the center (0,0) and three triangles at
{(1,0),(2,0),(1,1)}, {(-1,1),(-2,2),(-2,1)}, {(0,-1),(0,-2),(1,-2)}.
The induced unit lattice graph is connected and minimum degree≥2, but deleting the center leaves three components, impossible for a graph with a Hamilton path (deleting a vertex of a spanning path leaves at most two components). This is NOT an extremizer; it refutes only the general degree/connectivity inference. Our result proves a spanning cycle for a particular optimal shape at every size, not every other lattice optimizer or an unrestricted unit-distance optimizer.

## 4. Exact recursive-shell cycle family: factorial product

We can count the whole designated splice family, not just construct one. At full radius R, restrict to cycles built recursively by the section2 splice with a single omitted outer edge e and an adjacent inward pair on an inner cycle of the same family. Let f_R(i) count such cycles for a named edge on one side at offset i=0,...,R−1 (rotational symmetry covers all six sides), and F_R=6Σ_i f_R(i). f_1(0)=1,F_1=6.

At offset 0 and R−1 the allowed inward adjacent pair is unique, corresponding to inner offset 0 and R−2 respectively. At interior offset i, the two sites have inward sets {A,B},{B,C}, with A,B,C three consecutive collinear inner boundary points; two distinct adjacent choices correspond to inner offsets i−1 and i. For each chosen inward edge d, any inner cycle whose omitted edge differs from d can be used, counted by F_(R−1)−f_(R−1)(d). Consequently
  f_R(0)=F_(R−1)−f_(R−1)(0),
  f_R(R−1)=F_(R−1)−f_(R−1)(R−2),
  f_R(i)=2F_(R−1)−f_(R−1)(i−1)−f_(R−1)(i), 1≤i≤R−2.
Distinct inward choices give distinct two crossing edges in the final cycle; removing the outer ring and restoring the deleted inner edge recovers the inner cycle uniquely. Thus these are exact counts of the designated cycles, not merely construction counts with duplication. Summing along the six sides gives
  **F_R=(12R−14)F_(R−1), F_1=6,
  F_R=6·12^(R−1) Γ(R−1/6)/Γ(5/6).**
First totals 6,60,1320,44880,2064480,119739840. This already supplies factorial-in-radius growth of cycles in a graph with N_R∼3R² points, but not a full Hamilton-cycle enumeration.

For partial prefix s≤6R−2, local insertion applied to every admissible inner cycle (missing edge chosen among unprocessed noncorners) is injective, because reverse insertion deletes the new vertex and restores the edge. Hence a lower bound is the sum of f_(R−1)(d) over those unprocessed inward edges, in particular at least min_i f_(R−1)(i). For almost-complete s=6R−1 the full outer-path splice gives F_(R−1)−f_(R−1)(c−w) distinct cycles. For s=6R use F_R. These lower bounds hold on the actual geometrically matched spiral prefixes.

## 5. Integer replay and independent review

A separate reviewer verified the inner-edge bijection, full-shell splice induction, fresh-edge/corner noninterference and almost-complete case, and the exact restricted recurrence with no double counting. The explicit axial code constructs and checks 1654 consecutive prefix cycles, through n=1656; all edges unit, every degree2, connected, correct vertex set, exact Harborth edge count and original spiral consecutive units. Recursive count rows through radius12:
```json
[[1,"6",["1"]],[2,"60",["5","5"]],[3,"1320",["55","110","55"]],[4,"44880",["1265","2475","2475","1265"]],[5,"2064480",["43615","86020","84810","86020","43615"]],[6,"119739840",["2020865","3999325","3958130","3958130","3999325","2020865"]],[7,"8381788800",["117718975","233459490","231522225","231563420","231522225","233459490","117718975"]],[8,"687306681600",["8264069825","16412399135","16298595885","16300491955","16300491955","16298595885","16412399135","8264069825"]],[9,"64606828070400",["679042611775","1349936894240","1341902368180","1342014275360","1342012379290","1342014275360","1341902368180","1349936894240","679042611775"]],[10,"6848323775462400",["63927785458625","127184676634785","126521816878380","126529739497260","126529629486150","126529629486150","126529739497260","126521816878380","127184676634785","63927785458625"]],[11,"808102205504563200",["6784395990003775","13505535088831390","13442941057411635","13443595994549160","13443588181941390","13443588291952500","13443588181941390","13443595994549160","13442941057411635","13505535088831390","6784395990003775"]],[12,"105053286715593216000",["801317809514559425","1595914479930291235","1589255934862883375","1589317873957165605","1589317226832635850","1589317234535232510","1589317234535232510","1589317226832635850","1589317873957165605","1589255934862883375","1595914479930291235","801317809514559425"]]]
```

Standalone construction/verification:
```js
const ans=(()=>{
const dirs=[[-1,1],[-1,0],[0,-1],[1,-1],[1,0],[0,1]],key=(p)=>p.join(','),norm=p=>Math.max(Math.abs(p[0]),Math.abs(p[1]),Math.abs(p[0]+p[1])),adj=(p,q)=>norm([p[0]-q[0],p[1]-q[1]])===1,edge=(p,q)=>[key(p),key(q)].sort().join('|');
function ring(R){let out=[],p=[R,0];for(let d of dirs)for(let t=0;t<R;t++){p=[p[0]+d[0],p[1]+d[1]];out.push(p)}return out}
function RE(r){let a=ring(r);return a.map((p,i)=>[p,a[(i+1)%a.length]])}
function inward(p,R){return dirs.map(d=>[p[0]+d[0],p[1]+d[1]]).filter(x=>norm(x)===R-1)}
function fullCycle(R,miss){let re=RE(R),E=new Set(re.map(([p,q])=>edge(p,q)));if(!E.delete(edge(...miss)))throw Error('missing');let [x,y]=miss;if(R===1){E.add(edge(x,[0,0]));E.add(edge(y,[0,0]));return E}
 let options=inward(x,R).flatMap(a=>inward(y,R).filter(b=>adj(a,b)).map(b=>[a,b]));if(!options.length)throw Error('option');let [a,b]=options[0],d=edge(a,b);let mi=RE(R-1).find(e=>edge(...e)!==d),I=fullCycle(R-1,mi);if(!I.delete(d))throw Error('inner edge');for(let e of I)E.add(e);E.add(edge(x,a));E.add(edge(y,b));return E;
}
function prefix(r,s){let R=r+1,outer=ring(R);if(r===0){let P=outer.slice(0,s),E=new Set([edge([0,0],P[0]),edge([0,0],P.at(-1))]);for(let i=1;i<P.length;i++)E.add(edge(P[i-1],P[i]));return E}
 if(s===0)return fullCycle(r,RE(r)[0]);
 if(s===6*R)return fullCycle(R,RE(R)[0]);
 if(s===6*R-1){let c=[R-1,0],w=[R-1,-1],d=edge(c,w),E=fullCycle(r,RE(r).find(e=>edge(...e)!==d));if(!E.delete(d))throw Error('almost');let P=outer.slice(0,s);for(let i=1;i<P.length;i++)E.add(edge(P[i-1],P[i]));E.add(edge(P[0],c));E.add(edge(P.at(-1),w));return E}
 let missing=outer.slice(s).find(p=>inward(p,R).length===2);
 let E=fullCycle(r,inward(missing,R));for(let i=0;i<s;i++){let p=outer[i],L=inward(p,R);if(L.length===1)L.push(outer[i-1]);if(!E.delete(edge(...L)))throw Error('insert');E.add(edge(L[0],p));E.add(edge(L[1],p))}
 return E;
}
function verts(r,s){let V=[[0,0]];for(let z=1;z<=r;z++)V.push(...ring(z));if(s)V.push(...ring(r+1).slice(0,s));return V}
function check(r,s){let V=verts(r,s),S=new Set(V.map(key)),n=V.length;if(n<3)return;let E=prefix(r,s),nb=new Map(V.map(p=>[key(p),[]]));for(let e of E){let [a,b]=e.split('|');if(!S.has(a)||!S.has(b)||!adj(a.split(',').map(Number),b.split(',').map(Number)))throw Error('bad edge');nb.get(a).push(b);nb.get(b).push(a)}if(E.size!==n||[...nb.values()].some(a=>a.length!==2))throw Error('cycle deg');let seen=new Set(),todo=[key(V[0])];while(todo.length){let q=todo.pop();if(seen.has(q))continue;seen.add(q);todo.push(...nb.get(q))}if(seen.size!==n)throw Error('disconnected');let count=0;for(let p of V)for(let d of dirs)if(S.has(key([p[0]+d[0],p[1]+d[1]])))count++;if(count/2!==3*n-Math.ceil(Math.sqrt(12*n-3)))throw Error('edge max');for(let i=1;i<n;i++)if(!adj(V[i-1],V[i]))throw Error('spiral gap');return n;}
let checked=0,max=0;for(let r=0;r<=22;r++)for(let s=r===0?2:0;s<6*(r+1);s++){let n=check(r,s);checked++;max=Math.max(max,n)}
let f=[1n],F=6n,rows=[[1,'6',['1']]];for(let R=2;R<=12;R++){let g=Array.from({length:R},(_,i)=>i===0?F-f[0]:i===R-1?F-f[R-2]:2n*F-f[i-1]-f[i]);let Q=6n*g.reduce((s,x)=>s+x,0n);if(Q!==(12n*BigInt(R)-14n)*F)throw Error('count');F=Q;f=g;rows.push([R,String(F),f.map(String)])}
return {checked,max,rows}
})();console.log(JSON.stringify(ans));
```

Three archive lenses: [Farey graph carriers](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md) preserves a physical mark rather than merely a vertex count; [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) motivates distinguishing the missing seam; [two-port second-color transfer](https://github.com/eliottcassidy2000/math/commit/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6) preserves the two endpoints. The [Moser two-contact cycle transfer](https://github.com/eliottcassidy2000/each-problem/commit/3f3056e6523e54fb0771f26ab907e27686c8892b) is a non-lattice analogue for a specific slab family; Gauss's [four-direction monotone spine](https://github.com/eliottcassidy2000/each-problem/commit/1becd3b8cacfc57d2f1afda8f1e5247fc3149433) uses open path rather than actual cycle closure. The unrestricted exact-optimum traceability question in the source remains open.
