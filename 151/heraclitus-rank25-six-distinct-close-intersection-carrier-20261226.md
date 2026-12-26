# Rank25 C=3,A=6: all six-distinct support banks with literal intersections 4 or 5 excluded

This closes the next restricted branch after [the repeated-support closure](https://github.com/eliottcassidy2000/each-problem/commit/11f9caa89c2c53ecbe067e2ad21d97c20f833e88). There are twelve edge-disjoint menus of three edges each on 12 physical sites, six matchings, three double and three tree. Six distinct unordered matching cuts, literal supports pairwise intersect in four or five sites. Surplus e totals 24, and by the [highest harmonic identity](https://github.com/eliottcassidy2000/each-problem/commit/3c02307c8772ef36139bfce6e51a6fced50f4190), Ke=4K1_S where S is the six named support cuts and K(X,Y)=(-1)^t/binom(6,t). None of this assumes unrestricted #151.

## Partition and exact price

The Venn census is complete: fix A, construct the earlier 95 canonical five-support types, append a sixth six-set meeting all previous sets in 4 or5, record the 64 Venn cell counts, then quotient by permutations of support roles. There are 1896 ordered extension signatures and 291 canonical types. On each type form the six-by-six matrix M=60K|_S (strict diagonal dominance). Let D=det M>0 and integer Cramer numerators w_i for M w=60D 1. Define scaled price P(X)=Σ_i w_i·60K(A_i,X)/(60D). Thus P=1 on S, and the harmonic identity gives Σ_X e(X)(P(X)−1)=0. Every price comparison is integral.

For 282 types the maximum outside S is strictly less than one. All surplus is then confined to S; all ordinary cuts fail exactly once. Exhaustive physical matching assignment finds **zero** compatible six-matching banks.
For five types the maximum is exactly one. Surplus is confined to the named cuts and outside equality bank. Relax all these named/equality failure quotas to twelve and retain ordinary-cut uniqueness. Exactly 960 matching banks survive (all in one type), but every one admits zero compatible residual menus. No exact cover nodes are needed.

The four remaining types have price maximum above one. Here perfect localization is impossible via this specific price, but the surplus cannot pay for bad overlaps. At any partial physical matching assignment let f(X) count its failures, a(X)=max(0,f(X)−1), E=Σa, Q=Σa(X)(P(X)−1). Since e≥a pointwise and Σe=24, necessarily
    E≤24 and Q+(24−E) max_X(P(X)−1) ≥0.
This is a rigorous upper bound on the best possible completion, even allowing unrestricted location of all remaining surplus. Therefore we may prune each partial bank that violates it. The four physical charts give respectively 2670, 3606, 2022, 990 rejected branches (144 of 3606 fail E≤24; all others fail the price). No full six-matching bank reaches the residual menu stage. The check keeps the actual edge-mask and failed-cut banks, not just abstract Gram profiles.

This excludes **all 291 charts**, including the nine for which strict price localization fails. The next unresolved C=3,A=6 target requires a pair of distinct literal supports meeting in at most three sites. A≥7 with six or more distinct names remains separate.

## Replay
```js
const notify=()=>{};
function setup(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}; const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),cutIx=new Map(cuts.map((x,i)=>[x,i]));const cb=x=>1n<<BigInt(cutIx.get(x&1?x:4095^x));let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let bank=[[],[],[]],M=new Map();for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let x={s,m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z};bank[n-4].push(x);if(n===6){if(!M.has(s))M.set(s,[]);M.get(s).push(x)}}return {cuts,cutIx,cb,bank,M}}
function types3(){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6);let A=63,map=new Map();for(let B of six)if([4,5].includes(pc(A&B))){for(let C of six)if([4,5].includes(pc(A&C))&&[4,5].includes(pc(B&C))){let count=Array(8).fill(0);for(let i=0;i<12;i++)count[(A>>i&1)|2*(B>>i&1)|4*(C>>i&1)]++;let key=count.join(",");if(!map.has(key))map.set(key,{A,B,C,count})}}return [...map.values()]}
function gettypes4(types){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6),map=new Map();for(let t of types)for(let D of six)if([t.A,t.B,t.C].every(x=>[4,5].includes(pc(x&D)))){let s=[t.A,t.B,t.C,D],count=Array(16).fill(0);for(let i=0;i<12;i++)count[s.reduce((a,x,j)=>a|((x>>i&1)<<j),0)]++;let key=count.join(",");if(!map.has(key))map.set(key,{s,count})}return [...map.values()]}
function canonTypes(types,k){let p=[];function rec(a,r){if(!r.length){p.push(a);return}for(let i=0;i<r.length;i++)rec([...a,r[i]],r.filter((_,j)=>i!==j))}rec([],Array.from({length:k},(_,i)=>i));let map=new Map();for(let t of types){let keys=p.map(q=>{let a=Array(1<<k).fill(0);for(let i=0;i<a.length;i++){let j=q.reduce((r,v,k)=>r|((i>>v&1)<<k),0);a[j]=t.count[i]}return a.join(",")});keys.sort();if(!map.has(keys[0]))map.set(keys[0],t)}return [...map.values()]}
function gettypes5(types){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6),map=new Map();for(let t of types)for(let D of six)if(t.s.every(x=>[4,5].includes(pc(x&D)))){let s=[...t.s,D],count=Array(32).fill(0);for(let i=0;i<12;i++)count[s.reduce((a,x,j)=>a|((x>>i&1)<<j),0)]++;let key=count.join(",");if(!map.has(key))map.set(key,{s,count})}return [...map.values()]}
function pairTypes(setup){let {cuts,cb,bank,M}=setup(),A=M.get(63)[0],pc=x=>{let n=0;while(x){x&=x-1n;n++}return n},E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push([i,j]);function key(A,B){let adj=Array.from({length:12},()=>[]);for(let k=0;k<66;k++){let a=1n<<BigInt(k);if(A.m&a||B.m&a){let c=A.m&a?0:1,[i,j]=E[k];adj[i].push([j,c]);adj[j].push([i,c])}}let vis=Array(12).fill(false),s=[];for(let i=0;i<12;i++)if(!vis[i]){let Q=[i],c=[0,0],d=[];vis[i]=true;for(let j=0;j<Q.length;j++){let v=Q[j];d.push(adj[v].length);for(let [w,t] of adj[v]){c[t]++;if(!vis[w]){vis[w]=true;Q.push(w)}}}s.push([Q.length,c[0]/2,c[1]/2,d.every(x=>x===2)?1:0].join(","))}return s.sort().join(";")}
let map=new Map();for(let B of bank[2])if(!(A.m&B.m)){let z=A.z&B.z,F=pc(z),S=cb(A.s)|cb(B.s),other=z&~S;if((F===3||F===4)&&pc(other)===3){let k=key(A,B);if(!map.has(k)){let C=cuts.filter((_,i)=>other>>BigInt(i)&1n);map.set(k,{A:{s:A.s,m:A.m.toString(),z:A.z.toString()},B:{s:B.s,m:B.m.toString(),z:B.z.toString()},C,key:k,F})}}}return [...map.values()]}
function generalSearch(setup,types,m,B,C,namedFn){let {cuts,cutIx,cb,bank,M}=setup(),all=(1n<<462n)-1n,bits=cuts.map((_,i)=>1n<<BigInt(i)),results=[];for(let t of types){let {supports,target}=namedFn(t),marks=[...new Set(supports.map(cb))],Z=marks.reduce((a,b)=>a|b),non=all^Z,stat={tries:0,empty:0,nodes:0,maxcand:0,sol:[]};
function branch(i,used,covered,counts,chosen){if(i===m){stat.tries++;let cand=[];for(let q=0;q<2;q++)for(let x of bank[q])if(!(x.m&used)&&!(x.z&covered)){let flags=marks.map(z=>+(!!(x.z&z)));if(flags.every((f,i)=>f<=counts[i]))cand.push({...x,z:x.z&non,flags,q})}stat.maxcand=Math.max(stat.maxcand,cand.length);let missing=non^covered,union=cand.reduce((s,x)=>s|x.z,0n);if((union&missing)!==missing){stat.empty++;return false}
function rec(miss,used,q,c,arr,S){stat.nodes++;if(!q[0]&&!q[1])return miss===0n&&c.every(x=>!x)?S:null;let best=null;for(let i=0;i<462;i++)if(miss&bits[i]){let arr2=arr.filter(x=>x.z&bits[i]);if(!arr2.length)return null;if(!best||arr2.length<best.length)best=arr2;if(best.length===1)break}if(!best)return null;for(let x of best){let qq=q.slice(),cc=c.map((v,i)=>v-x.flags[i]);qq[x.q]--;if(qq[x.q]<0||cc.some(v=>v<0))continue;let mm=miss^x.z,uu=used|x.m,next=arr.filter(y=>!(y.m&uu)&&!(y.z&x.z)&&qq[y.q]>0&&y.flags.every((v,i)=>v<=cc[i]));let out=rec(mm,uu,qq,cc,next,[...S,x]);if(out)return out}return null}
let sol=rec(missing,used,[C,B],counts,cand,[]);if(sol){stat.sol.push({chosen:chosen.map(x=>x.m.toString()),sol:sol.map(x=>x.m.toString())});return true}return false}
for(let x of M.get(supports[i]))if((!t.fixed||i>=t.fixed.length||x.m.toString()===t.fixed[i])&&!(x.m&used)&&!(x.z&covered)){let cc=counts.map((v,j)=>v-+(!!(x.z&marks[j])));if(cc.some(v=>v<0))continue;if(branch(i+1,used|x.m,covered|(x.z&non),cc,[...chosen,x]))return true}return false}
branch(0,0n,0n,target,[]);results.push({type:t.count,...stat});notify({tries:stat.tries,empty:stat.empty,nodes:stat.nodes,maxcand:stat.maxcand,sol:stat.sol.length})}return results}

let T=types3(),V=gettypes4(T),W=canonTypes(V,4),X=gettypes5(W),Y=canonTypes(X,5);
function gettypes6(types){let pc=x=>{let n=0;while(x){x&=x-1;n++}return n},six=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6),map=new Map();for(let t of types)for(let D of six)if(t.s.every(x=>[4,5].includes(pc(x&D)))){let s=[...t.s,D],count=Array(64).fill(0);for(let i=0;i<12;i++)count[s.reduce((a,x,j)=>a|((x>>i&1)<<j),0)]++;let key=count.join(",");if(!map.has(key))map.set(key,{s,count})}return [...map.values()]}
let F=gettypes6(Y),G=canonTypes(F,6);
let pc=x=>{let n=0;while(x){x&=x-1;n++}return n};

function determinant(M){M=M.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6);
function K(a,b){let h=pc(a&b);return [60n,-10n,4n,-3n,4n,-10n,60n][h]}
let strict=[],tie=[],bad=[];
for(let t of G){let M=t.s.map(a=>t.s.map(b=>K(a,b))),D=determinant(M);if(D<=0n)throw Error("det");let w=t.s.map((a,i)=>determinant(M.map(r=>r.map((x,j)=>j===i?60n:x))));let mx=-1000n*D,eq=[];for(let x of cuts){if(t.s.includes(x)||t.s.includes(4095^x))continue;let s=t.s.reduce((z,a,i)=>z+w[i]*K(a,x),0n);if(s>mx){mx=s;eq=[x]}else if(s===mx)eq.push(x)}
 if(mx<60n*D)strict.push(t);else if(mx===60n*D)tie.push({...t,eq});else bad.push({...t,eq})}
console.log({strict:strict.length,tie:tie.length,bad:bad.length});
let out=generalSearch(setup,strict,6,3,3,t=>({supports:t.s,target:Array(6).fill(5)}));
let result={types:strict.length,tries:out.reduce((s,v)=>s+v.tries,0),empty:out.reduce((s,v)=>s+v.empty,0),nodes:out.reduce((s,v)=>s+v.nodes,0),maxcand:Math.max(...out.map(v=>v.maxcand)),sol:out.filter(v=>v.sol.length)};
console.log(result);if(strict.length!==282||tie.length!==5||bad.length!==4||result.tries!==0)throw Error("strict");
function tieSearch(setup,types,m,B,C,namedFn){let {cuts,cutIx,cb,bank,M}=setup(),all=(1n<<462n)-1n,bits=cuts.map((_,i)=>1n<<BigInt(i)),results=[];for(let t of types){let {supports,target,named=supports}=namedFn(t),marks=[...new Set(named.map(cb))],Z=marks.reduce((a,b)=>a|b),non=all^Z,stat={tries:0,empty:0,nodes:0,maxcand:0,sol:[]};
function branch(i,used,covered,counts,chosen){if(i===m){stat.tries++;let cand=[];for(let q=0;q<2;q++)for(let x of bank[q])if(!(x.m&used)&&!(x.z&covered)){let flags=marks.map(z=>+(!!(x.z&z)));if(flags.every((f,i)=>f<=counts[i]))cand.push({...x,z:x.z&non,flags,q})}stat.maxcand=Math.max(stat.maxcand,cand.length);let missing=non^covered,union=cand.reduce((s,x)=>s|x.z,0n);if((union&missing)!==missing){stat.empty++;return false}
function rec(miss,used,q,c,arr,S){stat.nodes++;if(!q[0]&&!q[1])return miss===0n&&c.every(x=>!x)?S:null;let best=null;for(let i=0;i<462;i++)if(miss&bits[i]){let arr2=arr.filter(x=>x.z&bits[i]);if(!arr2.length)return null;if(!best||arr2.length<best.length)best=arr2;if(best.length===1)break}if(!best)return null;for(let x of best){let qq=q.slice(),cc=c.map((v,i)=>v-x.flags[i]);qq[x.q]--;if(qq[x.q]<0||cc.some(v=>v<0))continue;let mm=miss^x.z,uu=used|x.m,next=arr.filter(y=>!(y.m&uu)&&!(y.z&x.z)&&qq[y.q]>0&&y.flags.every((v,i)=>v<=cc[i]));let out=rec(mm,uu,qq,cc,next,[...S,x]);if(out)return out}return null}
let sol=null; /* union test only */if(sol){stat.sol.push({chosen:chosen.map(x=>x.m.toString()),sol:sol.map(x=>x.m.toString())});return true}return false}
for(let x of M.get(supports[i]))if((!t.fixed||i>=t.fixed.length||x.m.toString()===t.fixed[i])&&!(x.m&used)&&!(x.z&covered)){let cc=counts.map((v,j)=>v-+(!!(x.z&marks[j])));if(cc.some(v=>v<0))continue;if(branch(i+1,used|x.m,covered|(x.z&non),cc,[...chosen,x]))return true}return false}
branch(0,0n,0n,target,[]);results.push({type:t.count,...stat});notify({tries:stat.tries,empty:stat.empty,nodes:stat.nodes,maxcand:stat.maxcand,sol:stat.sol.length})}return results}


{
 let r=tieSearch(setup,tie,6,3,3,t=>({supports:t.s,named:[...t.s,...t.eq],target:Array(6+t.eq.length).fill(12)}));
 if(r.reduce((s,x)=>s+x.tries,0)!==960||r.some(x=>x.tries!==x.empty||x.maxcand||x.nodes||x.sol.length))throw Error("tie");
 console.log("tie complete");
}
{
const T=bad;
let {cuts,cb,bank,M}=setup(),all=(1n<<462n)-1n,bit=cuts.map((_,i)=>1n<<BigInt(i)),out=[];
function det(M){M=M.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let pc=x=>{let n=0;while(x){x&=x-1;n++}return n};function K(a,b){return [60n,-10n,4n,-3n,4n,-10n,60n][pc(a&b)]}
for(let t of T){
 let C=t.s.map(a=>t.s.map(b=>K(a,b))),D=det(C),w=t.s.map((a,i)=>det(C.map(r=>r.map((x,j)=>j===i?60n:x))));
 let weights=cuts.map(x=>t.s.reduce((z,a,i)=>z+w[i]*K(a,x),0n)-60n*D),max=weights.reduce((a,b)=>a>b?a:b),stat={support:t.s,tries:0,surplusFail:0,priceFail:0,unionFail:0,left:0};
 let options=t.s.map(x=>M.get(x).map(y=>({...y,indices:cuts.map((_,i)=>i).filter(i=>y.z&bit[i])}))),f=new Uint8Array(cuts.length);
 function rec(i,used,covered,extra,price){
 if(i===6){stat.tries++;if(extra>24){stat.surplusFail++;return}if(price+BigInt(24-extra)*max<0n){stat.priceFail++;return}
 let union=0n;for(let q=0;q<2;q++)for(let x of bank[q])if(!(x.m&used))union|=x.z;
 if((union|covered)!==all){stat.unionFail++;return}
 stat.left++;return}
 for(let x of options[i])if(!(x.m&used)){let e=extra,p=price;for(let j of x.indices){if(f[j]++){e++;p+=weights[j]}}if(e<=24&&p+BigInt(24-e)*max>=0n)rec(i+1,used|x.m,covered|x.z,e,p);else{if(e>24)stat.surplusFail++;else stat.priceFail++}for(let j of x.indices)f[j]--}
 }rec(0,0n,0n,0,0n);out.push(stat);console.log(stat)
}if(out.some(x=>x.tries||x.left))throw Error("bad");
}
```
