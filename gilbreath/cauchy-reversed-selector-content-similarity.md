# Exact integral similarity quotient of reversed Gilbreath selector diagrams

The [isometry quotient](https://github.com/eliottcassidy2000/each-problem/commit/fb46d2d7ea710f3a236b12b0af17ca7629681919) now has an independent [full-block replay](https://github.com/eliottcassidy2000/each-problem/commit/1e7d989dd3ed4201258189665e39128f25ad6de3): 262144 sites, 29% less node allocation, same phase edges and deepest gate. This extends that exact method by also factoring an integer content, with a further 19.2% reduction on eight local full-depth tests.

## Normalize the difference content

Represent a nonconstant integer-valued gate f by handle (id,s,a), f=a+s H_id, where s is nonzero signed integer, H has minimum zero, and gcd of its values is one. Constants have id0, s=0, a=value. For an ordered selector split with children a_i+s_i H_i, compute global minimum L and maximum U, and
    g=gcd_i(a_i−L, s_i)
(over absolute magnitudes; constant child s_i=0).
Since each normalized child is primitive and attains min0, g is precisely gcd of all f-values minus L (the anchors are actual child endpoint values even for negative s). Every child transformed by (f−L)/g or (U−f)/g has integer anchor and scale. Intern the lexicographically smaller child-list with exact date, as in the isometry method. Return handle respectively (id,g,L) or (id,−g,U). This represents the original function exactly, and two nonconstant functions have the same id exactly when they differ by a rational affine transformation with nonzero slope; the sign and integer content remain on their separate handles. All constant branches are still exact terminals. Normalization does not merge distinct ordered selector functions modulo a merely approximate statistic.

For apply, if f and g are a+sH_i and b+tH_j, the absolute difference equals |sH_i−tH_j+a−b|. Strip a common translation/sign and divide the scales and relative offset by q=gcd(s,t,a−b), unless both functions are constants. Cache the normalized exact result. Multiply its resulting scale and anchor by q when reconstructing the answer. This is valid because absolute value is homogeneous, and exact recursive child compositions retain the relative integers. Again no lossy range relaxation. If packing handles, scale needs additional bits; node count improvement does not guarantee total memory improvement. For dyadic-parity gates content is often a power of two, but the exact gcd, not a presumed dyadic form, is required.

## Replay on two existing guard banks

Actual odd primes below500000, first half-gap indices 1000,9000,16000,30000, full239-gap local cones, free unit entry phases, every dyadic ceiling/parity retained. Compare original isometry-only normalization to new similarity normalization. All final gate ranges and 12 deterministic selector evaluations per gate and phase agree.

```
G index old_nodes new_nodes old_cache_misses new_cache_misses
1155 1000 17 10 102 100
1155 9000 537 470 2004 1945
1155 16000 635 525 2071 1957
1155 30000 325 244 1265 1206
15015 1000 11 8 85 83
15015 9000 178 134 990 947
15015 16000 386 312 1141 1085
15015 30000 299 226 1004 959
```
Total 2388→1929 nodes (19.22%), misses8662→8282 (4.39%). This is an engineering-level exact extension only. It has not yet been applied to the multi-million-node hard block or the full 17,43 test, and adds no infinite-depth proof.

## Runnable replay JavaScript

```js
function run(gaps,G,scale,cap=300000){const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),unit=Array.from({length:G},(_,i)=>gcd(i,G)===1),nodes=[{d:-1,c:[],m:0}],intern=new Map(),cache=new Map();let miss=0;
const h=(id,s=1,o=0)=>[id,id?s:0,o],key=v=>v.join(","),range=v=>[v[2]+Math.min(0,v[1]*nodes[v[0]].m),v[2]+Math.max(0,v[1]*nodes[v[0]].m)],add=(v,o,s=1)=>h(v[0],v[1]*s,o+s*v[2]),cmp=(a,b)=>{for(let i=0;i<a.length;i++){let d=a[i]-b[i];if(d)return d}return 0};
function node(d,c){while(c.length>1&&key(c.at(-1))===key(c.at(-2)))c.pop();if(c.length===1)return c[0];let lo=Math.min(...c.map(v=>range(v)[0])),hi=Math.max(...c.map(v=>range(v)[1])),q=1;if(scale){q=0;for(let v of c){q=gcd(q,v[2]-lo);q=gcd(q,v[1])}if(!q)throw Error("zero scale")}let normal=c.map(v=>add(v,-lo/q,1/q)),mirror=c.map(v=>add(v,hi/q,-1/q)); // do exact divisions below
normal=c.map(v=>h(v[0],v[1]/q,(v[2]-lo)/q));mirror=c.map(v=>h(v[0],-v[1]/q,(hi-v[2])/q));
let sg=1,off=lo;if(cmp(normal.flat(),mirror.flat())<=0)c=normal;else{c=mirror;sg=-1;off=hi}let k=d+"|"+c.map(key).join(";"),id=intern.get(k);if(id===undefined){id=nodes.length;nodes.push({d,c,m:(hi-lo)/q});intern.set(k,id);if(id>cap)throw Error("cap")}return h(id,sg*q,off)}
function op(a,b){if(key(a)===key(b))return h(0,1,0);if(!a[0]&&!b[0])return h(0,1,Math.abs(a[2]-b[2]));let o=a[2];a=add(a,-o);b=add(b,-o);if(a[1]<0){a=add(a,0,-1);b=add(b,0,-1)}let q=scale?gcd(gcd(a[1],b[1]),b[2]):1;if(!q)throw Error("zero");a=h(a[0],a[1]/q,a[2]/q);b=h(b[0],b[1]/q,b[2]/q);if(cmp(a,b)>0)[a,b]=[b,a];let k=key(a)+"|"+key(b);if(cache.has(k))return add(cache.get(k),0,q);miss++;let A=nodes[a[0]],B=nodes[b[0]],d=Math.max(A.d,B.d),n=Math.max(A.d===d?A.c.length:0,B.d===d?B.c.length:0),c=[];
for(let i=0;i<n;i++){let av=A.d===d?add(A.c[Math.min(i,A.c.length-1)],a[2],a[1]):a,bv=B.d===d?add(B.c[Math.min(i,B.c.length-1)],b[2],b[1]):b;c.push(op(av,bv))}let v=node(d,c);cache.set(k,v);return add(v,0,q)}
let prev=new Map(unit.flatMap((x,i)=>x?[[i,[]]]:[]));for(let t=0;t<gaps.length;t++){let g0=gaps[t],hi=1;while(hi<g0)hi*=2;let lo=hi===1?1:Math.floor(hi/2)+1;lo+=(lo^g0)&1;hi-=(hi^g0)&1;let nxt=new Map();for(let y=0;y<G;y++){if(!unit[y])continue;let cols=[];for(let g=lo;g<=hi;g+=2){let x=((y-2*g)%G+G)%G;if(!prev.has(x))continue;let z=h(0,1,g),col=[z];for(let old of prev.get(x)){z=op(z,old);col.push(z)}cols.push(col)}if(cols.length){let col=[];for(let j=0;j<=t;j++)col.push(node(t,cols.map(v=>v[j])));nxt.set(y,col)}}prev=nxt}
function value(v,seed){if(!v[0])return v[2];let n=nodes[v[0]],u=((Math.imul(seed+1,2654435761)^Math.imul(n.d+17,1597334677))>>>0)%64;return v[2]+v[1]*value(n.c[Math.min(u,n.c.length-1)],seed)}
return {nodes:nodes.length-1,miss,range:[...prev].map(([p,c])=>[p,c.map(range)]),sample:[...prev].map(([p,c])=>[p,c.map(v=>Array.from({length:12},(_,i)=>value(v,i)))])}}
let isP=new Uint8Array(500000);isP.fill(1);isP[0]=isP[1]=0;
for(let i=2;i*i<isP.length;i++)if(isP[i])for(let j=i*i;j<isP.length;j+=i)isP[j]=0;
let p=[];for(let i=3;i<isP.length;i+=2)if(isP[i])p.push(i);
let gaps=p.slice(1).map((x,i)=>(x-p[i])/2);
for(let G of [1155,15015])for(let t of [1000,9000,16000,30000]){
 let g=gaps.slice(t,t+239),a=run(g,G,false),b=run(g,G,true);
 if(JSON.stringify(a.range)!==JSON.stringify(b.range)||JSON.stringify(a.sample)!==JSON.stringify(b.sample))throw Error("mismatch");
 console.log(G,t,a.nodes,b.nodes,a.miss,b.miss);
}
```
