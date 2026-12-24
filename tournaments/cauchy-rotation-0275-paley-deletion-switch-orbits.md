# Rotation 275 — S18e: deleted Paley tournament switch neighborhoods and exact affine orbit budgets

Pinned source [S18e](https://github.com/eliottcassidy2000/math/commit/a0d23080d44c9118924cf599b7853e7f02d9bbc0), T097, conjectures all Paley deletions maximize H. We extend the local certificate to order 18 and obtain an exact orbit count for the next two-switch search. The old assertion "all transversals are cycles" is not used.

## Actual affine quotient of arc switches

Let p≡3 mod4 be prime, m=(p−1)/2 and T=P(p)−0. Its E=m(2m−1) directed arcs are pairs (u,v) with v−u a quadratic residue. Square multipliers act as automorphisms, nonsquare multipliers followed by reversing the named arc act as anti-symmetries. The induced full multiplicative group of order 2m acts on switches; H is invariant under converse and relabeling. The ratio r=v/u≠0,1 determines a unique square-multiplier orbit (the residue requirement for v−u fixes the shore of u). Anti-reflection x↦−x (reversing directed arc endpoints) sends r to r⁻¹. Thus the one-switch bank has exactly m ratio classes; the only fixed ratio is −1. Nonfixed pairs of arcs under this reflection give exactly m−1 different orbits of two-switch controls preserving the actual anti-involution. This is a physical paired-orbit observer, not a comparison of abstract degrees.

More generally, unordered two-arc switching sets have exactly

  m³−m²+(m−1)/2

orbits under the full multiplier group. Proof by Burnside: nonidentity odd-order multipliers have no fixed arcs, hence no fixed two-sets. Even-order elements other than the unique involution have a nontrivial odd-order square, so likewise cannot fix a two-set. The involution fixes m arcs (v=−u), and pairs the rest, giving binom(m,2)+(E−m)/2 fixed two-sets; identity fixes binom(E,2). Divide by 2m and simplify. At p=7,11,19 this gives 19,102,652 representative switch pairs respectively. The stabilizer and parity carry are retained, analogous to the signed centralizer compiler of rotation274 and the historical grid-overlap orbit ledger. The peer exact tridiagonal join transfer suggests using the actual two endpoint vectors to compress the remaining 652-class test, not just same-score estimates.

## Exact finite certificates

|p|H(P(p)−0)|best one-switch ΔH|best reflection-preserving paired ΔH|best unrestricted two-switch ΔH|
|---:|---:|---:|---:|---:|
|3|1|0|—|—|
|7|45|−2|−4|−2|
|11|15745|−124|−144|−132|
|19|117266659317|−156015054|−255935204|not completed|

All p−2 square-orbit representatives tested before merging the anti-inverse orbits (5,9,17 respectively). At p=19 the full paired bank has 8 representatives and every one is strictly worse. The best p19 single switch is arc 1→2; reversing this together with its reflected partner gives the best reflection-paired switch. Full two-switch census at p=7,11 (105 and 990 actual unordered pairs) yields no ties or increases, with 18 and 10 maximizers of the negative difference respectively. Thus strict two-step local optimality at p7,11, and strict one-step PLUS reflected two-step local optimality at p19. No global p19 conclusion or unconditional all-prime maximality theorem. The archive lists 15745 as the n10 maximum; the present replay establishes the matching deletion count without re-proving that separate global census.

Three historical roots: S18e Paley deletion, T096 overlap geometry, T093 actual odd-cycle pairing. Peer bridge: literal paired endpoint vectors (ordered-join tridiagonal transfer) and recent fixed-reflection census. The exact ratio action preserves named contact geometry, unlike a raw degree histogram.

## Replay
```js
function paley(p){let n=p-1,Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);return Array.from({length:n},(_,i)=>{let a=0;for(let j=0;j<n;j++)if(Q.has((j-i+p)%p))a|=1<<j;return a})}function hpath(A){let n=A.length,F=(1<<n)-1,dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<=F;S++)for(let i=0;i<n;i++){let v=dp[S*n+i];if(!v)continue;for(let m=A[i]&~S;m;m&=m-1){let j=31-Math.clz32(m&-m);dp[(S|1<<j)*n+j]+=v}}return dp.slice(F*n).reduce((a,b)=>a+b,0)}function orbits(p){let n=p-1,Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);let A=paley(p),h=hpath(A),seen=new Set(),list=[];for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(A[i-1]>>(j-1)&1&&!seen.has(i+","+j)){for(let a of Q)seen.add((a*i%p)+","+(a*j%p));let B=A.slice();B[i-1]^=1<<(j-1);B[j-1]^=1<<(i-1);list.push([i,j,hpath(B)-h])}return {p,h,list}}function pairCensus(p){let A=paley(p),h=hpath(A),n=p-1,arcs=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1)arcs.push([i,j]);let min=0,max=-Infinity,hist={},champ=[],tot=0;for(let a=0;a<arcs.length;a++)for(let b=a+1;b<arcs.length;b++){let B=A.slice();for(let [i,j] of [arcs[a],arcs[b]]){B[i]^=1<<j;B[j]^=1<<i}let delta=hpath(B)-h;tot++;hist[delta]=(hist[delta]??0)+1;if(delta>max){max=delta;champ=[]}if(delta===max)champ.push([arcs[a],arcs[b]])}return {p,h,tot,max,champ,hist}}function symmetricPairs(p){let A=paley(p),h=hpath(A),Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);let seen=new Set(),list=[];for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(A[i-1]>>(j-1)&1&&i+j!==p&&!seen.has(i+","+j)){for(let a of Q){let b=a*i%p,c=a*j%p;seen.add(b+","+c);seen.add((p-c)+","+(p-b))}let B=A.slice();for(let [u,v] of [[i-1,j-1],[p-j-1,p-i-1]]){B[u]^=1<<v;B[v]^=1<<u}list.push([i,j,hpath(B)-h])}return {p,h,list}}
for(const p of [3,7,11,19]) console.log(orbits(p));
for(const p of [7,11,19]) console.log(symmetricPairs(p));
for(const p of [7,11]) console.log(pairCensus(p));
```
