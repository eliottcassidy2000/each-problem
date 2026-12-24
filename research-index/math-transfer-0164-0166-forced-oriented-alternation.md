# Transfer 0164–0166: a named alternation is mandatory on fifteen anti-aligned cards

- [S51e](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e): tests Rédei telescoping separately from non-bad redundancy. Here the analogous firewall is keeping the order of the shores, not just the number of cross-arcs.
- [S51f](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a): reports why projecting the chosen lifts to C₁/B₁ loses the observed information. Here an allowed support restriction must be applied to chains *before* finding the kernel, not to a Betti number.
- [S51g](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e): reported must-use behavior of a bad transitive triple on the archived examples. Here the mandatory object is a family of actual alternating words in every representative of a particular class.

## Exact oriented-support statement

Use the anti-aligned perfect return matching b_{−i}→a_i on the two cyclic five-tournaments. [Previous census](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331): deleting any one vertex per shore preserves integral H₃. Covariance under (a_i,b_j)→(a_{i+t},b_{j−t}) reduces the 25 cards to deleting a₀,b_j, j∈Z/5. In those five classes, the following gives the image in integral H₃ of the parent of cycles supported on the indicated 3-path bank (1 means surjective, 0 means zero).

| Allowed support | j=0 | j=1 | j=2 | j=3 | j=4 |
|---|---:|---:|---:|---:|---:|
| Full | 1 | 1 | 1 | 1 | 1 |
| No ABAB | 0 | 1 | 0 | 0 | 1 |
| No BABA | 1 | 1 | 1 | 1 | 1 |
| AABB only | 0 | 1 | 0 | 0 | 1 |
| Only ABAB or BABA | 0 | 0 | 0 | 0 | 0 |

Thus for three offsets, every nonzero representative must contain at least one A→B→A→B path. The opposite alternation is dispensable in all offset classes. For j=0,2,3, the restricted kernel replay without BABA finds explicit primitive cycles of lengths 17,16,13 terms respectively, using 4,2,2 ABAB terms. These are certificate sizes, not asserted optima.

## Why pure alternating support is impossible without any computation

On ABAB, remove the second vertex. The resulting AAB face is regular: the two A vertices are distinct, since an oriented edge cannot point both ways. Its deleted B vertex is the unique return predecessor of the second A. Within the union of ABAB and BABA this AAB face can only come from this deletion of ABAB; hence the coefficient on each ABAB is forced to zero in any cycle. On BABA, similarly remove the second vertex, obtaining a regular BBA face. The unique return successor of the first B determines the removed A. This forces each BABA coefficient to zero. Both arguments retain forbidden as well as allowed rows, and work for any matching of return arcs.

## Replay and peer bridge

