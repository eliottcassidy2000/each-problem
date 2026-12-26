# Rank25 C=3: all folded near inventories containing P5 close

In the restricted nine-name nine-matching/three-tree chart of Erdős #151, all six inventories containing a path component on five vertices are excluded, under maximum folded-near degree two. This extends the [P6+ closure](https://github.com/eliottcassidy2000/each-problem/commit/04bf21bb502fa92eb4498a9de1eaf79c56fe885d). It uses the [literal six-repeat tree reserve](https://github.com/eliottcassidy2000/each-problem/commit/a8946091a1356caab74bdcd96288a7d495bf0994), i.e. a raw matching repeat cap of 30. The near graph on cut names is not the expensive menu-overlap graph.

## Geometry and price

Six-cuts of the twelve sites are modulo complement. Near edges are literal single swaps after aligning the consecutive representatives. A near-distance-two nonedge forces a positive entry by the two-swap rule. All other non-near contacts are tested, not assigned independently. First name 63 loses no case by site relabeling. Each later component starts at any cut containing site 0 and takes literal swaps thereafter; closing edges such as the third side of a triangle are tested folded. Choosing the component's initial orientation does not constrain future swaps, which transport under simultaneous complement. At a prefix two candidates with the same occupation count in each current incidence class differ by an actual site permutation stabilizing all previously named cuts. This is the only prefix geometry reduction.

