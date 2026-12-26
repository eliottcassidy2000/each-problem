# Erdős #151 rank25: full six-matching three-tree carrier excluded

This completes the (A,B,C)=(6,3,3) twelve-site, twelve edge-disjoint three-edge-forest-menu branch. It combines [repeated support closure](https://github.com/eliottcassidy2000/each-problem/commit/11f9caa89c2c53ecbe067e2ad21d97c20f833e88), [all close literal intersections](https://github.com/eliottcassidy2000/each-problem/commit/cf6427261896758d471b517ab6697af026342d5) and [all perfectly localized far banks](https://github.com/eliottcassidy2000/each-problem/commit/0f0018a71e7f3594d0f0ae56769304c2755b2a00). Distinguish the entire restricted carrier from unrestricted #151.

## Universal low-degree localization

Six distinct unordered balanced matching cuts. Their folded Johnson distances 1,2,3 give offdiagonal kernel values −1/6,+1/15,−1/20. Let G join cuts at folded distance one. Suppose Δ(G)≤3. Let C be the six-by-six principal matrix of K and w=C^(-1)1. It is positive definite by strict diagonal dominance. Indeed for the interpolated C_τ=I+τ(C−I), at a first zero of w(τ) there are at most five active strictly positive entries. Summing their equations gives total active weight ≤5/(1−3/6−1/20)<15: among up to four remaining entries in each active row at most three are −1/6 and at most one additional may be −1/20. A zero coordinate's equation is impossible, since positive coefficients are ≤1/15. Thus w>0.

At τ=1 every row sum is ≥1−3/6−2/20=2/5. Hence Σ w≤15. Equality requires every row to have exactly three negative-adjacency entries and its other two entries at folded distance three. Then no pair has distance two; any length-two path in G must close to a triangle by the metric triangle inequality. Thus G is a union of cliques, and being 3-regular requires a disjoint union of K4s, impossible on six vertices. So Σw<15. For every outside cut X the price K(X,·)w≤Σw/15<1. On the six named cuts it equals one. The identity Ke=4K1_S with total surplus24 gives complete localization. The earlier localized proof excludes all these charts.

## Exact high-degree chart audit

A folded-degree≥4 center can be oriented as the first six-set. Choose four neighbors and orient each as a single swap (intersection five). There are 36 possible swaps; enumerate every 4-subset and quotient by the four role permutations and exact 32-cell Venn cardinalities. Sixteen canonical rooted neighbor banks suffice. Append every distinct sixth unordered balanced cut; exactly 7312 resulting charts (462−5 choices per rooted bank). For each the six principal equations M w=60 det(M)1 with M=60C give the unique integer Cramer price vector. Read every outside cut. Of 7312 charts, 6385 are strictly localizing (therefore already excluded), 15 have equality outside, and 912 have prices above one.

For the 927 nonstrict charts canonicalize over every eligible root of degree≥4, every choice of four neighbors, both root orientations, all near-root neighbor orientations (unique), the remaining cut's orientation toward the root (both if tied), and 4! neighbor permutations. Equality of the resulting 64-cell vectors implies relabeling equivalence of the unordered support family. Eight canonical charts remain, three ties and five above-one. On each, test BOTH literal orientations for every matching support, all 15 perfect matchings per orientation. No assumption about common literal orientation or star/top orientation remains.

For an evolving matching bank let a(X)=max(0,f(X)−1), with f the partial failure count. Put E=Σa, R=24−E. By price comparison the residual e−a is a nonnegative integral mass R; if p_max=max_X(P(X)−1) then necessarily Σ a(X)(p_max−(P(X)−1))≤24p_max. We also use a separate exact six-row condition. Write k_i=60[4Σ_jK(A_i,A_j)−(Ka)(A_i)]. The remaining mass gives k_i≥−10R and k_i≤4R+56(e−a)(A_i), because the self entry is60 and every other entry is≤4 in this scale. Therefore Σ_i max(0,ceil((k_i−4R)/56))≤R. This lower quota test needs no choice of residual support. The integer price and quota tests reject a branch only on genuine necessary conditions; checks for the floating integer representation explicitly stay inside the exact 53-bit range.

For seven charts no full six-matching bank passes. The sole equality-chart exception is a six-clique of folded adjacency: 960 full literal banks pass. In this case e is supported on the six named cuts plus the equality price locus, so an ordinary cut cannot have a repeated failure. For each of these 960 banks independently enumerate every candidate residual tree or double menu, reject shared edges and any repeated ordinary cut. Zero candidate survives. This closes the eighth chart as well and completes the six-distinct support case, and the prior repeated-support theorem completes the entire (6,3,3) carrier.

The remaining three-tree branch requires at least seven matching menus (earlier zero through five cases are separately excluded). This does not resolve C≤2 or the entire rank25 reduction, let alone unrestricted #151.

## Standalone exact replay

```js
function enumerate(){
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;
let cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),A=63,swaps=[];for(let i=0;i<6;i++)for(let j=6;j<12;j++)swaps.push(A^(1<<i)^(1<<j));
let perms=[];function P(a,r){if(!r.length){perms.push(a);return}for(let i=0;i<r.length;i++)P([...a,r[i]],r.filter((_,j)=>j!==i))}P([], [0,1,2,3]);let maps=perms.map(p=>Array.from({length:32},(_,i)=> (i&1)|p.reduce((a,j,k)=>a|((i>>(j+1)&1)<<(k+1)),0)));
let typ=new Map;
for(let i=0;i<36;i++)for(let j=i+1;j<36;j++)for(let k=j+1;k<36;k++)for(let l=k+1;l<36;l++){let s=[A,swaps[i],swaps[j],swaps[k],swaps[l]],cnt=new Uint8Array(32);for(let t=0;t<12;t++)cnt[s.reduce((r,x,j)=>r|((x>>t&1)<<j),0)]++;let key=maps.map(p=>{let a=new Uint8Array(32);for(let i=0;i<32;i++)a[p[i]]=cnt[i];return a.join(",")}).sort()[0];if(!typ.has(key))typ.set(key,s)}
function det(M){M=M.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
function K(x,y){return [60n,-10n,4n,-3n,4n,-10n,60n][pc(x&y)]}
let res=[],cache=new Map,strict=0,tot=0;for(let S of typ.values())for(let x of cuts){if(S.some(y=>cut(y)===x))continue;let s=[...S,x],M=s.map(a=>s.map(b=>K(a,b))),key=M.flat().join(","),W=cache.get(key);if(!W){let d=det(M),w=s.map((_,i)=>det(M.map(r=>r.map((v,j)=>j===i?60n:v))));if(d<=0n)throw Error("det");W={d,w};cache.set(key,W)}let {d,w}=W,mx=-10000n*d,eq=[];
 for(let c of cuts){if(s.some(y=>cut(y)===c))continue;let v=s.reduce((t,a,i)=>t+w[i]*K(a,c),0n);if(v>mx){mx=v;eq=[c]}else if(v===mx)eq.push(c)}
 tot++;if(mx<60n*d){strict++;continue}res.push({s,d:String(d),w:w.map(String),eq,high:mx>60n*d});
}
if(typ.size!==16||tot!==7312||strict!==6385||res.filter(x=>!x.high).length!==15||res.filter(x=>x.high).length!==912)throw Error("charts");return res;
}
function dedup(input){
let T=input;let pc=x=>{let n=0;while(x){x&=x-1;n++}return n};let perms=[];function P(a,r){if(!r.length){perms.push(a);return}for(let i=0;i<r.length;i++)P([...a,r[i]],r.filter((_,j)=>i!==j))}P([], [0,1,2,3]);
function canon(t){let s=t.s,best=null;for(let i=0;i<6;i++){let nbr=s.filter((y,j)=>j!==i&&[1,5].includes(pc(y&s[i])));if(nbr.length<4)continue;for(let f=0;f<(nbr.length===5?5:1);f++){let ns=nbr.length===5?nbr.filter((_,j)=>j!==f):nbr,extra=s.find(y=>y!==s[i]&&!ns.includes(y));for(let flip=0;flip<2;flip++){let A=flip?4095^s[i]:s[i],v=ns.map(x=>pc(x&A)===5?x:4095^x),xe=pc(extra&A),E=xe>3?[extra]:xe<3?[4095^extra]:[extra,4095^extra];for(let e of E){let base=[A,...v,e],cnt=new Uint8Array(64);for(let i=0;i<12;i++)cnt[base.reduce((z,x,j)=>z|((x>>i&1)<<j),0)]++;for(let p of perms){let a=new Uint8Array(64);for(let z=0;z<64;z++){if(cnt[z])a[(z&33)|p.reduce((r,v,j)=>r|((z>>(v+1)&1)<<(j+1)),0)]=cnt[z]}let key=String.fromCharCode(...a);if(best===null||key<best)best=key;}}}}}return best}
let map=new Map;for(let t of T){let k=canon(t);if(!map.has(k))map.set(k,t)}let out=[...map.values()];if(out.length!==8||out.filter(t=>!t.high).length!==3)throw Error("canonical");return out;

}
function audit(input){
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}
function types3(){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6);let A=63,map=new Map();for(let B of six)if([4,5].includes(pc(A&B))){for(let C of six)if([4,5].includes(pc(A&C))&&[4,5].includes(pc(B&C))){let count=Array(8).fill(0);for(let i=0;i<12;i++)count[(A>>i&1)|2*(B>>i&1)|4*(C>>i&1)]++;let key=count.join(",");if(!map.has(key))map.set(key,{A,B,C,count})}}return [...map.values()]}
function gettypes4(types){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6),map=new Map();for(let t of types)for(let D of six)if([t.A,t.B,t.C].every(x=>[4,5].includes(pc(x&D)))){let s=[t.A,t.B,t.C,D],count=Array(16).fill(0);for(let i=0;i<12;i++)count[s.reduce((a,x,j)=>a|((x>>i&1)<<j),0)]++;let key=count.join(",");if(!map.has(key))map.set(key,{s,count})}return [...map.values()]}
function canonTypes(types,k){let p=[];function rec(a,r){if(!r.length){p.push(a);return}for(let i=0;i<r.length;i++)rec([...a,r[i]],r.filter((_,j)=>i!==j))}rec([],Array.from({length:k},(_,i)=>i));let map=new Map();for(let t of types){let keys=p.map(q=>{let a=Array(1<<k).fill(0);for(let i=0;i<a.length;i++){let j=q.reduce((r,v,k)=>r|((i>>v&1)<<k),0);a[j]=t.count[i]}return a.join(",")});keys.sort();if(!map.has(keys[0]))map.set(keys[0],t)}return [...map.values()]}
function gettypes5(types){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6),map=new Map();for(let t of types)for(let D of six)if(t.s.every(x=>[4,5].includes(pc(x&D)))){let s=[...t.s,D],count=Array(32).fill(0);for(let i=0;i<12;i++)count[s.reduce((a,x,j)=>a|((x>>i&1)<<j),0)]++;let key=count.join(",");if(!map.has(key))map.set(key,{s,count})}return [...map.values()]}

let T=input,{cuts,cb,bank,M}=setup(),bits=cuts.map((_,i)=>1n<<BigInt(i)),pc=x=>{let n=0;while(x){x&=x-1;n++}return n},K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)];
let opts=new Map;for(let [s,list] of M)opts.set(s,list.map(x=>({...x,inds:cuts.map((_,i)=>i).filter(i=>x.z&bits[i])})));
let out=[];
for(let t of T){
 let D=BigInt(t.d),w=t.w.map(BigInt),weights=cuts.map(x=>t.s.reduce((z,a,i)=>z+w[i]*BigInt(K(a,x)),0n)-60n*D),max=weights.reduce((a,b)=>a>b?a:b),loss=weights.map(x=>Number(max-x)),budget=Number(24n*max),mat=t.s.map(a=>cuts.map(b=>K(a,b))),r0=t.s.map(a=>4*t.s.reduce((z,b)=>z+K(a,b),0));
 if(!Number.isSafeInteger(budget)||loss.some(x=>!Number.isSafeInteger(x))||Math.max(...loss)*25>=2**53)throw Error("unsafe");
 let options=t.s.map(x=>[...opts.get(x),...opts.get(4095^x)]),f=new Uint8Array(cuts.length),stat={high:t.high,s:t.s,nodes:Array(7).fill(0),full:0,banks:[]};
 function bound(extra,paid,r){if(extra>24||paid>budget)return false;let R=24-extra,need=0;for(let x of r){if(x< -10*R)return false;if(x>4*R)need+=Math.ceil((x-4*R)/56)}return need<=R}
 let compat=Array.from({length:6},()=>Array(6));for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){compat[i][j]=options[i].map(x=>options[j].map(y=>{if(x.m&y.m)return false;let extra=0,paid=0;for(let a of x.inds)if(y.z&bits[a]){extra++;paid+=loss[a]}return extra<=24&&paid<=budget}))}
 function rec(i,used,covered,extra,paid,r,idx){stat.nodes[i]++;if(i===6){stat.full++;if(t.high)throw Error('bad full');let named=[...t.s,...t.eq].reduce((s,x)=>s|cb(x),0n),ordinary=((1n<<462n)-1n)^named;for(let q=0;q<2;q++)for(let x of bank[q])if(!(x.m&used)&&!(x.z&covered&ordinary))throw Error('residual candidate');return}for(let q=0;q<30;q++){let x=options[i][q];if(!x||x.m&used||idx.some((a,j)=>!compat[j][i][a][q]))continue;let e=extra,p=paid,rr=r.slice();for(let j of x.inds)if(f[j]++){e++;p+=loss[j];for(let k=0;k<6;k++)rr[k]-=mat[k][j]}if(bound(e,p,rr))rec(i+1,used|x.m,covered|x.z,e,p,rr,[...idx,q]);for(let j of x.inds)f[j]--}}
 rec(0,0n,0n,0,0,r0,[]);out.push(stat);console.log(stat)
}
if(out.reduce((s,x)=>s+x.full,0)!==960)throw Error("full census");return out;

}
console.log(audit(dedup(enumerate())));
```
