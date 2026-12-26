# Transfer 470 — the true sub-1/12 spectrum through height 64 and pentagonal square denominators

The archived [Boxeph S121](https://github.com/eliottcassidy2000/math/commit/7d2c26c8051023da7d4dafd636c5b8cb4b1be724) gives the bottom of the compact spectrum through height 17. Its runner-up 1/12 is only a finite-box observation: the first new denominator 25 already occurs at height19. Also, failure to block 1/q proves M≥1/q, not equality, and blocking all q≤12 is necessary but not sufficient.

**Exact census.** For primitive 12-subsets V of [1,B], M(V)<1/12 iff each reduced p/q in (0,1/2], q≤2B has a speed v with 12 min(vp mod q,q−vp mod q)<q. The strict comparison is essential. Sufficiency follows from the credited opposite-slope pinch/peak maximizer rule (a peak has denominator 2v). Add the nonmultiples of each prime ≤B/12 as mandatory masks. Remove duplicate and nonminimal masks. Branch on the remaining smallest mask and count disjoint residual masks to prune, as in [transfer468](https://github.com/eliottcassidy2000/each-problem/commit/ecc70088306e6460e83347a114573076178e8d79). This gives exact exhaustive enumeration, not random sampling.

|height|distinct masks|minimal|nodes|complete boards|
|---:|---:|---:|---:|---:|
|24|214|78|379|3|
|32|392|130|1509|3|
|40|613|226|11056|5|
|48|895|338|82331|6|
|56|1235|465|290595|6|
|64|1601|603|1304262|7|

Independent rational phase scans on all seven boards:
|V|M|all reduced maximizers in (0,1/2]|
|---|---|---|
|1,2,3,4,5,6,7,8,9,10,11,12|1/13|1/13, 2/13, 3/13, 4/13, 5/13, 6/13|
|1,2,3,5,7,8,9,10,11,12,17,19|2/25|6/25|
|1,2,3,4,5,6,7,8,9,10,11,24|2/25|2/25|
|1,2,3,4,5,6,7,8,9,10,11,36|3/37|3/37|
|1,2,3,4,5,6,7,8,9,11,20,36|3/37|3/37|
|1,2,3,4,5,6,7,8,9,10,11,48|4/49|4/49|
|1,2,3,4,5,6,7,8,9,10,11,60|5/61|5/61|

The second distinct maximum is **2/25**, attained by two boards, not 1/12. The third is 3/37, also attained twice. The extra boards at 19 and 36 have different punctures but the same maximum as the one-outlier family. There is no asserted global compactness reduction.

**Square denominators, directly linked to Euler's generalized pentagonal numbers.** The all-outlier formula of [transfer457](https://github.com/eliottcassidy2000/each-problem/commit/6e2fc94a91fa8c9703c89dce043ed256b0f12551) gives M([11]∪{12k}) = k/(12k+1) for k≥1. At k≥2 the maximum exceeds 1/13, so the Farey core [11] can only be in an interval with adjacent denominator sum 12; its center is a unit a/12. The inward bad margin on either side drops at slope v∈{1,5,7,11}, whereas the outsider margin is at most 12k times the displacement. The balance is at most k/(12k+v), hence equality forces v=1, i.e. the center ±1/12 and displacement 1/[12(12k+1)] toward 0 modulo 1. Thus the only maximizing phases are ±k/(12k+1).

Let Q=12k+1. Q is square exactly when its positive root is 6j±1, since it is coprime to 6; hence k=j(3j±1)=2P_{±j} with P_j=j(3j−1)/2, Euler's generalized pentagonal numbers (j∈Z). Conversely every such positive k yields Q=(6j−1)^2. The square subsequence starts k=2,4,10,14,24,30,44,52,...; Q=25,49,121,169,289,361,529,625,... . The twin primes 5,7 are roots of the first two denominators; 11,13 the next; this is an exact congruence identity, not a prime restriction. The same scale 24 is the discriminant in 24P_j+1=(6j−1)^2 and the Euler pentagonal product. The modular q^{1/24} normalization of Dedekind eta and −1/12=−2/24 are separate analytic echoes, not deductions from the runner formula. Likewise these square-root pairs do not imply anything about Pollock or Fermat primes.

## Replay
```js
function trial(B){
 const n=12,gcd=(a,b)=>b?gcd(b,a%b):a;
 function pop(x){x=x>>>0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
 const dict=new Map();function add(x,y,z){let k=[x>>>0,y>>>0,z>>>0].join(",");dict.set(k,[x|0,y|0,z|0,pop(x)+pop(y)+pop(z)])}
 function mask(f){let a=[0,0,0];for(let i=0;i<B;i++)if(f(i+1))a[i>>>5]|=1<<(i&31);add(...a)}
 for(let q=2;q<=2*B;q++)for(let p=1;2*p<=q;p++)if(gcd(p,q)===1)mask(v=>{let r=v*p%q;return 12*Math.min(r,q-r)<q});
 for(let p=2;p<=B/n;p++)if(Array.from({length:p-2},(_,i)=>i+2).every(x=>p%x!==0))mask(v=>v%p!==0);
 let cs=[];for(let u of [...dict.values()].sort((a,b)=>a[3]-b[3]))if(!cs.some(v=>(v[0]&u[0])===v[0]&&(v[1]&u[1])===v[1]&&(v[2]&u[2])===v[2]))cs.push(u);
 const K=cs.length,X=Int32Array.from(cs,u=>u[0]),Y=Int32Array.from(cs,u=>u[1]),Z=Int32Array.from(cs,u=>u[2]);
 const bank=Array.from({length:n+2},()=>({arr:new Int32Array(K),rx:new Int32Array(K),ry:new Int32Array(K),rz:new Int32Array(K),next:new Int32Array(K),head:new Int32Array(B+1),tail:new Int32Array(B+1)}));
 for(let i=0;i<K;i++)bank[0].arr[i]=i;
 let nodes=0,leaves=0,found=[];const selected=[];
 function pad(x,y,z,s){if(s===n){found.push(selected.slice().sort((a,b)=>a-b));return}if(pop(x)+pop(y)+pop(z)<n-s)return;while(x||y||z){let a=x&-x,b=0,c=0,i;if(a){x^=a;i=32-Math.clz32(a)}else if(b=y&-y){y^=b;i=64-Math.clz32(b)}else{c=z&-z;z^=c;i=96-Math.clz32(c)}selected.push(i);pad(x,y,z,s+1);selected.pop();if(pop(x)+pop(y)+pop(z)<n-s)break}}
 function dfs(x,y,z,s,N){nodes++;if(N===0){leaves++;pad(x,y,z,s);return}if(s===n)return;let b=bank[s],a=b.arr,rx=b.rx,ry=b.ry,rz=b.rz,next=b.next,head=b.head,tail=b.tail;head.fill(-1);tail.fill(-1);
 let min=B+1,mx=0,my=0,mz=0;
 for(let j=0;j<N;j++){let k=a[j],u=X[k]&x,v=Y[k]&y,w=Z[k]&z;if(!(u||v||w))return;let p=pop(u)+pop(v)+pop(w);rx[j]=u;ry[j]=v;rz[j]=w;next[j]=-1;if(head[p]<0)head[p]=j;else next[tail[p]]=j;tail[p]=j;if(p<min){min=p;mx=u;my=v;mz=w}}
 let ux=0,uy=0,uz=0,lb=0;for(let p=min;p<=B;p++)for(let j=head[p];j>=0;j=next[j])if(!(ux&rx[j])&&!(uy&ry[j])&&!(uz&rz[j])){ux|=rx[j];uy|=ry[j];uz|=rz[j];if(++lb>n-s)return}
 while(mx||my||mz){let u=mx&-mx,v=0,w=0,i;if(u){mx^=u;x^=u;i=32-Math.clz32(u)}else if(v=my&-my){my^=v;y^=v;i=64-Math.clz32(v)}else{w=mz&-mz;mz^=w;z^=w;i=96-Math.clz32(w)}let ar=bank[s+1].arr,n2=0;for(let j=0;j<N;j++){let k=a[j];if(!(X[k]&u)&&!(Y[k]&v)&&!(Z[k]&w))ar[n2++]=k}selected.push(i);dfs(x,y,z,s+1,n2);selected.pop()}
 }
 const low=(d)=>d>=32?-1:d<=0?0:(2**d-1)|0;dfs(low(B),low(B-32),low(B-64),0,K);return {B,distinct:dict.size,minimal:K,nodes,leaves,found}
}

for(let B of [24,32,40,48,56,64]) console.log(trial(B))
```
