# Transfer 1970: sharp primitive multiple-containing box minima through n14

[Archive S597 broadcast](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-960-from-monad-compute-2026-06-03-monad-compute-2026-06-03-s597.md), [exhaustive box driver](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_Cprime_exhaustive_box_monad_s597.py). S597 enumerated 751,557 primitive configurations containing a multiple of n over n4..8 and proved all were loose. S598 widened boxes and added n9. We now compute the sharp minimum and every equality configuration in those wider boxes and extend to n14.

## Theorem

For each n and range B below, among **all primitive (n−1)-subsets of [1,B] containing at least one multiple of n** (not just one multiple; the core can include other multiples), the exact minimum radius and number of distinct attaining sets are:

|n|B|min radius|number attaining|search nodes incl rational bisection+equality|
|---:|---:|---:|---:|---:|
|4|80|2/7|1|4167|
|5|70|2/9|2|8394|
|6|48|2/11|2|10899|
|7|35|2/13|4|5915|
|8|32|2/15|3|6558|
|9|27|1/8|58|90127|
|10|28|1/9|28|60924|
|11|30|3/31|2|15035|
|12|32|1/11|41|666810|
|13|34|1/12|13|144274|
|14|36|1/13|22|926331|

All eleven widened boxes have minimum at least 2/(2n−1)>1/n. The first five take that sharp Farey candidate; n11 takes 3/31; the other displayed orders take 1/(n−1). Notice the switch is not monotone. n9 and n10 have numerous attaining configurations despite their small boxes. This finite-box theorem does not assert an all-height C' lower bound.

## Exact proof: candidate rational deck and gcd-constrained physical subsets

For every fixed speed set in [1,B], each distance-to-nearest-integer function is a triangle wave; its breakpoints have rational denominators dividing 2u. The lower envelope is continuous piecewise affine, with slopes ±u and no flat intervals. Any positive interior maximum occurs at a cusp or an intersection of opposing slopes, whose denominators divide u+v, including 2u when u=v. Endpoint 1/2 is also allowed. Therefore the maximum value, not only the maximizing time, is a rational with a denominator ≤2B (after reducing). The minimum over a finite box lies in the same candidate deck. Same-sign intersections do not create a local maximum and need not be treated as candidates.

For each marked tail v=nw≤B take V=[1,B]∖{v}; do **not** delete the other multiples. As in [S595 primitive compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d4850c85533c8298c39d8c647aef787e68b26a5), sort the universal pool's breakpoints at height A/N. A core safe on an open cell is safe on its closed endpoints. Admit closed cells and points with intersection of a closed tail-safe interval, and rule out every primitive hitting set of size n−2 via residual-mask, remaining-budget, and gcd recursion. This proves the lower bound 2/(2n−1) in every specified box (including every possible marked multiple). Exact closed-bank recursion node counts were:
n4: 1451; n5: 5921; n6: 7988; n7: 4242; n8: 4711; n9: 1836; n10: 1960; n11: 4434; n12: 5433; n13: 6699; n14: 11754.

To test existence of a primitive set with M≤A/N use only positive open cells where an open tail-safe arc meets the interior. The exact inequality is floor((vN a−(N−A)b)/(Nb))+1≤ceil((vN c−Ad)/(Nd))−1 for a/b<c/d. A primitive hitting set is then exactly a set without a strictly better time. The predicate is monotone in A/N, so binary search the finite rational deck in [2/(2n−1),1/(n−1)]. The upper deck endpoint passed the existence check at every displayed n. At the smallest successful threshold, every primitive hit is an equality configuration. Pad to size n−2 while retaining gcd1, then add the complement of that entire core as an additional hitting constraint to exclude exactly that core and rerun until all are collected. Finally deduplicate full sets across choices of marked multiple: the same set may contain several eligible marked tails. This is physical set deduplication, not a ratio or residue class approximation.

