# Transfer 468 — deep twelve-speed primitive height extension to 72

Source [mac-mini S122](https://github.com/eliottcassidy2000/math/commit/97427b7f212326e3a393835fe6519fbeef76b5ec) had a covering-prescreen census 30,284,554 candidates at height32, only [12]. The previous [full weak-mask census](https://github.com/eliottcassidy2000/each-problem/commit/553883871430b0b0103792869d22c436aff08860) reached height64. Here we extend the branch containing a multiple of 13 to height **72**, with no primitive feasible board.

The source's shorthand “deep iff contains a multiple of 13” treats the existence of a reduced 13-maximizer; it does not follow that absence of such a multiple forces every maximizer's denominator to be 13 without the [full denominator-deck distinction](https://github.com/eliottcassidy2000/each-problem/commit/ab258a898115a720b6cd30d4ba7e5d2defb2c8ea). Here we use only the defining physical anchor, existence of a multiple of 13, with no assumption about the maximal ruler.

For every reduced p/q in (0,1/2], q≤2B, a board of 12 speeds with M≤1/13 must meet the bad mask {v:13 min(vp mod q,q−vp mod q)≤q}. These necessary conditions are sufficient by the opposite-slope/peak maximum rule, as in transfer459. Add the anchor mask {13,26,...}≤B and for each prime p≤B/12 add its nonmultiples mask. A nonprimitive 12-set has a common prime divisor ≤B/12, so these masks precisely force primitivity. Remove duplicate and nonminimal masks. The exact branch and disjoint packing bound from transfer459 generalize to three physical 32-bit registers without a floating-point comparison.

|B|distinct masks|minimal masks|nodes|terminal leaves|feasible|
|---:|---:|---:|---:|---:|---:|
|64|1591|595|284672|0|0|
|72|2034|768|1034562|0|0|

B64 agrees with the prior result; B72 is new. All strong bounds refer to the anchor branch only. B80 was started and canceled before completion; no assertion about its outcome. The archived shallow finite range and the residual unbounded branch remain separate.

## Replay (three-limb exact solver)

```js
function trial(B){
 const n=12,gcd=(a,b)=>b?gcd(b,a%b):a;
 function pop(x){x=x>>>0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
 const dict=new Map();function add(x,y,z){let k=[x>>>0,y>>>0,z>>>0].join(",");dict.set(k,[x|0,y|0,z|0,pop(x)+pop(y)+pop(z)])}
 function mask(f){let a=[0,0,0];for(let i=0;i<B;i++)if(f(i+1))a[i>>>5]|=1<<(i&31);add(...a)}
 for(let q=2;q<=2*B;q++)for(let p=1;2*p<=q;p++)if(gcd(p,q)===1)mask(v=>{let r=v*p%q;return 13*Math.min(r,q-r)<=q});
 mask(v=>v%13===0);for(let p=2;p<=B/n;p++)if(Array.from({length:p-2},(_,i)=>i+2).every(x=>p%x!==0))mask(v=>v%p!==0);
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
for(let B of [64,72]) console.log(trial(B))
```

The neighbor [canonical near-resonant deficit bank](https://github.com/eliottcassidy2000/each-problem/commit/32f322e1b547e3e624738d4a0bc051bb82e9c6fa) marks every phase endpoint. The present mask method retains endpoint equality rather than paying a uniform-grid sampling cost, but remains finite. No unbounded LRC theorem.