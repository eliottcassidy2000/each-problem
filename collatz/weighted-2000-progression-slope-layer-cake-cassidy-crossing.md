# Weighted 2000 bank crosses the Cassidy deficit: a layer-cake transfer

Extend [Gauss's injective 2000 progression bank](https://github.com/eliottcassidy2000/each-problem/commit/b63abd7432f852e8a2e4d85f3469eaf0c16a6599). Keep its canonical odd input (not 5 mod8), depth q≤8, j≤5 applications of A(n)=4n+1, integral odd reverse steps B_e(v)=(2^e v−1)/3, and final tag 2^(8−q). The original proof has a uniform five-route guarantee at max slope 2^18. Do not charge every route that most expensive slope.

**Theorem.** For any outcome-invariant set S of natural density s (successes or failures), the relative lower natural density among positive multiples of 2000 is at least λs with
```
λ = 1757001375/549755813888 = 0.0031959668831404997...
```
This is 3.574628448486328 times the original 1875/2097152. In addition the relative lower logarithmic density, and therefore relative upper natural density, are at least ηs where
```
η = 1177486875/274877906944 = 0.004283672296878649...
```
These are finite exact bank results, not optimality claims. In particular λ>1/320>1−ρ≈.00306086045 for [Cassidy's prior calibration](https://github.com/eliottcassidy2000/math/commit/499ef11ed936479fed04145a62678d6ef8b6a67c). Hence an asymptotic liminf finite-deadline miss fraction at most (1−ρ)² on 2000i implies δ₁≥ρ; one still needs to certify that miss estimate. No equality between the angle and native dynamics is assumed.

## 1. Exact layer cake

Let a route have affine slope α=2^h/3^q, with h=8−q+2j+sum e, so its endpoint y≤α(n+1/3). Retain all integral routes ending in a multiple of 125 with α≤2^24. The tag and canonical A-history make the images jointly injective on (n,j,e-word) exactly as in Gauss's proof: v₂(y) determines q, accelerated odd steps determine the entire delay word, then undo A while the odd value is 5 mod8 to recover n and j. The complete legality modulus is M=125·3^8=820125. Membership of y in S is identical to membership of n.

For each residue r mod M let N_r(t) count retained routes of slope≤t; put N(t)=min_r N_r(t). We computed the jump profile, not merely its value at the final cutoff. The complete positive jumps ≤2^24 are below (h,q,jump,new minimum).
```
29 8 1 1
25 5 1 2
30 8 1 3
24 4 1 4
29 7 1 5
31 8 2 7
30 7 2 9
27 5 1 10
32 8 1 11
29 6 3 14
31 7 2 16
28 5 1 17
33 8 3 20
30 6 2 22
32 7 1 23
29 5 1 24
34 8 7 31
31 6 1 32
33 7 3 35
30 5 2 37
27 3 1 38
35 8 7 45
32 6 2 47
34 7 4 51
36 8 11 62
33 6 6 68
35 7 6 74
```
The minimum is zero at 2^16 and at all smaller thresholds (monotonicity). At 2^24, the minimum is 74 and maximum 272.

For each jump point t_i=2^h_i/3^q_i and increase d_i, every canonical n≤125X/t_i−1/3 has at least Σ_{j≤i}d_j admissible routes with y≤125X. Pointwise the number of routes at n is at least Σ_i d_i 1[n≤125X/t_i−1/3]. This does NOT require the same residue minimizing successive thresholds. Sum over canonical S-inputs. Their count through Z is 3sZ/8+o(Z), by the doubling/A bijections. Since the number of jump points is finite, the lower relative natural density is at least
```
(375/8)s Σ_i d_i/t_i .
```
This is the displayed λ. Multiplication by 16 identifies the outcome for 125i and 2000i. The strict lower bound λ>1/320 follows by integer comparison.

## 2. Harmonic variant

Keeping each route's reciprocal slope gives min_r Σ_routes 1/α = 6279930/2^36, over the same finite bank. For n≤125X/2^24−1/3 all marked images are counted, and Σ_routes 125/y ≥ (125/(n+1/3))Σ_routes 1/α. Injectivity permits summation. Partial summation of the canonical input count gives
```
liminf_(X→∞) [ Σ_{i≤X,125i∈S} 1/i ] / log X
 ≥ (375/8)s min_r Σ_routes 1/α = ηs.
```
Since the upper natural density bounds the upper logarithmic density, η also lower-bounds the upper natural density. Do not substitute η for the natural liminf coefficient without further regularity. A limsup finite-deadline upper bound η(1−ρ) suffices for the same δ₁≥ρ conclusion using genuine failures, while λ handles a liminf upper bound.

## 3. Exact replay

Use integer cross products for all thresholds. Three batches keep memory bounded: run(16,20), run(20,22), run(22,24), where the first bucket absorbs every smaller slope and subsequent buckets are actual distinct possible slopes. The last run also records per-residue scaled reciprocal mass. In the ranges used, exponents are at most 36, the affine numerator offset satisfies |offset|<25·2^36 by its recurrence (divide each offset by current power of two and sum a geometric series in 3/2), products for modular residue arithmetic are below 820125²; computed maximum scaled reciprocal mass is 1761562662282<2^53. Hence the Number integer additions/products below are exact.

```js
function run(lo,hi){
 const M=125,Q=8,J=5,C=2**hi,mod=M*3**Q,D=Array.from({length:Q+1},(_,q)=>M*3**q);
 const iv=D.map(d=>{let z=[1],u=(d+1)/2;for(let k=1;k<=50;k++)z.push(z[k-1]*u%d);return z});
 let K=Math.floor(Math.log2(C*3**Q)),cuts=[{h:lo,q:0}];
 for(let q=0;q<=Q;q++)for(let h=0;h<=48;h++)if(2**h>2**lo*3**q&&2**h<=C*3**q)cuts.push({h,q});
 cuts.sort((a,b)=>2**a.h*3**b.q-2**b.h*3**a.q);
 let map=new Map(cuts.map((o,i)=>[o.h+","+o.q,i])),B=cuts.map(()=>new Uint16Array(mod));
 let nodes=0,words=0,weights=hi===24?new Float64Array(mod):null;
 for(let j=0;j<=J;j++){
  function go(q,b,E){
   nodes++;let k=2*j+E,h=Q-q+k;
   if(2**h<=C*3**q){
    words++;let r=(((-b%D[q])*iv[q][k])%D[q]+D[q])%D[q],
      t=2**h<=2**lo*3**q?0:map.get(h+","+q);
    if(t===undefined)throw Error("bucket");
    let z=B[t],w=3**q*2**(36-h);for(let i=r;i<mod;i+=D[q]){z[i]++;if(weights)weights[i]+=w}
   }
   if(q===Q)return;let maxE=K-Q-2*j+q+1;
   for(let e=1;e<=maxE-E;e++)go(q+1,2**e*b-3**q,E+e);
  } go(0,(4**j-1)/3,0);
 }
 let out=[],cum=new Uint16Array(mod);
 for(let i=0;i<B.length;i++){let mn=Infinity,mx=0;for(let r=0;r<mod;r++){cum[r]+=B[i][r];mn=Math.min(mn,cum[r]);mx=Math.max(mx,cum[r])}out.push({...cuts[i],mn,mx})}
 let minWeight=Infinity,maxWeight=0;
 if(weights)for(const w of weights){if(!Number.isSafeInteger(w))throw Error("weight");minWeight=Math.min(minWeight,w);maxWeight=Math.max(maxWeight,w)}
 return {nodes,words,out,minWeight,maxWeight};
}
const batches=[[16,20],[20,22],[22,24]].map(([a,b])=>run(a,b));
const rows=batches.flatMap((b,i)=>i?b.out.slice(1):b.out);
let old=0,sum=0n;
for(const r of rows){if(r.mn>old)sum+=BigInt(r.mn-old)*3n**BigInt(r.q)*2n**BigInt(36-r.h);old=r.mn}
if(375n*sum*549755813888n!==1757001375n*8n*2n**36n)throw Error("lambda");
if(batches[2].minWeight!==6279930||batches[2].maxWeight!==1761562662282)throw Error("harmonic");
console.log(batches.map(x=>({nodes:x.nodes,words:x.words,last:x.out.at(-1)})));
```
Actual node/word counts: 29,856,990/27,357,429; 52,902,496/49,020,160; 90,428,941/84,572,903. The 24-rung scaled mass check and all slope counts were computed in the session.

Historical parallels: [reciprocal support Abel–Dini profiles](https://github.com/eliottcassidy2000/math/commit/887185a9a13d22ca4b278544207c473026e599fb) retain all cutoffs; [coprime cumulative dominance versus a per-pattern claim](https://github.com/eliottcassidy2000/math/commit/eccd4d8585ed9f42123d3b2426af1a4fbc0f14d4) explains why use the actual lower envelope at each threshold, not an implied common minimizing residue; [reflected low-anchor layer-cake reduction](https://github.com/eliottcassidy2000/math/commit/860afcb5c784efc97fbf7d4c6fe4dc7fc2ef9140) moves a threshold inequality through an integral (its broader Lonely Runner claim is not needed here).

The reported source density limit and equivalence δ₁=1 to Collatz can be used as named inputs from the pinned RootCriterion frontier. Nothing in this bank estimates its actual finite-deadline misses; a uniform upper bound shrinking to zero is still necessary for convergence. No reliance on arbitrary −2000 providers.
