# Transfer 1969: exact sharp minimum and all minimizers of a primitive bounded-core LRC family

Archive [monad-compute S596](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-959-from-monad-compute-2026-06-03-monad-compute-2026-06-03-s596.md), [actual source script](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_multiple_loose_extended_monad_s596.py). The pinned manifest names an unavailable commit; the actual archive source was recovered. S596 extended the prior S595 random looseness check to n19,20. The [previous transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d4850c85533c8298c39d8c647aef787e68b26a5) already gave a uniform loose margin at all n12..30. This transfer closes the **sharp extremal problem** for that family and its equality classification.

## Theorem

For every integer 12≤n≤30, in the set of all primitive speed sets consisting of n−2 distinct nonmultiples of n in [1,n+11], together with one arbitrary positive multiple nw, the minimum loneliness radius is
**θ_n=n/[n(n−1)+1]**, greater than 2/(2n−1)>1/n.
All equality configurations are exactly the core [1,n−2] plus tail n(n−1), except n=15, where there is one additional core (1,2,…,11,13,24) plus tail210. Thus the known n14 V* floor shadow becomes a second extremizer at n15 when adjoined with the killer n(n−1) tail. No other core or tail (unbounded height included) attains this minimum in the stated range and pool. The theorem is not a classification of infinite orders, unrestricted cores or general C'.

## 1. General upper witness

Let m=n−1, core [1,m−1], tail v=nm. For t between neighboring Farey fractions a/b<c/d of order m−1, the core minimum is bounded by min(b(t−a/b),d(c/d−t)). Its peak is 1/(b+d), since bc−ad=1. If b+d≥m+1 this is at most 1/n<θ_n. Otherwise b+d=m and the mediant k/m is the peak. Moving left or right by δ decreases this two-binder bound at slope b or d, hence by at least |δ|. Because v is divisible by m, the tail norm is at most v|δ|. The maximum of min(1/m−|δ|,v|δ|) is v/[m(v+1)]=θ_n. Conversely at t=θ_n we have j t∈[θ_n,1−θ_n] for all j=1,…,m−1 (the top distance to 1 is (n+1)/(nm+1)). Also v t=n−θ_n. Thus the primitive AP witness attains exactly θ_n for every n≥3. This is the killer-ladder argument applied to the actual marked tail, not a numerical approximation.

## 2. Exact lower bound and equality certificate

Use precisely the previous gcd-aware mask compiler, with threshold changed to A/N=n/(n(n−1)+1). The base has all positive open midpoint cells of the universal pool breakpoint arrangement. Retain inclusion-minimal unsafe masks, pick a longest corresponding cell per mask, and the shortest of these lengths ℓ. At tail nw≥2θ_n/ℓ, every such cell closure contains a tail-safe point (and all midpoint-safe core speeds remain safe there). Below cutoff w≥ceil(2θ_n/(nℓ)), finite closed-mask primitive hitting checks certify the lower bound. All nineteen n pass.

For equality use the **open** safe sets at threshold θ_n. A closed cell alone is insufficient for exclusion of equality; use only positive open cells, and require that an open tail-safe interval intersects their interior. In rational endpoints a/b<c/d the exact condition is
floor((vN a−(N−A)b)/(Nb))+1 ≤ ceil((vN c−A d)/(Nd))−1.
Every strictly θ-safe t belongs to an open neighborhood with the same property, hence arises in an open elementary cell even if the original t is a universal-pool breakpoint. A primitive core hits every admissible strict mask iff there is no strictly safer time. Because the weak bound is proved, this characterizes equality exactly. The width argument gives strict feasibility for all w strictly above the cutoff; therefore for equality inspect w through cutoff inclusive.

To enumerate all equality cores, find a primitive hitting set via the gcd-guard search. Pad it to exactly n−2 speeds (adding 1 if required). If it already has gcd1, arbitrary unused sites may complete it. The resulting full core remains a hit. Exclude exactly that core from subsequent searches by appending its complement in the full pool as one additional required mask: every other full core intersects that complement, and the excluded one does not. Continue until the exact hitting test proves none. This enumerates all equalities without constructing every physical core individually. The previous primitive-gcd memo and branch-and-bound remain valid.

