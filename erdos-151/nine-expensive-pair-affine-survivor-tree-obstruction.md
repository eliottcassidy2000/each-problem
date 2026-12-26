# Rank25: nine expensive pairs leave one affine matching orbit, but no tree completion

In the literal nine-matching/three-tree chart of Erdős #151, let the expensive graph record menu pairs sharing at least three failed balanced cuts. All menus are edge-disjoint, and the nine matching names are distinct folded cuts. The total repeat budget is 36. The [seven/eight-edge closure](https://github.com/eliottcassidy2000/each-problem/commit/33b6505e96968255634bcbf8c21b1fb054b301d7) ([node-count erratum](https://github.com/eliottcassidy2000/each-problem/commit/1b799957e7ebdd62db7f9f97f4d93540c1642527)) gives at least nine expensive pairs even without the trees.

**New:** exactly nine expensive pairs cannot extend to the three tree menus. Thus this chart requires at least ten expensive pairs. Nine is attainable in the matching subbank within its raw 36 budget. No general rank25 exclusion is claimed.

## Exhaustive matching result

As in the preceding note, generate connected graphs by adding leaf or internal edges, canonicalize complete adjacencies using stable color partitions, and assemble unordered components to nine vertices, nine edges and independence number at most four (the known cheap-five closure). There are **81** abstract graphs. Pin one designated cheap ordered pair in one of its three relabeling types, giving **243** literal budget searches. The only surviving graph is **3K3 in the expensive graph**, not in the folded near graph. It survives both singleton ordered pins and not the zero pin. Exhausting those two accepting pins gives depths 2 to 9 of `1,82,2512,396,104,96,192,192` each, or 384 literal rooted solutions in total.

All 384 use nine of the twelve sites, use exactly the edges of K3,3,3 on those nine, and lie in one matching-family orbit: lexicographically minimize the sorted edge lists over the 1296 permutations of the three parts and their three internal permutations. Each matching uses six of these nine vertices, and the nine omitted triples are the three transversal parallel classes of the affine plane of order three; the parts give its missing fourth parallel class. A representative is

```
01 23 45 / 12 34 67 / 24 36 58
17 28 56 / 05 16 47 / 08 13 27
07 38 46 / 03 15 68 / 04 25 78
```

For instance the missing fourth parallel class is {026,148,357}. The three expensive triangles are the three mutually disjoint triple classes; their off-diagonal entries are overlap 3, while across classes the overlap is 1. The folded near graph is empty.

## Tree obstruction

Each of the 384 banks uses exactly **27** physical repeat units, hence its 414 failure incidences cover 387 of 462 cuts, leaving **75 uncovered**. A connected four-vertex tree fails exactly those cuts leaving its whole support on one shore, regardless of its shape. Enumerate the 495 four-site supports and keep those whose residual graph (after the 27 used matching edges are removed) is connected. There are 369. Each covers **at most 19** of the 75 holes. Three trees therefore cover at most 57, even allowing arbitrary mutual edge sharing. Both support connectivity and cut union are checked literally. This is a completion obstruction, not a failure of the matching budget.

## Replay

The first pass can stop at a witness; only the two indicated pins need a second completion pass. The second function checks all possible residual tree supports via the equivalent spanning-tree test.