The complete equality lists, included to make the counts fully inspectable, are:
- n=4: [[1,3,4]]
- n=5: [[1,4,5,6],[1,3,4,5]]
- n=6: [[1,4,5,6,7],[1,3,4,5,18]]
- n=7: [[1,4,5,6,7,11],[1,4,5,6,7,22],[1,2,5,6,7,8],[1,6,7,8,9,15]]
- n=8: [[2,6,7,8,10,13,14],[1,4,5,6,7,11,16],[1,3,4,5,7,11,24]]
- n=9: [[1,3,4,5,6,7,9,15],[1,3,4,5,7,9,12,13],[1,3,4,5,6,7,9,13],[1,3,4,5,7,9,12,15],[2,3,7,9,11,12,13,15],[1,3,4,6,7,9,10,13],[1,2,3,4,5,7,9,12],[2,6,7,8,9,10,11,14],[1,4,5,6,7,9,11,13],[2,6,7,9,11,12,13,15],[1,3,4,5,6,9,14,15],[2,8,9,10,12,14,22,26],[1,3,4,5,6,9,15,21],[1,2,3,4,5,6,7,9],[2,4,6,8,9,10,12,14],[1,3,6,9,12,15,18,21],[2,3,5,7,9,12,15,21],[1,4,6,7,9,10,11,13],[2,6,8,9,10,11,12,14],[1,2,6,7,8,9,10,11],[2,3,9,11,12,13,14,15],[2,4,6,8,9,10,14,24],[2,3,6,9,12,15,18,21],[3,4,6,9,12,15,18,21],[2,6,8,9,10,11,14,24],[3,5,6,9,12,15,18,21],[2,5,6,8,9,10,11,14],[2,3,9,11,12,13,15,21],[3,6,9,12,13,15,18,21],[2,3,5,6,8,9,11,14],[3,6,8,9,12,15,18,21],[3,6,9,12,14,15,18,21],[3,6,9,12,15,16,18,21],[3,6,9,12,15,18,21,23],[3,6,7,9,12,15,18,21],[3,6,9,10,12,15,18,21],[3,6,9,11,12,15,18,21],[3,6,9,12,15,17,18,21],[3,6,9,12,15,18,19,21],[3,6,9,12,15,18,20,21],[3,6,9,12,15,18,21,22],[3,6,9,12,15,18,21,25],[3,6,9,12,15,18,21,26],[1,3,4,5,7,11,15,18],[1,2,3,4,5,7,17,18],[1,3,4,5,7,11,17,18],[1,4,5,6,7,11,13,18],[1,3,4,5,7,11,13,18],[1,2,3,4,5,6,7,18],[1,2,3,4,5,7,11,18],[1,2,3,4,5,7,12,18],[1,2,3,4,5,7,18,23],[1,4,5,6,7,11,13,27],[1,2,3,4,5,6,7,27],[1,2,3,4,5,7,12,27],[2,8,10,12,14,22,26,27],[2,4,6,8,10,12,14,27],[2,4,6,8,10,14,24,27]]
- n=10: [[2,6,7,8,10,11,13,14,17],[1,2,4,5,6,8,10,14,16],[1,2,4,6,8,10,12,14,16],[1,2,3,4,5,6,7,8,10],[1,6,8,9,10,11,17,19,21],[2,4,6,8,10,12,14,16,17],[1,4,5,6,7,10,11,16,17],[2,4,6,8,10,12,13,14,16],[2,4,6,7,8,10,12,14,16],[2,6,8,10,11,12,13,14,16],[2,3,4,6,8,10,12,14,16],[2,3,8,10,11,12,13,14,16],[3,6,9,10,12,15,18,21,24],[2,5,6,8,10,11,13,14,16],[2,4,5,6,8,10,12,14,16],[2,4,6,8,9,10,12,14,16],[2,4,6,8,10,12,14,16,21],[2,4,6,8,10,11,12,14,16],[2,4,6,8,10,12,14,15,16],[2,4,6,8,10,12,14,16,19],[2,4,6,8,10,12,14,16,23],[2,4,6,8,10,12,14,16,25],[2,4,6,8,10,12,14,16,27],[1,2,5,6,7,8,11,13,20],[1,2,3,4,5,6,7,8,20],[1,4,5,6,7,11,16,17,20],[1,3,4,5,7,13,17,20,24],[3,6,9,12,15,18,20,21,24]]
- n=11: [[1,5,6,7,8,11,13,19,20,27],[2,6,8,9,10,11,13,14,17,19]]
- n=12: [[1,3,4,7,9,10,12,13,16,17,19],[1,2,3,4,5,6,7,8,9,10,12],[2,3,4,6,8,10,12,14,16,18,20],[1,2,4,6,8,10,12,14,16,18,20],[1,3,6,9,12,15,18,21,24,27,30],[2,4,6,8,9,10,12,14,16,18,20],[2,4,6,8,10,12,14,16,18,20,21],[2,4,5,6,8,10,12,14,16,18,20],[2,4,6,8,10,12,14,16,18,20,27],[2,4,6,8,10,12,14,16,17,18,20],[2,3,6,9,12,15,18,21,24,27,30],[2,4,6,7,8,10,12,14,16,18,20],[2,4,6,8,10,12,14,16,18,20,25],[3,4,6,9,12,15,18,21,24,27,30],[2,4,6,8,10,11,12,14,16,18,20],[3,6,9,10,12,15,18,21,24,27,30],[2,4,6,8,10,12,13,14,16,18,20],[3,6,9,12,15,17,18,21,24,27,30],[2,4,6,8,10,12,14,15,16,18,20],[3,6,9,12,15,18,21,24,26,27,30],[2,4,6,8,10,12,14,16,18,19,20],[3,6,9,12,15,18,20,21,24,27,30],[2,4,6,8,10,12,14,16,18,20,23],[3,6,9,12,15,18,21,22,24,27,30],[2,4,6,8,10,12,14,16,18,20,29],[3,6,9,12,15,18,19,21,24,27,30],[2,4,6,8,10,12,14,16,18,20,31],[3,6,8,9,12,15,18,21,24,27,30],[3,6,9,12,15,16,18,21,24,27,30],[3,6,9,12,15,18,21,24,27,30,32],[3,5,6,9,12,15,18,21,24,27,30],[3,6,7,9,12,15,18,21,24,27,30],[3,6,9,11,12,15,18,21,24,27,30],[3,6,9,12,13,15,18,21,24,27,30],[3,6,9,12,14,15,18,21,24,27,30],[3,6,9,12,15,18,21,23,24,27,30],[3,6,9,12,15,18,21,24,25,27,30],[3,6,9,12,15,18,21,24,27,28,30],[3,6,9,12,15,18,21,24,27,29,30],[3,6,9,12,15,18,21,24,27,30,31],[1,2,3,4,5,6,7,8,9,10,24]]
- n=13: [[1,4,6,7,9,10,11,13,16,17,19,23],[1,2,3,4,5,6,7,8,9,10,11,13],[1,3,4,7,10,11,13,16,17,18,19,23],[1,4,6,7,10,11,13,16,17,19,23,27],[1,4,6,7,10,11,13,16,17,18,19,23],[1,2,3,4,5,6,7,8,9,11,13,20],[1,2,5,6,7,8,9,11,13,17,19,20],[1,2,3,4,5,6,7,8,9,11,13,30],[1,3,4,5,7,8,11,13,18,19,23,30],[2,4,6,8,10,12,13,14,16,18,20,22],[3,6,9,12,13,15,18,21,24,27,30,33],[1,2,3,4,5,6,7,8,9,10,11,26],[3,6,9,12,15,18,21,24,26,27,30,33]]
- n=14: [[1,2,3,4,5,6,7,8,9,10,11,12,14],[1,2,4,6,8,10,12,14,16,18,20,22,24],[2,4,6,8,10,12,13,14,16,18,20,22,24],[2,4,6,8,10,12,14,16,18,20,22,24,25],[2,4,6,8,10,11,12,14,16,18,20,22,24],[2,4,6,8,9,10,12,14,16,18,20,22,24],[2,3,4,6,8,10,12,14,16,18,20,22,24],[2,4,6,8,10,12,14,16,18,19,20,22,24],[2,4,6,8,10,12,14,16,18,20,21,22,24],[2,4,6,8,10,12,14,16,18,20,22,24,33],[2,4,6,8,10,12,14,16,17,18,20,22,24],[3,6,9,12,14,15,18,21,24,27,30,33,36],[2,4,5,6,8,10,12,14,16,18,20,22,24],[2,4,6,7,8,10,12,14,16,18,20,22,24],[2,4,6,8,10,12,14,15,16,18,20,22,24],[2,4,6,8,10,12,14,16,18,20,22,23,24],[2,4,6,8,10,12,14,16,18,20,22,24,27],[2,4,6,8,10,12,14,16,18,20,22,24,29],[2,4,6,8,10,12,14,16,18,20,22,24,31],[2,4,6,8,10,12,14,16,18,20,22,24,35],[1,2,3,4,5,6,7,8,9,10,11,12,28],[3,6,9,12,15,18,21,24,27,28,30,33,36]]

