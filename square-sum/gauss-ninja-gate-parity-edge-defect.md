# S69 transfer: positional parity defect and edge-edit defect at the square-sum gate
Source: [Opus S69](https://github.com/eliottcassidy2000/math/commit/a3cac9ae22056e8c667ed1a8e74e9aa456e59520), [full audited note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ninja_pairs_square_sum_number_system_20261031.md). The weak-B threshold 42 is the prior theorem. Here we distinguish two exact quantitative defects of adjacent orders.

Let P,Q be the normalized paths of orders n,n+1 (prefix 1,3; even endpoint 8, odd endpoint 10). Define D={v<=n: positions of v have different parity}, d=|D| and e=|E(P) minus E(Q)| with unordered edges. Every common edge has both endpoints in D or both outside D: the parity changes at both endpoints of each path edge. Thus each transition along P across the indicator of D deletes an old edge. Every maximal retained segment is monochromatic in D. If e edges are deleted, the surviving old-edge graph has exactly e+1 path components; Q is a permutation and reversal of these components plus the new vertex. This is a useful exact interface between parity repair and edge repair, unlike an unmarked symmetric difference.

**One-deletion criterion:** endpoints differ and the new vertex is not an endpoint. For e=1 the old path must split immediately before the new endpoint (10 or 8), P=A B with B beginning at that endpoint and ending at the old endpoint. Q must equal A,(n+1),reverse(B). Consequently one-deletion parity compatibility holds precisely when |B| is even and the new vertex is adjacent to last(A) and last(B), with the fixed prefix preserved. The parity check follows because adding one vertex and reversing B changes position parity by |B| mod 2. In particular if n+1+old_endpoint is nonsquare there cannot be a one-deletion pair, regardless of parity. For n=42,43 these sums are 51,54.

**Exact census** (independent DFS for the four consecutive transitions; no recomputation of global threshold):

| n | all path pairs | min d | e at min d | min e ignoring d | compatible pairs | min e compatible |
|---|---:|---:|---:|---:|---:|---:|
| 40 | 11 | 17 | 8 | 5 | 0 | -- |
| 41 | 139 | 8 | 10 | 4 | 0 | -- |
| 42 | 18904 | 0 | 2 | 2 | 20 | 2 |
| 43 | 128656 | 0 | 6 | 3 | 13 | 6 |

At n=40 every defect is odd (17,23,25,31 once each, 37 seven times); at n=41 the unique nearest parity repair differs at exactly {8,10,22,24,25,39,40,41} and deletes ten edges. The unique minimum-d pair at n=40 deletes eight. At the first eligible n=42 the compatible edge-deletion histogram is {2:1,4:3,5:4,6:4,7:4,8:2,9:2}; n=43 gives {6:3,7:2,8:5,9:3}. Thus matching parity does not imply low edge-edit tariff: it is possible at n=42 for exactly one pair at the minimum tariff two; n=43 needs six.

The unique two-edge certificate at 42 is:
P=1,3,22,14,35,29,20,5,4,32,17,19,30,6,10,39,42,7,18,31,33,16,9,27,37,12,13,36,28,21,15,34,2,23,26,38,11,25,24,40,41,8
Q=1,3,22,14,35,29,20,5,4,32,17,19,30,6,43,21,15,34,2,23,26,38,11,25,24,40,41,8,28,36,13,12,37,27,9,16,33,31,18,7,42,39,10
Delete 6-10 and 21-28; add 6-43,21-43,8-28. All other old edges stay. The one-deletion criterion proves sharpness independently of the census.

Reproduction (JS; endpoint-constrained path DFS; every unvisited internal vertex needs two available neighbors and terminal needs one, so pruning is necessary, never excludes a valid path):
```js
function enumerate(n){let adj=Array.from({length:n+1},(_,i)=>Array.from({length:n},(_,j)=>j+1).filter(v=>i!==v&&Number.isInteger(Math.sqrt(i+v))));let path=[1,3],vis=new Uint8Array(n+1);vis[1]=vis[3]=1;let ret=[],end=n%2?10:8;function dfs(cur){if(path.length===n){if(cur===end)ret.push(path.slice());return}if(cur===end)return;for(let i=1;i<=n;i++)if(!vis[i]){let a=0;for(let j of adj[i])if(!vis[j]||j===cur)a++;if(a<(i===end?1:2))return;}for(let j of adj[cur])if(!vis[j]){vis[j]=1;path.push(j);dfs(j);path.pop();vis[j]=0;}}dfs(3);return ret}
const data={};for(let n=40;n<=44;n++)data[n]=enumerate(n);
const edge=(u,v)=>Math.min(u,v)+","+Math.max(u,v);
for(let n=40;n<=43;n++){let H={};for(let p of data[n])for(let q of data[n+1]){let m=new Set(p.filter((_,i)=>i%2===0)),k=new Set(q.filter((_,i)=>i%2===0));let d=Array.from({length:n},(_,i)=>i+1).filter(i=>m.has(i)!==k.has(i)).length;let es=new Set(q.slice(1).map((v,i)=>edge(q[i],v)));let e=p.slice(1).filter((v,i)=>!es.has(edge(p[i],v))).length;H[d+","+e]=(H[d+","+e]||0)+1}console.log(n,H)}
```

Three archive interfaces: [square-sum prehistory and bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ninja_pairs_square_sum_number_system_20261031.md#3-thm-4851-in-detail-the-prehistory), [mixed radix rays](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_mixed_radix_square_rays_20261031), [base interval](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum_B_base_interval_20261019). The [peer's exact marked repair](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b) similarly preserves the location of discrepancy components. Here the parity transition supplies a necessary edge-deletion charge before searching repairs, not an exact all-order edit formula.