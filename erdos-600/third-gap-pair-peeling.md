# A support-only certificate for when a third #600 gap is forced

The [three-companion result](https://github.com/eliottcassidy2000/math/commit/7a8801f5d21eedfd3b40684454ae0d4d1f5becbe) bounds the degree in the compatibility graph. Here is a different test, for an edge of that graph to extend to a triangle.

Use the 81-point affine-polar graph with Q(a,b,c,d)=ab+c²+d² over F₃, and the same compatibility and commutator equations as in the [two-gap proof](https://github.com/eliottcassidy2000/math/commit/6f8fbad06e5fa205d0ea89fe041c6762876c4507). Write C(e) for the set of base gaps incompatible with e, including e itself. If two compatible eligible gaps e,f have no simultaneous third gap, every nonzero defect entry belongs to C(e)∪C(f). Peel this union by repeatedly removing the sole surviving variable in any commutator equation. If either of the two anchors is removed, there must be an eligible gap compatible with both. This is independent of regularity and applies to permutation quotients too. Consequently on a three-block quotient each certified pair gives at least 6N/243 insertions, even if no local return block has a full three-cell matching.

For either norm type of e, **192 of the 2,140** compatible choices for f pass the test. For the other 1,948 choices, both anchors survive terminal peeling; survival does not imply a legal defect realizing the support. Positive base degree alone did not imply this simultaneous insertion result.

## Reproduction

Use the base generation, pair enumeration, and `compat` directly from the two-gap proof. Construct the following lists first, replacing that proof's single-anchor peeling loop.
```js
const H=V.map(()=>new Int16Array(81).fill(-1));
pairs.forEach(([x,y],i)=>H[x][y]=H[y][x]=i);
const rows=[], inv=pairs.map(()=>[]);
for(let x=0;x<81;x++)for(let y=x+1;y<81;y++){
  const row=[];
  for(let n=0;n<81;n++){
    if(G[x][n]&&H[n][y]>=0)row.push(H[n][y]);
    if(G[y][n]&&H[x][n]>=0)row.push(H[x][n]);
  }
  if(row.length){const i=rows.length;rows.push(row);for(const k of row)inv[k].push(i);}
}
const con=pairs.map(p=>Uint8Array.from(pairs,q=>!compat(p,q)));
function scan(t){
 let num=0,wins=0;
 for(let j=0;j<pairs.length;j++) if(!con[t][j]){
  num++;
  const live=Uint8Array.from(con[t],(x,k)=>x|con[j][k]);
  const deg=Uint8Array.from(rows,row=>row.reduce((s,k)=>s+live[k],0)), q=[];
  for(let i=0;i<deg.length;i++)if(deg[i]===1)q.push(i);
  for(let l=0;l<q.length;l++){
   const i=q[l];if(deg[i]!==1)continue;
   const k=rows[i].find(k=>live[k]);
   if(k===t||k===j){wins++;break;}
   live[k]=0;for(const h of inv[k])if(--deg[h]===1)q.push(h);
  }
 }
 return [num,wins];
}
for(const v of [1,2]){
 const t=pairs.findIndex(([x,y])=>x===0&&D(x,y)===v);
 if(String(scan(t))!=="2140,192")throw Error("pair peel");
}
```
The proof uses no numerical cancellation: each singleton coefficient is an invertible transport, possibly followed by reversal. The cycle test is a certificate for some pairs, not a statement about every escaping cover.