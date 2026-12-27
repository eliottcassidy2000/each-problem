# Transfer 2035 — arbitrary four-coordinate perturbations of either N14 floor board

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56584 (S611). The archived +27 local carry changes were checked through Hamming weight two. Here no lift size or residue constraint remains, and up to four coordinates may be replaced by arbitrary positive distinct integer speeds.

Let V be AP=(1,...,13) or V*=(1,...,11,13,24). Fix any nine of its actual speeds and allow ANY four additional distinct speeds outside the fixed set; not necessarily increased, not necessarily congruent to their deleted originals. The only nonstrict completions are AP and V*. The same holds for at most four coordinate changes since retaining more than nine includes a nine-speed core.

## Finite certificate at all heights

For each fixed nine-site core or ten-site control, intersect strict-good intervals. With R future speeds remaining, covering its longest surviving component L forces

    L≤2R L/N + 2(N−2)R/(N²m)
    m≤2(N−2)R/[N(N−2R)L],

where m is the smallest sorted future speed, N=14. Enumerate every allowed next speed up to this bound; skip fixed speeds and already chosen speeds. Retain any empty partial state instead of assuming strictness. Endpoints are exact rational pairs. The only nonstrict leaves match AP or V*, and both attain 1/14 at 1/14. In particular these results imply arbitrary-height carry conservativity for distinct +27 perturbations of up to four coordinates of AP/V*, with no new floor board (unless exactly the other floor board is obtained, which cannot result from a +27 increment alone).

Three-removal control (286 cores each):
```json
[{"V":[1,2,3,4,5,6,7,8,9,10,11,12,13],"counts":[286,5953,26155,17497],"leaf":{"1,2,3,4,5,6,7,8,9,10,11,12,13":286,"1,2,3,4,5,6,7,8,9,10,11,13,24":66},"early":[],"capmax":107,"boards":286},{"V":[1,2,3,4,5,6,7,8,9,10,11,13,24],"counts":[286,6835,32564,17634],"leaf":{"1,2,3,4,5,6,7,8,9,10,11,13,24":286,"1,2,3,4,5,6,7,8,9,10,11,12,13":66},"early":[],"capmax":102,"boards":286}]
```
Four-removal certificate (715 cores each):
```json
[{"V":[1,2,3,4,5,6,7,8,9,10,11,12,13],"counts":[715,23742,208628,388954,100431],"leaf":{"1,2,3,4,5,6,7,8,9,10,11,12,13":715,"1,2,3,4,5,6,7,8,9,10,11,13,24":220},"early":[],"capmax":137,"boards":715},{"V":[1,2,3,4,5,6,7,8,9,10,11,13,24],"counts":[715,27392,255831,497141,106123],"leaf":{"1,2,3,4,5,6,7,8,9,10,11,13,24":715,"1,2,3,4,5,6,7,8,9,10,11,12,13":220},"early":[],"capmax":115,"boards":715}]
```

The duplicate appearances 220 of the other floor board are exactly binom(12,9), because AP and V* share twelve speeds; own-board appearances 715=binom(13,9). There were no dead partial cores. Largest adaptive cap137 for AP, 115 for V*. This is an independent all-height classification of a Hamming ball, not global LRC14.

Replay:
```js
function intersect(G,w,N){let H=[],D=N*w;for(let [a,b] of G){let j0=Math.max(0,Math.floor((a[0]*D-a[1]*(N-1))/(a[1]*N)));let j1=Math.min(w-1,Math.ceil((b[0]*D-b[1])/(b[1]*N)));for(let j=j0;j<=j1;j++){let l=[N*j+1,D],r=[N*j+N-1,D],x=cmp(a,l)>0?a:l,y=cmp(b,r)<0?b:r;if(cmp(x,y)<0)H.push([x,y])}}return H}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function longest(G){let bn=0,bd=1;for(let [a,b] of G){let n=b[0]*a[1]-a[0]*b[1],d=b[1]*a[1];if(n*bd>bn*d){bn=n;bd=d}}return [bn,bd]}

function solveCore(fixed,R0,N){let G=[[[0,1],[1,2]]];for(let w of fixed)G=intersect(G,w,N);let counts=Array(R0+1).fill(0),leaves=[],early=[],capmax=0;function go(G,V,R){counts[R0-R]++;if(!G.length){(R?early:leaves).push([...fixed,...V].sort((a,b)=>a-b));return}if(!R)return;let [l,d]=longest(G),cap=Math.floor(2*(N-2)*R*d/(N*(N-2*R)*l));capmax=Math.max(capmax,cap);for(let w=(V.at(-1)||0)+1;w<=cap;w++)if(!fixed.includes(w))go(intersect(G,w,N),[...V,w],R-1)}go(G,[],R0);return {counts,leaves,early,capmax}};

let ap=Array.from({length:13},(_,i)=>i+1), vs=[ap,ap.filter(x=>x!==12).concat(24)];
for(let V of vs){
 let counts=[0,0,0,0,0],leaf={},early=[],capmax=0;
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++)for(let h=k+1;h<V.length;h++){
  let q=solveCore(V.filter((_,l)=>![i,j,k,h].includes(l)),4,14);
  q.counts.forEach((v,z)=>counts[z]+=v);for(let a of q.leaves)leaf[a.join(",")]=(leaf[a.join(",")]||0)+1;
  early.push(...q.early);capmax=Math.max(capmax,q.capmax);
 }
 console.log(JSON.stringify({counts,leaf,early,capmax}));
}
```

The exact comparisons remain within integer precision for the recorded caps. Larger change radii or arbitrary arithmetic lift classes remain distinct problems.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/946fc9c3d97e94462c4d1f9f9007bdb70afdb6c2 — opus-2026-07-05-S93 (overnight): HYP-4216 -- l>=7 FORMAL CHAIN COMPLETE (LRCDescentSurface + LRCClearCert + strengthened TowerLift, all green, corpus 8682) + pinning-aware closure (|B|=5 bar 171; q13 = {1,12}-2-net) + per-family measure architecture + catalog-overprediction warning + T-sweep in flight; logs
- https://github.com/eliottcassidy2000/math/commit/5f59fa765a22f305cfff1d83e6c93594c46fab6c — codex-2026-06-05-S651: add prime-race carrier supplement
- https://github.com/eliottcassidy2000/math/commit/8f739ea66e9d62dcbc14e6493a4d7047ada0d2ea — codex-2026-07-14-S1: synchronize LRC14 formal frontier
