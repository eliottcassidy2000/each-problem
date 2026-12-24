# Two return arcs: complete matching-versus-shared-endpoint classification

Independent unit-pivot audit following the [single-return integral certificate](https://github.com/eliottcassidy2000/each-problem/commit/3f1ce5c262070aac0af6543471e6928193135892) and Gauss's parallel Slack check. Start with R→R, R the cyclic regular order-five tournament. Reverse 0→5 and one other cross arc i→j. Up to independent rotations this covers all placements of two returns. For every tested parent and every card the required matrices reduce entirely with ±1 pivots.

* **Disjoint endpoints:** all sixteen placements give integral H3=Z on parent and cards, and all maps are isomorphisms.
* **Shared endpoint, two adjacent distinct endpoints in the cyclic order of the other shore:** four placements. Parent H3=Z, eight integral deletion isomorphisms, and two deletion cards have H3=0. For the return pair j=5,6 or 5,9 into 0, the zero cards delete 1 or 4. For returns from 5 into 0,1 or 0,4, delete 6 or 9.
* **Shared endpoint, the two distinct endpoints are at distance two in their shore's cyclic order:** the remaining four placements. Parent H3=0 (all inclusion maps have zero image).

Thus it is disjointness of the endpoint sets, not merely having two reverse arcs, that exactly characterizes success in this two-copy family. Even a shared-endpoint case with H3=Z cannot satisfy all deletion tests.

The disjoint example with 5→0 and 6→1 is also **two-vertex-strong**, hence loses no reachability on deletion of any single arc. Indeed each R after deleting any one of its vertices remains strongly connected (the cycle 1→2→3→4→1 remains after deletion of 0, then rotate). Each card retains a return arc and forward arcs. In fact if deleting one arc could break strong connectivity, there would be a cut with one arc in one direction; deleting its head or tail on a side having another vertex would then break strong connectivity on a vertex card. Thus the disjoint construction removes the single-edge bottleneck in the full graph, not only on the coarse two-shore quotient.

## Replay

Each rank is certified over Z and every field using unit pivots; the rank-to-map and saturation arguments are in the linked note. Output columns are second flip, parent Betti number, card Betti vector, and image-rank vector.

```js
const R=(A,p=101)=>{const n=A.length,word=(w)=>w.reduce((a,b)=>a*n+b,0);function rd(d){let X=new Map,Y=new Map,F=new Map,fa=(M,z)=>{if(!M.has(z))M.set(z,M.size);return M.get(z)},cols=[];function go(w){if(w.length<d+1){for(let j=0;j<n;j++)if(!w.length||A[w.at(-1)]>>j&1)go([...w,j]);return}let C=[];for(let i=0;i<w.length;i++){let v=w.filter((_,j)=>i!==j);if(v.some((x,j)=>j&&x===v[j-1]))continue;const a=v.some((x,j)=>j&&!(A[v[j-1]]>>x&1)),b=word(v);C.push([2*b+(a?0:1),i%2?-1:1]);}cols.push(C);}
go([]);function rank(flag,keep=null){let C=cols.map(c=>{let x=new Map;for(let [i,v] of c)if((!flag||i%2===0)&&(!keep||keep(i))){const z=(x.get(i)||0)+v;if(z)x.set(i,z);else x.delete(i);}return x;}).filter(x=>x.size);
 let r=0;while(C.length){let j=C.findIndex(x=>[...x.values()].some(v=>Math.abs(v)===1));if(j<0)return [r,C.length];let u=C[j];C[j]=C[C.length-1];C.pop();let i=[...u].find(([,v])=>Math.abs(v)===1)[0],a=u.get(i);u.delete(i);for(const x of C){const v=x.get(i);if(!v)continue;x.delete(i);for(const [k,w] of u){const z=(x.get(k)||0)-a*v*w;if(!Number.isSafeInteger(z))throw Error("overflow");if(z)x.set(k,z);else x.delete(k);}}C=C.filter(x=>x.size);r++;}return [r,0]}
return {cols:cols.length,full:rank(false),cut:v=>rank(false,i=>{if(i%2===0)return true;let q=(i-1)/2;for(let k=0;k<d;k++,q=Math.floor(q/n))if(q%n===v)return true;return false;})};}return [rd(3),rd(4)];};
const A=[966,1004,1016,1009,995,193,384,768,544,96];
const r=([n,residue])=>{if(residue)throw Error("nonunit remainder");return n;};
const betti=f=>f[0].cols-r(f[0].full)-r(f[1].full)+r(f[1].cut(-1));
for(let i=0;i<5;i++)for(let j=5;j<10;j++)if(i!==0||j!==5){
 const t=A.slice();t[i]^=1<<j;t[j]^=1<<i;const f=R(t),B=[],I=[];
 for(let v=0;v<t.length;v++){
   const ids=[...t.keys()].filter(k=>k!==v);
   const c=R(ids.map(i=>ids.reduce((a,j,k)=>a|((t[i]>>j&1)<<k),0)));
   B.push(betti(c));I.push(c[0].cols-r(c[0].full)-r(f[1].full)+r(f[1].cut(v)));
 }
 console.log(i,j,betti(f),B.join(""),I.join(""));
}
```

Roots S48 consecutive seesaw vs actual maps, S50 marked bipartite fibers, S51 flip-rank sensitivity. Gauss's disjoint-return family is independently confirmed here; the new distinction is the failure classification for every shared-endpoint alternative. No claim is made about arbitrary pairs of five-vertex factors or return sets of size three and above.
