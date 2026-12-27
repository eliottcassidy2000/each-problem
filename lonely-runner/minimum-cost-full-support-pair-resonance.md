# The exact minimum cost of a full-support primitive pair bank

Fix positive speeds v_i, a nominated graph of pair relations, nonnegative edge prices, and a modulus m≥2. At edge ij write r_e=(lcm(v_i,v_j)/v_i)e_i−(lcm(v_i,v_j)/v_j)e_j. A certificate is an edge coefficient vector whose resulting resonance has every coordinate nonzero modulo m; pay only for the support of that coefficient vector. This is a live-resonance result, not a sign or Lonely Runner theorem.

## Odd m or 4 dividing m: exact edge cover and matching

For a physical edge, mark each endpoint at which its primitive coefficient is nonzero modulo m. These marks may originate at different primes for different endpoints. In this regime a family of edges supports a live vector **if and only if its endpoint marks cover all vertices**.

For odd m this follows from the [leading-graph criterion](https://github.com/eliottcassidy2000/each-problem/commit/9a15e46365a59c1de7045dfdd7674db465ebdf3e): activate all available endpoints at each prime and combine the edge coefficients by CRT. If 2^a divides m exactly with a≥2, the apparent rigid odd-component obstruction never occurs for *primitive pair columns*. In a leading ordinary edge, the endpoint with larger dyadic speed valuation has a unit coefficient, hence first level t=0. An unrooted leading component has an ordinary edge (an active singleton necessarily has a leading half-edge). It therefore cannot have every first level equal to a−1. The next-digit patch in the leading-graph criterion applies. This removes the parity obstruction for arbitrary valuations as soon as 4 divides m, not only when all speeds are units.

Let c_i be the cheapest edge marking vertex i; if any is absent, no certificate exists. For each edge ij marking both endpoints assign matching weight c_i+c_j−c_ij. Over matchings J of these two-ended edges (allow empty), the optimal cost is
```
Σ_i c_i − max_J Σ_(ij∈J) (c_i+c_j−c_ij).
```
For an upper bound use the chosen matching plus a cheapest edge for each unmatched vertex; repetitions only save cost. Conversely, assign each vertex of any actual cover to one selected edge marking it. The edges assigned twice form a matching, and edges assigned once cost at least the corresponding c_i. Other edges have nonnegative cost. This proves the exact optimizer. In the unit-cost case the answer is n−ν where ν is maximum size of a matching of the two-ended edges.

## Modulo 2: exact T-join instead

Every binary primitive column is either an ordinary edge (both coefficients odd) or a half-edge at the odd endpoint. Introduce an external root to complete the half-edges. The selected binary set must give every original vertex odd degree. Thus it is exactly a T-join on the augmented graph, with T all original sites and with the root adjoined to T iff their count is odd. Its minimum is the minimum perfect matching of terminal distances in that graph; a disconnected unreachable pair has infinite distance. Indeed decompose a T-join into pairing paths and cycles for one inequality, and take the symmetric difference of shortest pairing paths for the other. For example the six-vertex tree with edges 01,03,04,24,45 and all speeds odd needs every edge modulo 2: it has a unique all-odd subgraph, the full tree. Modulo 4 it requires only four edges (maximum matching two). Hence ordinary edge cover cannot replace the binary T-join.

## Mixed 2W, W odd: pay the binary repair after an odd cover

For a nominated subset S of paid edges, let O(S) be its covered vertex set under endpoint marks modulo W. Its odd-prime coefficients can make all of O(S) nonzero simultaneously. On the same augmented binary graph charge zero on edges of S and their original price elsewhere. Put free root edges to every vertex in O(S), and seek a T-join with terminals V\O(S), again adding the root iff this terminal count is odd. The artificial edges permit arbitrary binary parity on O(S) and nowhere else. The exact total optimum is
```
min_(S⊂E) [price(S) + minimum cost of that binary T-join].
```
For any S, a minimizing repair and the odd witness can be combined by CRT using their union. Conversely, in any optimal certificate take S to be the support of its odd coefficients modulo W; in the binary layer the paid support outside S is a feasible repair, with the artificial edges recording any parity on O(S). The minimization is exact; it is not asserted polynomial for mixed m≡2 mod 4. A candidate S may always be pruned to an inclusion-minimal cover of O(S); if a discarded edge is needed by the binary layer it simply pays its original cost there.

Archive lenses: [quotient T-join for Pascal comparisons](https://github.com/eliottcassidy2000/math/commit/a4c0dd2fb13e80282fab10fc46f6c3719325bf30) prices a parity repair on the named graph; [asymmetric rooted forests](https://github.com/eliottcassidy2000/math/commit/1603545b396e812cb754d9dd13ff649448ded3e0) distinguishes an anchored half-edge from a two-ended relation; [bounded-cut perfect matchings](https://github.com/eliottcassidy2000/math/commit/5e4a7271e7a8b0062de7887f79e44b37c88d1679) motivates optimizing the actual endpoints rather than the rank. This differs from the [Kruskal–Smith weighted-flow law](https://github.com/eliottcassidy2000/each-problem/commit/cd847ce7f5f296b2d861ca4657ce8785f1b4c7da), which counts the entire kernel.

The replay compares all regimes against direct coefficient-state optimization on 1,120 weighted graphs and moduli.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const INF=100000;
let seed=17;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
const mask=(X,e)=>((e.a%X?1<<e.i:0)|(e.b%X?1<<e.j:0));
function truth(n,m,E){
 const P=Array.from({length:n},(_,i)=>m**i);
 let dp=new Map([[0,0]]);
 for(const {i,j,a,b,c} of E){
  const next=new Map(dp);
  for(const [x,v] of dp){
   const xi=Math.floor(x/P[i])%m,xj=Math.floor(x/P[j])%m;
   for(let q=1;q<m;q++){
    const y=x+(((xi+a*q)%m)-xi)*P[i]+(((xj-b*q)%m+m)%m-xj)*P[j];
    if(v+c<(next.get(y)??INF))next.set(y,v+c);
   }
  }
  dp=next;
 }
 let a=INF;
 for(const [x,c] of dp)if(P.every(p=>Math.floor(x/p)%m!==0))a=Math.min(a,c);
 return a;
}
function cover(n,m,E){
 const all=(1<<n)-1,C=Array(n).fill(INF);
 for(const e of E)for(let i=0;i<n;i++)if(mask(m,e)>>i&1)C[i]=Math.min(C[i],e.c);
 if(C.some(c=>c===INF))return INF;
 let gain=0;
 function rec(j,used,g){
  if(j===E.length){gain=Math.max(gain,g);return;}
  rec(j+1,used,g);
  const e=E[j],w=mask(m,e);
  if(w===(1<<e.i|1<<e.j)&&!(used&w))rec(j+1,used|w,g+C[e.i]+C[e.j]-e.c);
 }
 rec(0,0,0);
 return C.reduce((s,c)=>s+c,0)-gain;
}
function mixed(n,m,E){
 const W=m/2,all=(1<<n)-1;let best=INF;
 for(let s=0;s<1<<E.length;s++){
  let O=0,cost=0;
  for(let j=0;j<E.length;j++)if(s>>j&1){O|=mask(W,E[j]);cost+=E[j].c;}
  let dp=Array(1<<n).fill(INF);dp[0]=0;
  for(let j=0;j<E.length;j++){
   const w=mask(2,E[j]),c=s>>j&1?0:E[j].c;
   dp=dp.map((v,i)=>Math.min(v,dp[i^w]+c));
  }
  for(let j=0;j<=all;j++)if((j|O)===all)best=Math.min(best,cost+dp[j]);
 }
 return best;
}
let tests=0;
for(const m of [2,3,4,5,6,8,9,10,12,14,18,20,24,28]){
 for(let t=0;t<80;t++){
  const n=2+r(3),v=Array.from({length:n},()=>1+r(96)),E=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(r(6)<4){
   const d=gcd(v[i],v[j]);E.push({i,j,a:v[j]/d,b:v[i]/d,c:1+r(7)});
  }
  const got=truth(n,m,E),exp=m%4===2?mixed(n,m,E):cover(n,m,E);
  if(got!==exp)throw Error(JSON.stringify({m,v,E,got,exp}));tests++;
 }
}
console.log({tests});
```