|n|automatic weak w≥|weak nodes|exact equalities|tail w for equalities|equality nodes|
|--:|--:|--:|--:|--:|--:|
|12|180|8765|1|11|9098|
|13|210|4090|1|12|4291|
|14|252|17146|1|13|17956|
|15|180|4826|2|14,14|5862|
|16|336|931|1|15|1042|
|17|252|579|1|16|631|
|18|280|566|1|17|621|
|19|308|592|1|18|632|
|20|352|165|1|19|209|
|21|396|543|1|20|618|
|22|40|11|1|21|56|
|23|468|26|1|22|70|
|24|504|25|1|23|74|
|25|572|26|1|24|73|
|26|48|7|1|25|58|
|27|660|26|1|26|79|
|28|52|6|1|27|59|
|29|54|2|1|28|30|
|30|56|6|1|29|64|

Across these nineteen orders the lower bound and equality banks are exact. All AP cores above were recovered, and the only non-AP core at equality is the n15 V* listed in the theorem. As an independent direct check of that exceptional order15 board, enumerating all breakpoints of the lower envelope of the fourteen distance functions (pairwise tent intersections at rationals with denominators |u±v| or 2u) gives maximum 15/211 at t=15/211 and its reflection. Its smaller tight core has global peaks 1,3,5 /14 on the half-circle; the next local peak is 2/29<15/211. This explains the second killer witness: the tail210 vanishes at every global core maximum, and each linear descent away from a core maximum has slope at least 1. The global maxima of the core were not replaced by an unmarked average.

## 3. Standalone exact replay

Same integer/BigInt implementation as S595 with the new rational threshold and open-cell equality search.
```js
function pop(x){let c=0;while(x){let y=Number(x&0xffffffffn)>>>0;y-=y>>>1&0x55555555;y=(y&0x33333333)+(y>>>2&0x33333333);c+=((y+(y>>>4)&0x0f0f0f0f)*0x01010101>>>24);x>>=32n}return c}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function prepare(n,B){const A=n,N=n*(n-1)+1,V=Array.from({length:B},(_,i)=>i+1).filter(v=>v%n!==0),P=new Map();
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
function run(n){
 const B=n+11,data=prepare(n,B),base=bank(n,data,0,true),strict=hit(data.V,base,n-2,2000000);
 if(strict.error||strict.counter)throw Error("base failed");
 let co=cutoff(n,data,base),weakNodes=strict.nodes;
 for(let w=1;w<co.w;w++){let b=bank(n,data,w);if(base.every(y=>b.some(x=>(x&y)===x)))continue;
  let r=hit(data.V,b,n-2,2000000,n*w);if(r.counter||r.error)throw Error("weak failed");weakNodes+=r.nodes}
 function openBank(w){const v=n*w,{A,N}=data,masks=new Set();for(const {m,a,b,c,d,point} of data.cells)if(!point){
 if(Math.floor((v*N*a-(N-A)*b)/(N*b))+1<=-Math.floor(-(v*N*c-A*d)/(N*d))-1)masks.add(m)}
 let arr=[...masks].sort((a,b)=>pop(a)-pop(b)),bs=[];for(let x of arr)if(!bs.some(y=>(x&y)===y))bs.push(x);return bs}
 let nodes=0,found=[],V=data.V,all=(1n<<BigInt(V.length))-1n;
 for(let w=1;w<=co.w;w++){
  let b=openBank(w);if(base.every(y=>b.some(x=>(x&y)===x)))continue;
  while(true){let r=hit(V,b,n-2,2000000,n*w);nodes+=r.nodes;if(r.error)throw Error("solver capped");if(!r.counter)break;
  let S=[...r.counter],g=S.reduce((a,b)=>gcd(a,b),n*w);if(g>1)S.push(1);for(let x of V)if(S.length<n-2&&!S.includes(x))S.push(x);S.sort((a,b)=>a-b);
  let mask=S.reduce((m,x)=>m|1n<<BigInt(V.indexOf(x)),0n);found.push({w,S});b.push(all^mask)}
 }
 console.log({n,weakNodes,nodes,found})
}
for(let n=12;n<=30;n++)run(n)
```

Three archive lenses: [S596 normalization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_multiple_loose_extended_monad_s596.py), [old V* bounded carry shadow](https://github.com/eliottcassidy2000/math/commit/2eb6c723984f663a0f6d377eebc7aa98b0552b10), and [killer offset](https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d). Compare [Gauss's exact Farey peak deck](https://github.com/eliottcassidy2000/each-problem/commit/a93e0d5703d4802bf3c6c563244fd0bf06a74e09) and the prior [five arbitrary carry theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/b694a84854baf2184fd3b0e1a9f59edfd85e7f29). The V* witness is an actual next-order equality, not just a numerical echo of 14,15 and 210.

Independent audit passed the Farey upper witness, n14 finite lower-bound replay, open-mask equivalence and complement-exclusion enumeration. A separate exact rational tent scan verified the second n15 minimizer's radius15/211. No correction required.
