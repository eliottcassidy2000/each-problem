# S85: axis-aligned self-converse coverage separates from the fold at seven

Source [mac-mini July 1 S85](https://github.com/eliottcassidy2000/math/blob/dea5e1b6abc48d7c8eb9d94b96a52b78462d4cee/00-navigation/SESSION-LOG.md), and its [original exhaustive program](https://github.com/eliottcassidy2000/math/blob/dea5e1b6abc48d7c8eb9d94b96a52b78462d4cee/04-computation/sc_cover_dimension_tjoin_obstruction_macmini_20260701.py).

The archive defines kappa_SC(n) as the least dimension of an axis-aligned Boolean cube of labeled tournaments meeting every self-converse isomorphism class. It conjectures floor((n−1)²/4), citing the complement-mirror fold as an upper bound. That fold is an affine equality cube, NOT an axis-aligned cube. This distinction is decisive: **kappa_SC(7)=11, not 9**.

## Proof of the finite certificate

Every self-converse class cover includes the transitive class. Thus the fixed arcs of any proposed cover are acyclic (otherwise the transitive class could not be represented). Relabel by a topological ordering: all fixed arcs now point forward. Let f be the binary mask of free arcs in lexicographic edge order. A tournament class is represented iff some relabeling has backward-edge mask r satisfying r & f = r. Notice the monotonicity: excluding every 10-free mask excludes all smaller ones.

There are 88 self-converse classes at seven vertices. To generate them, use all 512 reflection-fixed Hamilton charts (nine free mirror bits). Every self-converse tournament admits a reflection-fixed Hamilton chart: Rédei's odd Hamilton-path count and the involution P → h(reverse P) imply a fixed path. The automorphism group of any tournament has odd order, so converse involutions are conjugate by automorphisms; hence canonicalizing these 512 charts under the 48 permutations commuting with reflection gives exactly the 88 classes. This was also used in [S84's odd-order twin theorem](https://github.com/eliottcassidy2000/each-problem/commit/b01719966f5399e9afcf2d7ff4d0834e998bda88).

For a much smaller **lower certificate**, no full census is needed. These five self-converse named tournament masks already obstruct any dimension-10 axis cube:

    83128, 140596, 17976, 55304, 14128

Generate the 5,040 vertex relabelings of each; take all supersets of the first board's backward masks of size 10 and intersect with the other four upward closures. Exact survivor counts:

    13159 → 862 → 55 → 9 → 0.

Each of the five masks is literally fixed by reflection+converse. For the upper certificate, the dimension-11 free mask 612014 meets all 88 classes: the fixed arcs (forward) are

    0→1, 0→5, 1→2, 1→4, 2→3, 2→5, 3→4, 3→6, 4→5, 5→6.

The replay verifies a relabeling for every class. This proves equality. No claim about generic affine cubes or n>7 follows.

## Self-contained replay (JavaScript / Node)

```js
const n=7,e=[],ix=Array.from({length:n},()=>Array(n).fill(-1));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=e.length;e.push([i,j])}
const perms=[];
function pg(a,l){if(!l.length){perms.push(a);return}for(let x of l)pg([...a,x],l.filter(y=>y!==x))}
pg([],Array.from({length:n},(_,i)=>i));
const central=perms.filter(p=>p.every((x,i)=>p[n-1-i]===n-1-x));
const map=p=>e.map(([i,j])=>{let u=p[i],v=p[j];return [ix[Math.min(u,v)][Math.max(u,v)],u>v]});
const all=perms.map(map), c=central.map(map);
const relabel=(b,t)=>{let x=0;for(let j=0;j<t.length;j++)if(((b>>t[j][0])&1)^t[j][1])x|=1<<j;return x};
const pc=x=>{let k=0;while(x){x&=x-1;k++}return k};
const full=(1<<21)-1, blockers=[83128,140596,17976,55304,14128];
const rev=map(Array.from({length:n},(_,i)=>n-1-i));
for(let b of blockers)if((relabel(b,rev)^full)!==b)throw Error("not SC");
const rows=b=>[...new Set(all.map(t=>relabel(b,t)))];
let cs=new Set;
function supersets(r,left,need){if(!need){cs.add(r);return}while(left){let b=left&-left;left^=b;supersets(r|b,left,need-1)}}
for(let r of rows(blockers[0]))if(pc(r)<=10)supersets(r,full^r,10-pc(r));
let counts=[cs.size];
for(let b of blockers.slice(1)){let rr=rows(b).filter(r=>pc(r)<=10);cs=new Set([...cs].filter(f=>rr.some(r=>(f&r)===r)));counts.push(cs.size)}
if(counts.join(",")!=="13159,862,55,9,0")throw Error("lower");
let seen=new Set,orbits=[];
for(let k=0;k<e.length;k++){if(seen.has(k))continue;let [i,j]=e[k],l=ix[n-1-j][n-1-i];seen.add(k);seen.add(l);if(j>i+1)orbits.push([...new Set([k,l])])}
let keys=new Set;
for(let a=0;a<2**orbits.length;a++){let b=0;for(let k=0;k<orbits.length;k++)if(a>>k&1)for(let j of orbits[k])b|=1<<j;let key=Infinity;for(let t of c)key=Math.min(key,relabel(b,t));keys.add(key)}
if(keys.size!==88||pc(612014)!==11)throw Error("census");
for(let b of keys)if(!rows(b).some(r=>(r&612014)===r))throw Error("upper");
console.log({counts,classes:keys.size,free:612014});
```

## Consequence

The blue all-odd-degree T-join is a parity fact internal to the symmetric affine fold. It does not establish a cover theorem for axis-aligned cubes. The first order after the archive's n<=6 verification already separates those notions. The exact five-board obstruction suggests treating coverage as embedding one universal directed acyclic partially specified graph (the named fixed arcs) rather than counting the parity of chart vertices. The correction is analogous to the [rankwise ideal-envelope distinction](https://github.com/eliottcassidy2000/each-problem/commit/27c63fba5c662a916bfc29101aaccc0516b346b9): one optimal aggregate budget is not a simultaneous feasible realization.
