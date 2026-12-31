# S221: converse-quotient width, sampling bias and order-nine cascade

Historic [S221 source and full output](https://github.com/eliottcassidy2000/math/commit/f4bca5cea719a67de5abbae5679b4d005c22078d) proposed ordinary width / converse-merged width -> 2, gave the finite Hamilton level and self-converse backbone tables through n=8, and incorrectly extrapolated that collapsed converse-mate edges occur only at even n. The independent S218 census found six such edges at n=9, so that extrapolation is false. The source also sets H-increasing/decreasing counts using arbitrary class IDs (see h_inc and h_dec), NOT a mathematically oriented H-gradient; orienting strictly by H is tautologically acyclic, but does not certify any monotone paths to the extremizer. The reported transitive-SC degree is zero in its printed table because the Python truth test on class ID 0 erroneously skips the count. The independent [S220 proof](https://github.com/eliottcassidy2000/each-problem/commit/ad219a012656840e03d724d431dc87cef6c70e88) supplies the actual floor((n-1)/2) law. These corrections do not alter the H-level census.

## Exact level identity and quadratic-rate width limit

For order n write N=binom(n,2), m=floor(n/2), V ordinary unmarked classes, S self-converse classes, and A=(V+S)/2 merged classes. For ANY converse-invariant statistic F, let v_x be its ordinary level sizes and s_x their self-converse subcounts. The merged level size is exactly a_x=(v_x+s_x)/2; hence W/2<=W'<= (W+S)/2 for respective largest levels.

Every self-converse tournament has an anti-involution. Indeed its automorphism group has odd order (an involutory automorphism reverses a swapped pair), and its automorphisms together with anti-automorphisms form a group of twice that order. An involution in the latter is thus anti. It has at most one fixed site, so exactly m transpositions. Fix a standard such involution: its m transposition-pair edges are setwise fixed and free, and its other edges have two-element orbits, with one free bit per orbit. Precisely 2^q labeled boards fit it, q=(N+m)/2. Every self-converse class has such a representative by relabeling; no class has more than n! labeled representatives. Therefore
```
2^q/n! <= S <= 2^q,
2^N/n! <= V <= 2^N.
```
In particular log_2(S/V) = -n^2/4 + O(n log n).

If the number of statistic levels is L, then W>=V/L. Consequently
```
0 <= 2 - W/W' <= 2 S/W <= 2 L n! 2^(q-N).
```
For Hamilton paths H, L<=n! (indeed H is odd), so the S221 width conjecture follows unconditionally with error at most 2(n!)^2 2^(q-N). More generally every converse-invariant observer with exp(o(n²)) levels has this width ratio. This is a bound on widths, not a statement that the maximizing level labels agree for all n.

## Exact sampling bias and sharp exponential rate

Choose an ordinary class uniformly and project to the merged graph. For a self-converse vertex its mass is 1/V, and for a nonfixed merged orbit its mass is 2/V. The uniform merged law instead puts 2/(V+S) at each vertex. Thus total variation on the full merged class set (half sum of absolute mass differences) is exactly
```
TV = S(V-S)/(V(V+S)).
```
It has log_2 TV = -n²/4 + O(n log n), matching the sharp quadratic exponent, once n is large enough that S<V. For a statistic level distribution the exact TV is
```
sum_x |V s_x - S v_x| / [2V(V+S)] <= TV.
```
The same formula holds conditional on any converse-invariant bank, using its counts. So all class-uniform converse-invariant bounded observables transfer with an explicit uniform error, but individual rare conditioned levels can still have a substantial self-converse distortion. This distinguishes the orbit-class law from the labeled random tournament law and from the Hamilton-planted sign law.

## Exact new order-nine census and cube audit

Use the complete exact canonical generation from S217 (weak minimum-score insertion, equitable refinement with exhaustive individualization). A subset DP counts H for every class directly; canonicalization of the converse determines its pair. For each SC class reverse every physical edge and retain distinct SC neighbors. The graph components are computed by BFS. The archive through n8 is recovered for its levels, widths, H-max counts and SC backbone edges/component counts; some width ties were not noted by the historic script. New n9 data:

* 1520 Hamilton levels; maximum H=3357, unique and self-converse.
* Ordinary width 257 at both H=1467 and H=1503. Each has exactly one SC class, so merged width 129 at the same two levels.
* SC backbone: 2752 vertices, 5843 edges; 75 connected components of sizes 16 (62 copies), 32 (8), 48 (2), 80,208,1120 (one each). In fact ALL 62 size-sixteen components are literally Q4. To certify each, choose a root with its four neighbors; distances to each neighbor read the four Hamming bits, check each of the sixteen distinct labels, and compare every adjacency with the four unit-bit toggles. This is stronger than just a size match, and complements the [S197 asymptotic sealed-cube theorem](https://github.com/eliottcassidy2000/each-problem/commit/004dec9ae55a4da36b7461e0b81ffa9dfb6c2543), not a claim that other components are cubes.
* Class-law total variation = .013961022345768449; H-level-law TV = 380414912/74426292736 = .0051112973388232905.

```
[{"n":2,"V":1,"SC":1,"levels":1,"maxH":1,"maxPair":[1,1],"maxOrd":1,"hOrd":[1],"maxMer":1,"hMer":[1],"maxSC":1,"edgesSC":0,"compSizes":[1]},{"n":3,"V":2,"SC":2,"levels":2,"maxH":3,"maxPair":[1,1],"maxOrd":1,"hOrd":[1,3],"maxMer":1,"hMer":[1,3],"maxSC":1,"edgesSC":1,"compSizes":[2]},{"n":4,"V":4,"SC":2,"levels":3,"maxH":5,"maxPair":[1,1],"maxOrd":2,"hOrd":[3],"maxMer":1,"hMer":[1,3,5],"maxSC":1,"edgesSC":1,"compSizes":[2]},{"n":5,"V":12,"SC":8,"levels":7,"maxH":15,"maxPair":[2,2],"maxOrd":3,"hOrd":[3],"maxMer":2,"hMer":[3,9,15],"maxSC":2,"edgesSC":12,"compSizes":[8]},{"n":6,"V":56,"SC":12,"levels":19,"maxH":45,"maxPair":[2,2],"maxOrd":6,"hOrd":[15],"maxMer":3,"hMer":[9,15,33,37,29],"maxSC":2,"edgesSC":13,"compSizes":[12]},{"n":7,"V":456,"SC":88,"levels":77,"maxH":189,"maxPair":[1,1],"maxOrd":15,"hOrd":[91],"maxMer":8,"hMer":[91],"maxSC":4,"edgesSC":174,"compSizes":[88]},{"n":8,"V":6880,"SC":176,"levels":320,"maxH":661,"maxPair":[6,2],"maxOrd":49,"hOrd":[345],"maxMer":25,"hMer":[345],"maxSC":5,"edgesSC":319,"compSizes":[72,32,24,16,16,8,8]},{"n":9,"V":191536,"SC":2752,"levels":1520,"maxH":3357,"maxPair":[1,1],"maxOrd":257,"hOrd":[1503,1467],"maxMer":129,"hMer":[1503,1467],"maxSC":9,"edgesSC":5843,"compSizes":[1120,208,80,48,48,32,32,32,32,32,32,32,32,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16]}]
```

## Reproducible JS (orders up to 9)

```js


const pop=new Uint8Array(512);for(let i=1;i<512;i++)pop[i]=pop[i&(i-1)]+1;
const low=new Int8Array(512);for(let i=1;i<512;i++)low[i]=31-Math.clz32(i&-i);
function canon(rows,n){
 const g=new Int16Array(n);for(let i=0;i<n;i++)g[pop[rows[i]]]|=1<<i;let cells=[];for(let x of g)if(x)cells.push(x);
 function solve(g){
   for(;;){
    if(g.length===n){let k=0;for(let i=0;i<n;i++){let u=low[g[i]];for(let j=i+1;j<n;j++)k=k*2+((rows[u]&g[j])?1:0);}return k;}
    const gg=[];let split=false;
    for(let cell of g){
      if(!(cell&(cell-1))){gg.push(cell);continue;}
      const groups=new Map();for(let z=cell;z;z&=z-1){let v=low[z],s=0;for(let c of g)s=s*10+pop[rows[v]&c];groups.set(s,(groups.get(s)||0)|(1<<v));}
      if(groups.size>1){split=true;for(let s of [...groups.keys()].sort((a,b)=>a-b))gg.push(groups.get(s));}else gg.push(cell);
    }
    g=gg;if(!split)break;
   }
   let i=g.findIndex(c=>c&(c-1)),cell=g[i],best=Infinity;
   for(let z=cell;z;z&=z-1){let v=z&-z;let h=[...g.slice(0,i),v,cell^v,...g.slice(i+1)];let k=solve(h);if(k<best)best=k;}
   return best;
 }
 return solve(cells)
}
function decode(k,n){let r=new Int16Array(n);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(k%2)r[i]|=1<<j;else r[j]|=1<<i;k=Math.floor(k/2);}return r}
function grow(prev,n){let out=new Set(),attempts=0;for(let k of prev){let r=decode(k,n-1);for(let b=0;b<(1<<(n-1));b++){let s=pop[b],ok=true;for(let i=0;i<n-1;i++)if(pop[r[i]]+((b>>i&1)?0:1)<s){ok=false;break;}if(!ok)continue;let rows=new Int16Array(n);for(let i=0;i<n-1;i++)rows[i]=r[i]|((b>>i&1)?0:1<<(n-1));rows[n-1]=b;out.add(canon(rows,n));attempts++;}}return {keys:[...out],attempts};}
function edges(keys,n,start=0,end=keys.length){let sum=0,loops=0,rawloops=0,degreeHist=Array(n*(n-1)/2+1).fill(0);const mp=new Map(keys.map((k,i)=>[k,i]));for(let ci=start;ci<end;ci++){let r=decode(keys[ci],n),adj=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){r[i]^=1<<j;r[j]^=1<<i;let q=canon(r,n),id=mp.get(q);if(id===undefined)throw Error("not found");if(id===ci)rawloops++;adj.add(id);r[i]^=1<<j;r[j]^=1<<i;}if(adj.delete(ci))loops++;sum+=adj.size;degreeHist[adj.size]++;}return {start,end,sum,loops,rawloops,degreeHist}}


function H(A,n){let N=1<<n,dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++){let off=S*n;for(let p=S;p;p&=p-1){let i=low[p],h=dp[off+i];if(h)for(let q=A[i]&~S;q;q&=q-1){let j=low[q];dp[off+(1<<j)*n+j]+=h}}}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h}
function hist(keys,n){let F=(1<<n)-1,hs=new Map(),sc=0,Htot=0,SCmax=0,scIDs=[],ids=new Map(keys.map((k,i)=>[k,i])),h=new Int32Array(keys.length),mate=new Int32Array(keys.length);for(let id=0;id<keys.length;id++){let A=decode(keys[id],n);let j=ids.get(canon(A.map((r,i)=>F^r^(1<<i)),n));if(j===undefined)throw Error("converse");mate[id]=j;h[id]=H(A,n);let a=hs.get(h[id])||[0,0];a[0]++;if(j===id){a[1]++;sc++;scIDs.push(id)}hs.set(h[id],a)}let maxOrd=0,maxMer=0,hOrd=[],hMer=[],maxSC=0;for(let [k,[v,s]] of hs){if((v+s)%2)throw Error("parity");if(v>maxOrd){maxOrd=v;hOrd=[]}if(v===maxOrd)hOrd.push(k);if((v+s)/2>maxMer){maxMer=(v+s)/2;hMer=[]}if((v+s)/2===maxMer)hMer.push(k);maxSC=Math.max(maxSC,s)}let vis=new Set(),ad=new Map(),deg=[],edgesSC=0;for(let id of scIDs){let A=decode(keys[id],n),nb=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i]^=1<<j;A[j]^=1<<i;let k=ids.get(canon(A,n));if(k!==id&&mate[k]===k)nb.add(k);A[i]^=1<<j;A[j]^=1<<i}ad.set(id,nb);edgesSC+=nb.size;}let sizes=[];for(let id of scIDs)if(!vis.has(id)){let Q=[id];vis.add(id);for(let i=0;i<Q.length;i++)for(let v of ad.get(Q[i]))if(!vis.has(v)){vis.add(v);Q.push(v)}sizes.push(Q.length)}let maxH=Math.max(...hs.keys()),maxPair=hs.get(maxH);return {n,V:keys.length,SC:sc,levels:hs.size,maxH,maxPair,maxOrd,hOrd,maxMer,hMer,maxSC,edgesSC:edgesSC/2,compSizes:sizes.sort((a,b)=>b-a),hist:[...hs]}}
let keys=[0],out=[];for(let n=2;n<=9;n++){keys=grow(keys,n).keys;let v=hist(keys,n);out.push(v);if(n>=7)console.log({...v,hist:undefined});if(n===9)globalThis.S221keys=keys}globalThis.S221hist=out;console.log(out.map(v=>({...v,hist:undefined})));
```

For cube certification after the above (separate scope if functions duplicated), replace the stored key read with S221keys:

```js


const pop=new Uint8Array(512);for(let i=1;i<512;i++)pop[i]=pop[i&(i-1)]+1;
const low=new Int8Array(512);for(let i=1;i<512;i++)low[i]=31-Math.clz32(i&-i);
function canon(rows,n){
 const g=new Int16Array(n);for(let i=0;i<n;i++)g[pop[rows[i]]]|=1<<i;let cells=[];for(let x of g)if(x)cells.push(x);
 function solve(g){
   for(;;){
    if(g.length===n){let k=0;for(let i=0;i<n;i++){let u=low[g[i]];for(let j=i+1;j<n;j++)k=k*2+((rows[u]&g[j])?1:0);}return k;}
    const gg=[];let split=false;
    for(let cell of g){
      if(!(cell&(cell-1))){gg.push(cell);continue;}
      const groups=new Map();for(let z=cell;z;z&=z-1){let v=low[z],s=0;for(let c of g)s=s*10+pop[rows[v]&c];groups.set(s,(groups.get(s)||0)|(1<<v));}
      if(groups.size>1){split=true;for(let s of [...groups.keys()].sort((a,b)=>a-b))gg.push(groups.get(s));}else gg.push(cell);
    }
    g=gg;if(!split)break;
   }
   let i=g.findIndex(c=>c&(c-1)),cell=g[i],best=Infinity;
   for(let z=cell;z;z&=z-1){let v=z&-z;let h=[...g.slice(0,i),v,cell^v,...g.slice(i+1)];let k=solve(h);if(k<best)best=k;}
   return best;
 }
 return solve(cells)
}
function decode(k,n){let r=new Int16Array(n);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(k%2)r[i]|=1<<j;else r[j]|=1<<i;k=Math.floor(k/2);}return r}
function grow(prev,n){let out=new Set(),attempts=0;for(let k of prev){let r=decode(k,n-1);for(let b=0;b<(1<<(n-1));b++){let s=pop[b],ok=true;for(let i=0;i<n-1;i++)if(pop[r[i]]+((b>>i&1)?0:1)<s){ok=false;break;}if(!ok)continue;let rows=new Int16Array(n);for(let i=0;i<n-1;i++)rows[i]=r[i]|((b>>i&1)?0:1<<(n-1));rows[n-1]=b;out.add(canon(rows,n));attempts++;}}return {keys:[...out],attempts};}
function edges(keys,n,start=0,end=keys.length){let sum=0,loops=0,rawloops=0,degreeHist=Array(n*(n-1)/2+1).fill(0);const mp=new Map(keys.map((k,i)=>[k,i]));for(let ci=start;ci<end;ci++){let r=decode(keys[ci],n),adj=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){r[i]^=1<<j;r[j]^=1<<i;let q=canon(r,n),id=mp.get(q);if(id===undefined)throw Error("not found");if(id===ci)rawloops++;adj.add(id);r[i]^=1<<j;r[j]^=1<<i;}if(adj.delete(ci))loops++;sum+=adj.size;degreeHist[adj.size]++;}return {start,end,sum,loops,rawloops,degreeHist}}


let keys=globalThis.S221keys,n=9,F=511,ids=new Map(keys.map((k,i)=>[k,i])),SC=new Set();for(let k of keys){let A=decode(k,n); // use score symmetry first
 if(A.map(r=>pop[r]).sort().some((x,i,a)=>x+a[n-1-i]!==8))continue;
 if(canon(A.map((r,i)=>F^r^(1<<i)),n)===k)SC.add(k);
}
let ad=new Map();for(let k of SC){let A=decode(k,n),nb=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i]^=1<<j;A[j]^=1<<i;let z=canon(A,n);if(z!==k&&SC.has(z))nb.add(z);A[i]^=1<<j;A[j]^=1<<i}ad.set(k,nb)}
function bfs(k){let D=new Map([[k,0]]),Q=[k];for(let i=0;i<Q.length;i++)for(let z of ad.get(Q[i]))if(!D.has(z)){D.set(z,D.get(Q[i])+1);Q.push(z)}return D}
let vis=new Set(),cubes=0,bad=[];for(let k of SC)if(!vis.has(k)){let D=bfs(k);for(let z of D.keys())vis.add(z);if(D.size!==16)continue;let N=[...ad.get(k)],ok=N.length===4;if(ok){let ds=N.map(bfs),W=new Map();for(let [z,d] of D){let b=0;for(let i=0;i<4;i++)if(ds[i].get(z)===d-1)b|=1<<i;else if(ds[i].get(z)!==d+1)ok=false;if(W.has(b))ok=false;W.set(b,z)}for(let [b,z] of W){let nb=new Set(Array.from({length:4},(_,i)=>W.get(b^(1<<i))));if(ad.get(z).size!==4||[...ad.get(z)].some(x=>!nb.has(x)))ok=false}}if(ok)cubes++;else bad.push(k)}console.log({SC:SC.size,cubes,bad})
```

## Three archive links

- [Fixed-short ledger of gluing intervals](https://github.com/eliottcassidy2000/math/blob/d04e2df7303383763f10870c42d265967b770203/05-knowledge/results/chanpak_vitali_short_fiber_capacity_20261209.md): retaining literal fiber size matters before quotient sampling.
- [Exact marked component multiplicities in the cactus decision](https://github.com/eliottcassidy2000/math/blob/e04c64f9395cc9bb99160656e5a4c2ba7468c3c9/research/erdos600_exact_score_connected_cactus_and_bounded_mark_decision_20261214.md): a decision observer does not fix its induced sampling law.
- [Rare self-converse sectors](https://github.com/eliottcassidy2000/math/commit/99d2ed0de3bf0a471cd3063b8c7ece47251b6170): finite symmetry count determines the actual quotient bias. Compare [the exact planted field information lower floors](https://github.com/eliottcassidy2000/each-problem/commit/7d5378c63460060cf9e7363e6fb8fb51afb6f8e7) for a different measure change that does not vanish. No general Hamilton extremal theorem, exact full diameter, or Chan-Pak result follows.