## Standalone exact replay

The below algorithm reproduces the listed candidate search and equality enumeration. Arithmetic in these boxes fits within the exact integer cross-product range of JavaScript (mask bits use BigInt). Rational denominator deck bound is 2B≤160, so endpoint denominators and quotient magnitudes are small enough that floors/ceilings of the exact rational quantities cannot round over an integer.
```js
function pop(x){let c=0;while(x){let y=Number(x&0xffffffffn)>>>0;y-=y>>>1&0x55555555;y=(y&0x33333333)+(y>>>2&0x33333333);c+=((y+(y>>>4)&0x0f0f0f0f)*0x01010101>>>24);x>>=32n}return c}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function prepare(n,B,w,A,N){const V=Array.from({length:B},(_,i)=>i+1).filter(v=>v!==n*w),P=new Map();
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
function openBank(n,data,w){const v=n*w,{A,N}=data,masks=new Set();for(const {m,a,b,c,d,point} of data.cells)if(!point&&Math.floor((v*N*a-(N-A)*b)/(N*b))+1<=-Math.floor(-(v*N*c-A*d)/(N*d))-1)masks.add(m);
 let arr=[...masks].sort((a,b)=>pop(a)-pop(b)),bs=[];for(let x of arr)if(!bs.some(y=>(x&y)===y))bs.push(x);return bs}
function check(n,B){
 let nodes=0;
 for(let w=1;w*n<=B;w++){let data=prepare(n,B,w,2,2*n-1),r=hit(data.V,bank(n,data,w),n-2,3000000,n*w);if(r.counter||r.error)throw Error("lower bound failed")}
 function exists(A,N){for(let w=1;w*n<=B;w++){let data=prepare(n,B,w,A,N),b=openBank(n,data,w),r=hit(data.V,b,n-2,3000000,n*w);nodes+=r.nodes;if(r.error)throw Error("cap");if(r.counter)return true}return false}
 let Q=new Map();for(let d=1;d<=2*B;d++)for(let a=1;2*a<=d;a++)if(a*(2*n-1)>=2*d&&a*(n-1)<=d){let g=gcd(a,d);Q.set(a/g+"/"+d/g,[a/g,d/g])}
 let P=[...Q.values()].sort((x,y)=>x[0]*y[1]-y[0]*x[1]);if(!P.length||!exists(...P.at(-1)))throw Error("missing upper");
 let l=0,h=P.length-1;while(l<h){let m=(l+h)>>1;if(exists(...P[m]))h=m;else l=m+1}
 let [A,N]=P[l],found=new Map();
 for(let w=1;w*n<=B;w++){let data=prepare(n,B,w,A,N),b=openBank(n,data,w),V=data.V,all=(1n<<BigInt(V.length))-1n;while(true){let r=hit(V,b,n-2,3000000,n*w);nodes+=r.nodes;if(r.error)throw Error("cap");if(!r.counter)break;
 let S=[...r.counter],g=S.reduce((a,b)=>gcd(a,b),n*w);if(g>1)S.push(1);for(let x of V)if(S.length<n-2&&!S.includes(x))S.push(x);S.sort((a,b)=>a-b);
 let mask=S.reduce((m,x)=>m|1n<<BigInt(V.indexOf(x)),0n),full=[...S,n*w].sort((a,b)=>a-b);found.set(full.join(","),full);b.push(all^mask)}}
 console.log({n,B,A,N,nodes,found:[...found.values()]})
}
for(let n=4;n<=14;n++)check(n,({4:80,5:70,6:48,7:35,8:32,9:27})[n]||2*n+8)
```

Three roots: [S597 whole-box completeness](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_Cprime_exhaustive_box_monad_s597.py), [gcd CRT denominator census](https://github.com/eliottcassidy2000/math/commit/fd5a9aabebbc96bdbe9b54e65dfe64bc793ac3d2), and [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). Compare [the all-multiple-tail AP and V* sharp theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/eaf86f0019366a2b73cfb66ec330f4b4b3e57cc0): here multiple simultaneous marked speeds occur and the bound is finite in every height. The proof does not cover arbitrary B.
