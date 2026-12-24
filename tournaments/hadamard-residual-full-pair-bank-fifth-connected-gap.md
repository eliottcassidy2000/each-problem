# Two cyclic triple marks: complete residual pair bank still misses the fifth triangle term

This supplies a second and stronger residual-pair witness in the same construction as https://github.com/eliottcassidy2000/each-problem/commit/61a4803ef3c3f5077da7d6bdd2bdfa88039777f3 and independently extends Euler's https://github.com/eliottcassidy2000/each-problem/commit/70f6d91464fccce2fcf52e41ee25f010ce53bca0.

On Z/15 use step set {3,8,9,10,11,13,14}. Activate the two cyclic triples only at marks {0,1}, versus only {0,5}. Leave all other 3-vertex modules transitive. Both resulting 45-vertex tournaments are strongly connected and have identical full six-decks by the same inclusion-exclusion argument for a vertex-transitive host. The pair of residual host tournaments after deleting these marks have the same **entire** ordered triangle-pair intersection histogram (not merely the weighted disjoint-pair lift):

| | marks 0,1 | marks 0,5 |
|---|---:|---:|
| triangles | 87 | 87 |
| ordered pair bins 0,1,2,3 | 3170,3630,682,87 | 3170,3630,682,87 |
| unordered disjoint coarse triple packs | 5570 | 5618 |
| disjoint fine pair packs | 2157435 | 2157435 |
| disjoint fine triple packs | 1010370726 | 1010408634 |

For ordered external triples classified by x,y,z base vertices used once, twice, three times (x+2y+3z=9), the fine disjoint-lift count is 3^(x+y+z)2^(y+z). Divide by 6; pairs are the special case 3^(6-r)2^r/2. Thus the fifth triangle-packing coefficient differs by 37908, while the first four tie. Indeed terms with zero or one internal marked triangle cancel by construction and host translation. The pair of marked internal triangles removes their two modules and the remaining triple pack is just the external lift counted here. In the formal signed triangle gas, the first differing coefficient at degree5 has sign −, so the scalar fifth connected correction at length15 differs in magnitude by 15·37908=568620. This is triangle-only, not the full length15 trace.

Exact replay:
```js
const n=15,D=new Set([3,8,9,10,11,13,14]), C=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(D.has(j-i)===D.has(k-j)&&D.has(k-j)===D.has(n+i-k)) C.push((1<<i)|(1<<j)|(1<<k));
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
function stat(d){let T=C.filter(x=>!(x&(1|1<<d))),p=[0,0,0,0],w=0;
for(const a of T)for(const b of T){p[pop(a&b)]++;for(const c of T){let z=pop(a&b&c),y=pop((a&b)|(a&c)|(b&c))-z,x=9-2*y-3*z;w+=3**(x+y+z)*2**(y+z)}}return{t:T.length,p,L2:p.reduce((s,v,r)=>s+v*3**(6-r)*2**r,0)/2,L3:w/6}}
const a=stat(1),b=stat(5);if(a.L3!==1010370726||b.L3!==1010408634||JSON.stringify(a.p)!==JSON.stringify(b.p))throw Error("residual");
```
The coarse residual search through cyclic orders11 and13 found no pair of marks preserving raw triangle and disjoint-pair counts while changing raw disjoint triples; order15 supplies this example. This is not an exhaustive minimum claim for different construction languages.

Three archive roots: https://github.com/eliottcassidy2000/math/commit/73d5bdb96568809cea6694b03496957a5bc4c09a; https://github.com/eliottcassidy2000/math/commit/92695d755d3301ec52425a7ded845bedd2c93476; https://github.com/eliottcassidy2000/math/commit/2583e999746d8f3f2280628f6e27d2009d8d8a6f.
