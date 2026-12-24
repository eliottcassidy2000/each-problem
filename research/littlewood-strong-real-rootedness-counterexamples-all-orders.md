# Strong tournament counterexamples to real-rootedness at every order n≥9

Pass 337/5413, actual index 73, [Opus March S18](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d). The original nine-site disproof extends in two **strong** all-order families, one for triangle-only, one for the full odd-cycle polynomial. Earlier sampling scarcity is not evidence for global real-rootedness.

Founder T has out-neighbor lists:
0:{1,3,6,7}; 1:{3}; 2:{0,1,4,5,6,7}; 3:{2,5,7}; 4:{0,1,3,7}; 5:{0,1,4,6,7,8}; 6:{1,3,4,7}; 7:{1}; 8:{0,1,2,3,4,6,7}.
Strongness is explicit from Hamilton cycle 0→6→4→7→1→3→2→5→8→0.

Direct enumeration gives full F=1+94x+10x²+x³ and triangle-only f=1+12x+6x²+x³. Full length counts (12,40,36,6) for lengths 3,5,7,9. There are ten (not eleven) triangles through vertex 3; the two avoiding it are (0,6,4),(2,5,8), which are disjoint. The unique triangle triple pack adds (1,3,7). The archived ordinary log-concavity failure claim is wrong for F: 10²≥94. Actual normalized Newton at k=2 in degree3 requires a2²≥3 a1 a3 (not 1.5), and fails. The cubic discriminants are negative in both cases.

## Triangle-only all-order family

Replace vertex 7 by a transitive t-fiber, t≥1, retaining cross orientations. This preserves strongness (lift a spanning directed cycle through the ordered fiber). The only triangle through old vertex 7 is (1,3,7). Thus each new triangle corresponds to one of the t clones with the same two old endpoints, and no pack can use two; two clones cannot belong to one directed triangle since they have uniform relations to each outsider. The complement of {1,3,7} has two disjoint triangles, and no others. Consequently the exact triangle-only polynomial is
f_t(x)=1+(11+t)x+(4+2t)x²+t x³.
Its cubic discriminant is
1680−2628t−351t²−24t³<0 for all t≥1.
This proves a strong triangle-only counterexample at **every** n=8+t≥9 by a fixed transitive-fiber construction.

## Full odd-cycle all-order family

For n=9 the original F suffices. For n=10,11 replace vertex 7 by respectively two or three transitive clones. Exact named-support replay below gives polynomials 1+155x+18x²+2x³ and 1+277x+34x²+4x³, both violate the normalized second Newton inequality.

For n≥12 let s=n−11≥1. Take A as the ordinal sum T→L_s where L_s is transitive. Add two singleton apices b,c and orient A→b→c→A. Strongness is immediate. All cycles not contained in T must use both apices: otherwise arcs between blocks form an acyclic arrangement. Each such cycle consists exactly of b→c followed by a nonempty directed path in A and back to b. A packing uses at most one exterior cycle. The remaining pack lies in T and is disjoint from the chosen T-path. For any chosen subset S⊆V(T) and Hamilton path on it (allow empty), select any subset of the ordered spectators; exactly 2^(s−1) choices have the required parity so that total path length is odd. Empty path cannot slip in because odd means at least one vertex. Therefore
P_n(x)=F(x)+2^(s−1)x G(x),
G(x)=Σ_{S⊆V(T)} H(T[S]) F(T[V−S],x).
This identity counts actual named simple cycles, including all odd lengths and all orientations. Exact support DP gives G=3860+1794x+62x²+x³. Set u=2^(s−1)≥1. The quartic coefficients are
(1,94+3860u,10+1794u,1+62u,u).
Normalized Newton at k=3 demands 3 a3²≥8 a2 a4. Instead
3 a3²−8 a2 a4=3+292u−2820u²<0.
This provides strong full-bank counterexamples at every integer n≥12, completing the range with the three small constructions. There is no reliance on numerical roots or asymptotic perturbation.

## Reproducible exact support DP

One least-vertex-root enumeration counts every simple directed odd cycle, storing multiplicity by support. A packing either avoids the least vertex or uses exactly one support containing it. The Hamilton subset DP counts paths by ending vertex. Applied to the founder and the two small transitive duplications:
```js
function calc(v,t){let A=[[1,3,6,7],[3],[0,1,4,5,6,7],[2,5,7],[0,1,3,7],[0,1,4,6,7,8],[1,3,4,7],[1],[0,1,2,3,4,6,7]].map(x=>new Set(x));let old=A,lab=[];for(let i=0;i<9;i++)for(let j=0;j<(i===v?t:1);j++)lab.push(i);let n=lab.length;A=lab.map((a,i)=>new Set(lab.flatMap((b,j)=>i!==j&&(a===b?i<j:old[a].has(b))?[j]:[])));let N=1<<n,C=Array(N).fill(0),sz=Array.from({length:N},(_,s)=>s.toString(2).replace(/0/g,"").length);for(let r=0;r<n;r++){function walk(v,s){if(sz[s]>=3&&sz[s]%2&&A[v].has(r)) C[s]++;for(let j=r+1;j<n;j++)if((s>>j&1)===0&&A[v].has(j))walk(j,s|1<<j)}walk(r,1<<r)}let H=Array(N).fill(0),E=Array.from({length:N},()=>Array(n).fill(0));H[0]=1;for(let s=1;s<N;s++){for(let i=0;i<n;i++)if(s>>i&1){let q=s^(1<<i);E[s][i]=q?E[q].reduce((a,x,j)=>a+(A[j].has(i)?x:0),0):1}H[s]=E[s].reduce((a,b)=>a+b,0)}
let F=Array.from({length:N},()=>Array(Math.floor(n/3)+1).fill(0));F[0][0]=1;for(let s=1;s<N;s++){let b=s&-s;F[s]=F[s^b].slice();for(let c=s;;c=(c-1)&s){if(c&b&&C[c])for(let j=1;j<F[s].length;j++)F[s][j]+=C[c]*F[s^c][j-1];if(!c)break}}let G=[0,0,0,0],J=[0,0,0,0];for(let s=0;s<N;s++)for(let j=0;j<4;j++){G[j]+=H[s]*F[(N-1)^s][j];J[j]+=(-1)**sz[s]*H[s]*F[(N-1)^s][j]}return {F:F[N-1],G,J,H:H[N-1]}}
console.log(calc(7,1),calc(7,2),calc(7,3));
```

Three archive lenses: [transfer squared norm discriminates packing coefficients](https://github.com/eliottcassidy2000/math/commit/025d3c22652bd479c08a8905e2bd068661655e2e) preserves more than evaluation at 2; [Fibonacci-Fourier parity spectrum](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) suggests separating the two parity path registers; [shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) keeps the finite boundary distinct from the uniform family. The peer's [named cyclic-triple deck determines all simple cycle support counts](https://github.com/eliottcassidy2000/each-problem/commit/1a969e1f23a48af4ed10d94859eca92d2743f82a) likewise preserves the exact support bank. Here a single shared triangle label is inflated while its other two sites stay pinned. No claim about fraction of random tournaments or real-rootedness on restricted symmetric classes.
