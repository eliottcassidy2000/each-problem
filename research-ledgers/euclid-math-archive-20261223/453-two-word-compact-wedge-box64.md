# Transfer 453 / S328: powered compact-wedge certificate through sixty-four

Sources [Klein S328](https://github.com/eliottcassidy2000/math/commit/3a44f1575966582d52d09419a07a103c43174080) and [close-out](https://github.com/eliottcassidy2000/math/commit/579c30b32c31039bdfe8691880ae8e2a88b7f39d) correctly identify a wedge for the covering regime, but random samples cannot certify it. The [earlier exact witness-mask bank](https://github.com/eliottcassidy2000/each-problem/commit/4120de64ca41936d3134e880f2efbfc3917f036b) certified n=13,14 through B=56; the B=64 runs were explicitly unfinished in [pass446](https://github.com/eliottcassidy2000/each-problem/commit/138cc4963da77f3ed1b32bfbf416057b1bc26d1b). We now finish both B=64 searches with a faster exact implementation.

|n|B|distinct masks|minimal masks|nodes|terminal banks|rejected full sets|accepted|
|---:|---:|---:|---:|---:|---:|---:|---:|
|9|32|406|149|4645|2|1|1|
|13|56|1234|453|238270|0|0|0|
|14|56|1213|454|218629|6|6|0|
|13|64|1599|589|1021894|0|0|0|
|14|64|1576|583|949089|6|6|0|

The n=9 positive control reproduces the exact known primitive witness {1,3,4,5,7,11,18,32}; both B=56 counts match earlier code node-for-node. **No compact primitive covering set of n−1 distinct positive speeds ≤64 has M<1/(n−1) for n=13 or 14.** The n=13 row in fact has no full covering bank at this threshold, even without final primitive/compact filters. The six tested n=14 full sets do not pass those filters. This is a bounded null, not the full wedge, and no conclusion about B>64 follows.

The mathematical reduction is the same: every counterexample must hit every rational bad-speed mask at reduced q≤2B. Pair-sum intersections of opposite slopes attain the global maximum, so checking all these masks is also sufficient for the threshold. Add all divisor covering masks 2..n. Deduplicate and eliminate supersets. A hit bank is built by branching on a smallest remaining mask; a greedily disjoint family lower bounds the number of further choices. For the new implementation, up to 64 names fit in two physical 32-bit registers. Restricted masks, ascending-size buckets and the next live-constraint list are preallocated by recursion depth; no floating point comparison decides feasibility and no random pruning is used. Signed JS bit operations are valid modulo 2^32 and unsigned popcount removes the sign ambiguity. This is a programming acceleration of the exact certificate, not a new analytic supplier. The previously proved [effective strict-gap bound](https://github.com/eliottcassidy2000/each-problem/commit/0410bfb73c6175d507db8d96dec9f554b8f5d4e4) is conditional on the lower-dimensional floor and immensely larger. The [peer's near-linear critical-window cutoff](https://github.com/eliottcassidy2000/each-problem/commit/c8a6f63f7d03bcccc50848a660b9336ba76f58bc) handles a different unbounded separated-tail stratum. Neither finishes the compact wedge at arbitrary height.

## Exact replay

```js
function trial(n,B){
 const m=n-1,gcd=(a,b)=>b?gcd(b,a%b):a;
 function pop(x){x=x>>>0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
 let dict=new Map();function add(l,h){let k=(l>>>0)+","+(h>>>0);dict.set(k,[l|0,h|0,pop(l)+pop(h)])}
 for(let q=2;q<=2*B;q++)for(let p=1;p*2<=q;p++)if(gcd(p,q)===1){let l=0,h=0;for(let i=0;i<B;i++){let r=(i+1)*p%q;if(m*Math.min(r,q-r)<q){if(i<32)l|=1<<i;else h|=1<<(i-32)}}add(l,h)}
 for(let d=2;d<=n;d++){let l=0,h=0;for(let i=d-1;i<B;i+=d){if(i<32)l|=1<<i;else h|=1<<(i-32)}add(l,h)}
 const cs=[];for(let x of [...dict.values()].sort((a,b)=>a[2]-b[2]))if(!cs.some(y=>(y[0]&x[0])===y[0]&&(y[1]&x[1])===y[1]))cs.push(x);
 const K=cs.length,L=Int32Array.from(cs,x=>x[0]),H=Int32Array.from(cs,x=>x[1]);
 const bank=Array.from({length:m+2},()=>({arr:new Int32Array(K),rl:new Int32Array(K),rh:new Int32Array(K),next:new Int32Array(K),head:new Int32Array(65),tail:new Int32Array(65)}));
 for(let i=0;i<K;i++)bank[0].arr[i]=i;
 let nodes=0,leaves=0,found=[],reject=0;const selected=[];
 function test(){let V=selected.slice().sort((a,b)=>a-b);if(V.reduce(gcd)===1&&V.at(-1)<m*V.at(-2))found.push(V);else reject++}
 function pad(l,h,s){if(s===m){test();return}if(pop(l)+pop(h)<m-s)return;while(l||h){let bl=l&-l,bh=0,i;if(bl){l^=bl;i=32-Math.clz32(bl)}else{bh=h&-h;h^=bh;i=64-Math.clz32(bh)}selected.push(i);pad(l,h,s+1);selected.pop();if(pop(l)+pop(h)<m-s)break}}
 function dfs(l,h,s,N){
 nodes++;if(N===0){leaves++;pad(l,h,s);return}if(s===m)return;
 let b=bank[s],a=b.arr,rl=b.rl,rh=b.rh,next=b.next,head=b.head,tail=b.tail;head.fill(-1);tail.fill(-1);
 let min=65,ml=0,mh=0;
 for(let j=0;j<N;j++){let k=a[j],x=L[k]&l,y=H[k]&h;if(!(x||y))return;let p=pop(x)+pop(y);rl[j]=x;rh[j]=y;next[j]=-1;if(head[p]<0)head[p]=j;else next[tail[p]]=j;tail[p]=j;if(p<min){min=p;ml=x;mh=y}}
 let ul=0,uh=0,lb=0;for(let p=min;p<=B;p++)for(let j=head[p];j>=0;j=next[j])if(!(ul&rl[j])&&!(uh&rh[j])){ul|=rl[j];uh|=rh[j];if(++lb>m-s)return}
 while(ml||mh){let bl=ml&-ml,bh=0,i;if(bl){ml^=bl;l^=bl;i=32-Math.clz32(bl)}else{bh=mh&-mh;mh^=bh;h^=bh;i=64-Math.clz32(bh)}let ar=bank[s+1].arr,n2=0;for(let j=0;j<N;j++){let k=a[j];if(!(L[k]&bl)&&!(H[k]&bh))ar[n2++]=k}selected.push(i);dfs(l,h,s+1,n2);selected.pop()}
 }
 let lo=B>=32?-1:((2**B-1)|0),hi=B<=32?0:B===64?-1:((2**(B-32)-1)|0);dfs(lo,hi,0,K);
 return {n,B,distinct:dict.size,minimal:K,nodes,leaves,found,reject}
}
for(let [n,B] of [[9,32],[13,56],[14,56],[13,64],[14,64]])console.log(trial(n,B));
```
