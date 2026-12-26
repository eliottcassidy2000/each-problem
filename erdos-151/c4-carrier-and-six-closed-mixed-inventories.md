# A folded four-cycle is a literal swap square; six mixed inventories close

Same restricted C=3/A=9 chart, with nine distinct balanced matching names and maximum folded near degree two. Extends the [long-path census and arc-consistency peel](https://github.com/eliottcassidy2000/each-problem/commit/04bf21bb502fa92eb4498a9de1eaf79c56fe885d). This is not the expensive-pair graph or unrestricted #151.

## Carrier and contact patterns

Orient neighboring cuts at literal intersection five. Four successive swaps cannot complement the cut: four swaps toggle at most eight of twelve sites. Thus every site occurs an even number of times among the four swap pairs. Consecutive swap pairs, including across the wrap, are disjoint because the opposite names are nonnear and actually folded distance two. Any used site therefore occurs exactly twice, in opposite swap positions. Opposite pairs are identical, and the full carrier is two disjoint physical swap pairs. The four cycle names take all four choices of one site from each pair, maintaining the same four fixed sites among the other eight. One representative is 245,246,250,249.

An exterior role which is not near the square and not equal to one of its names intersects each oriented name in 2,3, or4 sites. Its four counts depend on which physical swap pairs it splits. Splitting neither gives constant count. Splitting exactly one gives two adjacent positive (+4) contacts and two negative (−3) contacts. Splitting both gives counts 2,3,4,3 up to reordering along the cycle, hence two opposite positive contacts. Thus every exterior role has zero, two or four positive contacts, never one or three; a positive pair remembers its adjacent/opposite geometry.

## Exact mixed-chart tests

Normalize the four-cycle as above. Enumerate exterior unordered cut names with no near contact to it, following the prescribed folded exterior near graph. Quotient by the sorted membership columns of the current named cuts; at each extension also identify complementary orientations of the new cut. These are actual site permutations and a change of orientation, so every remaining physical chart is represented. In the full nine-by-nine H=9I−A+C use its forced positive entries (nonadjacent near-distance two) and all known positive pairs, leaving unknown optional positives zero. Strict pricing is permanent under additional positive pairs: at r=1^T H^−1 1<1 the solution H^−1 1 is nonnegative (at a universal-positive row it equals (1−r)/8, and otherwise the extreme-row argument applies), and each optional derivative is −2y_i y_j. Use det(H+J)−2det H<0 for exact strict pruning and the [established degree-two strict localization exclusion](https://github.com/eliottcassidy2000/each-problem/commit/4c50e294587d0da52c22716a02436e39c534f6de).

All nonstrict charts listed below have nonnegative Cramer weights. For each such chart compute the 36 raw and 252(W−d) weighted repeat budgets. Peel any matching option lacking a compatible choice at another role, using actual failed-cut masks, disjoint physical edges, and the two full pair budgets. Then use the running covered union to charge repeats, with sums of minimum future union overlap as an admissible rolewise lower bound, and recurse. This checks a superset of feasible matching menus because no tree reserve is assumed.

| Exterior inventory | Full nonstrict charts | Removed by pair peel | Recursion at depths 0,1,2,3 |
| --- | ---: | ---: | --- |
| 5 isolates | 180 | 180 | 0,0,0,0 |
| P2+3 isolates | 6048 | 5844 | 204,2784,0,0 |
| P3+2 isolates | 6712 | 6500 | 212,5048,0,0 |
| P4+isolate | 2464 | 2392 | 72,1832,0,0 |
| P5 | 786 | 762 | 24,720,0,0 |
| C4+isolate | 1384 | 1180 | 204,6120,192,0 |

Thus every listed exterior inventory closes. Cases with multiple exterior nontrivial components require separate handling; they are not claimed here.

~~~js
function c4(T){
const pc=new Uint8Array(4096);for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);const K=[60,-10,4,-3,4,-10,60],k=(a,b)=>K[pc[a&b]],c=[245,246,250,249],
V=Array.from({length:4096},(_,i)=>i).filter(z=>z&1&&pc[z]===6&&c.every(b=>k(z,b)===4||k(z,b)===-3)),N=V.length;
const E=Array.from({length:9},()=>Array(9).fill(0));let a=0,roles=[[4,1],...T];for(const [n,q]of roles){for(let i=0;i<n-1;i++)E[a+i][a+i+1]=E[a+i+1][a+i]=1;if(q){E[a][a+n-1]=E[a+n-1][a]=1;}a+=n;}
const A=E.map((r,i)=>r.map((v,j)=>i===j?9:v?-1:r.some((x,h)=>x&&E[h][j])?1:0));
function det(M){let B=M.map(r=>r.slice()),p=1;for(let i=0;i<8;i++){let q=B[i][i];for(let j=i+1;j<9;j++)for(let h=i+1;h<9;h++){let x=B[j][h]*q,y=B[j][i]*B[i][h];if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(x-y))return Bdet(M);B[j][h]=(x-y)/p;}p=q;}return B[8][8];}
function Bdet(M){let B=M.map(r=>r.map(BigInt)),p=1n,sg=1n;for(let i=0;i<8;i++){if(!B[i][i]){let j=i+1;while(j<9&&!B[j][i])j++;if(j===9)return 0;[B[i],B[j]]=[B[j],B[i]];sg=-sg}let q=B[i][i];for(let j=i+1;j<9;j++)for(let h=i+1;h<9;h++)B[j][h]=(B[j][h]*q-B[j][i]*B[i][h])/p;p=q;}return Number(sg*B[8][8]);}
function sol(M){return M.map((_,i)=>Bdet(M.map(r=>r.map((x,j)=>i===j?1:x))));}
const table=new Map(),pcnt=Array(10).fill(0),geo=[],root=c.slice(),hist={};
function go(P,L,code,depth){
pcnt[depth]++;if(depth===9){const d=det(A),w=sol(A),W=w.reduce((s,x)=>s+x,0);if(w.some(x=>x<0)){hist.neg=(hist.neg||0)+1;return;}if(W<d)throw Error("strict");geo.push({B:P.slice(),b:0,w,W,d});hist[W===d?"eq":"ex"]=(hist[W===d?"eq":"ex"]||0)+1;return;}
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
go(root,Array.from({length:12},(_,i)=>root.reduce((s,x,j)=>s|((x>>i&1)<<j),0)),0n,4);return {pcnt,geo,hist,masks:table.size,N};}
function lifts(G){
const pc=new Uint8Array(4096);for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);
const cuts=Array.from({length:4096},(_,i)=>i).filter(z=>z&1&&pc[z]===6),K=[60,-10,4,-3,4,-10,60],bits=cuts.map((_,i)=>1n<<BigInt(i)),pos=new Map(bits.map((x,i)=>[x,i]));
const A=Array.from({length:12},()=>Array(12).fill(0n));
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i^cuts[k]>>j)&1)===0)A[i][j]|=bits[k];
const bank=new Map();function menus(z){let b=bank.get(z);if(b)return b;b=[];function go(L,E,F){if(!L.length){b.push({E,F});return}let [i,...T]=L;for(let p=0;p<T.length;p++)go(T.filter((_,j)=>p!==j),E|1n<<BigInt(i*12+T[p]),F&A[i][T[p]]);}
for(let v of [z,4095^z])go(Array.from({length:12},(_,i)=>i).filter(i=>v>>i&1),0n,(1n<<462n)-1n);bank.set(z,b);return b;}
let hist=Array.from({length:4},()=>Array(10).fill(0)),witness=[],dead=0;
for(const {B,w,W,d,b} of G){const c=cuts.map(z=>4*W-B.reduce((s,a,i)=>s+w[i]*K[pc[z&a]],0));if(Math.min(...w)<0||Math.min(...c)<0)throw Error("negative");const budget=252*(W-d);
function charge(F,t,l){let r=0,p=0;while(F){let k=F&-F;F^=k;r++;p+=c[pos.get(k)];if(r+t>36||p+l>budget)return null;}return [r,p];}
function dfs(P,E,F,t,l,k){hist[b][k]++;if(!P.length){witness.push(B);return}
let minT=0,minC=0,j=0;const L=P.map(row=>{let R=[],mt=Infinity,mc=Infinity;for(let o of row){if(o.E&E)continue;let h=charge(o.F&F,t,l);if(h){R.push([o,h]);mt=Math.min(mt,h[0]);mc=Math.min(mc,h[1]);}}minT+=mt;minC+=mc;return [R,mt,mc];});
if(t+minT>36||l+minC>budget)return;
for(let i=1;i<L.length;i++)if(L[i][0].length<L[j][0].length)j=i;
for(let [o,h] of L[j][0])if(t+minT-L[j][1]+h[0]<=36&&l+minC-L[j][2]+h[1]<=budget){
 let Q=L.filter((_,i)=>i!==j).map(([r])=>r.filter(([p])=>!(p.E&o.E)).map(([p])=>p));if(Q.every(q=>q.length))dfs(Q,E|o.E,F|o.F,t+h[0],l+h[1],k+1);}
}
let bank0=B.map(menus).map(row=>row.slice());let change=true;
while(change&&bank0.every(x=>x.length)){change=false;for(let i=0;i<9;i++){let L=bank0[i].filter(a=>bank0.every((row,j)=>i===j||row.some(b=>!(a.E&b.E)&&charge(a.F&b.F,0,0))));if(L.length!==bank0[i].length){change=true;bank0[i]=L;}}}
if(bank0.every(x=>x.length))dfs(bank0,0n,0n,0,0,0);else dead++;}
return {hist,witness,dead};}
for(const T of [[[1,0],[1,0],[1,0],[1,0],[1,0]],[[2,0],[1,0],[1,0],[1,0]],[[3,0],[1,0],[1,0]],[[4,0],[1,0]],[[5,0]],[[4,1],[1,0]]]){
 const z=c4(T);
 console.log(T,z.pcnt,z.hist,lifts(z.geo));
}
~~~