~~~js
function smallGraphs(N=9,max=7){
function canon(A){const n=A.length;let c=A.map(x=>x.toString(2).replace(/0/g,'').length);
for(let i=0;i<n;i++){const labels=A.map((m,j)=>String(c[j])+':'+c.filter((_,k)=>m>>k&1).sort((a,b)=>a-b).join(','));const ls=[...new Set(labels)].sort();const nc=labels.map(x=>ls.indexOf(x));if(new Set(c).size===ls.length){c=nc;break;}c=nc}
let o=Array.from({length:n},(_,i)=>i).sort((i,j)=>c[i]-c[j]);let best=Infinity;function rec(k,t){if(k===n){best=Math.min(best,t);return}for(let j=k;j<n&&c[o[j]]===c[o[k]];j++){[o[j],o[k]]=[o[k],o[j]];let v=t;for(let i=0;i<k;i++)if(A[o[i]]>>o[k]&1)v+=2**(k*(k-1)/2+i);rec(k+1,v);[o[j],o[k]]=[o[k],o[j]];}}rec(0,0);return n+':'+best;}
function alpha(A){let best=0;for(let b=0;b<1<<A.length;b++){let k=0,g=true;for(let x=b;x;x&=x-1){let i=31-Math.clz32(x&-x);k++;if(A[i]&b){g=false;break}}if(g)best=Math.max(best,k)}return best}
const levels=[new Map([['1:0',[0]]])];
for(let e=1;e<=max;e++){let next=new Map();function put(A){let k=canon(A);if(!next.has(k))next.set(k,A)}for(let A of levels[e-1].values()){let n=A.length;if(n<N)for(let i=0;i<n;i++){let B=A.concat(1<<i);B[i]|=1<<n;put(B)}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!(A[i]>>j&1)){let B=A.slice();B[i]|=1<<j;B[j]|=1<<i;put(B)}}levels.push(next);}
const items=levels.flatMap((L,e)=>[...L].map(([id,A])=>({id,A,e,a:alpha(A)}))),out=[];
function rec(k,left,edges,a,L){if(left===0){if(edges===0)out.push(L.slice());return;}for(let i=k;i<items.length;i++){let C=items[i];if(C.A.length<=left&&C.e<=edges&&a+C.a<=4){L.push(C);rec(i,left-C.A.length,edges-C.e,a+C.a,L);L.pop()}}}
rec(0,N,max,0,[]);return {levels:levels.map(x=>x.size),out};}
function lift7(graphs,all=false){
let cuts=[],hit=Array.from({length:12},()=>Array(12).fill(0n));
function pc(x){let n=0;for(;x;x&=x-1)n++;return n}
for(let z=1;z<4096;z+=2)if(pc(z)===6){let b=1n<<BigInt(cuts.length);cuts.push(z);for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)if(((z>>i^z>>j)&1)===0)hit[i][j]|=b}
const B=[],st=[], index=new Map();
function make(){let S=0,E=0n,F=(1n<<462n)-1n;for(const [i,j] of st){S|=1<<i|1<<j;E|=1n<<BigInt(i*12+j);F&=hit[i][j]}let o={S,E,F,e:st.map(x=>x.slice())};index.set(E,B.length);B.push(o)}
function gen(L){if(st.length===3){make();return}if(L.length<2*(3-st.length))return;let [a,...V]=L;gen(V);for(let k=0;k<V.length;k++){st.push([a,V[k]]);gen(V.filter((_,j)=>k!==j));st.pop()}}
gen(Array.from({length:12},(_,i)=>i));
function get(E){return index.get(E.reduce((v,[i,j])=>v|1n<<BigInt(i*12+j),0n))}
const root=get([[0,1],[2,3],[4,5]]),pins=[get([[1,2],[3,4],[5,6]]),get([[1,2],[3,4],[6,7]]),get([[0,6],[1,2],[3,7]])];
function kind(a,b){if(a.E&b.E||a.S===b.S||a.S===(4095^b.S))return -1;let v=a.F&b.F;if(!v)return 0;if(!(v&(v-1n)))return 1;return 2}
function pop(x){let n=0;for(;x;x&=x-1n)n++;return n}
const out=[];
for(const D of graphs)for(const id of (all?pins.slice(1):pins)){
const r=B[root],p=B[id],roles=Array.from({length:9},(_,i)=>i).filter(i=>i!==0&&i!==8);
if(D[0]>>8&1)throw Error("choose intercomponent pins");
const cand=roles.map(i=>B.filter(x=>{let a=kind(x,r),b=kind(x,p);return a>=0&&b>=0&&(a===2)===(!!(D[i]&1))&&(b===2)===(!!(D[i]>>8&1))}));
let ct=Array(10).fill(0), witness=all?[]:null;
function rec(P,slot,F,d,history){
 ct[9-slot.length]++;if(!slot.length){if(all)witness.push(history.map(o=>o.e));else witness=history.map(o=>o.e);return}
 let L=[],lower=0;for(let arr of P){let mn=100,R=[];for(let o of arr){let c=pop(F&o.F);if(c+d<=36){R.push([o,c]);if(c<mn)mn=c;}}if(!R.length)return;lower+=mn;L.push([R,mn]);}if(d+lower>36)return;
 let k=0;for(let i=1;i<L.length;i++)if(L[i][0].length<L[k][0].length)k=i;let u=slot[k],V=slot.filter((_,i)=>i!==k);
 for(const [a,c]of L[k][0]){if(d+lower-L[k][1]+c>36)continue;let Q=[];let ok=true;
 for(let j=0;j<L.length;j++)if(j!==k){const heavy=!!(D[u]>>slot[j]&1),R=L[j][0].filter(([b])=>{let t=kind(a,b);return t>=0&&(t===2)===heavy;}).map(([b])=>b);if(!R.length){ok=false;break}Q.push(R);}
 if(ok)rec(Q,V,F|a.F,d+c,history.concat(a));if(!all&&witness)return;
 }}
 rec(cand,roles,r.F|p.F,pop(r.F&p.F),[r,p]);out.push({D,pin:B[id].e,initial:cand.map(a=>a.length),ct,witness});}