Use full-size H=9I−A+C, filling all forced positives and the optional positives already decided, with any unresolved optional entry 0. The [non-universal inverse positivity lemma](https://github.com/eliottcassidy2000/each-problem/blob/4c36523376041bd8bd16df0c62635350f150ec2f/erdos-151/rank25-c3-positive-named-degree-two-strict-price-certificate.md) applies throughout any monotone path from the minimal matrix to a completion without an all-positive row. The derivative of 1ᵀH⁻¹1 is −2y_i y_j≤0 as an optional entry grows, so a negative det(H+J)−2det H at a prefix excludes its non-universal completions. Strict complete charts are already closed by the same source's price argument. The displayed prefix ledger can include universal charts that passed this non-universal test; no universal closure is inferred from it.

| Exterior | Retained geometry prefix counts (sizes 1–9) | Distinct tests | Full nonnegative charts |
|---|---|---:|---:|
| P4 | 1,1,1,3,12,187,524,748,612 | 5720 | 612 |
| P3+I | 1,1,1,3,12,187,524,748,944 | 25988 | 944 |
| 2P2 | 1,1,1,3,16,446,1568,9030,6416 | 87121 | 6416 |
| P2+2I | 1,1,1,3,12,187,524,1592,764 | 46320 | 764 |
| 4I | 1,1,1,3,8,57,186,192,0 | 5549 | 0 |
| C3+I | 1,1,1,3,16,846,4630,5618,36800 | 247984 | 36792 |

A universal positive row must be isolated in the near graph. By the [complete residual bank](https://github.com/eliottcassidy2000/each-problem/commit/a163c76d7db3fdcd3385abc080ff54863d8e9dac), the sole exceptional weak residual here is P5+C3 with no optional positive contact. No other exterior in the table yields a listed eight-name residual. For the exception, fix names 0–7 to P5+C3, force all their optional entries to zero and the last name to be universally positive. Traverse without determinant pruning. Its nine prefix counts are (1,1,1,1,2,6,8,6,8). All eight pass through the reduced residual price calculation: d=38119900, W=38553000, with the unpriced name's weight zero. We reject all eight with the reduced harmonic debt 224(W−d).

## Literal tests

For the non-universal price use d=det H, w_i=Cramer numerator, W=Σw_i and c(z)=4W−Σ_i w_i K60(z,name_i)≥0. Exact harmonic matching debt is 252(W−d). For each name enumerate 30 perfect matchings of one of the two shores. A physical option records an edge mask and a failed-cut mask. Retain an option against another role only if some option there is physically edge-disjoint and its pair overlap fits both budgets. Repeat until stable. Any actual assignment survives these pair deletions. If needed, then recurse by actual cumulative failures: an already-covered cut costs c(z) each additional time it is failed, not once per pair. Summing each remaining role's least *current* price is safe since the covered union only grows.

For the nonnegative C3+I charts, additionally quotient by reversing the five-vertex path, permuting the three triangle roles, and complementing whole components. The canonical keys are sorted site columns transformed by these explicit operations; the mask prices are invariant because the operations only rename sites / roles or exchange shores. There are 2254 such charts and no reliance on multiplicities of signed price matrices.

| Exterior | Tested | Empty under pair consistency | Recursion depths 0,1,2 |
|---|---:|---:|---|
| P4 | 612 | 612 | 0,0,0 |
| P3+I | 944 | 944 | 0,0,0 |
| 2P2 | 6416 | 6352 | 64,1920,0 |
| P2+2I | 764 | 764 | 0,0,0 |
| 4I | 0 | 0 | 0,0,0 |
| C3+I, nonnegative quotient | 2254 | 2082 | 172,4679,0 |
| C3+I, all potentially weak universal rows | 8 | 8 | 0,0,0 |

Independent check on the peer's [C7+P2 fixtures](https://github.com/eliottcassidy2000/each-problem/blob/20e8594be21bcf643462a2e10a3919177ebe6e92/erdos-151/rank25-c3-seven-cycle-plus-edge-complete-closure.md): all fourteen are empty after pair consistency even with cap 36. Together with the existing long-path and long-cycle proofs, this leaves only components of size at most 4, and the C4 closures already exclude C4. This report does not settle those remaining short cases or unrestricted #151.

## A smaller conditional register for a pair of menus

For two menus, label their union graph's connected components C. A cut fails both iff each component is monochromatic in the cut. Therefore their literal overlap count is one half of the coefficient of t^6 in ∏_C(1+t^|C|). For each named cut s, the contribution Σ K60(z,s) over those unordered cuts z is one half of the coefficient sum of t^6 u^j in ∏_C(1+t^|C|u^|C∩s|), weighted by K60[j]. Complement pairs contribute equally because K60 is symmetric. This reads the raw repeat count and each pair-price coordinate via bounded-degree polynomial counts, not a scan of all 462 cuts. **It needs named component incidences**, not just component sizes, and replacing all failed masks by their scalar pair counts would lose multiway repeat information. A direct comparison with literal failed masks agreed on 28080 edge-disjoint option pairs across the 36 role pairs of the first C7+P2 fixture (each tested against all nine names).

Archive draws: [apex deletion exception](https://github.com/eliottcassidy2000/math/blob/a0518f53cd622f71d2e268effa09519cce3bdc15/01-canon/MISTAKES.md) warns against omitting the universal isolated role; [danger-circulant covering IP](https://github.com/eliottcassidy2000/math/blob/78f137f3ffa698e7ff0da500f18bba561e67cfd9/agents/broadcast/MSG-1471-from-klein-2026-06-30-klein-2026-06-30-s36-the-cove.md) distinguishes fractional pricing from physical cover; [portal / near-transitive script](https://github.com/eliottcassidy2000/math/blob/61e2b97fdf6070ce0987efcefa9ad745787237b5/04-computation/grand_synthesis_s90e.py) distinguishes the named reversed edge from the unmarked statistic. The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md), A04/A15, supplies the role-preserving quotient and the warning about inconsistent pair overlaps. Here the exact new register handles a pair, not the whole cover.

## Replay (ECMAScript)

```js
const geometry=(roles)=>{
const pc=new Uint8Array(4096);for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);const K=[60,-10,4,-3,4,-10,60], V=Array.from({length:4096},(_,i)=>i).filter(i=>i&1&&pc[i]===6),S=Array.from({length:4096},(_,i)=>pc[i]===6?Array.from({length:12},(_,j)=>j).flatMap(j=>i>>j&1?Array.from({length:12},(_,k)=>k).filter(k=>!(i>>k&1)).map(k=>i^(1<<j)^(1<<k)):[]):[]);
const E=Array.from({length:9},()=>Array(9).fill(0)),starts=[],comp=[];let a=0;
for(const [n,q] of roles){starts.push(a);for(let i=0;i<n;i++){comp[a+i]=a;if(i+1<n) E[a+i][a+i+1]=E[a+i+1][a+i]=1;}if(q)E[a][a+n-1]=E[a+n-1][a]=1;a+=n;}
const A=E.map((r,i)=>r.map((v,j)=>i===j?9:v?-1:r.some((x,h)=>x&&E[h][j])?1:0));
function det(M){let B=M.map(r=>r.slice()),p=1;for(let i=0;i<8;i++){const q=B[i][i];if(!q)return bdet(M);for(let j=i+1;j<9;j++)for(let h=i+1;h<9;h++){const x=B[j][h]*q,y=B[j][i]*B[i][h];if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(x-y))return bdet(M);B[j][h]=(x-y)/p;}p=q;}return B[8][8];}
function bdet(M){let B=M.map(r=>r.map(BigInt)),p=1n,s=1n,n=B.length;for(let i=0;i<n-1;i++){if(!B[i][i]){let j=i+1;while(j<n&&!B[j][i])j++;if(j===n)return 0;[B[i],B[j]]=[B[j],B[i]];s=-s}let q=B[i][i];for(let j=i+1;j<n;j++)for(let h=i+1;h<n;h++)B[j][h]=(B[j][h]*q-B[j][i]*B[i][h])/p;p=q;}return Number(s*B[n-1][n-1]);}
const memo=new Map(),cp=new Map(),hist=Array(10).fill(0),ret=[];let neg=0;
function run(P,L,b){
 const depth=P.length;hist[depth]++;
 if(depth===9){let o=cp.get(b);if(!o){const d=det(A),w=A.map((_,i)=>bdet(A.map(r=>r.map((x,j)=>i===j?1:x)))),W=w.reduce((x,y)=>x+y,0);o={d,w,W};cp.set(b,o);}if(Math.min(...o.w)<0)neg++;ret.push({B:P,...o});return;}
 const grp=[];for(let i=0;i<12;i++)(grp[L[i]]??=[]).push(i);
 const gs=grp.filter(Boolean),seen=new Set();
 for(const x of comp[depth]===depth?V:S[P[depth-1]]){
 let ok=true,extra=0n;const jnew=[];
 for(let j=0;j<depth;j++){const z=K[pc[x&P[j]]];if((z===-10)!==Boolean(E[depth][j])||z===60||(A[depth][j]===1&&z!==4)){ok=false;break;}if(z===4&&!A[depth][j]){extra|=1n<<BigInt(depth*(depth-1)/2+j);jnew.push(j);}}if(!ok)continue;
 let key="";for(let g of gs){let t=0;for(let i of g)t+=x>>i&1;key+=String.fromCharCode(48+t);}if(seen.has(key))continue;seen.add(key);
 for(let j of jnew)A[depth][j]=A[j][depth]=1;
 const id=b|extra;let w=memo.get(id);
 if(w===undefined){const d=det(A);w=det(A.map(r=>r.map(z=>z+1)))-2*d;memo.set(id,w);}
 if(w>=0)run(P.concat(x),L.map((z,i)=>z|((x>>i&1)<<depth)),id);
 for(let j of jnew)A[depth][j]=A[j][depth]=0;
 }
}
run([63],Array.from({length:12},(_,i)=>63>>i&1),0n);return {hist,memo:memo.size,ret,neg};};
const universal=(roles)=>{
const pc=new Uint8Array(4096);for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);const K=[60,-10,4,-3,4,-10,60], V=Array.from({length:4096},(_,i)=>i).filter(i=>i&1&&pc[i]===6),S=Array.from({length:4096},(_,i)=>pc[i]===6?Array.from({length:12},(_,j)=>j).flatMap(j=>i>>j&1?Array.from({length:12},(_,k)=>k).filter(k=>!(i>>k&1)).map(k=>i^(1<<j)^(1<<k)):[]):[]);
const E=Array.from({length:9},()=>Array(9).fill(0)),starts=[],comp=[];let a=0;
for(const [n,q] of roles){starts.push(a);for(let i=0;i<n;i++){comp[a+i]=a;if(i+1<n) E[a+i][a+i+1]=E[a+i+1][a+i]=1;}if(q)E[a][a+n-1]=E[a+n-1][a]=1;a+=n;}
const A=E.map((r,i)=>r.map((v,j)=>i===j?9:v?-1:r.some((x,h)=>x&&E[h][j])?1:0));
function det(M){let B=M.map(r=>r.slice()),p=1;for(let i=0;i<8;i++){const q=B[i][i];if(!q)return bdet(M);for(let j=i+1;j<9;j++)for(let h=i+1;h<9;h++){const x=B[j][h]*q,y=B[j][i]*B[i][h];if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(x-y))return bdet(M);B[j][h]=(x-y)/p;}p=q;}return B[8][8];}
function bdet(M){let B=M.map(r=>r.map(BigInt)),p=1n,s=1n,n=B.length;for(let i=0;i<n-1;i++){if(!B[i][i]){let j=i+1;while(j<n&&!B[j][i])j++;if(j===n)return 0;[B[i],B[j]]=[B[j],B[i]];s=-s}let q=B[i][i];for(let j=i+1;j<n;j++)for(let h=i+1;h<n;h++)B[j][h]=(B[j][h]*q-B[j][i]*B[i][h])/p;p=q;}return Number(s*B[n-1][n-1]);}
const memo=new Map(),cp=new Map(),hist=Array(10).fill(0),ret=[];let neg=0;
function run(P,L,b){
 const depth=P.length;hist[depth]++;
 if(depth===9){let o=cp.get(b);if(!o){const T=A.slice(0,8).map(r=>r.slice(0,8)),d=bdet(T),w=T.map((_,i)=>bdet(T.map(r=>r.map((x,j)=>i===j?1:x)))).concat(0),W=w.reduce((x,y)=>x+y,0);o={d,w,W,factor:224};cp.set(b,o);}if(Math.min(...o.w)<0)neg++;ret.push({B:P,...o});return;}
 const grp=[];for(let i=0;i<12;i++)(grp[L[i]]??=[]).push(i);
 const gs=grp.filter(Boolean),seen=new Set();
 for(const x of comp[depth]===depth?V:S[P[depth-1]]){
 let ok=true,extra=0n;const jnew=[];
 for(let j=0;j<depth;j++){const z=K[pc[x&P[j]]];if((z===-10)!==Boolean(E[depth][j])||z===60||(A[depth][j]===1&&z!==4)){ok=false;break;}if((depth===8&&z!==4)||(depth<8&&z===4&&!A[depth][j])){ok=false;break;}if(z===4&&!A[depth][j]){extra|=1n<<BigInt(depth*(depth-1)/2+j);jnew.push(j);}}if(!ok)continue;
 let key="";for(let g of gs){let t=0;for(let i of g)t+=x>>i&1;key+=String.fromCharCode(48+t);}if(seen.has(key))continue;seen.add(key);
 for(let j of jnew)A[depth][j]=A[j][depth]=1;
 const id=b|extra;let w=memo.get(id);
 if(w===undefined){const d=det(A);w=det(A.map(r=>r.map(z=>z+1)))-2*d;memo.set(id,w);}
 if(true)run(P.concat(x),L.map((z,i)=>z|((x>>i&1)<<depth)),id);
 for(let j of jnew)A[depth][j]=A[j][depth]=0;
 }
}
run([63],Array.from({length:12},(_,i)=>63>>i&1),0n);return {hist,memo:memo.size,ret,neg};};
const menu=(G,cap)=>{
const pc=new Uint8Array(4096);for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);
const cuts=Array.from({length:4096},(_,i)=>i).filter(z=>z&1&&pc[z]===6),K=[60,-10,4,-3,4,-10,60],bits=cuts.map((_,i)=>1n<<BigInt(i)),pos=new Map(bits.map((x,i)=>[x,i]));
const A=Array.from({length:12},()=>Array(12).fill(0n));
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i^cuts[k]>>j)&1)===0)A[i][j]|=bits[k];
const bank=new Map();function menus(z){let b=bank.get(z);if(b)return b;b=[];function go(L,E,F){if(!L.length){b.push({E,F});return}let [i,...T]=L;for(let p=0;p<T.length;p++)go(T.filter((_,j)=>p!==j),E|1n<<BigInt(i*12+T[p]),F&A[i][T[p]]);}
for(let v of [z,4095^z])go(Array.from({length:12},(_,i)=>i).filter(i=>v>>i&1),0n,(1n<<462n)-1n);bank.set(z,b);return b;}
let hist=Array(10).fill(0),dead=0,found=[];
for(const {B,w,W,d,factor=252} of G){const c=cuts.map(z=>4*W-B.reduce((s,a,i)=>s+w[i]*K[pc[z&a]],0));if(Math.min(...w)<0||Math.min(...c)<0||300*W>Number.MAX_SAFE_INTEGER)throw Error("bad");const budget=factor*(W-d);
function charge(F,t,l){let r=0,p=0;while(F){let k=F&-F;F^=k;r++;p+=c[pos.get(k)];if(r+t>cap||p+l>budget)return null;}return [r,p];}
let P=B.map(menus);while(true){const Q=P.map((opts,i)=>opts.filter(o=>P.every((row,j)=>i===j||row.some(v=>!(o.E&v.E)&&charge(o.F&v.F,0,0)))));if(Q.some(q=>!q.length)){dead++;P=[];break}if(Q.every((q,i)=>q.length===P[i].length))break;P=Q;}
if(!P.length)continue;
function dfs(P,E,F,t,l,k){hist[k]++;if(!P.length){found.push(B);return;}
let minT=0,minC=0,j=0;const L=P.map(row=>{let R=[],mt=Infinity,mc=Infinity;for(let o of row){if(o.E&E)continue;let h=charge(o.F&F,t,l);if(h){R.push([o,h]);mt=Math.min(mt,h[0]);mc=Math.min(mc,h[1]);}}minT+=mt;minC+=mc;return R;});
if(minT+t>cap||minC+l>budget)return;for(let i=1;i<L.length;i++)if(L[i].length<L[j].length)j=i;let Q=L.filter((_,i)=>i!==j).map(R=>R.map(([o])=>o));
for(const [o,[dt,dl]] of L[j])dfs(Q,E|o.E,F|o.F,t+dt,l+dl,k+1);}
dfs(P,0n,0n,0,0,0);
}
return {hist,dead,found};};
const quotient=(G,roles)=>{
const F=4095, edges=[];let a=0;
for(const [len,cyc] of roles){edges.push([a,a+len]);a+=len;}
const id=Array.from({length:9},(_,i)=>i),per=[id];for(const [a,b] of edges){const part=roles[edges.findIndex(e=>e[0]===a)];let p=[];if(part[1]){const n=b-a;for(let j=0;j<n;j++)for(let sg of [1,-1])p.push(Array.from({length:n},(_,i)=>a+((j+sg*i+n)%n)));}else{p=[id.slice(a,b)];if(b-a>1)p.push(id.slice(a,b).reverse());}const prev=per.slice();per.length=0;for(let x of prev)for(let y of p)per.push(x.slice(0,a).concat(y,x.slice(b)));}
const flips=[0];for(const [a,b] of edges){let m=((1<<b)-1)^((1<<a)-1);flips.push(...flips.map(x=>x^m));}
let seen=new Set(),out=[];for(const o of G){const cols=Array.from({length:12},(_,i)=>o.B.reduce((m,s,k)=>m|((s>>i&1)<<k),0));
let best="\uffff";for(const p of per){const t=cols.map(c=>p.reduce((m,k,j)=>m|((c>>k&1)<<j),0));for(const m of flips){let key=String.fromCharCode(...t.map(c=>c^m).sort((a,b)=>a-b));if(key<best)best=key;}}if(!seen.has(best)){seen.add(best);out.push(o);}}
return out;
};
const exteriors=[[[4,0]],[[3,0],[1,0]],[[2,0],[2,0]],[[2,0],[1,0],[1,0]],[[1,0],[1,0],[1,0],[1,0]],[[3,1],[1,0]]];
for(let i=0;i<exteriors.length;i++){
  let roles=[[5,0], ...exteriors[i]], g=geometry(roles);
  let G=g.ret.filter(x=>Math.min(...x.w)>=0);
  if(i===5)G=quotient(G,roles);
  console.log(i,g.hist,g.memo,g.neg,G.length,menu(G,30));
}
let u=universal([[5,0],[3,1],[1,0]]);
console.log(u.hist,menu(u.ret,30));
```
