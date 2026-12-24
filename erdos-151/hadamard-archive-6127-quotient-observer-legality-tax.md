# Transfer 6127: separate quotient loss from legality in vertex-only projection

Source [Dec 12 tagged-to-legal vertex-only comparison](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos151_legal_vertex_only_projection_distance_20261212); neighbors [six-type scheduling](https://github.com/eliottcassidy2000/each-problem/commit/c26981731033bbcc4a51b84e16927fb838b37ad4) and [ternary rank experiment](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos151_ternary_degree20_rank5_20261212). The archive compares 216 prescribed tagged 225-red palettes to all legal vertex-only encodings. Here we split the geometry of choosing an admissible quotient from the actual legality constraint on its edge bits.

## Exact new profile
A target kernel is eligible for this experiment if at least one legal vertex-only assignment exists. Inside every such kernel, first minimize disagreement WITHOUT requiring the chosen assignment to be legal. For each unordered target phase pair, take the majority of the actual tagged edge bits mapping there. Tied bits are free. The global minimum among the 32 eligible kernels and the separate rank-zero/one overlap minima are:
| tagged type | count | disjoint planes, unconstrained | shared line, unconstrained | all eligible planes, legal | excess charged to legality |
|---|---:|---:|---:|---:|---:|
| binary tag | 144 | 225 | 171 | 195 | 24 |
| ternary tag | 72 | 225 | 162 | 183 | 21 |

The legal distances are the exhaustive pinned source values. The other columns are new independent finite checks. Every majority assignment attaining the unrestrained shared-line minimum, including arbitrary tied bits, is illegal. Importantly, even comparison of the unrestrained distance to the old kernel (189 or144) is misleading: for binary tags changing to a legally usable kernel can actually REDUCE the raw observer distortion, before imposing legal bits. For ternary tags it increases it.

## Rank-zero analytic barrier
Every one of the 216 tagged words has exactly one direction row of red weight 4, the other seven of weight3; verify directly from the pinned literal words. Let the target phase covector plane have zero intersection with the source plane. Their joint linear map on F3^4 is bijective, so for each of the eight directions the red overlap equals the product of their phase row counts. In particular every target fiber has a source red fraction at most4/9. The all-blue target minimizes raw disagreement, giving exactly225 (no legal condition).

For a legal target, each direction's three physical phase lines require at least one and at most two red edges apiece, so each phase row red count t_i is in [3,6]. The archive proves total target weight ≥234, i.e. S=Σt_i≥26. If t_* labels the unique source weight-four direction then distance=225+3S−2t_*. Since the seven other rows each have at least3 reds,
d≥225+3S−2 min(6,S−21)≥293.
Both tagged classes therefore have nearest legal projections on shared-line kernels. This analytic 293 barrier does not require scanning all 3,230,784 legal assignments. It is only a bound for disjoint quotient planes, not the unrestricted physical minimum.

## General observer geometry
For functions on a finite additive vector space, conditional expectation onto a linear quotient is averaging over the annihilator of the quotient's covector plane. In the additive character basis it retains exactly that plane. Two such orthogonal projections commute and their product retains exactly the plane intersection. Thus their principal angles are 0 or π/2, with the common function-space dimension exactly 3^dim(intersection). Here the genuinely common phase channel has dimension1 or3, not9. This is the overlap/orthogonality analogue of the [Fisher contact matrix](https://github.com/eliottcassidy2000/each-problem/commit/f4d206ce702c4330a7bab04a7e09bb50e16a2021); the analytic angle statement does not itself certify a legal edge assignment.

## Independent replay
Save the archived verify.cpp and feed it on stdin to the following node script. It reads the literal 216 tagged words, never parses compiler output as a certificate. The NAE solver finds whether a quotient admits *any* legal assignment and tests whether a majority assignment can be completed with tie bits; it does not sweep the full legal dictionary.
```js
const c=require("fs").readFileSync(0,"utf8");
let witnesses=[...c.matchAll(/\{(\d+),(\d+),"([01]{72})",\{\}\}/g)].map(x=>({a:+x[1],b:+x[2],s:x[3]}));
const G=[1,3,4,9,10,27,30,37],add=(x,y)=>{let z=0;for(let p=1;p<81;p*=3)z+=p*((Math.floor(x/p)%3+Math.floor(y/p)%3)%3);return z},neg=x=>{let z=0;for(let p=1;p<81;p*=3)z+=p*((3-Math.floor(x/p)%3)%3);return z},dot=(a,x)=>{let s=0;for(let p=1;p<81;p*=3)s+=(Math.floor(a/p)%3)*(Math.floor(x/p)%3);return s%3},proj=(a,b,x)=>dot(a,x)+3*dot(b,x);
let edge=Array.from({length:81},()=>Array(81).fill(-1));
for(let i=0;i<G.length;i++)for(let x=0;x<81;x++){let y=add(x,G[i]);edge[x][y]=edge[y][x]=81*i+x}
let tr=[];for(let i=0;i<81;i++)for(let j=i+1;j<81;j++)if(edge[i][j]>=0)for(let k=j+1;k<81;k++)if(edge[j][k]>=0&&edge[i][k]>=0)tr.push([edge[i][j],edge[j][k],edge[i][k]]);
let e=Array.from({length:9},()=>Array(9)),off=0;for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)e[i][j]=e[j][i]=off++;
for(let w of witnesses){
 let weights=Array.from({length:8},(_,i)=>w.s.slice(9*i,9*i+9).split("1").length-1).sort((a,b)=>a-b);
 if(weights.join()!=="3,3,3,3,3,3,3,4")throw Error("row profile");
 w.phy=Array.from({length:648},(_,i)=>+w.s[Math.floor(i/81)*9+proj(w.a,w.b,i%81)]);
 w.best=999;w.bRank=[999,999];w.plane=[w.a,w.b,add(w.a,w.b),add(w.a,neg(w.b))].map(x=>Math.min(x,neg(x)));
}
let keys=new Set(),admiss=0,legal=0;
const full=(1n<<36n)-1n;
function go(r,b,T){let old;do{old=r|b;for(let x of T){let R=x&r,B=x&b;if(R===x||B===x)return false;let u=x&~(r|b);if(u&&!(u&(u-1n))){if(!R)r|=u;else if(!B)b|=u}}if(r&b)return false;}while((r|b)!==old)
if((r|b)===full)return true;let u=(full&~(r|b));u&=-u;return go(r|u,b,T)||go(r,b|u,T)}
for(let a=1;a<81;a++)if(a<neg(a))for(let b=a+1;b<81;b++)if(b<neg(b)){
 let plane=[a,b,add(a,b),add(a,neg(b))].map(x=>Math.min(x,neg(x))).sort((a,b)=>a-b),key=plane.join();
 if(keys.has(key))continue;keys.add(key);if(G.some(s=>!proj(a,b,s)))continue;admiss++;
 let route=Array.from({length:648},(_,i)=>{let x=i%81,y=add(x,G[Math.floor(i/81)]);return e[proj(a,b,x)][proj(a,b,y)]});let tot=Array(36).fill(0);route.forEach(i=>tot[i]++);let T=[...new Set(tr.map(t=>t.reduce((s,i)=>s|(1n<<BigInt(route[i])),0n)))];
 if(!go(1n,0n,T))continue;legal++;
 for(let w of witnesses){
  let r=Array(36).fill(0);for(let i=0;i<648;i++)r[route[i]]+=w.phy[i];
  let d=r.reduce((s,x,i)=>s+Math.min(x,tot[i]-x),0),rank=plane.filter(x=>w.plane.includes(x)).length;
  w.bRank[rank]=Math.min(w.bRank[rank],d);if(d>w.best)continue;let rr=0n,bb=0n;
  for(let i=0;i<36;i++){if(2*r[i]>tot[i])rr|=1n<<BigInt(i);if(2*r[i]<tot[i])bb|=1n<<BigInt(i)}
  let ok=go(rr,bb,T);
  if(d<w.best){w.best=d;w.bestLegal=ok;}else if(ok)w.bestLegal=true;
 }
}
let hist={};for(let w of witnesses){let k=[(w.a===4&&w.b===37)||(w.a===16&&w.b===28)?"binary":"ternary",w.best,w.bestLegal,...w.bRank].join();hist[k]=(hist[k]||0)+1}
console.log({witnesses:witnesses.length,triangles:tr.length,admiss,legal,hist});
```

Output: 216 witnesses, 864 triangles, 50 admissible planes, 32 legal-capable, histogram binary,171,false,225,171:144 and ternary,162,false,225,162:72.

Three archive lenses: [fixed noisy sibling Hamming codes](https://github.com/eliottcassidy2000/math/blob/487f633e9edcfea84cea507de63f81e840c6ee1b/research/fixed-sibling-noise-affine-hamming-codes.md), [joint-index comparison](https://github.com/eliottcassidy2000/math/blob/adfde7744886b534bffba2ccaf14a27636bd1d91/05-knowledge/results/heraclitus_hodge_prime_period_composite_sb_fibers_20261210.md), [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). No unrestricted Erdős #151 proof or actual selector size change.
