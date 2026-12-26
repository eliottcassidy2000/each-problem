# Rank25: zero-matching saturation and every repeated-support case with at most five named cuts

Conditional 12-site, twelve edge-disjoint 3-edge forest-menu carrier for Erdős #151. Shapes A matching (2,2,2), B double (3,2), C tree (4), with A+B+C=12. This new result concerns C=3, not unrestricted #151.

## Saturation with no matching

The balanced surplus is 4A+42−14C. At C=3,A=0 it is zero, so every pair of menus has zero common failed balanced cuts. By the previously established exact six-edge component bank, every union is a tree on seven vertices. Therefore the twelve support columns have exact binary Gram G, with diagonal s_i and other entries s_i+s_j−7 where s_i∈{4,5,6}. Write d_i=7−s_i, D=diag(d_i), r=Σ1/d_i, S=Σd_i. Then

    G=D+7 11ᵀ−d1ᵀ−1dᵀ,
    det G=(product d_i)[(n−1)²+(7−S)r].

The determinant formula follows from the two-dimensional matrix determinant lemma with columns 1,d and coefficient matrix [[7,−1],[−1,0]]. For (A,B,C)=(0,9,3), this is 2^9·3^3·11=152064, strictly between 389² and 390². But G=MᵀM for an actual square binary 12×12 support matrix M, so det G must be an integer square. Impossible. The only other zero-surplus mixture (7,0,5) gives −2187, also impossible (independent of its earlier exclusion).

## Two repeated matching cuts cannot coexist

Use the [five-support localization theorem](https://github.com/eliottcassidy2000/each-problem/commit/3c02307c8772ef36139bfce6e51a6fced50f4190). In its nonexceptional branch e(A_i)=4a_i, so a named cut of multiplicity≥2 fails at least nine menus. A multiplicity≥3 is impossible (would require thirteen). Suppose two distinct cuts have multiplicity two. At least six of the twelve menus fail both, consuming eighteen physical edges internal to both cuts. For representatives of intersection t, the available shared internal edges number 2 binom(t,2)+2 binom(6−t,2); at t=2,3,4 this is at most fourteen. Thus t=1 or5, and the shared-edge budget is twenty.

But the four matching menus named by the two cuts cannot fail the other cut: their support intersection with either other shore is odd. Each of those four menus uses exactly two edges inside one of the five-site common cells. Those eight distinct physical edges are *additional* to the eighteen used by the six jointly failed menus. Twenty cannot pay twenty-six. This excludes two repeated supports without any residual-menu search.

If the exceptional five-support trade occurs, the common literal five-site core X gives two edges in K_X per matching, so at most five matching menus can occur, regardless of trade parameter h. (A complement orientation for a repeated named support is impossible in this geometry only after the following justification: a literal complement-supported matching on the same cut would share ten failure cuts with the original, whereas their twenty-edge capacity / exact pair count imposes that all ten must be named. In the exceptional star trade all ten named cuts are the A and B cuts; at least one common failure outside these ten occurs since any matching on X+y, together with a complementary perfect matching, has ten failure cuts from choosing three of six edge pairs, and all ten would have to include all four other A cuts. Such an A cut intersects X+y in five sites, so the original matching cannot fail there. Thus complementary repetition is impossible.) With all orientations fixed, six or more matching menus consume more than the ten K_X edges.

Consequently in C=3,A≥6 with at most five distinct unordered matching cuts, only A=6 with five named supports of profile (2,1,1,1,1) can remain, outside the star trade. Here complementary literal supports are impossible since their joint failure count is ten but at most five cuts are nonsingleton.

## Exact finite closure for the remaining six-matching repeated case

Use the [full five-matching support census](https://github.com/eliottcassidy2000/each-problem/commit/d255b63aff1e0616d088284019584cc59850fdcb). For distinct literal supports in a five-named-cut bank, either all support pairs meet in four or five sites with at most one common failure, or an F=3/4 pair determines the three other named cuts. This reduction depends only on the number of distinct named cuts, not on the number of menus, so applies here unchanged. In the first case enumerate the 95 canonical five-support Venn types and each of five choices of repeated role (475 cases). In the second case enumerate four two-colored path/cycle pair types, eight orientations of the three remaining cuts and five choices of repeated role (160 cases). Enumerate all six actual perfect matchings with disjoint physical edges, disjoint hit masks on ordinary cuts, named-cut quotas (9,5,5,5,5). There are 960 matching banks in the first branch, zero in the second. In every one of the 960, **no residual admissible menu** exists at all, so no entire 12-menu obstruction can exist.

Repeated support cases with C=3 and A≥6 are thus excluded whenever there are at most five distinct named cuts. The remaining C=3 cases with A≥6 require at least six distinct named cuts and a new harmonic localization or another physical certificate.

## Standalone replay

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
let E=Y.flatMap((t,j)=>t.s.map((_,i)=>({...t,repeat:i,count:[j,i]})));
let p=pairTypes(setup);
let Z=p.flatMap((t,k)=>Array.from({length:8},(_,b)=>({count:[k,b],s:[t.A.s,t.B.s,...t.C.map((c,i)=>b>>i&1?4095^c:c)],fixed:[t.A.m,t.B.m]}))).flatMap(t=>t.s.map((_,i)=>({...t,repeat:i,count:[...t.count,i]})));
let out=[];
for(let bank of [E,Z]){
 let a=generalSearch(setup,bank,6,3,3,t=>({supports:[...t.s,t.s[t.repeat]],target:t.s.map((_,i)=>i===t.repeat?9:5)}));
 out.push({types:bank.length,tries:a.reduce((s,v)=>s+v.tries,0),empty:a.reduce((s,v)=>s+v.empty,0),nodes:a.reduce((s,v)=>s+v.nodes,0),maxcand:Math.max(...a.map(v=>v.maxcand)),sol:a.filter(v=>v.sol.length)});
}
console.log(out); if(out[0].tries!==960||out[0].empty!==960||out[0].maxcand||out[0].nodes||out[1].tries||out.some(t=>t.sol.length))throw Error("replay");
```
