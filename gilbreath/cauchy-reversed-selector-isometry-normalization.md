# Exact isometry quotient for reversed Gilbreath gate diagrams

Source: [reverse selector diagrams through 11,534,336](https://github.com/eliottcassidy2000/each-problem/commit/27ca47e282238311b015e5f88ee2af91428fd62c). The source keeps complete multivalued selector functions and can still hit a several-million-node table. Here is an exact additional quotient, preserving numerical values while sharing functions related by a common integer translation or reflection. It is not the earlier lossy interval-hull relaxation.

## Exact normalized handle

Store a nonconstant integer-valued function f of reversed selectors as a handle (id,epsilon,a), with epsilon=±1 and f=a+epsilon H_id. The normalized node H_id has min0 and finite width w=max H_id; constants all use one terminal id0. For a fresh split with ordered child functions c_i, clamp trailing repeated children exactly as the source, and suppress single-child splits. Compute L=min_i min c_i and U=max_i max c_i. Normalize every child in the two ways c_i−L and U−c_i. Choose the lexicographically first of the two lists of already-normalized child handles, and intern it with the exact selector date. The outer handle is respectively (id,+1,L) or (id,−1,U). This represents the original function exactly. Canonical child handles make the normalized lists exact keys, not hash-only approximations. For a nonconstant node the two lists cannot encode the same function, since that would force pointwise equality with its complement and hence constancy. Thus two functions have the same normalized id iff they differ by a global integer isometry (restriction to named ordered selectors retained). The argument is induction on the newest selector date.

For the absolute-difference apply routine, subtract the first operand's offset from both operands; optionally reflect both; optionally exchange them. All three operations leave |f−g| unchanged. The resulting cache key keeps both exact normalized IDs, orientations, and the relative offset. Descend on the newer variable, with the same selector on ties, and reconstruct each child under its outer affine handle before the recursive call. Normalize the result as above. Induction proves exact agreement of the new and ordinary diagram at every selector assignment. The numeric range is read by the outer handle and width; no interval hull is substituted for the function. In particular min/max <=1 is precisely the required apex guard, even if normalized ID itself does not determine absolute height.

## Actual prime-tape replay

Sieve actual odd primes below 500000, starting at prime3, and form original half-gaps. At every gap keep just the dyadic half-gap bucket and its parity as in the source. Start from every unit phase of the indicated G; every subsequent endpoint must be a unit too. Take 239 gaps per local window, enough to test row238. The following independent local replays use no external warmup guard or right extension; they are thus conservative for the selected windows. All gate ranges at every surviving final phase, and 12 deterministic complete-selector assignments at every final gate/phase, agree between ordinary and isometry-normalized implementations. All tested apex maxima <=1.

```
G       first_gap_idx  ordinary_nodes  normalized_nodes  ordinary_apply_misses  normalized_apply_misses  final_phases  apex_max
1155 1000 75 17 99 102 1 0
1155 9000 1186 537 2126 2004 1 1
1155 16000 1398 635 2356 2071 1 1
1155 30000 849 325 1403 1265 3 0
15015 1000 48 11 81 85 1 0
15015 9000 591 178 1078 990 1 1
15015 16000 930 386 1342 1141 1 1
15015 30000 746 299 1104 1004 3 0
451605 1000 75 17 99 102 1 0
451605 9000 1244 562 2188 2069 1 1
451605 16000 1104 442 1711 1462 1 1
451605 30000 792 310 1218 1126 3 0
```

12 full windows: total distinct ordinary nodes 9038; normalized nodes 3719, a 58.85% reduction; apply misses 14805 vs13421 (9.35% reduction). Separate 42 short-window tests at G=105,1155 and lengths16,24,32 agree on every gate range; total nodes 6337 vs2336 (63.14% reduction). These are allocations within independent local windows, not peak memory of the large C++ program. No claim that the normalized implementation cannot grow exponentially; a full existing 16M replay or new high-index certificate has not been run.

## Replay (JavaScript)

```js
function run(gaps,G,gauge,cap=200000){const gcd=(a,b)=>b?gcd(b,a%b):a;let unit=Array.from({length:G},(_,i)=>gcd(i,G)===1),nodes=[{d:-1,c:[],m:0}],intern=new Map(),cache=new Map(),miss=0;
const h=(id,s=1,o=0)=>[id,id?s:1,o],key=v=>v.join(","),range=v=>gauge?[v[2]+Math.min(0,v[1]*nodes[v[0]].m),v[2]+Math.max(0,v[1]*nodes[v[0]].m)]:[v[2]+(v[0]?nodes[v[0]].lo:0),v[2]+nodes[v[0]].m];const add=(v,o,s=1)=>h(v[0],v[1]*s,o+s*v[2]);const cmp=(a,b)=>{for(let i=0;i<a.length;i++){let d=a[i]-b[i];if(d)return d}return 0};
function node(d,c){while(c.length>1&&key(c.at(-1))===key(c.at(-2)))c.pop();if(c.length===1)return c[0];let lo=Math.min(...c.map(v=>range(v)[0])),hi=Math.max(...c.map(v=>range(v)[1])),sp=hi-lo,sg=1,off=0;
 if(gauge){let normal=c.map(v=>add(v,-lo)),mirror=c.map(v=>add(v,hi,-1));if(cmp(normal.flat(),mirror.flat())<=0){c=normal;off=lo}else{c=mirror;sg=-1;off=hi}}
 else { // ordinary absolute terminals represented as offsets, node range minimum can be nonzero
  off=0;sp=hi;
 }
 let k=d+"|"+c.map(key).join(";"),id=intern.get(k);
 if(id===undefined){id=nodes.length;nodes.push({d,c,m:sp,lo:gauge?0:lo});intern.set(k,id);if(nodes.length>cap)throw Error("cap")}
 return h(id,sg,off);
}
function rng(v){if(gauge||!v[0])return range(v);return [nodes[v[0]].lo,nodes[v[0]].m]}
function op(a,b){if(key(a)===key(b))return h(0,1,0);if(!a[0]&&!b[0])return h(0,1,Math.abs(a[2]-b[2]));
 if(gauge){let o=a[2];a=add(a,-o);b=add(b,-o);if(a[1]<0){a=add(a,0,-1);b=add(b,0,-1)}}
 if(cmp(a,b)>0)[a,b]=[b,a];let k=key(a)+"|"+key(b);if(cache.has(k))return cache.get(k);miss++;
 let A=nodes[a[0]],B=nodes[b[0]],d=Math.max(A.d,B.d),n=Math.max(A.d===d?A.c.length:0,B.d===d?B.c.length:0),c=[];
 for(let i=0;i<n;i++){let av=A.d===d?add(A.c[Math.min(i,A.c.length-1)],a[2],a[1]):a,bv=B.d===d?add(B.c[Math.min(i,B.c.length-1)],b[2],b[1]):b;c.push(op(av,bv))}
 let v=node(d,c);cache.set(k,v);return v;
}
let prev=new Map(unit.flatMap((x,i)=>x?[[i,[]]]:[])),peak=0;for(let t=0;t<gaps.length;t++){let g0=gaps[t],hi=1;while(hi<g0)hi*=2;let lo=hi===1?1:Math.floor(hi/2)+1;lo+=(lo^g0)&1;hi-=(hi^g0)&1;let nxt=new Map();for(let y=0;y<G;y++){if(!unit[y])continue;let cols=[];for(let g=lo;g<=hi;g+=2){let x=((y-2*g)%G+G)%G;if(!prev.has(x))continue;let z=h(0,1,g),col=[z];for(let old of prev.get(x)){z=op(z,old);col.push(z)}cols.push(col)}if(cols.length){let col=[];for(let j=0;j<=t;j++)col.push(node(t,cols.map(v=>v[j])));nxt.set(y,col)}}prev=nxt;peak=Math.max(peak,prev.size)}
function value(v,seed){if(!v[0])return v[2];let n=nodes[v[0]],u=((Math.imul(seed+1,2654435761)^Math.imul(n.d+17,1597334677))>>>0)%64;return v[2]+v[1]*value(n.c[Math.min(u,n.c.length-1)],seed)};let sample=[...prev].map(([p,col])=>[p,col.map(v=>Array.from({length:12},(_,i)=>value(v,i)))]);return {nodes:nodes.length-1,miss,peak,sample,range:[...prev].map(([p,col])=>[p,col.map(rng)])}}
let isP=new Uint8Array(500000);isP.fill(1);isP[0]=isP[1]=0;
for(let i=2;i*i<isP.length;i++)if(isP[i])for(let j=i*i;j<isP.length;j+=i)isP[j]=0;
let p=[];for(let i=3;i<isP.length;i+=2)if(isP[i])p.push(i);
let gaps=p.slice(1).map((x,i)=>(x-p[i])/2);
for(let G of [1155,15015,451605])for(let t of [1000,9000,16000,30000]){
 let g=gaps.slice(t,t+239),a=run(g,G,false,300000),b=run(g,G,true,300000);
 if(JSON.stringify(a.range)!==JSON.stringify(b.range)||JSON.stringify(a.sample)!==JSON.stringify(b.sample))throw Error("mismatch");
 let apex=a.range.reduce((m,[p,col])=>Math.max(m,col.at(-1)[1]),0);
 if(apex>1)throw Error("local failure");
 console.log(G,t,a.nodes,b.nodes,a.miss,b.miss,a.range.length,apex);
}
```

The normalized apply calculation is completely exact in the finite integer domain. Absolute-value gate algebra, not just parity or range, is the invariant. This strengthens the available finite verification engine but is not a proof of Gilbreath or an extension of the 16M covered range.
