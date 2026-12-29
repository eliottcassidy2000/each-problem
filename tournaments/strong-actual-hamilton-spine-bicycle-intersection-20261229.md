# The strong-tournament Hamilton-spine intersection is exactly the bicycle module

**Scope:** Completes the actual-spine question after [the unrestricted two-path theorem](https://github.com/eliottcassidy2000/each-problem/commit/3c97f2a386020c14c4b56d4dca34f968680e9f10) and distinguishes it from the forced-arc coordinate intersection in [S158](https://github.com/eliottcassidy2000/math/commit/213e516d695339df9472878980ab5f8ff9f5717f). These are all-order finite graph statements, not a solution of Chan–Pak.

Use the same orientation, incidence B, circulation space Z=ker B, cut space C=im B^T and V_P={z∈Z:z agrees with some cut off P}. In this note every P is an actual directed Hamilton path of the fixed tournament, regarded as an undirected set of physical edges for the embedding.

**Theorem 1.** For every strong tournament on n>=5 vertices and every coefficient ring R,

    intersection over all directed Hamilton paths V_P = Z∩C ≅ Ann_R(n)^(n−2).

In fact it suffices to take the n directed paths obtained by deleting one edge at a time from any one directed Hamilton cycle.

Proof: a strong tournament has a directed Hamilton cycle (Camion). For completeness, take a longest directed cycle D. An outside vertex having both an incoming and outgoing contact with D can be inserted between two consecutive vertices, contradicting maximality. Otherwise each outside vertex is either above all of D or below all of D. If any outside vertices remain, strong connectivity requires both types and an arc from the below-type to the above-type; a path crossing the corresponding partition supplies such an arc. Insert those two vertices consecutively into D, again contradicting maximality.

Let D be the resulting spanning cycle and P_i=D minus its i-th edge. The intersection of their chord sets is K_n−D, a connected graph for n>=5: at n5 it is a cycle, and for n>=6 it has minimum degree n−3>=n/2. For z in all V_Pi, any two cut potentials reproducing z off their respective paths agree on K_n−D; hence they differ only by a constant, so yield the same cut. Every edge is a chord of at least one P_i (if on D, choose the path omitting it). Thus that single cut reproduces z on every edge. Conversely a bicycle satisfies all path constraints. The module formula is the previous normalized-potential computation for the Laplacian nI−J.

This also supplies a short proof that no arc of a strong tournament is mandatory for its Hamilton paths, without insertion-based path surgery. For weak tournaments the usual consecutive-singleton crossing condition has a separate obstruction and is not asserted to characterize this embedded intersection.

## Theorem 2: exact rotation-bank size and the parity transition

Take r distinct edge deletions from a fixed D, with 1<=r<=n. Let F be the set of common path edges, namely D minus the r deleted edges. It is a forest of r path components, with singleton components allowed. The common complement of all the original paths includes K_n−D, so the same proof gives the exact module

    intersection of the r V_Pi = Z∩(C + R^F),

where R^F is the physical coordinate space supported on F. The cut and the F-supported part in this expression are uniquely determined by z: a cut supported on F has to vanish on the connected K_n−D, hence vanishes everywhere.

For a field of characteristic p, treating characteristic zero as p not dividing n, the dimension is
- n−r if p does not divide n;
- n−2 if p divides n and at least one component of F has size nonzero modulo p;
- n−1 if p divides n and all component sizes are zero modulo p.

Indeed normalize the cut potential a at a_0=0. A tree correction supported in F exists precisely when the divergence of the cut sums to zero on each component of F. Its coefficient is unique by leaf elimination. With L=nI−J these conditions are n*sum_{i∈component}a_i − |component|*sum_all a_i=0. If p∤n, the centered potential gives an isomorphism from normalized potentials to zero-sum divergences; the r component conditions impose r−1 independent constraints. If p|n, every condition is just |component| times the total potential sum, giving exactly one independent linear constraint if any size is nonzero, and none otherwise.

Consequently over F2 at **odd n>=5** all n rotations of one Hamilton cycle are necessary within that bank to reach the bicycle. At **even n>=6**, two rotations already suffice and are necessary: omit two consecutive edges (one singleton component and one of size n−1, both odd). One rotation gives n−1, too large. Over F2 two nonadjacent deletions also suffice exactly when their cyclic separation is odd. This is a sharp marked observation tariff rather than a claim of minimality among arbitrary directed Hamilton spines.

## Addendum: weak tournaments and arbitrary path banks at n>=8

For n>=8 the complement of the union of ANY two undirected Hamilton paths is connected. Otherwise some cut has all its edges in the union. Take its smaller shore of size s. For s=1 or 2, each vertex can have at most four incident union edges, but has n-s>=6 neighbors across the cut. For 3<=s<=n/2, the cut has at least 3(n−3)>2(n−1), more than all edges in the union. Both contradict a disconnected complement.

Therefore for every nonempty family of Hamilton paths at n>=8, even in a weak tournament, their embedded intersection is Z∩(C+R^F), where F is the physical edge set in EVERY path of that family. Potentials from any two paths agree up to constants by the connected common complement, and conversely a cut plus a flow supported on F agrees with each cut off its corresponding path. F is a subforest of every path; the same component-size formula in Theorem 2 applies with r=n−|F| for every field.

For the full path family of a weak tournament, the only edges in F are crossings between consecutive singleton SCCs. Proof: all paths traverse the ordered SCCs as blocks. Inside a nontrivial SCC, rotating one Hamilton cycle omits any designated arc and realizes every start and end. Across an SCC cut, if either component has more than one vertex choose a different end or start, avoiding the proposed arc; a crossing between two singleton SCCs is forced. Thus at characteristic not dividing n the embedded dimension is exactly the number of consecutive-singleton crossings. At characteristic dividing n any nontransitive tournament has an isolated vertex in F (take any vertex of a nontrivial SCC), so the dimension is n−2 regardless of how many such crossings there are. The transitive tournament has one path and dimension n−1. In particular the full binary intersection at odd order is a distinct read of the mandatory backbone, while at even order it is precisely the bicycle dimension for EVERY nontransitive tournament even if there are mandatory arcs. This distinction cannot be inferred from the size of the coordinate intersection alone.

## Independent finite replay

For each labeled tournament at n5 and n6, enumerate every directed Hamilton path, retain strong boards by the existence of a closing arc, and collect circulations supported on each path's chord complement. Test the linear constraints on the standard rooted triangle basis. Results: all **544** labeled strong tournaments at n5 have intersection dimension 0; all **22,320** labeled strong tournaments at n6 have dimension 4. Neither order has any strong board with a mandatory edge. In particular the following n5 phenomenon shows why the proof must use the whole shared complement rather than try to avoid every triangle separately: 520 of the 544 strong boards have a triangle whose three edges meet every Hamilton path, e.g. the one-return core with mask 8. Yet the full intersection still vanishes.

```js
for(let n of [5,6]){
 const e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);
 const m=e.length,ix=Array.from({length:n},()=>Array(n).fill(0));e.forEach(([i,j],k)=>ix[i][j]=ix[j][i]=k);
 const cycles=[];for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)cycles.push((1<<ix[0][i])|(1<<ix[0][j])|(1<<ix[i][j]));
 const dim=cycles.length,parity=v=>{let p=0;while(v){v&=v-1;p^=1;}return p;},vec=x=>cycles.reduce((v,c,i)=>v|(parity(c&x)<<i),0);
 const perms=a=>a.length<2?[a]:a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(b=>[v,...b]));
 const paths=perms([...Array(n).keys()]).map(p=>{let pm=0,up=0;for(let i=1;i<n;i++){let b=p[i-1],c=p[i],mask=1<<ix[b][c];pm|=mask;if(b<c)up|=mask;}return {p,pm,up};});
 const cycspace=[];for(let v=1;v<1<<dim;v++){let x=0;for(let i=0;i<dim;i++)if(v>>i&1)x^=cycles[i];cycspace.push(x);}
 const bank=new Map();for(let {pm} of paths)if(!bank.has(pm))bank.set(pm,cycspace.filter(x=>!(x&pm)).map(vec));
 let hist={},nstrong=0,mandatory=0;
 for(let t=0;t<1<<m;t++){
  let good=paths.filter(p=>(t&p.pm)===p.up);
  if(!good.some(({p})=>{let i=p[n-1],j=p[0];return +(t>>ix[i][j]&1)===+(i<j);}))continue;
  nstrong++;if(good.reduce((a,p)=>a&p.pm,(1<<m)-1))mandatory++;
  let row=Array(dim).fill(0),rank=0;
  for(let p of good)for(let x of bank.get(p.pm))while(x){let i=31-Math.clz32(x);if(row[i])x^=row[i];else{row[i]=x;rank++;break;}}
  let rem=dim-rank;hist[rem]=(hist[rem]||0)+1;
 }
 console.log(n,nstrong,hist,mandatory);
}
```

Three archival lenses: [S158 forced-arc backbone](https://github.com/eliottcassidy2000/math/commit/213e516d695339df9472878980ab5f8ff9f5717f), [S20 cut/cycle parity split](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5), and [S20ae shadow without coordinates](https://github.com/eliottcassidy2000/math/commit/85b92d377e47a21f082c4ab2da93035c4a1f285e). The [peer's rooted safe row selection](https://github.com/eliottcassidy2000/each-problem/commit/94fb35fdf8a35a71ad86cdba844759a5f9c7e9fe) and [even binary blindness](https://github.com/eliottcassidy2000/each-problem/commit/a16e3b93faa13b2a34b928c743b619060129a6a1) are separate marked integral and binary observers; neither follows automatically from a common cycle. Next: compute exact embedded intersections for weak tournaments and the minimal arbitrary actual-spine bank at odd strong order.
