# S488 / S58: literal insertion kernel of ghost cycles and endpoint-only fillings

The [S58 source](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9) gives the valid ghost/codimension identity, but the [peer counterexample](https://github.com/eliottcassidy2000/each-problem/commit/bf893f2996a43ad20746ce7698e8d66ef74b702a) separates it from deletion injection. We now classify ghost *cycle coordinates* before computing any boundaries, prove outright absence of through-port cycles at degree one in the distinct-vertex convention, and give all-degree endpoint-only fillings.

## 1. A smaller literal ghost-cycle matrix

Work first with distinct paths and mark v. For each ordered old tuple p of k vertices, consider slots where v can be inserted to give an allowed distinct k-path. In a through-v-only cycle the old face obtained by deleting v requires the signed sum of coefficients over those slots to be zero. If p is not allowed but can be obtained this way, it has exactly one forbidden consecutive pair and only one possible insertion slot: that coefficient must vanish. For allowed p with s≥1 legal slots, the free variables are therefore s−1 signed insertion differences, e.g. choose one reference slot i0; the others give the elements

    ins_(i0)(p) − (-1)^(i+i0) ins_i(p).

These generators are independent over Z (and any field) and span the kernel of the old-face part of the raw boundary. Apply the remaining through-v face boundary to these generators; its literal kernel is exactly the through-v-only cycle lattice. This reduction never treats coordinate projection as a chain map.

In degree three, write A=N⁺(v), B=N⁻(v). There are at most two legal slots for an allowed old directed 2-path. Precisely the patterns AAB, ABB, ABA, BAB have two slots; all other patterns have at most one. Thus the entire ghost-cycle lattice is the kernel of one column per old directed 2-path of those four types, using slots (0,3),(0,3),(0,2),(1,3), respectively (zero-based). One column gives the signed sum of the two insertion tuples, with signs as above. The smaller matrix retains forbidden through-v faces. This is a literal four-type kernel, not a claim that all cycles in it bound.

The replay below checks this reduction on 90 deterministic marked tournaments of orders 6–8. A separate 150-board sample with exactly two out-neighbors at the root found zero nonboundary H3 ghosts in all cases, but positive through-root cycle ranks can occur (e.g. up to seven in the small order-eight sample). This finite sample does not prove a two-neighbor theorem.

## 2. Degree-one port: even the ghost-cycle space is zero in every degree

In a distinct allowed boundary-invariant chain containing v, where v has sole out-neighbor u, v can occur only last or penultimate (with u last). Indeed a path with v,u followed by another site yields a forbidden gap v→x when u is removed; no other allowed column can produce it, hence the coefficient is zero. This is the same unique-gap mechanism in [S487](https://github.com/eliottcassidy2000/each-problem/commit/2e9e4119e64b16d91c108bf35d1cd79b7d2812b4).

A through-v-only cycle thus has the form a v+b v u. Deleting v gives the old coordinate (-1)^k a+(-1)^(k−1)b u. These two banks have disjoint support because a has no last u, while b u has last u. Thus both vanish separately, and a=b=0. No ghost cycles at all, not merely a zero quotient. Converse proves the sole-in-neighbor version. Sink/source cases follow immediately (one possible endpoint). This all-degree statement is over Z or any field; it does not imply injectivity, as S487's exact terminal quotient decides an independent object.

## 3. All-degree endpoint-only ghost cycles fill in regular paths (and under a named spare in distinct paths)

For k≥2, suppose a ghost cycle contains v only once and only at an endpoint of each term. The old-face relation forces the form

    z=v p+(-1)^(k+1) p v,

where p is a chain of old allowed (k−1)-paths starting in N⁺(v) and ending in N⁻(v). The remaining boundary parts are v∂p and (∂p)v with appropriate signs, and their support banks are disjoint. Hence ∂p=0 in the raw complex. (For k=2 the through faces have two sites and are still disjoint.) Conversely every such p-cycle gives a ghost cycle.

In the regular path convention a repeated-root primitive exists in every degree:

    W=[v,p,v],   ∂W=p v+(-1)^(k+1)v p=(-1)^(k+1)z.

The middle-face bank cancels exactly by ∂p=0, also after suppressing adjacent-repeat faces. This generalizes [the degree-two circulation filling](https://github.com/eliottcassidy2000/each-problem/commit/fc5944a16421e88f1210fefe43b3063b126e2c2b), without asserting arbitrary internal-root ghosts are boundary.

For distinct paths an explicit spare vertex w outside the support of p suffices if v→w and every terminal site in p points to w. The allowed primitive

    W=[v,p,w]+(-1)^(k+1)[p,v,w]

has boundary (-1)^(k+1)z. This follows from ∂p=0 and cancellation of the p w bank. The converse gives the corresponding source-side spare condition. A homogeneous out-twin of v therefore fills these endpoint ghosts in all degrees without repeating a vertex. This is a local certificate, not a universal theorem for internal insertion variables.

## Exact replay

```js
function ghost(R,v,k=3){let n=R.length;
function F(k,through,mode){let cnt=0,piv=new Map(),rk=0;function add(m,key,z){let x=(m.get(key)||0)+z;if(x)m.set(key,x);else m.delete(key)}function ins(y){for(let [i,z] of piv){let c=y.get(i)||0;if(c)for(let[j,t]of z)add(y,j,-c*t)}if(!y.size)return 0;let p=[...y].find(([i,a])=>Math.abs(a)==1);if(!p)throw Error("nonunit");if(p[1]===-1)for(let [i,a] of y)y.set(i,-a);piv.set(p[0],y);return 1}function visit(p,mask){if(p.length===k+1){if(through&&!(mask>>v&1))return;cnt++;let m=new Map();for(let j=0;j<p.length;j++){let z=p.filter((_,i)=>i!==j),bad=z.some((x,i)=>i&&!(R[z[i-1]]>>x&1));if(mode==="full"||bad||!z.includes(v))add(m,z.join(","),j%2?-1:1)}rk+=ins(m);return}for(let y=0;y<n;y++)if(R[p.at(-1)]>>y&1&&!(mask>>y&1))visit([...p,y],mask|1<<y)}for(let i=0;i<n;i++)visit([i],1<<i);return [cnt,rk]}
let A=F(k,true,"full"),B=F(k+1,false,"full"),C=F(k+1,false,"old");return {Kt:A[0]-A[1],Bt:B[1]-C[1],G:A[0]-A[1]-B[1]+C[1]}}
function reduced(A,v){let n=A.length,V=Array.from({length:n},(_,i)=>i).filter(x=>x!==v),piv=new Map(),count=0;function add(m,k,z){let u=(m.get(k)||0)+z;if(u)m.set(k,u);else m.delete(k)};function ins(m){for(let [k,z] of piv){let c=m.get(k)||0;if(c)for(let [j,t]of z)add(m,j,-c*t)}if(!m.size)return;let a=[...m].find(([k,z])=>Math.abs(z)===1);if(!a)throw Error("nonunit");if(a[1]===-1)for(let[k,v]of m)m.set(k,-v);piv.set(a[0],m)}
for(let x of V)for(let y of V)if(A[x]>>y&1)for(let z of V)if(z!==x&&(A[y]>>z&1)){let p=[x,y,z],slots=[];for(let i=0;i<4;i++){let w=p.slice();w.splice(i,0,v);if(w.slice(1).every((j,k)=>A[w[k]]>>j&1))slots.push([i,w])}if(slots.length<2)continue;if(slots.length!==2)throw Error("slots");count++;let m=new Map(),signs=[1,(-1)**(slots[0][0]+slots[1][0]+1)];for(let j=0;j<2;j++){let w=slots[j][1];for(let i=0;i<4;i++)add(m,w.filter((_,k)=>k!==i).join(","),signs[j]*(-1)**i)}if([...m.keys()].some(k=>!k.split(",").includes(String(v))))throw Error("old");ins(m)}return {vars:count,rank:piv.size,Kt:count-piv.size}}
let seed=123456789;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let n of [6,7,8])for(let s=0;s<30;s++){
 let R=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(rand()&256)R[i]|=1<<j;else R[j]|=1<<i}
 let v=rand()%n,a=ghost(R,v),b=reduced(R,v);if(a.Kt!==b.Kt)throw Error("ghost reduction");
}
```

All arithmetic is on signed integral columns, with unit pivots and nonunit/overflow rejection. No rank of a distinct-path complex is used to infer the regular-path result.
