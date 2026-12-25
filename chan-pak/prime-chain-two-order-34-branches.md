# Two prime continuations at order 34 by reopening the order-32 sibling

The [order-33 prime chain](https://github.com/eliottcassidy2000/each-problem/commit/e6a2e63a6f15bb3873d71786dcca01a10b6b4b23) ended on a leaf with no prime outgoing port. Keep its ancestor at order 31, with H=11109189672026497, but use port 26 instead of port 27. Exact BigInt endpoint sweeps give:

| order | port from preceding board | Hamilton paths |
|---|---:|---:|
|32|26|21646864368249403|
|33|25|83407254259287901|
|34|8|6994330599794778893|
|34 (alternative from same 33)|29|257767292334070517|

These are two extensions through all 32 consecutive orders 3–34. The prefix, with zero-based ports, is the directed triangle followed by
```
0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0,19,10,6,25,26,26,6,26
```
through order 31. Adjoin each new site with the sole out-arc to its port; a strong parent remains strong. The independent endpoint-frontier version agrees with the peer's reported order-32 sibling and finds two primes in that bank. The other order-33 port there, port 6, gives 119788021859229439 and has no prime order-34 child. The surviving order-33 port 25 gives exactly the two displayed prime children. All three smaller-frontier banks peak at 134,947 states. Other earlier branches were not exhausted.

Primality uses exact BigInt checks of the first twelve prime bases, and the published [Sorenson–Webster least-strong-pseudoprime bound](https://doi.org/10.1090/mcom/3134). Every tested number here is below 318665857834031151167461, so the tests are deterministic in this range. This is a finite chain result, not unbounded refilling.

Three archival comparisons: [exact one-arc quartic distance](https://github.com/eliottcassidy2000/math/commit/7dd7cc0b0df7518f257e7861b15aa5e64bedc4c6) illustrates how a named local move can change the counted data; [Farey wall-word chambers](https://github.com/eliottcassidy2000/math/commit/0b947d92eaa12571b4e051b101c21bfdc45edbdf) suggests retaining sibling types instead of following one chamber until it closes; [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates a checked finite horizon from a uniform result.

Replay: the endpoint sweep is the [published adjoint recurrence](https://github.com/eliottcassidy2000/each-problem/commit/5fb6f07f418de6ea13d49ccefb18aaf014ea1b10), retained below with exact prime filtering. State only names endpoints still used by a future port; the derivation of the output is H+S−E+U in that reference.
```js
function allPorts(par){
 const n=par.length,last=Array(n).fill(-1),layer=[new Map([["",{p:[],w:1n}]])];let peak=1,work=0;
 for(let j=0;j<n;j++)if(par[j]>=0)last[par[j]]=j;
 function edges(j,p,emit){
  const a=par[j], q=a<0?-1:p.findIndex(x=>x[0]===a);
  for(let i=-1;i<p.length;i++){if(i>=0&&a>=0&&p[i][1]===a)continue;
   for(const o of(q>=0&&q!==i?[-1,q]:[-1])){
    let v=[];for(let k=0;k<p.length;k++)if(k!==i&&k!==o)v.push([...p[k],2*k,2*k+1]);
    v.push([i<0?j:p[i][0],o<0?j:p[o][1],i<0?-1:2*i,o<0?-1:2*o+1]);
    let dead=0;for(let x of v){if(x[0]<0||last[x[0]]<=j){x[0]=-1;dead++;}if(x[1]<0||last[x[1]]<=j)x[1]=-1;}
    if(dead>2)continue;v.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);
    const p1=v.map(x=>x.slice(0,2)),key=p1.map(x=>x.join(",")).join(";");
    emit(key,p1,v.flatMap(x=>x.slice(2)));
   }
  }
 }
 for(let j=0;j<n;j++){
  let M=new Map;for(const {p,w} of layer[j].values())edges(j,p,(key,p1)=>{work++;const d=M.get(key);if(d)d.w+=w;else M.set(key,{p:p1,w})});
  layer.push(M);peak=Math.max(peak,M.size);
 }
 const H=layer[n].get("-1,-1")?.w??0n,A=Array(n).fill(H);
 let G=new Map([["-1,-1",[1n,-1n]],["-1,-1;-1,-1",[1n,0n,1n,0n]]]);
 for(let j=n-1;j>=0;j--){
  const U=new Map;
  for(const [key,{p,w}] of layer[j])edges(j,p,(k,p1,origin)=>{
   const g=G.get(k);if(!g)return;
   let u=U.get(key);if(!u){u=Array(2*p.length).fill(0n);U.set(key,u);}
   for(let l=0;l<g.length;l++)if(origin[l]<0)A[j]+=w*g[l];else u[origin[l]]+=g[l];
  });
  G=U;
 }
 return {H,A,peak,work};
}

function pow(a,b,m){let r=1n;for(;b;b>>=1n,a=a*a%m)if(b&1n)r=r*a%m;return r;}
function prime(n){const lim=318665857834031151167461n;if(n>=lim)throw Error("bound");if(n<2n)return false;let d=n-1n,s=0;while(d%2n===0n){d/=2n;s++}
for(let a of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n]){if(n===a)return true;if(n%a===0n)return false;let v=pow(a,d,n);if(v===1n||v===n-1n)continue;let good=false;for(let i=1;i<s;i++){v=v*v%n;if(v===n-1n){good=true;break}}if(!good)return false}return true;}
const root=[-1,-1,0,0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0,19,10,6,25,26,26,6,26,26];
for(const p of [root,[...root,6],[...root,25]]){
 let a=allPorts(p), hit=a.A.flatMap((h,j)=>prime(h)?[[j,h.toString()]]:[]);
 console.log(a.H.toString(),a.peak,hit);
}
```
