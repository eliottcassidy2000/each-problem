# Rank25 three-tree branch: six or fewer distinct matching support names are impossible for all A>=7

Extend the [complete (6,3,3) carrier exclusion](https://github.com/eliottcassidy2000/each-problem/commit/b72efb8189a4cbe8ad357efc0e056d15bc2fac83) and [at-most-five named support exclusion](https://github.com/eliottcassidy2000/each-problem/commit/11f9caa89c2c53ecbe067e2ad21d97c20f833e88). Restricted carrier: twelve 3-edge edge-disjoint forest menus on 12 named sites. A matchings, B double menus, C=3 trees, A+B=9. The harmonic identity is Ke=4 sum_{matching menus M} K(·,cut(M)); surplus e is nonnegative integer with total 4A. Supports are unordered balanced cuts, but literal matchings on both shores are included.

## Six distinct names, arbitrary multiplicities

For A=7,8,9 and exactly six distinct names S, the Cramer price P on S from K|_S is unchanged by multiplicities: P=1 there, so sum(e(P−1))=0 still. If the price is strictly localizing, all ordinary cuts have unique failures; choose one matching on each of the six named supports. This bank is impossible by the previous [282 strict close charts](https://github.com/eliottcassidy2000/each-problem/commit/cf6427261896758d471b517ab6697abf026342d5) and [seven far-pair types](https://github.com/eliottcassidy2000/each-problem/commit/0f0018a71e7f3594d0f0ae56769304c2755b2a00). No residual menus are needed for that exclusion. The low-folded-degree row bound in the complete six-matching result and its high-degree chart audit apply to the six distinct names, independently of copies. The latter gives exactly eight nonstrict support families. They were independently regenerated.

For each of the eight, enumerate all weak compositions of A−6 into six slots, represented by nondecreasing repeat indices: six,21,56 choices for A=7,8,9. At each partial matching bank let a(X)=max(0,f(X)−1), R=4A−sum a. Necessarily e−a>=0, with total R. Use the exact Cramer price tariff and the six-row residual supply quota
```
sum a(X)(pmax−(P(X)−1)) <= 4A*pmax,
k_i=60[4 sum_{M}K(A_i,cut(M))−(Ka)(A_i)],
k_i >= −10 R,
sum_i max(0,ceil((k_i−4R)/56)) <= R.
```
The sum in k_i counts repeated support names with multiplicity. The quota is over six distinct rows so a residue unit can be charged only once to its self coordinate. Since off-diagonal K<=4/60, each residual unit contributes <=4 elsewhere and <=60 on its own row. Repeated roles within a bank are ordered by their 30 physical matching choices to avoid duplicate menus; every actual bank can be sorted this way. Literal support complements are kept, and exact edge disjointness is checked.

## Result
|A|charts|partial recursion nodes|full physical banks|
|---:|---:|---:|---:|
|7|48|221412|0|
|8|168|775698|0|
|9|448|2086672|0|

Every case fails before residual double/tree menus are examined. Combined with prior exclusion at most five distinct supports, all C=3 candidates have A>=7 AND at least seven distinct unordered matching supports. This is a genuine restricted improvement; C<=2 and the remaining seven-to-nine distinct-name banks remain open. No unrestricted Erdős #151 claim.

## Exact standalone replay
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
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}

function audit(T){
let {cuts,cb,bank,M}=setup(),bits=cuts.map((_,i)=>1n<<BigInt(i)),pc=x=>{let n=0;while(x){x&=x-1;n++}return n},K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)];
let opts=new Map;for(let [s,list] of M)opts.set(s,list.map(x=>({...x,inds:cuts.map((_,i)=>i).filter(i=>x.z&bits[i])})));
let out=[];
for(let t of T)for(let reps of patterns){
 let S=[...t.s,...reps.map(i=>t.s[i])],N=S.length,total=4*N,D=BigInt(t.d),w=t.w.map(BigInt),weights=cuts.map(x=>t.s.reduce((z,a,i)=>z+w[i]*BigInt(K(a,x)),0n)-60n*D),max=weights.reduce((a,b)=>a>b?a:b),loss=weights.map(x=>Number(max-x)),budget=Number(BigInt(total)*max),mat=t.s.map(a=>cuts.map(b=>K(a,b))),r0=t.s.map(a=>4*S.reduce((z,b)=>z+K(a,b),0));
 if(!Number.isSafeInteger(budget)||loss.some(x=>!Number.isSafeInteger(x))||Math.max(...loss)*(total+1)>=2**53)throw Error("unsafe");
 let options=S.map(x=>[...opts.get(x),...opts.get(4095^x)]),f=new Uint8Array(cuts.length),stat={high:t.high,s:t.s,reps,nodes:Array(N+1).fill(0),full:0,maybe:0,banks:[]};
 function bound(extra,paid,r){if(extra>total||paid>budget)return false;let R=total-extra,need=0;for(let x of r){if(x< -10*R)return false;if(x>4*R)need+=Math.ceil((x-4*R)/56)}return need<=R}
 let compat=Array.from({length:N},()=>Array(N));for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){compat[i][j]=options[i].map((x,q)=>options[j].map((y,r)=>{if(x.m&y.m||S[i]===S[j]&&q>=r)return false;let extra=0,paid=0;for(let a of x.inds)if(y.z&bits[a]){extra++;paid+=loss[a]}return extra<=total&&paid<=budget}))}
 function rec(i,used,covered,extra,paid,r,idx){stat.nodes[i]++;if(i===N){stat.full++;if(t.high){if(stat.banks.length<3)stat.banks.push(idx);return}let named=[...t.s,...t.eq].reduce((s,x)=>s|cb(x),0n),ordinary=((1n<<462n)-1n)^named;let nc=0;for(let q=0;q<2;q++)for(let x of bank[q])if(!(x.m&used)&&!(x.z&covered&ordinary))nc++;if(nc){stat.maybe++;if(stat.banks.length<3)stat.banks.push({idx,nc})}return}for(let q=0;q<30;q++){let x=options[i][q];if(!x||x.m&used||idx.some((a,j)=>!compat[j][i][a][q]))continue;let e=extra,p=paid,rr=r.slice();for(let j of x.inds)if(f[j]++){e++;p+=loss[j];for(let k=0;k<6;k++)rr[k]-=mat[k][j]}if(bound(e,p,rr))rec(i+1,used|x.m,covered|x.z,e,p,rr,[...idx,q]);for(let j of x.inds)f[j]--}}
 rec(0,0n,0n,0,0,r0,[]);out.push(stat)
}
return out
}

let patterns=[];function p(a,j,d){if(!d){patterns.push(a);return}for(let k=j;k<6;k++)p([...a,k],k,d-1)}p([],0,2);p([],0,3);
const T=dedup(enumerate());
let a=[...audit(T)];patterns=Array.from({length:6},(_,i)=>[i]);a.push(...audit(T));
for(let A=7;A<=9;A++) {let t=a.filter(x=>x.reps.length===A-6),v=t.reduce((r,x)=>r+x.nodes.reduce((b,c)=>b+c,0),0);
if(t.length!==[48,168,448][A-7]||v!==[221412,775698,2086672][A-7]||t.some(x=>x.full))throw Error("replay"); console.log(A,t.length,v);}

```
