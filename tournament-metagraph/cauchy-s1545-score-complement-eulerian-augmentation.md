# Transfer 1545 — sharp score discrepancy of a marked tile complement

Historical source: [oracle S3-final4](https://github.com/eliottcassidy2000/math/commit/d38c05b6b0b2eeca95a0003a39c2037fde7b8832), Tilings.lean. The helper proves the fixed backward path edge 1→0; the remaining endpoint score identities were still axioms in that snapshot. They follow by summation: retain path arcs, reverse every other arc. At vertex v let G be the undirected graph of reversed arcs, d its degree and x its original outdegree in G. Then s(T)−s(tilde T)=2x−d; the retained arcs cancel. The source identities are s+s̃=n−2 at the sink 0, n at the source n−1, and n−1 at interior vertices. This is an ordinary proof, not a Lean kernel check.

## New exact all-graph law

Fix any retained set of arcs (any orientation) in an n-site tournament; let G be the complementary, free undirected graph. Let O be its odd-degree vertices. Among orientations of G,
`min ||s(T)−s(tilde T)||_1=|O|`.
Each coordinate has parity d modulo 2, giving necessity. Adjoin one new dummy vertex joined to every vertex of O. The enlarged graph G+ has all even degrees, including the dummy by the handshake lemma. Orient each Euler tour (componentwise) and delete the dummy, giving imbalance 0 at even vertices and ±1 at odd ones, attaining the lower bound. Moreover the lift is UNIQUE for each minimizing orientation: the edge at every odd vertex must cancel its imbalance, and the sum of imbalances is zero, so the dummy also balances. Therefore the number of all minimizing orientations equals the Eulerian-orientation count of G+, exactly the multivariate coefficient
`[∏_v z_v^(deg_G+(v)/2)] ∏_{uv∈E(G+)}(z_u+z_v)`.
This is an integral orientation register, not a graph spectrum estimate.

For the marked spanning path, G=K_n−P_n. At odd n≥3, only the endpoints have odd degree, so the minimum is 2. All minimizers are exactly those for which T OR tilde T is regular (one only): if b(0)=+1, b(n−1)=−1, interior b=0, then the score identity makes T regular; opposite gives tilde T regular. Consequently the number is twice the number of regular tournaments containing the fixed marked Hamilton path. At even n, the minimum is n−2, with interiors b=±1 and endpoints b=0; exactly the boards where both T and tilde T are nearly regular and their endpoint scores are n/2−1 and n/2 respectively.

## Odd-order optimal score repair preserving the entire base path

Take a regular T among the minimizers. Its score target tilde T differs by transferring one outdegree unit from 0 to n−1. If arc 0→n−1 exists, one reversal suffices. Otherwise there is a directed two-edge path 0→u→n−1: with n=2m+1, N⁺(0) and N⁻(n−1) each contain m vertices inside the common universe of 2m−1 other vertices and must intersect. Neither edge is on the base path (1→0 and n−1→n−2 are fixed). Reversing the two edges effects precisely the target score vector, preserves the marked Hamilton path, and is minimal because no single arc gives the requisite two endpoint changes. In the other minimizer, reverse the corresponding selected free arcs to transfer the argument by tile complement. The exact number of two-edge minimal repairs when the direct arc is absent is |N⁺(0)∩N⁻(n−1)|, not the scalar score. This does not repair the whole orientation or imply Chan–Pak.

Exhaustive Gray-order replay n=2,…,8:
- n=2: min=0, count=1, regular=0, one-flip=0, two-flip=0
- n=3: min=2, count=2, regular=1, one-flip=1, two-flip=0
- n=4: min=2, count=2, regular=0, one-flip=0, two-flip=0
- n=5: min=2, count=6, regular=3, one-flip=2, two-flip=1
- n=6: min=4, count=60, regular=0, one-flip=0, two-flip=0
- n=7: min=2, count=182, regular=91, one-flip=60, two-flip=31
- n=8: min=6, count=18152, regular=0, one-flip=0, two-flip=0

```js
for(let n=2;n<=8;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)E.push([i,j]);let b=Array(n).fill(0),A=Array.from({length:n},()=>Array(n).fill(false));for(let i=1;i<n;i++)A[i][i-1]=true;for(let [i,j]of E){b[i]++;b[j]--;A[i][j]=true}let min=Infinity,count=0,reg=0,rep1=0,rep2=0,last=0;for(let x=0;x<2**E.length;x++){let g=x^(x>>1);if(x){let k=31-Math.clz32(g^last),[i,j]=E[k];if(g>>k&1){b[i]-=2;b[j]+=2;A[i][j]=false;A[j][i]=true}else{b[i]+=2;b[j]-=2;A[i][j]=true;A[j][i]=false}}last=g;let w=b.reduce((a,y)=>a+Math.abs(y),0);if(w<min){min=w;count=0}if(w===min)count++;if(n%2&&b[0]===1&&b[n-1]===-1&&b.slice(1,-1).every(x=>x===0)){reg++;if(A[0][n-1])rep1++;else {if(!A[0].some((v,i)=>v&&A[i][n-1]))throw Error("two hop");rep2++}}}console.log(n,min,count,reg,rep1,rep2)}
```

Archive lenses: [THM-145 finite spectral-topological bridge](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) distinguishes the named profile from compressed spectrum; [odd tightener parity gap](https://github.com/eliottcassidy2000/math/commit/d45dd84b8f77314e1e943876cbb1cc1bd777b21f) uses a nonzero parity mismatch to price an exact gap; [five-speed component vs total capacity](https://github.com/eliottcassidy2000/math/commit/6267c6973aa4ea9fe1395ce47f38201cd8742573) requires simultaneous local and aggregate feasibility. The [prime-ending circulation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md) motivates the added vertex instead of independent local choices. The peer's [root-return permanent](https://github.com/eliottcassidy2000/each-problem/commit/8084dce9e69fe79b97c9b8d140101f6e3871ae06) likewise retains named endpoints; here they determine the exact minimal repair.
