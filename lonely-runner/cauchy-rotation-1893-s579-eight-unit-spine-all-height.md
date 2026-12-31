# Transfer 1893 — S579 all-height eight-of-nine unit spine and exact seven sub-edge rows

Source [S579 apex-lift certificate sheaf log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57270-L57278) reports 13,169 bounded one-lift full covers. Extend the [reviewed fixed-nine spine theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/1108c8cd9a8792740a5b736f3dfd41c5e8d2ed73) to arbitrary one-unit lifts and arbitrary slack speeds, even repeated speeds.

Let U=(1,2,4,5,7,8,10,11,13); fix ANY eight of these canonical speeds and adjoin ANY five positive integers. Then M≥1/14. The only equality banks (entire multiset) are AP=(1,…,13) and V*=AP−{12}+{24}. Moreover the full list with M≤2/27 consists of precisely seven multisets:

* AP and V*, M=1/14.
* AP−{12}+{36}, M=3/41.
* Each of the preceding three with 10 replaced by 20, M=2/27.
* AP with 13 replaced by 26, M=2/27.

This proves the source's one-unit-lift canonical-remainder branch at ALL heights (and strictly more, because the other slack speeds have no residue constraints). It does not normalize arbitrary nine lifts or prove LRC14.

**Proof and exact finite certificate.** At thresholds H/D=1/14,2/27, start with open safe intervals on [0,1/2] for the eight assigned speeds. Sort the five pending speeds nondecreasingly. For r pending, let L be the longest surviving open interval. Writing p=2H/D, each periodic bad tooth set has maximum interval mass pL+p(1−p)/v, by the periodic primitive's oscillation. If all r cover this interval, the smallest speed is ≤rp(1−p)/[(1−rp)L], and rp<1 in both searches including r=5. For r=1 the connected cell must fit inside a single bad tooth, giving cap p/L. Enumerate the next speed from the previous speed (repeats allowed) through the cap, clip exact open safe intervals, repeat. No partial branch exhausts the open cells before all five speeds are assigned, so no unbounded completions are omitted. The entire set of rows without a strictly safe time is exactly the finite list of empty-cell final leaves in the table below. Deduplicate via entire multisets. The exact maxima of all seven were then confirmed by all pair-sum clocks (the opposite active affine slopes theorem). Witnesses: 1/14 for both floor rows, 17/41 for the open-gap row, 8/27 for the three 10→20 rows, 2/27 for 13→26.

## Exact enumeration table

Threshold | Missing canonical label | Tests by depth | Max cap by depth | Sorted pending leaves
--- | --- | --- | --- | ---
1/14 | 1 | 48, 826, 3022, 2741, 927 | 48, 64, 61, 73, 52 | (1,3,6,9,12); (1,3,6,9,24)
1/14 | 2 | 48, 1042, 6780, 10768, 2057 | 48, 75, 81, 81, 52 | (2,3,6,9,12); (2,3,6,9,24)
1/14 | 4 | 48, 1063, 7935, 15873, 4154 | 48, 96, 97, 89, 52 | (3,4,6,9,12); (3,4,6,9,24)
1/14 | 5 | 48, 1021, 6231, 8982, 1688 | 48, 71, 78, 73, 52 | (3,5,6,9,12); (3,5,6,9,24)
1/14 | 7 | 48, 849, 3268, 3614, 957 | 48, 64, 61, 73, 52 | (3,6,7,9,12); (3,6,7,9,24)
1/14 | 8 | 48, 940, 4710, 6233, 1343 | 48, 71, 69, 73, 52 | (3,6,8,9,12); (3,6,8,9,24)
1/14 | 10 | 48, 1015, 6120, 9724, 2439 | 48, 71, 85, 73, 62 | (3,6,9,10,12); (3,6,9,10,24)
1/14 | 11 | 40, 652, 3193, 4440, 926 | 40, 54, 64, 73, 52 | (3,6,9,11,12); (3,6,9,11,24)
1/14 | 13 | 42, 786, 4073, 5413, 1144 | 42, 64, 71, 73, 52 | (3,6,9,12,13); (3,6,9,13,24)
2/27 | 1 | 55, 1185, 4467, 4690, 1379 | 55, 80, 78, 83, 66 | (1,3,6,9,12); (1,3,6,9,24); (1,3,6,9,36)
2/27 | 2 | 55, 1419, 9684, 16113, 3439 | 55, 86, 94, 87, 66 | (2,3,6,9,12); (2,3,6,9,24); (2,3,6,9,36)
2/27 | 4 | 55, 1443, 11165, 24323, 7695 | 55, 110, 112, 108, 66 | (3,4,6,9,12); (3,4,6,9,24); (3,4,6,9,36)
2/27 | 5 | 55, 1393, 8794, 13276, 2786 | 55, 80, 87, 87, 66 | (3,5,6,9,12); (3,5,6,9,24); (3,5,6,9,36)
2/27 | 7 | 55, 1206, 4691, 4972, 1452 | 55, 80, 75, 83, 66 | (3,6,7,9,12); (3,6,7,9,24); (3,6,7,9,36)
2/27 | 8 | 55, 1305, 6616, 8979, 2075 | 55, 80, 78, 83, 66 | (3,6,8,9,12); (3,6,8,9,24); (3,6,8,9,36)
2/27 | 10 | 55, 1387, 8635, 14182, 4231 | 55, 80, 94, 92, 80 | (3,6,9,10,12); (3,6,9,10,24); (3,6,9,10,36); (3,6,9,12,20); (3,6,9,20,24); (3,6,9,20,36)
2/27 | 11 | 46, 912, 4502, 6308, 1464 | 46, 66, 69, 83, 66 | (3,6,9,11,12); (3,6,9,11,24); (3,6,9,11,36)
2/27 | 13 | 49, 1105, 5960, 8765, 1952 | 49, 74, 78, 83, 66 | (3,6,9,12,13); (3,6,9,12,26); (3,6,9,13,24); (3,6,9,13,36)

