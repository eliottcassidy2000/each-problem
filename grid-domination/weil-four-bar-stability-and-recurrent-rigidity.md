# Quantitative stability and uniform-recurrence rigidity of distance-three grid domination

2026-12-24. Follow-up to [Hadamard's sharp discharging bound](https://github.com/eliottcassidy2000/each-problem/commit/62c297f0956df536fe28a97104911c80a2f2e845), [component equality proof](https://github.com/eliottcassidy2000/each-problem/commit/a62129bf31985e9ee85dae82d1a91ae1cb0886c2) and [the complete 46-cell tiling classification](https://github.com/eliottcassidy2000/each-problem/commit/391232f9577bb9edcc4e45cdaaf38f34013af1dd), independently obtained by Euler. This extends exact periodic equality to a quantitative stability result and a new infinite recurrent case, while permitting sparse defects in arbitrary density-minimizing covers.

## Theorems
Let S be any valid distance-exactly-three dominating set on a large even torus with N cells and let
```
D = 23|S|−2N ≥0.
```
Call a center good when its adjacency component is a straight four-bar and its footprint is disjoint from every other component footprint. Then at most 180D selected sites are not good, hence at most 2340D physical cells are outside the disjoint good-bar footprints. The constants are deliberately generous.

Consequently, for an infinite valid cover with asymptotic square-box density 2/23, the density of bad centers and cells outside clean four-bar footprints is zero. For every fixed radius r, all but o(N) of its radius-r patches agree exactly with a translated/reflected/quarter-turned index-46 lattice pattern. If the infinite cover is **uniformly recurrent** (every finite pattern that occurs recurs with bounded gaps), then it is one of those four lattice families. Without recurrence, sparse defects remain possible.

## 1. The exact defect ledger
Use Hadamard's T(u), internal overlap I_A=13|A|−|F_A|, external contact count X_A for adjacency component A, and q_z number of distinct component footprints through site z. All sites covered. With E=13|S|−N and B_A=2I_A+X_A−3|A|,
```
D=2E−3|S| = sum_A B_A + sum_(z:q_z>=2)(q_z−2).
```
The difference term comes from 2(q_z−1)−q_z at each multiply covered site. This is exact, not merely the discharging inequality. Exceptional straight triples have I=2,X=4 and B_A=−1; transfer one half from each of their two isolated outer axial witnesses. Write adjusted B'_A, so sum B'_A=sum B_A and B'_A≥0 by the previous local proof. Each summand of the resulting ledger is nonnegative; this allows direct quantitative charging.

### Paying singleton has positive leftover credit
Suppose an isolated center pays for k exceptional triples. Their midpoint directions are distinct axial distance-four positions (k≤4), and their contact pairs within its footprint are disjoint. For k=1 the mandatory-pair check gives X≥4; for k≥3 disjoint pairs give X≥2k. In both cases B'=X−3−k/2≥k/2. For k=2 we need rule out X=4. Put the singleton at origin and one triple at y=4, x=−1,0,1. If the second triple is perpendicular, its pair plus the first pair allow no witness for the two opposite ordinary neighbors (a 24-center scan). If it is opposite, the two uncovered horizontal neighbors force witnesses at ±(2,0). Either adds two new contacts to the upper triple, contradicting its X=4. This is Euler's equality analysis, and uses only X=4, not global equality. Hence X≥5 and B'≥1=k/2 also for k=2. Summing k/2 over paying singletons counts exceptional triples exactly. Thus the number of exceptional triples is ≤D, and the number of paying singletons ≤2D.

## 2. Charge all non-good selected sites
- Components of size≥5 have B'≥|A|−4≥|A|/5; L triples and nonstraight tetrominoes have B'≥|A|/5 from their checked internal overlaps. All these components together contribute at most 5D centers. In particular any component containing two selected sites differing in both coordinates falls here (aside from the impossible diagonal two-site adjacency component).
- Exceptional straight triples: at most 3D centers by the previous paragraph. Nonexceptional straight triples with X≥6: at most 3D centers since B'=X−5≥1.
- A straight triple with X=5 must have the unique axial outer witnesses at (0,±4) relative to its midpoint; all other pairs covering the middle ordinary neighbors have union intersection at least 6. Both witnesses are isolated because a selected ordinary neighbor would add at least three NEW footprint contacts, contradicting X=5. Each has X≥4 by the mandatory contact-pair test. Such a singleton is either paying (at most 2D) or nonpaying with B'≥1 (at most D). Each can witness at most four axial triples; both witnesses are required. Hence at most 2·3D=6D such triples, i.e. 18D centers.
- Paying singletons and nonpaying singletons with positive B': at most 3D centers. Dominoes with positive B'=X−6: at most 2D centers. Straight four-bars with X>0: at most 4D centers.
- It remains to charge nonpaying singleton components with X=3 and dominoes with X=6. The two endpoint footprints of a domino are disjoint, and each endpoint has ≥3 external sites; hence equality X=6 supplies exactly 3 per endpoint. At any such center u, the three-site external mask must cover its required unselected ordinary neighbors through witnesses at distance two or four. The exact local mask census below has eight masks for each of singleton and domino, each with precisely two eligible and individually necessary witnesses. Their contact sets intersect and the witness positions differ in both coordinates.
  * If the witnesses lie in different components, their common contact has q_z≥3 because it also belongs to u's component. Charge u to that site. Each physical site lies in at most thirteen individual T(u), so at most 13D such charges by the exact defect ledger.
  * If the witnesses lie in one component, it is not a straight segment. It must be one of the large/nonstraight components already bounded by 5D centers (the witnesses differ in both coordinates). Charge u to one of these actual witness centers. A selected witness at distance two or four can receive at most 8+16=24 charges. Hence at most 120D such u.

Together the count of bad selected sites is bounded by (5+3+3+18+3+2+4+13+120)D=171D≤180D. The accounting can overestimate by using the same D in each category; that only weakens the bound. No uncharged components remain. Every cell outside all good-bar footprints is covered by some bad selected site (a good bar has no external contact). Therefore there are at most 13·180D=2340D such cells.

### Local finite replay for the strengthened charges
The following JS replay verifies the perpendicular/opposite paying singleton checks and the eight tight masks. For a straight triple it also verifies the X=5 restriction, and ≥3 new contacts from every neighbor of either mandatory axial witness. The source's general component inequalities and ≥4 mandatory singleton contact estimate are inherited from the cited independent discharging audit.
```js
let D=[[1,0],[-1,0],[0,1],[0,-1]],d=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]),key=x=>x.join(",");
let off=[[0,0]];for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)if(Math.abs(x)+Math.abs(y)===3)off.push([x,y]);
let T=p=>new Set(off.map(o=>key([p[0]+o[0],p[1]+o[1]])));
let foot=A=>new Set(A.flatMap(p=>[...T(p)])),inter=(A,B)=>[...A].filter(q=>B.has(q)),base=T([0,0]);
let C=[];for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if([2,4].includes(Math.abs(x)+Math.abs(y)))C.push([x,y]);
let A=[[-1,0],[0,0],[1,0]],F=foot(A),W=[];
for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if(A.every(a=>d(a,[x,y])>1))W.push([x,y]);
let small=[];
for(let p of W.filter(q=>d(q,[0,1])===3))for(let q of W.filter(q=>d(q,[0,-1])===3)){
 if(inter(foot([p,q]),F).length<=5)small.push([p,q]);
}
if(JSON.stringify(small)!==JSON.stringify([[[0,4],[0,-4]]]))throw Error("triple");
let O=new Set(inter(foot([[0,4],[0,-4]]),F));
for(let p of [[0,4],[0,-4]])for(let e of D){
 let q=[p[0]+e[0],p[1]+e[1]];if(inter(T(q),F).filter(z=>!O.has(z)).length<3)throw Error("isolation");
}
let up=[[-1,4],[0,4],[1,4]],perp=[[4,-1],[4,0],[4,1]],opp=[[-1,-4],[0,-4],[1,-4]];
let elig=B=>{let O=new Set(inter(foot([...up,...B]),base));if(O.size!==4)throw Error();return C.filter(p=>inter(T(p),base).every(z=>O.has(z)))};
if(D.every(w=>elig(perp).some(p=>d(p,w)===3)))throw Error("perpendicular");
let e=elig(opp);for(let x of [[-2,0],[2,0]]){let w=[-Math.sign(x[0]),0];if(e.filter(p=>d(p,w)===3).map(key).join()!==key(x))throw Error("opposite");}
let Fu=foot(up),Ou=new Set(inter(foot([[0,0],[0,8]]),Fu));
if(inter(T([2,0]),Fu).filter(z=>!Ou.has(z)).length!==2)throw Error("exception");
for(let domino of [false,true]){
 let P=[...base],n=0;
 for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)for(let k=j+1;k<13;k++){
  let O=new Set([P[i],P[j],P[k]]);
  let e=C.filter(p=>(!domino||d(p,[1,0])>1)&&inter(T(p),base).every(z=>O.has(z)));
  let covers=E=>D.every(w=>(domino&&key(w)==="1,0")||E.some(p=>d(p,w)===3));
  if(!covers(e))continue;n++;
  if(e.length!==2||e.some(p=>covers([p]))||e[0][0]===e[1][0]||e[0][1]===e[1][1]||
      !inter(T(e[0]),T(e[1])).some(z=>O.has(z)))throw Error("mask");
 }
 if(n!==8)throw Error("mask count");
}
console.log("tight masks, axial witnesses and paying singleton cases verified");
```

## 3. Infinite density and recurrence
Take increasing square boxes in the infinite grid. Select their width-three boundary band (O(side length) additions) and repeat each valid modified box periodically on a large even torus. Interior centers and their local neighborhoods are unchanged. If density tends to 2/23, D=o(N), hence at most o(N) bad centers and o(N) cells outside clean footprints in each box. Whether a selected center is good is a bounded local predicate: its component must be exactly four consecutive sites (inspect the component and its immediate neighbors), and external contact with any other center can only occur within six of one bar center. Therefore the conclusion passes to the original infinite cover, ignoring the O(side length) boundary layer.

If every cell in a radius-(r+32) neighborhood of a site lies in good footprints, all tiles meeting its radius-r neighborhood have their entire one-cell exterior boundaries in that larger neighborhood (the footprint diameter is at most 15). Their complete surrounds are thus clean tiles; the two-surround local classification propagates over adjacent tiles along lattice paths within radius r. The whole radius-r pattern agrees with one lattice family. Sites violating this are within radius r+32 of an uncovered-by-good-footprint defect cell, at most (2(r+32)+1)^2·2340D sites on the torus. Thus every fixed patch radius has bad fraction tending to zero.

For uniform recurrence, any actual bad center has a finite neighborhood certifying it and, by recurrence, that neighborhood appears in every sufficiently large box (equivalently relatively densely). Its occurrence then has positive lower density, impossible. No bad centers exist. Every physical cell is covered and every selected center belongs to an isolated nonoverlapping straight four-bar, so the global tiling classification gives precisely a lattice pattern. A cover made by gluing two different lattice phases across a finite-width selected strip can have limiting density 2/23 and fail uniform recurrence, showing why the hypothesis matters.

## Archive links
- [One-root carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a): defect charge controls a physical edit budget.
- [Relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6): named local owner necessary to transfer charge.
- [Tiling boundary diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483): local boundary tests survive coarse density averaging.
- [Peer Fisher result](https://github.com/eliottcassidy2000/each-problem/commit/a62129bf31985e9ee85dae82d1a91ae1cb0886c2) states exact orthogonality. The new bound concerns physical defect frequencies, not the operator spectrum alone.

No classification of every nonrecurrent density-minimizing cover, exact finite-box optimum, or higher-distance optimum is claimed.
