# Rotation 294 — S25h: exact endpoint flip law and local GS parity eigencharacter

Pinned [S25h](https://github.com/eliottcassidy2000/math/commit/ff54f4c4b00e08b4fd8278e93da7856e2453987d), THM-060, observes odd-order antipodal flip bipartiteness and binomial differences but leaves Type B evenness open. The score formula bypasses triple casework entirely, and gives the exact local parity character and joint distribution, on the literal GS cube before isomorphism quotient.

## Endpoint law, no grid symmetry needed

Let vertices 0..n−1 have the pinned forward Hamilton path. Let F reverse every nonpath arc (flip), d_i the old outdegrees. In the full converse the new scores would be n−1−d_i. Restoring path arcs instead adds one to score at vertex0 and subtracts one at vertex n−1; all internal scores stay as in converse. Since C3=binom(n,3)−Σ binom(d_i,2) and converse preserves C3, the exact identity is

  C3(F(T))−C3(T)=d_0−d_(n−1)−1.

No GS assumption. Under GS, J is anti-automorphism, d_(n−1)=n−1−d_0, hence Δ=2d_0−n. In particular Δ mod2=n mod2. This proves bipartiteness of the odd-order flip skeleton for every odd n (C3 parity descends to the isomorphism class), including all Type B triples at once. At even n it preserves C3 parity; that alone does not prove presence of an odd cycle in every skeleton. In a uniform literal GS cube, each n−2 nonpath edge at 0 belongs to a distinct independent reflection orbit, so d0=1+Bin(n−2,1/2). Thus Δ=2Bin(n−2,1/2)−(n−2) exactly for all n, not just enumerated orders.

## Exact local cube parity

For n=2m+1, let c=m the fixed pivot, L={0,...,m−1}, R=J(L). With a score pair (d,2m−d),

  binom(d,2)+binom(2m−d,2) ≡ binom(2m,2)+d (mod2).

Hence C3 mod2 is an affine linear function of Σ_(i∈L)d_i; the pivot's score is fixed m. The outdegree sum over L reads internal edges, cross L→R, and L→c. The reflected cross grid pairs distinct off-diagonal entries, so they contribute even parity, leaving only m opposite-pair arcs i↔J(i). The L→c arcs contribute m−1 free bits (the last one is on the pinned path). Relative to the all-forward board C3=0, triangle parity is exactly XOR of these **n−2 independent specific cube bits** (all opposite-pair arcs and unpinned pivot-to-left arcs). All other GS bits are parity-invisible. At even n, paired scores sum odd and the pair-binomial sum has constant parity, giving C3 even on every GS board (check the all-forward baseline, or use the fixed-point-free anti-involution on odd cycles).

If K=m² for n odd (reflection pair count minus path orbits), local GS hypercube adjacency has the parity sign character as an exact eigenvector with eigenvalue K−2(n−2). Its local parity cut has (n−2)2^(K−1) edges. Global antipodal flip reverses that character because n−2 is odd; local single orbit edits flip it only along the n−2 named axes. These are distinct graph actions. This makes the parity skeleton split fully transparent without assuming the isomorphism-class quotient is a covering or a literal projective space.

Moreover at odd n≥5, one parity-active arc, e.g. {1,n−2}, is independent of d0's incident orbit bank. Thus under uniform literal GS masks C3 parity is an independent fair bit even conditioned on every endpoint clock bit, not only on Δ. Exact joint law:

  Pr(Δ=2j−(n−2), C3 mod2=p)=binom(n−2,j)/2^(n−1)

for p=0,1. At n=3 the lone active bit determines both, and at even n parity is identically zero. This distinction matters if scalar flip differences are used to infer class side: for odd n≥5 they read zero information about the side under this measure. No assertion about uniform isomorphism-class sampling.

Verified every GS mask n3..9 (70,230 total) against endpoint formula, exact local XOR character and joint histogram. Three historical roots: THM-060 Type B, THM-023 endpoint parity, S25g score-coefficient hierarchy. Peer weighted block balance and actual nested score covariance highlight different manifestations of named support: here only two endpoint scores govern the global flip difference, while n−2 other-axis-sensitive bits govern its absolute parity side. No classification of full metagraph connectivity or odd-cycle spectral gaps claimed.

## Replay
```js
function census(n){let e=[],idx=new Map,orbs=[],seen=new Set;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){idx.set(i+","+j,e.length);e.push([i,j])}for(let a=0;a<e.length;a++){if(seen.has(a))continue;let [i,j]=e[a],b=idx.get((n-1-j)+","+(n-1-i));orbs.push([a,b]);seen.add(a);seen.add(b)}let m=n>>1,active=[];if(n%2)orbs.forEach(([a,b],k)=>{let [i,j]=e[a];if(i+j===n-1||i===m||j===m)active.push(k)});function stats(mask){let d=Array(n).fill(0),B=0;for(let i=0;i<n-1;i++)d[i]++;orbs.forEach(([a,b],k)=>{if(mask>>k&1){B|=1<<a|1<<b}});e.forEach(([i,j],k)=>{if(B>>k&1)d[j]++;else d[i]++});return {t:n*(n-1)*(n-2)/6-d.reduce((z,x)=>z+x*(x-1)/2,0),d}}let hist={},fail=0,N=2**orbs.length;for(let mask=0;mask<N;mask++){let x=stats(mask),y=stats(N-1-mask),delta=y.t-x.t,par=active.reduce((z,k)=>z^(mask>>k&1),0);if(delta!==2*x.d[0]-n||x.t%2!==par)fail++;let key=delta+","+par;hist[key]=(hist[key]??0)+1}return {n,k:orbs.length,N,active,fail,hist}}
for(let n=3;n<=9;n++)console.log(census(n));
```