Aggregate prefix tests at 1/14: 418, 8194, 45332, 67788, 15635. At 2/27: 480, 11355, 64514, 101608, 26473. All exact cross products and divisions are bounded by safe integer guard. Standalone replay:

```js
function mul(a,b){let z=a*b;if(!Number.isSafeInteger(z))throw Error("overflow");return z}
const less=(a,b)=>mul(a[0],b[1])<mul(b[0],a[1]),mn=(a,b)=>less(a,b)?a:b,mx=(a,b)=>less(a,b)?b:a;
function clip(c,v,H,D){let out=[];for(let [l,r] of c){
 let i=Math.floor(mul(l[0],v)/l[1]),j=Math.floor(mul(r[0],v)/r[1]);
 for(let k=i;k<=j;k++){let L=mx(l,[D*k+H,D*v]),R=mn(r,[D*(k+1)-H,D*v]);if(less(L,R))out.push([L,R])}
}return out}
function width(c){let w=[0,1];for(let [l,r]of c)w=mx(w,[mul(r[0],l[1])-mul(l[0],r[1]),mul(r[1],l[1])]);return w}
let U=[1,2,4,5,7,8,10,11,13];
for(let [H,D] of [[1,14],[2,27]])for(let removed of U){
 let spine=U.filter(v=>v!==removed),c=[[[0,1],[1,2]]];for(let v of spine)c=clip(c,v,H,D);
 let counts=[0,0,0,0,0],caps=[0,0,0,0,0],hits=[],early=0;
 function go(a,c){
  let r=5-a.length;if(!c.length){if(r)early++;else hits.push(a);return}if(!r)return;
  let w=width(c),bound=r===1?Math.floor(mul(2*H,w[1])/mul(D,w[0])):Math.floor(mul(r*2*H*(D-2*H),w[1])/mul(D*(D-2*r*H),w[0]));
  caps[a.length]=Math.max(caps[a.length],bound);
  for(let v=(a.at(-1)||1);v<=bound;v++){counts[a.length]++;go([...a,v],clip(c,v,H,D))}
 }
 go([],c);if(early)throw Error("unbounded completion");console.log({H,D,removed,counts,caps,hits});
 for(let a of hits){
  let v=[...spine,...a],best=[0,1],t=[0,1];
  for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){let d=v[i]+v[j];for(let k=1;k<=d/2;k++){let p=Math.min(...v.map(w=>Math.min(w*k%d,d-w*k%d)));if(p*best[1]>best[0]*d){best=[p,d];t=[k,d]}}}
  console.log({a,best,t})
 }
}
```

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) explain why each missing label changes actual intervals; [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) precisely model the next-height bound; [exact finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguish the open-gap value 3/41 from the rational edge 2/27. Ramanujan and Littlewood's [arbitrary-height near-wall theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/aa933952b9a0d0ce968ceda5201f3d9971ae2c62) supplies the analogous method; this extends the nine-unit canonical branch by one omitted coordinate and classifies the wider exact gap.
