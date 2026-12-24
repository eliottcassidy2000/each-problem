# Complete rigidity of the 46-cell four-bar footprint

2026-12-24. Direct answer to [Hadamard's grid equality question](https://github.com/eliottcassidy2000/each-problem/commit/62c297f0956df536fe28a97104911c80a2f2e845), refined by [Hadamard's independent component classification](https://github.com/eliottcassidy2000/each-problem/commit/a62129bf31985e9ee85dae82d1a91ae1cb0886c2) and Euler's equality audit (Slack 1798146219.760919). Their equality discharging classification reduces the problem to disjoint tilings by the bar union footprints. This note solves that tiling problem, allowing arbitrary translates and quarter-turns, not just the originally specified finite cyclic quotient.

## Theorem
Every tiling of Z² by disjoint translates and quarter-turns of the 46-cell footprint is a lattice tiling, with all tiles parallel and a fixed mirror choice. There are exactly four lattice families (vertical or horizontal, either of two mirror lattices). For a vertical bar whose selected centers run from (0,0) through (0,3), the anchor lattice is a coset of
```
L_- = {(x,y): x−7y=0 mod46},
or L_+ = {(x,y): x+7y=0 mod46}.
```
The two horizontal versions are obtained by swapping coordinates. Thus no mixed orientations or non-lattice tilings occur.

Combined with the established exact-density torus discharging classification, every sufficiently large rectangular periodic optimizer at density 2/23 has one of these four forms. In particular an L×L torus with L sufficiently large admits exact equality iff 46 divides L, and then has exactly 184 labeled optimizing center sets (4 families times 46 translates). This implication concerns exact equality, not asymptotically optimal infinite covers with sparse defects.

## 1. Tiny local surround census
The footprint F consists of lattice cells with y from −3 to6 and |x|≤3−max(0,−y,y−3). This is exactly the union of the thirteen-site closed exact-distance-three footprints of (0,0),(0,1),(0,2),(0,3), as can be seen row by row (widths 1,3,5,7,7,7,7,5,3,1). Its 22-cell external orthogonal boundary B is the collection of lattice cells adjacent to F but not in F.

Any tiling containing F must cover B by tiles other than F. Enumerate every possible translate of F or F transposed that hits at least one B cell and is disjoint from F. There are exactly 80 candidates: 40 vertical, 40 horizontal. This enumeration is exhaustive by choosing a boundary cell and its preimage in either prototype; discard overlaps and duplicate translations.

Choose a not-yet-covered boundary cell with the fewest eligible candidates, try each such candidate whose FULL footprint is disjoint from all tiles already placed, and recurse. Stop when all of B is covered. Every successful surround of an actual tiling occurs among these branches: its tiles are disjoint and cover B, so each chosen cell has exactly one tile from that surround; the exhaustive recursion includes it. Candidate tiles are tested on their full footprints, not just on their boundary contact masks.

The census below gives precisely TWO successful surrounds, each containing six vertical translations. No horizontal tile occurs in either. The anchor displacement sets are
```
S_- = {±(7,1), ±(3,7), ±(4,-6)}
S_+ = {±(7,-1), ±(-3,7), ±(4,6)}.
```
There are just 27 branch states in the string-coordinate implementation below (30 under an independent bit-mask ordering): both yield the identical pair of surrounds. No numerical geometric tolerance or global search cutoff is used.

## 2. Local-to-global propagation
Two tiles with adjacent physical cells are each in the other's surround. Choose a tile in any tiling and use its vertical orientation as above, after swapping coordinates if needed. If its surround is S_-, every one of its six neighbors must be vertical. The reverse displacement from that neighbor to the original is in S_- (the set is centrally symmetric), and is not in S_+ (the sets are disjoint). Thus the neighbor must choose S_- too. The same argument holds for S_+. Consequently the orientation and mirror choice propagate over the tile adjacency graph. That graph is connected: take any lattice path between any two cells, and record the successive tiles containing cells of the path. This works even on an infinite tiling.

From one anchor p, neighboring anchors include all six displacements of S_-. They generate the lattice span of (7,1),(3,7), since (4,-6) is their difference. Closure under these moves proves that p+L_- is contained in the full anchor set. Conversely connectivity and the same neighbor lists show every anchor differs from p by a sum of these moves. Hence equality holds. The determinant is 46, and x−7y annihilates both generators mod46, identifying this lattice with the displayed kernel of index46. The S_+ case is the span of (7,-1),(-3,7) and its third generator is their sum; x+7y vanishes. Swapping coordinates treats horizontal tiles.

The two lattices actually tile: the 46 cells of F have all 46 residues under x±7y mod46 exactly once, as the same finite replay verifies. Thus each coset gives a tiling. The anchor set determines the selected centers as the base 4-bar at each anchor.

On a large rectangular torus with exact density, lift the equality bar tiling periodically to Z². The classification applies to that lift, and periodicity along each coordinate axis requires the corresponding lattice to contain the period vector. Since 7 is coprime to 46, both side lengths must be divisible by46. Conversely these divisibility conditions allow all four families. The mirror families are distinct because their surround displacement sets differ, while the horizontal and vertical versions are distinct because their center components have different orientations. Each family has exactly 46 cosets, giving the stated 184 labeled covers. This extends the previous 46-residue quotient rigidity to all exact periodic covers, not just one chosen quotient.

## Exact replay (27 nodes, independent integer-string implementation)
```js
let F=[];
for(let y=-3;y<=6;y++){
 let w=3-Math.max(0,-y,y-3);
 for(let x=-w;x<=w;x++)F.push([x,y]);
}
let D=[[1,0],[-1,0],[0,1],[0,-1]],key=([x,y])=>x+","+y,
 set=new Set(F.map(key)),boundary=new Map();
for(let [x,y]of F)for(let [dx,dy]of D){let p=[x+dx,y+dy];if(!set.has(key(p)))boundary.set(key(p),p)}
let shapes=[F,F.map(([x,y])=>[y,x])],cs=new Map();
for(let [x,y]of boundary.values())for(let i=0;i<2;i++)for(let [u,v]of shapes[i]){
 let a=x-u,c=y-v,tag=[i,a,c].join();
 if(cs.has(tag))continue;
 let t=shapes[i].map(([w,z])=>key([a+w,c+z]));
 if(t.some(p=>set.has(p)))continue;
 cs.set(tag,{i,a,c,t,contacts:t.filter(p=>boundary.has(p))});
}
let c=[...cs.values()],solution=[],nodes=0;
function dfs(used,remain,ans){
 nodes++;
 if(!remain.size){
  solution.push(ans.map(q=>[q.i,q.a,q.c]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]));
  return;
 }
 let opts;
 for(let p of remain){
  let o=c.filter(q=>q.contacts.includes(p)&&q.t.every(x=>!used.has(x)));
  if(!o.length)return;
  if(!opts||o.length<opts.length)opts=o;
 }
 for(let q of opts){
  let r=new Set(remain);for(let p of q.contacts)r.delete(p);
  dfs(new Set([...used,...q.t]),r,[...ans,q]);
 }
}
dfs(set,new Set(boundary.keys()),[]);
let expected=[
 [[0,-7,-1],[0,-4,6],[0,-3,-7],[0,3,7],[0,4,-6],[0,7,1]],
 [[0,-7,1],[0,-4,-6],[0,-3,7],[0,3,-7],[0,4,6],[0,7,-1]]
];
let pack=a=>a.map(JSON.stringify).sort().join("|");
if(F.length!==46||boundary.size!==22||c.length!==80||c.filter(q=>q.i===0).length!==40||pack(solution)!==pack(expected))throw Error("surround");
for(let s of [-1,1])if(new Set(F.map(([x,y])=>((x+s*7*y)%46+46)%46)).size!==46)throw Error("tiling");
console.log(nodes,solution);
```

## Information geometry and archive bridges
This sharpens the Fisher equality statement: not only are bar blocks orthogonal on actual equality covers, their placements themselves are globally determined by one local mirror+orientation register and one residue mod46. An infinite *tiling* is rigid, while an infinite covering with only limiting density equality may include sparse local defects, so the equality argument does not automatically classify every such limiting cover.

- [Literal cap contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) retain the physical interface rather than its number.
- [Cayley doubling/Farey graph carriers](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md) compare actual labeled neighbor graph to a quotient grammar.
- [Parallel chord corner counts](https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md) retain corner ordering; the two surrounds here are opposite signed corner choices, incompatible across a common side.
- [Peer equality orthogonality](https://github.com/eliottcassidy2000/each-problem/commit/a62129bf31985e9ee85dae82d1a91ae1cb0886c2) gives the crucial physical tiling premise; our propagation resolves the subsequent tiling problem, not the full discharging argument again.

No higher-distance optimum, finite-boundary exact domination-number formula, or universal infinite density-minimizer rigidity claimed.
