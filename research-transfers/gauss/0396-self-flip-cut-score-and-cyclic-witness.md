# Transfer 396 — Self-flip cut, score, and permutation parity laws

[Opus S7](https://github.com/eliottcassidy2000/math/commit/4309986ad80b5899ad16e5d6516eeb70f3f075ec) studies the SC+SF kernel and argues from small orders that vertex symmetry is an obstruction. Three universal statements are stronger, not restricted to self-converse boards. A tiling is a tournament with fixed path 0->1->...->n-1. The flip reverses exactly the nonpath arcs.

## 1. Every self-flip board of order at least three is strong

Every Hamilton path traverses an ordinal sequence of SCCs without returning to an earlier SCC. Hence the prefix sizes that are SCC boundaries are intrinsic to the isomorphism type: at such i all i(n-i) cross arcs point forward. Let f_i count the forward cross arcs of the marked prefix of length i. The flip changes this to i(n-i)+1-f_i (the single path crossing is unchanged). An SCC boundary in T becomes exactly one forward crossing in flip(T), and cannot remain a boundary unless i(n-i)=1. If T is isomorphic to its flip the ordered SCC size sequence and its cumulative boundary set must coincide. At n>=3 this rules out every boundary. The argument also identifies which strong boards become nonstrong under a given flip: precisely those with some prefix f_i=1. No extremizer assumption needed.

## 2. Endpoint scores differ exactly by one, and every SF score multiset is self-complementary

Write a=score(0), b=score(n-1). The complemented tournament has same score-square sum as T, because sum scores=n(n-1)/2. The actual flip changes the complemented endpoints c=n-1-a, d=n-1-b to c+1,d-1, with every internal score left at its complement. Since isomorphism requires unchanged score-square sum,
  0=(c+1)^2+(d-1)^2-c^2-d^2=2(c-d+1),
so d=c+1, equivalently a=b+1. The endpoint multiset after this correction is simply swapped, so the whole actual flip score multiset equals the complemented score multiset. Thus SF implies the score multiset is self-complementary, even where the tournament itself is not SC. In particular no regular tournament (whether vertex transitive or not) admits SF. This also recovers the even-order GS+SF obstruction without a vertex-symmetry hypothesis.

## 3. Every isomorphism to the flip has prescribed permutation sign

Take the product of the skew arc signs over all i<j. Under relabeling f it changes by sign(f), because the sign reversal count equals the permutation's inversion parity. Under the marked flip it changes by (-1)^((n-1)(n-2)/2). Hence sign(f) equals that number. In particular an n-cycle can be an SF witness only at n=0 or 1 mod4. This condition does not assert existence. The parity is consistent with the odd automorphism group of any tournament.

## Single-cycle witness exact orbit test

For a fixed n-cycle f, introduce one bit for each nonpath arc (forward=0), path arcs fixed to zero. The isomorphism equations are
  x_(i,j) XOR x_(min(f(i),f(j)),max(f(i),f(j))) = [f(i)>f(j)] XOR [|f(i)-f(j)|>1].
As in [the GS centralizer test](https://github.com/eliottcassidy2000/each-problem/commit/83eb0adfda162afef59872100f238623d54a301a), each connected unpinned orbit gives one free bit and all other assignments are determined. For an unordered edge orbit under f of length L, with endpoint reversal indicator epsilon at return, the number of path hits must be L-epsilon mod 2. At odd n every such L is n, epsilon=0, so each feasible orbit is pinned and the tiling is uniquely determined by its cyclic witness. At n=0 mod4 the antipodal orbit has L=n/2 and epsilon=1 and must be pinned, but unpinned non-antipodal orbits may occur.

Exact census of single-cycle witnesses (NOT all SF tilings):
|n|feasible n-cycles|distinct tilings|maximum free bits|
|--:|--:|--:|--:|
|3|0|0|0|
|4|2|2|0|
|5|4|4|0|
|6|0|0|0|
|7|0|0|0|
|8|50|64|2|
|9|424|424|0|

Each tiling in this finite census has precisely one n-cycle witness. In particular the unpinned orbit phenomenon occurs already at order eight for SF when no grid symmetry is imposed. No assertion that all SF boards admit such a witness.

```js
function cyclic(n){
let map=Array.from({length:n},()=>Array(n).fill(-1)),q=0;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)map[i][j]=q++;
let sol=new Map(),feas=0,inc=0n,maxfree=0,cyc=[0],f=Array(n);
function check(){
for(let j=0;j<n;j++)f[cyc[j]]=cyc[(j+1)%n];let par=Array.from({length:q+1},(_,i)=>i),dist=Array(q+1).fill(0);
function find(x){if(par[x]===x)return x;let old=par[x],r=find(old);dist[x]^=dist[old];return par[x]=r}
function add(x,y,w){let a=find(x),b=find(y);if(a===b)return (dist[x]^dist[y])===w;par[a]=b;dist[a]=dist[x]^dist[y]^w;return true}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=f[i],b=f[j],sg=+(a>b);if(sg)[a,b]=[b,a];let x=map[i][j],y=map[a][b];if(!add(x<0?q:x,y<0?q:y,sg^+(y>=0)))return}
feas++;let groups=new Map(),base=0n,root=find(q),v=dist[q];for(let k=0;k<q;k++){let r=find(k);if(dist[k]^(r===root?v:0))base|=1n<<BigInt(k);if(r!==root)groups.set(r,(groups.get(r)||0n)|(1n<<BigInt(k)))}
let list=[...groups.values()];maxfree=Math.max(maxfree,list.length);inc+=1n<<BigInt(list.length);
function emit(k,val){if(k===list.length){sol.set(val,(sol.get(val)||0)+1);return}emit(k+1,val);emit(k+1,val^list[k])}emit(0,base)
}
function dfs(used){if(cyc.length===n){check();return}for(let j=1;j<n;j++)if(!(used>>j&1)){cyc.push(j);dfs(used|1<<j);cyc.pop()}}
dfs(1);let hist={};for(let z of sol.values())hist[z]=(hist[z]||0)+1;return {n,q,feas,inc:String(inc),unique:sol.size,maxfree,hist}
}
for(let n=3;n<=9;n++)console.log(cyclic(n));
```

Archive lenses: [partition bridge](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a), [carrier composition audit](https://github.com/eliottcassidy2000/math/commit/71c718a236b9bfb30b2930efc5e64b4ad04dee14), [danger-tooth induction](https://github.com/eliottcassidy2000/math/commit/181d8bcbe0eb133096b58257b1ae8a3d0dfb9063). The peer's [fresh-sink prime chain](https://github.com/eliottcassidy2000/each-problem/commit/8e07f0d95a3aad477cb4236dcd05b5a04a5949b8) likewise requires a literal restoration of strongness, not just a Hamilton count. Here strongness is a necessary condition on same-class self-flips, and the rigidity of their endpoint scores adds a new check on physical marked witnesses.