A support restriction removes columns of raw D₃; it never removes its forbidden rows. Track integer kernel generators and reduce them in the complete raw D₄ lattice of the parent. Unit pivots certify a spanning integer kernel and the absence of saturation loss. The gcd of the first surviving coordinate in the parent quotient is 0 or 1 as reported; the parent H₃ is cyclic by the previous census. The [peer pure-product no-go](https://github.com/eliottcassidy2000/each-problem/commit/f64a0a126231c8f3e1a97b1901f7fec9e0aad1af) distinguished non-product cycles from tensor witnesses. The stronger marked statement here forbids arbitrary sums of cycles built without the specified oriented word on those fifteen cards.

```js
function exact(d,del=-1,forbidden=false,cycle=false,rets=1n,mode=0){
const V=Array.from({length:10},(_,i)=>i).filter(i=>i!==del),E=(i,j)=>i!==j&&((i<5)===(j<5)?(j-i+5)%5<=2:(i<j)!==Boolean((rets>>BigInt(5*Math.min(i,j)+Math.max(i,j)-5))&1n));
const enc=w=>w.reduce((x,y)=>16*x+y,1);let p=V.map(v=>[v]);for(let i=0;i<d;i++)p=p.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
const B=new Map();function add(x,write){while(x.size){let k=Infinity;for(let a of x.keys())if(a<k)k=a;const a=x.get(k),b=B.get(k);if(!b){if(write){if(a!==1n&&a!==-1n)return a;B.set(k,new Map([...x].map(([k,v])=>[k,v*a])));}return a;}for(let [k,v] of b){v=(x.get(k)||0n)-a*v;if(v)x.set(k,v);else x.delete(k);}}return 0n;}
for(const w of p){const x=new Map();for(let j=0;j<w.length;j++){const u=w.filter((_,i)=>i!==j);if(u.some((v,i)=>i&&v===u[i-1]))continue;if(forbidden&&!u.some((v,i)=>i&&!E(u[i-1],v)))continue;const k=enc(u),a=(x.get(k)||0n)+(j%2?-1n:1n);if(a)x.set(k,a);else x.delete(k);}const a=add(x,true);if(a!==0n&&a!==1n&&a!==-1n)return {nonunit:String(a),r:B.size};}
let images=[];if(cycle){for(const gone of cycle){const we=V.filter(j=>!gone.includes(j));let ps=we.map(v=>[v]);for(let t=0;t<3;t++)ps=ps.flatMap(w=>we.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
if(mode===1)ps=ps.filter(w=>!w.some((x,i)=>i&&w[i-1]>=5&&x<5));if(mode===2)ps=ps.filter(w=>w.filter((x,i)=>i&&((x<5)!==(w[i-1]<5))).length<=1);if(mode===3)ps=ps.filter(w=>w.filter((x,i)=>i&&((x<5)!==(w[i-1]<5))).length<=2);if(mode===4)ps=ps.filter(w=>w[0]<5&&w[1]<5&&w[2]>=5&&w[3]>=5);if(mode>=5){ps=ps.filter(w=>{const t=w.map(v=>v<5?"A":"B").join("");return mode===5?t!=="ABAB":mode===6?t!=="BABA":mode===7?t==="ABAB"||t==="BABA":true;});}const K=new Map();let pvt=[],ncyc=0;function put(x,k,t){let v=(x.get(k)||0n)+t;if(v)x.set(k,v);else x.delete(k);}
for(const w of ps){let x=new Map(),z=new Map([[enc(w),1n]]);for(let j=0;j<4;j++){const v=w.filter((_,i)=>i!==j);if(v.some((a,i)=>i&&a===v[i-1]))continue;put(x,enc(v),j%2?-1n:1n);}let done=false;while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=K.get(k);if(!b){if(a!==1n&&a!==-1n)return {knonunit:String(a)};K.set(k,[a===1n?x:new Map([...x].map(([k,v])=>[k,-v])),a===1n?z:new Map([...z].map(([k,v])=>[k,-v]))]);done=true;break;}for(const [k,v] of b[0])put(x,k,-a*v);for(const [k,v] of b[1])put(z,k,-a*v);}if(!done){ncyc++;const cnt=[...z.keys()].filter(k=>((k>>12)&15)<5&&((k>>8)&15)>=5&&((k>>4)&15)<5&&(k&15)>=5).length, sz=z.size; const ans=add(z,false);if(ans!==0n)pvt.push([enc(w),Number(ans),sz,cnt]);}}
let strong=we.every(i=>{let S=new Set([i]);for(const x of S)for(const y of we)if(E(x,y))S.add(y);return S.size===we.length});images.push([gone,pvt.length,pvt.reduce((g,[_,t])=>{t=Math.abs(t);while(t){let u=g%t;g=t;t=u;}return g;},0),strong,ncyc,pvt.sort((a,b)=>a[2]-b[2]).slice(0,2)]);}}
return {r:B.size,p:p.length,images};}
const cards=Array.from({length:5},(_,j)=>[0,j+5]);
for(const mode of [0,5,6,4,7]){
  const r=exact(4,-1,false,cards,2236929n,mode);
  if(!r.images)throw Error("nonunit pivot");
  console.log(mode,r.images.map(x=>x[2]));
}
```