return out;}
function test(M){
let cuts=[];const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};const E=(i,j)=>1n<<BigInt(Math.min(i,j)*12+Math.max(i,j));
for(let z=1;z<4096;z+=2)if(pc(z)===6)cuts.push(z);
let B=M.map(e=>{let S=0,used=0n,F=0n;for(let [i,j]of e){S|=1<<i|1<<j;used|=E(i,j)}for(let i=0;i<462;i++)if(e.every(([j,k])=>((cuts[i]>>j^cuts[i]>>k)&1)===0))F|=1n<<BigInt(i);return {S,used,F};});
let U=B.reduce((u,b)=>u|b.F,0n),mask=(1n<<462n)-1n,holes=mask^U,used=B.reduce((u,b)=>u|b.used,0n);
let p=x=>{let n=0;for(;x;x&=x-1n)n++;return n};let T=[];
for(let a=0;a<12;a++)for(let b=a+1;b<12;b++)for(let c=b+1;c<12;c++)for(let d=c+1;d<12;d++){
 const L=[a,b,c,d],edges=[],S=L.reduce((s,k)=>s|1<<k,0);
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(!(E(L[i],L[j])&used))edges.push([i,j]);
 let ts=[];for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)for(let k=j+1;k<edges.length;k++){let A=[0,0,0,0],l=[edges[i],edges[j],edges[k]];for(let [a,b]of l){A[a]|=1<<b;A[b]|=1<<a}let q=1;for(let t=0;t<3;t++)for(let r=0;r<4;r++)if(q>>r&1)q|=A[r];if(q===15)ts.push(l.reduce((u,[a,b])=>u|E(L[a],L[b]),0n));}
 if(!ts.length)continue;
 let F=0n;for(let x=0;x<462;x++){let r=cuts[x]&S;if(r===S||r===0)F|=1n<<BigInt(x);}let H=F&holes;T.push({L,H,cover:p(H),ts});
}
T.sort((a,b)=>b.cover-a.cover);
let checked=0,complete=[];
for(let i=0;i<T.length;i++){if(3*T[i].cover<p(holes))break;for(let j=i+1;j<T.length;j++){if(T[i].cover+2*T[j].cover<p(holes))break;let h=T[i].H|T[j].H;if(p(h)+T[j].cover<p(holes))continue;for(let k=j+1;k<T.length;k++){if(p(h)+T[k].cover<p(holes))break;checked++;if((h|T[k].H)===holes){let A=T[i],B=T[j],C=T[k];let legal=A.ts.some(x=>B.ts.some(y=>!(x&y)&&C.ts.some(z=>!((x|y)&z))));complete.push([A.L,B.L,C.L,legal]);}}}}
return {debt:414-p(U),holes:p(holes),supports:T.length,max:T[0].cover,hist:T.reduce((v,o)=>(v[o.cover]=(v[o.cover]||0)+1,v),{}),checked,complete,folded:B.map(a=>B.map(b=>Math.min(pc(a.S&b.S),6-pc(a.S&b.S)))),overlaps:B.map(a=>B.map(b=>p(a.F&b.F)))};}
const G=smallGraphs(9,9).out.map(L=>{let a=[],k=0;for(const C of L){a.push(...C.A.map(x=>x<<k));k+=C.A.length;}
 if(a[0]>>8&1){const j=a.findIndex((z,i)=>i>0&&!(a[0]>>i&1));const p=Array.from({length:9},(_,i)=>i);[p[j],p[8]]=[p[8],p[j]];a=p.map(i=>p.reduce((r,j,k)=>r|((a[i]>>j&1)<<k),0));}return a;});
console.log(lift7(G).filter(r=>r.witness));
const wins=lift7([[6,5,3,48,40,24,384,320,192]],true);
const hist={};
for(const r of wins)for(const W of r.witness){const v=test(W); const k=[v.debt,v.holes,v.supports,v.max].join(':');hist[k]=(hist[k]||0)+1;}
console.log(wins.map(r=>r.ct),hist);
~~~
