# Transfer 1968: primitive one-multiple Lonely Runner family, uniform positive margin for n=12,…,30

Archive source [monad-compute S595 broadcast](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-958-from-monad-compute-2026-06-03-monad-compute-2026-06-03-s595.md) and [actual sampling script](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_multiple_loose_extended_monad_s595.py). Pinned manifest names an unavailable commit dce5026…; the actual archived broadcast and code were located at the pinned archive snapshot. The source samples 19,600 primitive-normalized multiple-of-n rows through n=18, with core companions in [1,n+11] not divisible by n; it tests positive strict measure at height 1/n. No source sampled result is promoted to a universal statement.

## Theorem

For every integer 12≤n≤30, let V=[1,n+11]∖nZ. Every **primitive** speed set consisting of n−2 distinct elements of V and one arbitrary positive multiple nw has loneliness radius at least
θ=(1/n+2/(2n−1))/2=(4n−1)/(2n(2n−1))>1/n.
In particular this gives a uniform strict looseness margin 1/[2n(2n−1)], for the entire core pool and arbitrarily large w, including odd n. Primitivity is essential: n=12, tail12 and the other even speeds 2,4,6,8,10,14,16,18,20,22 make 2·[1,11], whose radius is 1/12, not θ. Its normalized set has no multiple of12. The new theorem treats the actual primitive residual rather than a nonprimitive scaling.

## Finite proof with a named gcd register

