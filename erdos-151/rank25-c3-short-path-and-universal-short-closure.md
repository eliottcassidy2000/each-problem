# Rank25 C=3: triangle-free short paths and all short universal rows close

Scope: the restricted nine-matching, three-tree chart and its separate folded-near graph. This continues the [P4 component closure](https://github.com/eliottcassidy2000/each-problem/commit/d315f13127113a56ee1859d248593f9d41153fcd), not unrestricted Erdős #151.

## Nonuniversal triangle-free cases with at least one P3

Use the [same exact geometry and physical-menu replay](https://github.com/eliottcassidy2000/each-problem/blob/0aea1a810b74ee2c0ffe76db634f15183b7ce548/erdos-151/rank25-c3-all-five-path-component-inventories.md) with a raw cap of 30. The three indices a,b,c count P3, P2, and isolated components. The full retained weights are nonnegative. Distinct retained charts here are already quotiented by actual site relabeling, and no optional role quotient is needed.

|a,b,c|Full charts tested|Dead at pair consistency|DFS depths 0,1,2|
|---|---:|---:|---|
|3,0,0|11680|11224|456,9840,0|
|2,1,1|11136|10776|360,8144,0|
|2,0,3|336|336|0,0,0|
|1,3,0|42228|41028|1200,29520,0|
|1,2,2|7648|7392|256,6032,0|
|1,1,4|144|144|0,0,0|
|1,0,6|0|0|0,0,0|

That is 73,172 tested charts. None places two consecutive menus in the exact debt search after pair consistency.

## All potentially weak universal rows in the short component inventory

An all-positive role is isolated in the folded-near graph. Pin it last and consider its eight-role residual. The [exact weak residual classification](https://github.com/eliottcassidy2000/each-problem/commit/a163c76d7db3fdcd3385abc080ff54863d8e9dac) reduces the short inventory to seven cases. One triangle-free residual is four adjacent pairs. It has 12 verified physical charts, all dead at the reduced debt budget; W=d=40,960,000.

The other six residuals contain triangles. In the following table a,b,c,d mean counts of C3, P3, P2, isolated roles before the universal role is added. Keep all optional +4 contacts before the last role, prune only when the eight-role residual determinant difference is negative, and force the last role to be +4 against every other role. Finally quotient by component reflections, triangle permutations, and complements of whole components as in the earlier replay. The menu budget is 224(W−d) with zero weight on the pinned role.

|a,b,c,d|Site classes|After role quotient|Dead at pair consistency|DFS depths 0,1,2,3|
|---|---:|---:|---:|---|
|1,0,1,3|0|0|0|0,0,0,0|
|1,1,0,2|0|0|0|0,0,0,0|
|2,0,0,2|960|64|64|0,0,0,0|
|1,0,2,1|72|12|12|0,0,0,0|
|1,1,1,0|56|8|8|0,0,0,0|
|2,0,1,0|1424|83|75|8,158,60,0|

Any chart with multiple universal vertices is included by pinning one of them last; the other stays in the residual and is not removed. For the first table use `geometry` and `menu(...,30)` from the five-path proof. For the second use its `universal` code, allowing optional positive entries before depth eight and replacing `if(true)` by the determinant test below. No rank over finite fields or tolerance is used.

```js
(roles)=>{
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
 for(let j=0;j<depth;j++){const z=K[pc[x&P[j]]];if((z===-10)!==Boolean(E[depth][j])||z===60||(A[depth][j]===1&&z!==4)){ok=false;break;}if(depth===8&&z!==4){ok=false;break;}if(z===4&&!A[depth][j]){extra|=1n<<BigInt(depth*(depth-1)/2+j);jnew.push(j);}}if(!ok)continue;
 let key="";for(let g of gs){let t=0;for(let i of g)t+=x>>i&1;key+=String.fromCharCode(48+t);}if(seen.has(key))continue;seen.add(key);
 for(let j of jnew)A[depth][j]=A[j][depth]=1;
 const id=b|extra;let w=memo.get(id);
 if(w===undefined){const T=A.slice(0,8).map(r=>r.slice(0,8));const d=bdet(T);w=bdet(T.map(r=>r.map(z=>z+1)))-2*d;memo.set(id,w);}
 if(w>=0)run(P.concat(x),L.map((z,i)=>z|((x>>i&1)<<depth)),id);
 for(let j of jnew)A[depth][j]=A[j][depth]=0;
 }
}
run([63],Array.from({length:12},(_,i)=>63>>i&1),0n);return {hist,memo:memo.size,ret,neg};}
```

Nonuniversal C3 cases remain separate. The nonlinear charge is the union repeat cost, not the sum of pair intersections; the two constraints are used for different pruning steps.
