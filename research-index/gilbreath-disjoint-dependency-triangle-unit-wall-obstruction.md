# Gilbreath staircase cover: the nonoverlap rule already fails at the unit-slope wall

Use the user's diagram convention: top-row position x=0 is the gap 5−3, with the leading 3−2 column on its left. Row t is obtained by t iterates of adjacent absolute differences from the gap row. Orange means height at least 4. A dependency triangle with apex (a,h) contains exactly the cells (x,t) with a≤x and x+t≤a+h. Its base is the closed *integer interval* [a,a+h]; shared lattice base sites denote the same entire grid square, not physical boundary-only contact.

## The component closure law

For each required cell (x,t), attach its dependency interval [x,x+t]. It can be covered by a dependency triangle precisely when the latter's base contains this interval. Two triangles overlap in a grid cell iff their base intervals intersect. Thus under a no-overlap rule, two intersecting required intervals have to belong to the very same triangle, and this propagates through each connected component of the interval intersection graph. The least possible covering base for a component is its span [a,b]. Distinct component spans are disjoint as sets of base sites, because their integer unions have no gaps.

Consequently for a permitted domain of cells, a disjoint dependency cover exists iff every component has finite span and its least triangle lies wholly inside the permitted domain. This exact criterion applies also to an infinite marked board using finite triangles. It is both necessary and sufficient at the cell level; a separately prescribed continuous no-contact curve can be imposed as an additional per-component least-triangle admissibility test, since enlarging a triangle cannot remove a contact. For x>t, the least triangle is admissible iff a>b−a, so a chain spanning to 2a refutes the cover. The minimum-area cover when it exists is precisely the least triangles because coalescing disjoint spans strictly increases area and cannot help boundary admissibility.

## Actual prime counterexample, not an admissible proxy

On the first gap rows, (21,7) and (24,8) are orange; their intervals [21,28],[24,32] meet. Even allowing contact at the triple slope x≥3t, any common covering triangle fails it: its apex has x≤21,t≥11. A strict continuous boundary is at least as restrictive.

Even the unit slope x>t fails. With primes through 1031, the following 14 actual orange cells are individually strictly inside that wall, but their dependency intervals form one chain from 85 to 170:

    (85,4),(88,5),(93,2),(95,2),(96,13),(109,6),(113,6),
    (118,11),(129,6),(135,11),(144,10),(154,7),(160,8),(168,2).

Any common triangle has apex coordinate a≤85 and depth at least 85, reaching or crossing the forbidden boundary. The exact sweep below confirms right endpoint 170 is the earliest failing complete prefix for this indexing convention, even if all depths available at each prefix are included. The depth-12 restriction gives another 14-link chain with the same endpoints, replacing (96,13) by (97,12). This is an obstruction to the stronger disjoint-cover proposal, not a counterexample to Gilbreath's conjecture. The overlap-permitted diagram is not contradicted.

```js
function calc(N,cap=Infinity){
let p=[];for(let x=2;p.length<N;x++)if(p.every(y=>y*y>x||x%y))p.push(x);
let row=p.slice(2).map((v,i)=>v-p[i+1]),I=[];
for(let t=0;row.length&&t<=cap;t++){for(let x=t+1;x<row.length;x++)if(row[x]>=4)I.push([x,x+t,t,row[x]]);row=row.slice(1).map((v,i)=>Math.abs(v-row[i]));}
function find(R){let C=[],q;for(const v of I)if(v[1]<=R){C.push(v)}C.sort((u,v)=>u[0]-v[0]||v[1]-u[1]);let aa,last;for(let i=0;i<C.length;i++){let v=C[i];if(aa===undefined||v[0]>last){aa=v[0];last=v[1];q=i;}else last=Math.max(last,v[1]);if(last>=2*aa){let chain=[],reach=aa;while(reach<2*aa){let w=C.slice(q,i+1).filter(s=>s[0]<=reach&&s[1]>reach).sort((a,b)=>b[1]-a[1])[0];if(!w)throw Error('reach');chain.push(w);reach=w[1];}return {aa,last,chain};}}return null}
let L=-1,R=N-3;if(!find(R))return null;while(R-L>1){let M=(R+L)>>1;if(find(M))R=M;else L=M;}return {R,prime:p[R+2],...find(R)};
}
const z=calc(174);
if(!z||z.R!==170||z.prime!==1031||z.aa!==85||z.chain.length!==14)throw Error("unit wall");
```

Archive and peer comparisons:
- [S145's area-capped fence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S145.md) treats the cost under a stipulated separator. Here interval closure precedes cost and may already rule out any cover.
- [S176 shared gates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S176.md) distinguishes a low-dimensional cut from preserving the whole continuation. A common base site is an actual common predecessor input, not just a side collision.
- [S238 positive-word restriction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S238.md) separates a formal inverse from a legal construction. Here a covering piece cannot be split or shrunk past the base of a marked cell.
- [Peer's Cartesian cover compiler](https://github.com/eliottcassidy2000/each-problem/commit/6bb99626bb1cae0591559dd52dbd10d18c62c2ae) assigns disjoint demands to their first separating node; by contrast, overlapping required bases in an uncolored dependency cover force a merger even if their orange apices are distinct.
- [Prime-gap admissibility atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-gap-admissibility/archive-notes.md): this is a certified prefix of actual consecutive primes, not a wheel-sieved possibility. Next positive relaxation: assign separate dependency channels or allow shared base inputs while counting original orange cells once.