Reuse the [universal breakpoint and hitting-set proof through n28](https://github.com/eliottcassidy2000/proven-conjectures/commit/a799513975b494aceb0c7cbd092f51b13804b669), replacing height 1/n by θ=A/N where A=4n−1,N=2n(2n−1).
1. Form all breakpoints (Nj±A)/(Nu) for the allowed pool; add 0 and1/2. Record unsafe mask at each endpoint or interior midpoint. For endpoints a/b≤c/d of a cell, tail v has a safe point in the closed cell precisely if ceil((vN a−(N−A)b)/(Nb))≤floor((vN c−A d)/(Nd)). The midpoint-safe core remains safe on the closure. Thus a core failing θ exists exactly if it hits every tail-admissible mask. Inclusion-minimal masks suffice. For the base (no tail), retain only midpoint masks of positive open cells; hitting failure is strict. No hits through size n−2 in that base implies every core is safe on a positive interval.
2. Carry the running gcd g of the tail and selected core speeds as the additional named state. At a residual mask U, every prior selected speed covers no remaining constraint, so future choices cannot reselect one of them. The search branches over every possible chosen speed from the smallest remaining constraint, and the coverage bound and disjoint-constraint packing bound prune only impossible branches. Memoization of a failed U,g,k is valid for any smaller remaining budget: any solution with fewer choices could be augmented to the larger budget by unused pool sites, leaving gcd1 intact. When U is empty, if g=1 any padding suffices; if k>0 the speed1, unless already selected, can be appended to make gcd1 and all remaining slots can be filled (V has at least n−2 elements); if g>1 and k=0 this covered set is not primitive and cannot be a counterexample. This explains why a plain Boolean hitting set alone fails at the scaled AP example.
3. For each inclusion-minimal base mask, keep one longest associated open cell, with exact rational length; any successful core has no speed in at least one such mask. Let ℓ be the smallest of these longest lengths. If vℓ≥2θ, a closed θ-safe point of the tail exists in its core-safe closure. Hence all w≥ceil(2A/(nNℓ)) are automatic. This is sharper than using the smallest gap across the entire pool. For lower w, domination is allowed when each minimal base mask contains some current-tail mask, because every tail hitting set would also hit the base. The remaining finite cases use the gcd-aware exact recursion.

The following direct deterministic replay proves the entire family. The min widths are shown as unreduced fractions; the equality θ yields strict margin compared with 1/n. All finite bounds and counts are exact. No false counter is discarded by comparing sampled slopes.

|n|pool B|θ|base nodes|min guaranteed width numerator/denominator|automatic w≥|dominated|searched|nodes (incl base)|
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|12|23|47/552|133|6072/93239424|218|160|57|8241|
|13|24|51/650|28|2600/50277500|234|198|35|1133|
|14|25|55/756|64|9828/236615904|251|196|54|3826|
|15|26|59/870|19|25230/157435200|57|31|25|610|
|16|27|63/992|1|30752/234207232|61|39|21|97|
|17|28|67/1122|1|37026/334863144|64|48|15|44|
|18|29|71/1260|1|44100/482630400|69|54|14|124|
|19|30|75/1406|1|52022/672124240|73|59|13|54|
|20|31|79/1560|1|60840/910166400|76|60|15|80|
|21|32|83/1722|1|70602/1239488712|81|62|18|19|
|22|33|87/1892|1|81356/1646645440|85|68|16|17|
|23|34|91/2070|1|281520/2005333200|28|23|4|5|
|24|35|95/2256|1|106032/2799244800|93|79|13|14|
|25|36|99/2450|1|120050/3421425000|93|88|4|5|
|26|37|103/2652|1|135252/4529318976|101|92|8|9|
|27|38|107/2862|1|151686/5700966624|105|95|9|10|
|28|39|111/3080|1|169400/6981990400|107|99|7|8|
|29|40|115/3306|1|2089392/7213559760|9|7|1|2|
|30|41|119/3540|1|208860/10827302400|117|108|8|9|

All nineteen banks pass. Total exact search nodes 14307. In particular the n15,16,17,18 archive's random/small cases become *all core configurations and arbitrary tail heights*, with a positive quantitative margin.

## Standalone replay JavaScript

All input integer products in fundamental breakpoint and midpoint comparisons are <2^53 at n≤30: N≤3540, B≤41, endpoint denominators≤NB, midpoint denominator≤2(NB)^2, and multiplication by N and speed in the read stays within 2^53. The floor/ceil quotients with denominators ≤N²B are also exact: noninteger rational values are separated from an integer by at least 1/(N²B), far greater than binary64 ulp at the bounded quotients. The longest/minimum width comparison uses BigInt directly.
```js
function pop(x){let c=0;while(x){let y=Number(x&0xffffffffn)>>>0;y-=y>>>1&0x55555555;y=(y&0x33333333)+(y>>>2&0x33333333);c+=((y+(y>>>4)&0x0f0f0f0f)*0x01010101>>>24);x>>=32n}return c}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function prepare(n,B){const A=4*n-1,N=2*n*(2*n-1),V=Array.from({length:B},(_,i)=>i+1).filter(v=>v%n!==0),P=new Map();
for(const u of V)for(let j=0;j<u;j++)for(let s of [1,-1]){let a=(j*N+s*A+N*u)%(N*u),b=N*u,g=gcd(a,b);a/=g;b/=g;if(2*a<=b)P.set(a+"/"+b,[a,b])}P.set("0/1",[0,1]);P.set("1/2",[1,2]);const pts=[...P.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
let cells=[];const read=(a,b)=>{let m=0n;for(let i=0;i<V.length;i++){let r=(V[i]*a)%b;if(N*Math.min(r,b-r)<A*b)m|=1n<<BigInt(i)}return m};
for(let i=0;i<pts.length;i++){let [a,b]=pts[i];cells.push({m:read(a,b),a,b,c:a,d:b,point:true});if(i+1<pts.length){let [c,d]=pts[i+1];cells.push({m:read(a*d+c*b,2*b*d),a,b,c,d,point:false})}}
return {V,cells,A,N}}
function bank(n,data,w,strictOnly=false){const v=n*w,masks=new Set(),{A,N}=data;for(const {m,a,b,c,d,point} of data.cells){if(strictOnly){if(!point)masks.add(m);continue}
 const ceil=(x,y)=>-Math.floor(-x/y),fl=(x,y)=>Math.floor(x/y);
 if(ceil(v*N*a-(N-A)*b,N*b)<=fl(v*N*c-A*d,N*d))masks.add(m);
 }let arr=[...masks].sort((a,b)=>pop(a)-pop(b)),bs=[];for(let x of arr)if(!bs.some(y=>(x&y)===y))bs.push(x);return bs}
function cutoff(n,data,base){let min=null;for(let m of base){let max=null;for(const x of data.cells)if(!x.point&&x.m===m){let [a,b,c,d]=[x.a,x.b,x.c,x.d].map(BigInt);let L=[c*b-a*d,b*d];if(!max||L[0]*max[1]>max[0]*L[1])max=L}if(!max)throw Error("missing");if(!min||max[0]*min[1]<min[0]*max[1])min=max}
let top=2n*BigInt(data.A)*min[1],bot=BigInt(n*data.N)*min[0];return {w:Number((top+bot-1n)/bot),len:min.map(String)}}
function hit(V,bs,k,cap,v=1){if(bs.some(x=>x===0n))return {nodes:0,counter:null};let nodes=0,mem=new Map(),bits=V.map((_,i)=>1n<<BigInt(i)),full=(1n<<BigInt(bs.length))-1n,cover=bits.map(b=>bs.reduce((m,x,i)=>m|((x&b)?1n<<BigInt(i):0n),0n)),cands=bs.map(x=>bits.map((b,i)=>x&b?i:-1).filter(i=>i>=0));
 function rec(U,k,g){nodes++;if(nodes>cap)throw Error("cap");if(!U)return g===1||k>0?[]:null;if(!k)return null;let key=U.toString(16)+"/"+g,old=mem.get(key);if(old!==undefined&&old>=k)return null;let f=cover.map(x=>pop(x&U)),max=Math.max(...f);if(pop(U)>max*k){mem.set(key,k);return null}let j0=(U&-U).toString(2).length-1,opts=[...cands[j0]].sort((a,b)=>f[b]-f[a]);let used=0n,l=0;for(let h=U;h;){let bit=h&-h,j=bit.toString(2).length-1;h-=bit;if(!(used&bs[j])){used|=bs[j];if(++l>k){mem.set(key,k);return null}}}
 for(let i of opts){let a=rec(U&~cover[i],k-1,gcd(g,V[i]));if(a)return [V[i],...a]}mem.set(key,k);return null;}
 try{return {counter:rec(full,k,v),nodes}}catch(e){return {nodes,error:e.message}}
}
function check(n){
 const B=n+11,data=prepare(n,B),base=bank(n,data,0,true),strict=hit(data.V,base,n-2,2000000);
 if(strict.error||strict.counter)throw Error("base failure "+n);
 let co=cutoff(n,data,base),solved=[],dom=0;
 for(let w=1;w<co.w;w++){let b=bank(n,data,w);
  if(base.every(y=>b.some(x=>(x&y)===x))){dom++;continue}
  let r=hit(data.V,b,n-2,2000000,n*w);if(r.counter||r.error)throw Error("tail failure "+n+" "+w);solved.push(r)
 }
 return {n,B,theta:[data.A,data.N],strict:strict.nodes,minLen:co.len,cutoff:co.w,dom,hard:solved.length,nodes:solved.reduce((s,x)=>s+x.nodes,strict.nodes)};
}
for(let n=12;n<=30;n++)console.log(check(n))
```

Three archive lenses: [primitive normalization and looseness source](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_multiple_loose_extended_monad_s595.py), [marked CRT torsion denominator census](https://github.com/eliottcassidy2000/math/commit/fd5a9aabebbc96bdbe9b54e65dfe64bc793ac3d2), and [prime-power mask closure](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_zero_and_nonzero_mask_union_smith_20261210.md). Gcd is a retained physical register, analogous to primitive normalization in [the marked Collatz 2000 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/62d5f56ca8c3bb8a7dc349033973eb2fcd073936): counting labels without the ownership/valuation information can create spurious limiting obstructions. No unrestricted C' or LRC theorem is claimed.
