# All C4-containing folded near inventories now closed in the rank25 degree-two chart

This finishes the four cases left by [the carrier and six-inventory proof](https://github.com/eliottcassidy2000/each-problem/commit/9e2e3157e68938d7a567d57ba4b85b7c49916347). The exterior C5 case is already covered by [the C5 closure](https://github.com/eliottcassidy2000/each-problem/commit/de2b6dd6b8793d4fc9465e990a4538a6e8c9ab3b). Thus no C4 component occurs in the specified nine-name, nine-matching/three-tree chart. This does not close other near inventories or unrestricted Erdős #151.

Use the fixed swap square and the exact full-H prefix price from the earlier note. The two exterior inventories 2P2+I and P3+P2 may be run directly with raw cap36 and exact harmonic debt. The two inventories containing an exterior C3 can be quotiented further and run with Heraclitus's [proved raw cap30, reserving six repeats for trees](https://github.com/eliottcassidy2000/each-problem/commit/a8946091a1356caab74bdcd96288a7d495bf0994).

## Additional physical group quotient

Orient each exterior six-cut so the binary mask on the four active physical sites is the smaller of a mask and its complement; this is unambiguous. A canonical key for the oriented list consists of its four active-site incidences, and the separately sorted membership columns of the two inactive four-site groups. This precisely quotients by each cut's arbitrary orientation and permutations preserving the *four named core cuts*. To forget the naming of the core within its symmetry, generate swaps inside each physical active pair and the exchange of the two pairs. To forget exterior name order, generate the triangle's adjacent transpositions and the swap of the exterior isolated pair or the two endpoints of its P2. Follow these actions on the stored canonical key graph. Each generator transports the entire physical menu bank and its constraints. The 79,200 nonnegative-price C3+2I charts reduce to 2,051 representatives, and the 33,766 C3+P2 charts to 1,086.

The 312 additional nonstrict C3+2I charts with a negative full Cramer entry each have exactly one all-positive row. Delete that row from H, put its weight zero, and use the remaining 8×8 Cramer denominator d and weights. They are all nonnegative and W≥d. The omitted name contributes ordinary weighted read 4W rather than 7d−3W, so the exact harmonic budget is 224(W−d). These charts were replayed separately with cap36 and all fell to pair consistency; no reliance on the earlier universal classification alone.

| Exterior inventory | Nonnegative full-price charts | Representatives tested | Pair peel removes | Surviving recursion depths 0,1,2,3 |
| --- | ---: | ---: | ---: | --- |
| 2P2+I | 18,064 | 18,064 | 17,080 | 984,25568,192,0 |
| P3+P2 | 7,632 | 7,632 | 6,800 | 832,20352,16,0 |
| C3+2I | 79,200 | 2,051 | 1,721 | 330,8850,32,0 |
| C3+P2 | 33,766 | 1,086 | 824 | 262,7568,688,0 |
| C3+2I universal exception | — | 312 | 312 | 0,0,0,0 |

Arc consistency is necessary, not sufficient. The residual search uses actual failure-mask intersection with the running union and sums admissible lower bounds by role. All these inventories fail before three matchings are placed.

~~~js
function c4(T){
const pc=new Uint8Array(4096);for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);const K=[60,-10,4,-3,4,-10,60],k=(a,b)=>K[pc[a&b]],c=[245,246,250,249],
V=Array.from({length:4096},(_,i)=>i).filter(z=>z&1&&pc[z]===6&&c.every(b=>k(z,b)===4||k(z,b)===-3)),N=V.length;
const E=Array.from({length:9},()=>Array(9).fill(0));let a=0,roles=[[4,1],...T];for(const [n,q]of roles){for(let i=0;i<n-1;i++)E[a+i][a+i+1]=E[a+i+1][a+i]=1;if(q){E[a][a+n-1]=E[a+n-1][a]=1;}a+=n;}
const A=E.map((r,i)=>r.map((v,j)=>i===j?9:v?-1:r.some((x,h)=>x&&E[h][j])?1:0));
function det(M){let B=M.map(r=>r.slice()),p=1;for(let i=0;i<8;i++){let q=B[i][i];for(let j=i+1;j<9;j++)for(let h=i+1;h<9;h++){let x=B[j][h]*q,y=B[j][i]*B[i][h];if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(x-y))return Bdet(M);B[j][h]=(x-y)/p;}p=q;}return B[8][8];}
function Bdet(M){let B=M.map(r=>r.map(BigInt)),p=1n,sg=1n;for(let i=0;i<8;i++){if(!B[i][i]){let j=i+1;while(j<9&&!B[j][i])j++;if(j===9)return 0;[B[i],B[j]]=[B[j],B[i]];sg=-sg}let q=B[i][i];for(let j=i+1;j<9;j++)for(let h=i+1;h<9;h++)B[j][h]=(B[j][h]*q-B[j][i]*B[i][h])/p;p=q;}return Number(sg*B[8][8]);}
function sol(M){return M.map((_,i)=>Bdet(M.map(r=>r.map((x,j)=>i===j?1:x))));}
const table=new Map(),pcnt=Array(10).fill(0),geo=[],root=c.slice(),hist={},neg=[];
function go(P,L,code,depth){
pcnt[depth]++;if(depth===9){const d=det(A),w=sol(A),W=w.reduce((s,x)=>s+x,0);if(w.some(x=>x<0)){hist.neg=(hist.neg||0)+1;neg.push({B:P.slice(),b:0,w,W,d,univ:A.filter(r=>r.filter(a=>a===1).length===8).length});return;}if(W<d)throw Error("strict");geo.push({B:P.slice(),b:0,w,W,d});hist[W===d?"eq":"ex"]=(hist[W===d?"eq":"ex"]||0)+1;return;}
const grp=[];for(let i=0;i<12;i++)(grp[L[i]]??=[]).push(i);
let seen=new Set();const key=(x)=>grp.map(S=>S.reduce((a,j)=>a+(x>>j&1),0)).join(",");
for(let x of V){if(P.includes(x))continue;
let ok=true,extra=0n;for(let j=0;j<depth;j++){let z=k(x,P[j]);if((z===-10)!==!!E[depth][j]||z===60||(A[depth][j]===1&&z!==4)){ok=false;break;}if(z===4&&!A[depth][j])extra|=1n<<BigInt(depth*(depth-1)/2+j);}
if(!ok)continue;
let c=key(x),cr=key(4095^x);if(cr<c)c=cr;if(seen.has(c))continue;seen.add(c);
for(let j=0;j<depth;j++)if(extra&(1n<<BigInt(depth*(depth-1)/2+j)))A[depth][j]=A[j][depth]=1;
const bits=code|extra;let q=table.get(bits);if(q===undefined){const d=det(A);q=det(A.map(r=>r.map(a=>a+1)))-2*d;table.set(bits,q);}
if(q>=0)go(P.concat(x),L.map((z,i)=>z|((x>>i&1)<<depth)),bits,depth+1);
for(let j=0;j<depth;j++)if(extra&(1n<<BigInt(depth*(depth-1)/2+j)))A[depth][j]=A[j][depth]=0;
}}
go(root,Array.from({length:12},(_,i)=>root.reduce((s,x,j)=>s|((x>>i&1)<<j),0)),0n,4);return {pcnt,geo,hist,masks:table.size,N,neg};}
function quotient(G,extperm){
const C=[245,246,250,249],flip=[[1,0,2,3],[0,1,3,2],[2,3,0,1]];
function key(A){const L=A.map(x=>(x&15)>7?4095^x:x);let a=L.map(x=>x&15).join(",");
function sig(l){return Array.from({length:4},(_,i)=>L.reduce((k,x,j)=>k|((x>>(l+i)&1)<<j),0)).sort((a,b)=>a-b).join(",");}return a+":"+sig(4)+":"+sig(8);}
function mov(x,p){return (x&~15)|p.reduce((o,j,i)=>o|((x>>j&1)<<i),0);}
const M=new Map();G.forEach((o,i)=>M.set(key(o.B.slice(4)),i));const visited=new Set(),out=[];const sizes={};for(let i of M.values())if(!visited.has(i)){let Q=[i],v=0;visited.add(i);while(v<Q.length){const x=G[Q[v++]].B.slice(4),n=flip.map(p=>key(x.map(z=>mov(z,p)))).concat(extperm.map(p=>key(p.map(j=>x[j]))));for(const k of n){if(!M.has(k))throw Error("orbit missing");const j=M.get(k);if(!visited.has(j)){visited.add(j);Q.push(j);}}}out.push(G[i]);sizes[Q.length]=(sizes[Q.length]||0)+1;}
return {out,sizes,raw:M.size};}
function priceNeg(G){
 const pc=x=>x.toString(2).replace(/0/g,'').length,K=[60,-10,4,-3,4,-10,60];
 function det(M){let B=M.map(r=>r.map(BigInt)),p=1n,s=1n,n=B.length;for(let i=0;i<n-1;i++){if(!B[i][i]){let j=i+1;while(j<n&&!B[j][i])j++;if(j===n)return 0;[B[i],B[j]]=[B[j],B[i]];s=-s}let q=B[i][i];for(let j=i+1;j<n;j++)for(let h=i+1;h<n;h++)B[j][h]=(B[j][h]*q-B[j][i]*B[i][h])/p;p=q;}return Number(s*B[n-1][n-1]);}
 return G.map(({B})=>{let T=B.filter(a=>!B.every(b=>a===b||K[pc(a&b)]===4));if(T.length!==8)throw Error("universals");const A=T.map((a,i)=>T.map((b,j)=>i===j?9:K[pc(a&b)]===-10?-1:K[pc(a&b)]===4?1:0));let d=det(A),q=A.map((_,i)=>det(A.map(r=>r.map((x,j)=>i===j?1:x)))),W=q.reduce((u,v)=>u+v,0);if(W<d||Math.min(...q)<0)throw Error("bad");let w=B.map(a=>q[T.indexOf(a)]??0);return {B,w,W,d,b:0};});
}
function lifts(G,cap=36,priceFactor=252){
const pc=new Uint8Array(4096);for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);
const cuts=Array.from({length:4096},(_,i)=>i).filter(z=>z&1&&pc[z]===6),K=[60,-10,4,-3,4,-10,60],bits=cuts.map((_,i)=>1n<<BigInt(i)),pos=new Map(bits.map((x,i)=>[x,i]));
const A=Array.from({length:12},()=>Array(12).fill(0n));
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i^cuts[k]>>j)&1)===0)A[i][j]|=bits[k];
const bank=new Map();function menus(z){let b=bank.get(z);if(b)return b;b=[];function go(L,E,F){if(!L.length){b.push({E,F});return}let [i,...T]=L;for(let p=0;p<T.length;p++)go(T.filter((_,j)=>p!==j),E|1n<<BigInt(i*12+T[p]),F&A[i][T[p]]);}
for(let v of [z,4095^z])go(Array.from({length:12},(_,i)=>i).filter(i=>v>>i&1),0n,(1n<<462n)-1n);bank.set(z,b);return b;}
let hist=Array.from({length:4},()=>Array(10).fill(0)),witness=[],dead=0;
for(const {B,w,W,d,b} of G){const c=cuts.map(z=>4*W-B.reduce((s,a,i)=>s+w[i]*K[pc[z&a]],0));if(Math.min(...w)<0||Math.min(...c)<0)throw Error("negative");const budget=priceFactor*(W-d);
function charge(F,t,l){let r=0,p=0;while(F){let k=F&-F;F^=k;r++;p+=c[pos.get(k)];if(r+t>cap||p+l>budget)return null;}return [r,p];}
function dfs(P,E,F,t,l,k){hist[b][k]++;if(!P.length){witness.push(B);return}
let minT=0,minC=0,j=0;const L=P.map(row=>{let R=[],mt=Infinity,mc=Infinity;for(let o of row){if(o.E&E)continue;let h=charge(o.F&F,t,l);if(h){R.push([o,h]);mt=Math.min(mt,h[0]);mc=Math.min(mc,h[1]);}}minT+=mt;minC+=mc;return [R,mt,mc];});
if(t+minT>cap||l+minC>budget)return;
for(let i=1;i<L.length;i++)if(L[i][0].length<L[j][0].length)j=i;
for(let [o,h] of L[j][0])if(t+minT-L[j][1]+h[0]<=cap&&l+minC-L[j][2]+h[1]<=budget){
 let Q=L.filter((_,i)=>i!==j).map(([r])=>r.filter(([p])=>!(p.E&o.E)).map(([p])=>p));if(Q.every(q=>q.length))dfs(Q,E|o.E,F|o.F,t+h[0],l+h[1],k+1);}
}
let bank0=B.map(menus).map(row=>row.slice());let change=true;
while(change&&bank0.every(x=>x.length)){change=false;for(let i=0;i<9;i++){let L=bank0[i].filter(a=>bank0.every((row,j)=>i===j||row.some(b=>!(a.E&b.E)&&charge(a.F&b.F,0,0))));if(L.length!==bank0[i].length){change=true;bank0[i]=L;}}}
if(bank0.every(x=>x.length))dfs(bank0,0n,0n,0,0,0);else dead++;}
return {hist,witness,dead};}
const E=[[1,0,2,3,4],[0,2,1,3,4],[0,1,2,4,3]];
for(const T of [[[2,0],[2,0],[1,0]],[[3,0],[2,0]],[[3,1],[1,0],[1,0]],[[3,1],[2,0]]]){
 const z=c4(T);
 if(T[0][1]){const q=quotient(z.geo,E);console.log(z.hist,q.sizes,lifts(q.out,30));}
 else console.log(z.hist,lifts(z.geo));
 if(z.neg.length)console.log(z.neg.length,lifts(priceNeg(z.neg),36,224));
}
~~~
