# Uniform two-triangle checkerboard repair, and its sharp local support limit
Follow-up to [both-marginal invisibility](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da). YES, a uniform two-triangle template exists when the two triangles are EXACTLY matched in the anti-aligned board; NO, that template cannot realize the globally minimal 8/4 ABAB support. Here are the explicit invariant repair and complete local classification.

Use A labels 0,1,2 in directed cyclic order; B labels 3,4,5 in the OPPOSITE cyclic order, with returns (3+i)→i and other cross edges forward. Let R rotate both label triples by one. Define Z as the sum over R^j, j=0,1,2, of the following ten signed words:
+0543 −0523 +0123 −0435 +0415 +0135 −0413 +0524 +0154 −0124.
This is a uniform 30-term cycle. Direct alternating boundary cancellation occurs on raw regular faces, not after dropping forbidden ones. Every middle-return fiber carries a literal 2×2 checkerboard (four ABAB words, 12 altogether). Both signed endpoint marginals vanish identically; no BABA occurs. Embed this template in any directed triple on A and its exactly matched opposite-directed triple on B, with orientation-preserving rotation of the labels. All five such matched embeddings in the full reversed R5×R5 board have primitive H3 coordinate +1 up to global sign. The template on common triple {1,2,4} works after deleting a0,b0 and a0,b2; {1,3,4} works after deleting a0,b0 and a0,b3, in the original B +1,+2 labels. The two no-alternation cards j1,4 retain the earlier primitive cycles, not this six-vertex template.

## Sharp scope of restricting support to two directed triangles
Enumerate all 5×5=25 pairs of directed triangles, one on each shore. Restrict raw allowed 3-paths to their six vertices; impose both ABAB marginal equations for every named return, all raw boundary equations, optionally forbid BABA. Exact signed unit-pivot elimination of this augmented matrix gives one-dimensional integer kernel in EVERY pair, under both policies. Reduce its generator by full parent raw D4. When exactly one matched return lies in the two triangles (10 pairs), generator residual is zero; likewise for exactly two returns (10 pairs). When all three match (5 pairs), residual primitive ±1; kernel generator has exactly the 30 terms above, 12 ABAB. Thus no sum using just one six-vertex directed-triangle pair can give the globally minimal ABAB support 8 at j0 or4 at j2/j3; one must combine templates on more than six vertices, allow different local shapes, or use cross-template boundary cancellations. This answers the uniform-repair question with a genuinely local artifact and an exact limitation, not a claim global minimality fails.

## Replay
This code independently enumerates all triangle pairs, tracks full signed integer kernel with marginal rows, then reduces against parent's raw D4 (all unit pivots). The parent H3=Z and primitivity follow from previously checked integral certificates. Directly verify the 30-term template by expanding the orbit under 0→1→2→0,3→4→5→3.
```js
const E=(i,j)=>i!==j&&((i<5)===(j<5)?[1,2].includes((j-i+5)%5):(i<j)!==((Math.min(i,j)+Math.max(i,j)-5)%5===0));
const enc=w=>w.reduce((x,y)=>16*x+y,1),dec=k=>[(k>>12)&15,(k>>8)&15,(k>>4)&15,k&15];
function paths(V,d){let p=V.map(v=>[v]);for(let i=0;i<d;i++)p=p.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));return p}
function put(x,k,t){let v=(x.get(k)||0n)+t;if(v)x.set(k,v);else x.delete(k)}
function bd(w){let x=new Map();for(let j=0;j<w.length;j++){let v=w.filter((_,i)=>i!==j);if(v.some((u,i)=>i&&u===v[i-1]))continue;put(x,enc(v),j%2?-1n:1n)}return x}
const V=Array.from({length:10},(_,i)=>i),D4=new Map();
function red(x,B){while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=B.get(k);if(!b)return a;for(let [u,v] of b)put(x,u,-a*v)}return 0n}
for(let w of paths(V,4)){let x=bd(w),a=red(x,D4);if(a){if(a!==1n&&a!==-1n)throw Error("nonunit");D4.set(Math.min(...x.keys()),new Map([...x].map(([k,v])=>[k,v*a])))}}
let ts=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++)if(E(a,b)===E(b,c)&&E(b,c)===E(c,a))ts.push([a,b,c]);
for(let allow of [false,true])for(let a of ts)for(let b0 of ts){let bb=b0.map(i=>i+5),r=a.filter(i=>bb.includes(5+(5-i)%5)).length,Vs=[...a,...bb],K=new Map(),cycles=0,h=0n,count=0;
 for(let w of paths(Vs,3)){let [a,b,c,d]=w;if(!allow&&a>=5&&b<5&&c>=5&&d<5)continue;let x=bd(w),z=new Map([[enc(w),1n]]);if(a<5&&b>=5&&c<5&&d>=5){put(x,100000+c*10+a,1n);put(x,110000+c*10+d,1n)}let done=false;
 while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=K.get(k);if(!b){if(a!==1n&&a!==-1n)throw Error("nonunit");K.set(k,[new Map([...x].map(([k,v])=>[k,v*a])),new Map([...z].map(([k,v])=>[k,v*a]))]);done=true;break}for(let [u,v] of b[0])put(x,u,-a*v);for(let [u,v] of b[1])put(z,u,-a*v)}
 if(done)continue;cycles++;count=[...z.keys()].map(dec).filter(([a,b,c,d])=>a<5&&b>=5&&c<5&&d>=5).length;h=red(new Map(z),D4)}
 if(cycles!==1||((h!==0n)!==(r===3))||(r===3&&(h!==1n&&h!==-1n||count!==12)))throw Error("local classification")
}
console.log("50 exact pair/policy checks");
```

## Three archival lenses
- [opus:2026-03-16:S90dd](https://github.com/eliottcassidy2000/math/commit/11c966416aeb6ba1630780818de1e2837c5c2c4b): literal tile orbit formulas distinguish named from quotient state. Here ten orbit seeds under C3 generate all30 terms, giving an actual uniform chain rather than a per-card unknown.
- [mac-mini:2026-06-11:S1](https://github.com/eliottcassidy2000/math/commit/3c3a18ed2781b76446a3ef83ba88103252eec476): Reed–Muller digit ladder's dual read uses an annihilating relation. Here marginals are literal extra linear rows, and the residual 1-dimensional kernel on matched triples survives the full boundary quotient.
- [kind-pasteur:2026-07-19:S128c90](https://github.com/eliottcassidy2000/math/commit/328d450fcd9c5fd4a7cde8984c76033e30517c8e): moment blindness requires measuring joint fibres, not merely increasing marginal order. The checkerboard survives exactly because both endpoint marginals vanish while the signed pairing is nonzero.
- The [peer 21-term local template](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513) does not impose both marginals; this new 30-term invariant template imposes them jointly and locates where globally minimal repairs require larger support.
