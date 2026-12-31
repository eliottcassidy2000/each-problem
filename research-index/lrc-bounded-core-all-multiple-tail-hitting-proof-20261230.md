# Transfer 1965: exact bounded-core Lonely Runner proof with an unbounded multiple tail

Source [monad-compute S2](https://github.com/eliottcassidy2000/math/commit/7a13c858519e01f86d8c40268d30fede0226765d), [archived integer rewrite](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_rank1_twoblock_intrewrite_monad.py). The source samples 1000 configurations at each even n=10,…,30, with n−2 distinct core speeds not divisible by n, bounded by B=2n+8, and a tail nw with w∈{1,2,3}. It evaluates a bounded CRT automaton on the surviving strict core intervals. The new argument replaces the **random configurations and bounded tail** by an exact all-core certificate and a proof allowing arbitrary w.

## Theorem

For each verified n in the table below, let B=2n+8. Every choice of n−2 distinct speeds from V=[1,B]∖nZ, together with any positive integer tail v=nw, has a time t with distance to the nearest integer at least 1/n for all n−1 speeds. Any common positive integer scaling is immaterial (divide t by the scale). This is not unrestricted LRC: the core range restriction and the marked divisibility of the tail are essential.

### Exact finite-to-infinite compiler

All breakpoints of every possible core speed u∈V are (nj±1)/(nu) modulo 1. By symmetry use [0,1/2], including both endpoints. Sort this *universal pool* bank, not a bank constructed for each individual core. At an endpoint record its unsafe mask `M={u:||ut||<1/n}`; also record this mask at the midpoint of each consecutive open cell (a,b). Every speed's safety is constant inside a cell, and every speed safe there is safe on the closed cell by continuity. No midpoint is itself a breakpoint, so midpoint safety is strict.

Fix v. For a closed cell [a/b,c/d] (allow point cells), the exact condition that a v-safe point exists in it is
ceil((vn a−(n−1)b)/(nb)) ≤ floor((vn c−d)/(nd)).
This is intersection with one of the closed intervals [(j+1/n)/v,(j+(n−1)/n)/v]. Include the mask at every cell passing this condition. A given core S is safe simultaneously with v iff it avoids at least one included mask: sufficiency follows by continuity of the safe core speeds to the endpoints; necessity follows by choosing the point cell if the safe t is an endpoint and the midpoint mask of its cell otherwise. Thus failure is exactly the existence of an (n−2)-element subset hitting every included mask. A maximal bad mask containing a smaller one is redundant for hitting, so retain only inclusion-minimal masks.

The **strict core** bank contains only open cell midpoint masks without the tail read. If there is no hitting set of size ≤n−2, every physical core has an open safe cell. Distinct pool breakpoints differ by a nonzero integer divided by n u u', hence their separation is at least 1/(nB²) (for even n, endpoints 0 and 1/2 also fit a denominator dividing n). On a closed interval of that length, every tail v≥2B² has image length ≥2/n: it cannot lie wholly in a strict bad arc of width 2/n. Hence every w≥ceil(2B²/n) is automatic. The remaining finite bank is certified as above. No LCM of all speeds, no sampled tail and no approximate minimum needed.

Further compression: if each retained strict-core mask contains some mask in the current tail bank, every hitting set of the current bank hits the strict bank. Then the strict proof alone eliminates that tail. Additional exact hitting sets are searched by branch and bound on the residual constraints: branch on all elements of the smallest uncovered mask. If k choices remain, a union of k choices cannot cover more than k times the maximum single-choice coverage. Any disjoint bank of more than k remaining masks likewise prevents a hitting set. Cache only failures at a given residual constraint set and maximum remaining budget. Every branch is accounted for; the recursion returns a concrete hitting set or proves none. Because any smaller hitting set can be augmented to n−2 distinct pool sites, absence through n−2 is the correct certificate.

## Exact results

|n|strict nodes|automatic tail cutoff w≥|dominated w|additional w|total nodes|distinct additional banks|
|---:|---:|---:|---:|---:|---:|---:|
|8|64|144|101|42|2924|42|
|10|181|157|108|48|9357|46|
|12|437|171|116|54|25625|54|
|14|462|186|141|44|20574|42|
|16|1101|200|154|45|43078|42|
|18|2365|216|163|52|129781|51|
|20|7695|231|175|55|356383|54|
|22|7856|246|193|52|360721|49|
|24|31658|262|202|59|1906051|58|
|26|30882|277|213|63|1588249|62|
|28|39823|293|225|67|2575779|63|

For example at n=14 the strict bank alone covers 548,354,040 possible 12-site cores. The separate direct tail-by-tail check over w=1..185 used 72,162 search nodes and found no hitting set, and the interval proof covers all w≥186. The dominance reuse further reduces that exact bank.

## Standalone replay (JavaScript)

The implementation uses BigInt masks and exact integer comparisons. For n≤30 the breakpoint denominator is at most nB≤2040; midpoint denominators are at most 2(nB)^2, and cross-products and modular numerators stay well below 2^53. Floors of the bounded rational quotients are exact: at nonintegral input the distance to the nearest integer is at least the reciprocal of the denominator (≤n²B); the binary64 error at these small magnitudes is far below that. No floating window tolerance is used.

```js
function pop(x){let c=0;while(x){let y=Number(x&0xffffffffn)>>>0;y-=y>>>1&0x55555555;y=(y&0x33333333)+(y>>>2&0x33333333);c+=((y+(y>>>4)&0x0f0f0f0f)*0x01010101>>>24);x>>=32n}return c}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function prepare(n,B){const V=Array.from({length:B},(_,i)=>i+1).filter(v=>v%n!==0),P=new Map();for(const u of V)for(let j=0;j<u;j++)for(let s of [1,-1]){let a=(j*n+s+n*u)%(n*u),b=n*u,g=gcd(a,b);a/=g;b/=g;if(2*a<=b)P.set(a+"/"+b,[a,b])}P.set("0/1",[0,1]);P.set("1/2",[1,2]);const pts=[...P.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let cells=[];const read=(a,b)=>{let m=0n;for(let i=0;i<V.length;i++){let r=(V[i]*a)%b;if(n*Math.min(r,b-r)<b)m|=1n<<BigInt(i)}return m};for(let i=0;i<pts.length;i++){let [a,b]=pts[i];cells.push({m:read(a,b),a,b,c:a,d:b,point:true});if(i+1<pts.length){let [c,d]=pts[i+1];cells.push({m:read(a*d+c*b,2*b*d),a,b,c,d,point:false})}}return {V,cells}}
function bank(n,data,w,strictOnly=false){const v=n*w,masks=new Set();for(const {m,a,b,c,d,point} of data.cells){if(strictOnly){if(!point)masks.add(m);continue}
 const ceil=(x,y)=>-Math.floor(-x/y),fl=(x,y)=>Math.floor(x/y);
 if(ceil(v*n*a-(n-1)*b,n*b)<=fl(v*n*c-d,n*d))masks.add(m);
 }let arr=[...masks].sort((a,b)=>pop(a)-pop(b)),bs=[];for(let x of arr)if(!bs.some(y=>(x&y)===y))bs.push(x);return bs}
function hit(V,bs,k,cap){if(bs.some(x=>x===0n))return {nodes:0,counter:null};let nodes=0,mem=new Map(),bits=V.map((_,i)=>1n<<BigInt(i)),full=(1n<<BigInt(bs.length))-1n,cover=bits.map(b=>bs.reduce((m,x,i)=>m|((x&b)?1n<<BigInt(i):0n),0n)),cands=bs.map(x=>bits.map((b,i)=>x&b?i:-1).filter(i=>i>=0));
 function rec(U,k){nodes++;if(nodes>cap)throw Error("cap");if(!U)return [];if(!k)return null;let old=mem.get(U);if(old!==undefined&&old>=k)return null;let f=cover.map(x=>pop(x&U)),max=Math.max(...f);if(pop(U)>max*k){mem.set(U,k);return null}let j0=(U&-U).toString(2).length-1,opts=[...cands[j0]].sort((a,b)=>f[b]-f[a]);let used=0n,l=0;for(let h=U;h;){let bit=h&-h,j=bit.toString(2).length-1;h-=bit;if(!(used&bs[j])){used|=bs[j];if(++l>k){mem.set(U,k);return null}}}
 for(let i of opts){let a=rec(U&~cover[i],k-1);if(a)return [V[i],...a]}mem.set(U,k);return null;}
 try{return {counter:rec(full,k),nodes}}catch(e){return {nodes,error:e.message}}
}
function check(n){
 const B=2*n+8,data=prepare(n,B),base=bank(n,data,0,true),strict=hit(data.V,base,n-2,3000000);
 if(strict.error||strict.counter)throw Error("strict-core bank failed");
 let solved=[],dom=0,seen=new Map(), cutoff=Math.ceil(2*B*B/n);
 for(let w=1;w<cutoff;w++){
   let b=bank(n,data,w);
   if(base.every(y=>b.some(x=>(x&y)===x))){dom++;continue}
   let key=b.map(x=>x.toString()).sort().join(","),r=seen.get(key);
   if(!r){r=hit(data.V,b,n-2,3000000);seen.set(key,r)}
   if(r.counter||r.error)throw Error("tail bank failed "+n+" "+w);
   solved.push({w,nodes:r.nodes});
 }
 return {n,strict:strict.nodes,cutoff,dom,hard:solved.length,nodes:solved.reduce((s,x)=>s+x.nodes,strict.nodes),unique:seen.size};
}
for(const n of [8,10,12,14,16,18,20,22,24,26,28])console.log(check(n));
```

Three archive roots: [bounded CRT integer rewrite](https://github.com/eliottcassidy2000/math/commit/7a13c858519e01f86d8c40268d30fede0226765d), [exact killer offset](https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d), and [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The peer's [two-hole all-tail interval compiler](https://github.com/eliottcassidy2000/each-problem/commit/8d9c2370639349cd8cf373db88236792e2955a54) uses a smaller prescribed core; our all-pool hitting set removes the need to fix each core first. Both are restricted-family statements, not general Lonely Runner.

Independent proof audit passed, including exact cell inclusion and width argument; separate smallest-mask recursion without packing prunes verified n=8 and n=14, all finite w (143 and185), then the uniform width extends them to every larger tail. The remaining rows are exact deterministic computations using the supplied implementation. No unresolved computation is presented as verified.

Extension: n28 completed with the same exact recursion, no counterexample. n30 extension interrupted before a complete bank; no claim for n30.
