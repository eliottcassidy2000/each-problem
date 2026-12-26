# Transfer 1104 — True Hamilton ascent on the metagraph: first traps at seven

Source https://github.com/eliottcassidy2000/math/commit/05978ad5160d9c2d9057e886f0b548b58de27a7e (KPS S20aa). The completed H-gradient tournament is made artificially transitive by orienting all comparisons by scalar H plus tie order. That does not imply a monotone path on the actual one-arc-flip metagraph. If arbitrary orientations complete only the equal-H fibers, the resulting tournament is an ordinal sum of those fibers and its Hamilton count is exactly the product of their internal Hamilton counts. Cross-level orientation never creates cycles.

## Exact finite result
We constructed the actual unlabeled metagraph by exhaustive labeled orbit assignment, then took neutral connected components before testing whether an uphill edge exists. Orders 4,5,6 admit a nondecreasing H path from every board to a global maximum (neutral moves allowed). At order 7 there are precisely four nonglobal sink plateaus, each a single isomorphism class: H=135,159,171,175. Thus even with all neutral moves, ascent can get stuck. The exact optimum minimum H on any flip path to a global H=189 maximizer is:

| representative bit mask | H | highest achievable bottleneck | required drop |
|---:|---:|---:|---:|
|8992|135|129|6|
|5680|159|151|8|
|22066|171|153|18|
|17976|175|157|18|

Bits index pairs i<j lexicographically, 1 means i→j. Every neighboring class of these traps (possibly including a neutral loop) has H≤its own. The widest-path calculation is on all 456 order-seven isomorphism classes. This gives both lower and upper barriers: process vertices in descending current bottleneck from the global maximizers, relaxing each edge by max(current,min(previous,neighbor H)). The algorithm is correct by the usual widest-path induction; quotient paths lift to labeled paths by conjugating the next flip by a suitable isomorphism at every step. The same finite computation for n4,5,6 used the labeled hypercube (64,1024,32768 boards), with no nonglobal sink plateau. No n≥8 or general gradient guarantee.

Reproducible pseudocode (all integer operations):
```
pairs = lexicographic unordered vertex pairs
for mask in range(2^len(pairs)):
    if not assigned:
        representatives.append(mask)
        for p in permutations(vertices):
            assign[permute_arcs(mask,p)] = next_class
for each representative m:
    H[m] = subset Hamilton path DP
    adjacent[m] = {assign[m xor (1<<e)] for every e}
for each neutral connected component:
    mark sink iff no edge reaches strictly larger H
seed widest paths at all global maxima
while unprocessed vertices remain:
    take vertex v of largest bottleneck b[v]
    for w adjacent v: b[w] = max(b[w],min(b[v],H[w]))
```
For the permutation operation, reverse a bit whenever the permutation reverses order of its unordered endpoints. The labeling convention matches the archived source. This actual physical search is a negative instance of gradient simplicity, not of the existence of Hamilton paths.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c — oracle-2026-05-07-S1: q-Burnside gives forbidden H values, Fibonacci ring, OCF-Zeckendorf duality
- https://github.com/eliottcassidy2000/math/commit/c77944478d89ab13c6f81829952aacfadebcac00 — mac-mini-2026-06-21-S21b: broadcast slack-floor-false-k12 + session-log harvest (gK8 unification, dichotomy gap, genuine-wide reframe to p0<cap)
- https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32 — kind-pasteur-2026-03-22-S20o: Recursive embedding — PoS embeds regular(n-2), max H needs cyclic inner + reversed S-T
q-Burnside preserves nontrivial orbit weights; the Delsarte slack floor counterexample warns that a scalar certificate can fail; recursive embedding separates an extremal class from the physical moves reaching it.

Exact standalone JS replay for n=7 (run using any ordinary JS interpreter):
```js
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(y=>[x,...y]))}
let n=7,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let N=1<<E.length,idx=Array.from({length:n},()=>Array(n).fill(-1));E.forEach(([i,j],k)=>idx[i][j]=idx[j][i]=k);let P=perms([...Array(n).keys()]).map(p=>({map:E.map(([i,j])=>idx[p[i]][p[j]]),flip:E.reduce((v,[i,j],k)=>v+(p[i]>p[j]?1<<idx[p[i]][p[j]]:0),0)}));let cls=new Int16Array(N);cls.fill(-1);let reps=[],hs=[],dp=new Uint32Array((1<<n)*n);function H(mask){let out=Array(n).fill(0);E.forEach(([i,j],k)=>{if(mask>>k&1)out[i]|=1<<j;else out[j]|=1<<i});dp.fill(0);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++){let v=dp[S*n+i];if(!v)continue;let w=out[i]&~S;while(w){let b=w&-w,j=31-Math.clz32(b);dp[(S|b)*n+j]+=v;w^=b}}let h=0;for(let i=0;i<n;i++)h+=dp[((1<<n)-1)*n+i];return h}
for(let m=0;m<N;m++)if(cls[m]<0){let c=reps.length;reps.push(m);hs.push(H(m));for(let p of P){let k=m,z=p.flip;while(k){let b=k&-k,i=31-Math.clz32(b);z^=1<<p.map[i];k^=b}cls[z]=c}}
let adj=reps.map(m=>[...new Set(E.map((_,e)=>cls[m^(1<<e)]))]),seen=new Set(),traps=[];for(let i=0;i<reps.length;i++)if(!seen.has(i)){let q=[i];seen.add(i);let up=false;for(let j=0;j<q.length;j++)for(let y of adj[q[j]]){if(hs[y]>hs[i])up=true;else if(hs[y]===hs[i]&&!seen.has(y)){q.push(y);seen.add(y)}}if(!up)traps.push([hs[i],q.map(j=>reps[j])])}
let max=Math.max(...hs),score=hs.map(x=>x===max?max:0),done=new Set();for(let i=0;i<hs.length;i++){let x=-1;for(let j=0;j<hs.length;j++)if(!done.has(j)&&(x<0||score[j]>score[x]))x=j;done.add(x);for(let y of adj[x])score[y]=Math.max(score[y],Math.min(score[x],hs[y]))}
console.log(reps.length,max,traps.map(([h,arr])=>[h,arr,score[reps.indexOf(arr[0])]]));
```
