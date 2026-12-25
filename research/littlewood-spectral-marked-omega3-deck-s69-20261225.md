# S69 transfer: full spectrum loses marked path-chain ranks at composite order

Source [Opus S69](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), pinned index 216/raw 217, transfer 480. THM-145 was experimentally checked at prime orders 7,11,13. The theorem for *all* primes follows immediately from the [prime circulant rigidity proof](https://github.com/eliottcassidy2000/each-problem/commit/0c0c203474ff422a60aeb9bd406c5c6a244ca3bb): the unordered nontrivial Fourier squared magnitudes determine the skew set up to multiplication by a unit. Indeed the tournament eigenvalues all have real part −1/2, so matching squared magnitudes gives a match up to conjugation, itself a multiplier −1. Equality at a primitive p-th root implies equality of the corresponding indicator polynomials because their difference has degree ≤p−1, zero constant term, and is divisible by Φ_p=1+...+X^(p−1). This proves all chain ranks and Betti numbers are determined, under a fixed path convention, in prime circulants; it does not express them as low-degree symmetric functions or prove an affine formula. Translation action is transported by the multiplier, so character indices permute.

## Exact degree-three endpoint deck, with no rank elimination

Fix endpoints x,y in a tournament and make a graph from allowed paths x→a→b→y. Its two possible forbidden interior faces are (x,b,y) at sign − and (x,a,y) at sign +. If a face is allowed use ground instead. These are disjoint row types since the first has no x→b and the second has no a→y. Every column is a signed edge, including ground loops. Each edge and row retains its endpoint pair. By the [integral grounded incidence model](https://github.com/eliottcassidy2000/each-problem/commit/da982559fae65afcd2492422801db0660aef8113), the endpoint chain rank is E−V+c over every field and over Z. Call it ω3(x,y). For standard regular paths include x=y; for distinct paths exclude x=y (no other repeats are possible in a 3-path in a tournament). Graph components may be treated independently. The deck of these integers over ordered pairs is invariant under arbitrary tournament isomorphism.

In a regular 2m+1 tournament and for fixed x, the sum over y satisfies the explicit formula
```
Σ_y ω3(x,y) = m³−2m²+Σ_y (number of nonground components of Γ_xy).
ω3(x,x) = m(m−3)/2+c(B_x).
```
The m³ paths are all possible 3-step walks. Every backwards arc has a two-step return by regularity, so all m² potential negative rows and m² potential positive rows are realized: for a missing x→b with b→y, choose a∈N⁺(x)∩N⁻(b), and for missing a→y use the analogous return. The only repeated endpoint rows are regular, since their consecutive vertices are distinct. For a return x=y the graph is the bipartite orientation subgraph B_x between the out- and in-shores with edge a→b. Every one of its 2m sites is nonisolated by regularity; it has exactly m²−binom(m,2)=m(m+1)/2 arcs. There is no ground edge, so its cycle rank gives the second formula. For a circulant, B_0 is the bipartite double cover of the symmetric step graph whose (a,c) entry is [−a−c∈S], with a,c∈S. A connected component of that step graph contributes one double-cover component if nonbipartite and two if bipartite (including the special role of loops). Thus the exact difference of the two path conventions at degree three is computable from the step geometry, without Fourier elimination.

## Composite counterexample to the *marked* spectral bridge

Use the verified order-27 cospectral step sets (masks 16,125)
```
S=[5,14,15,16,17,18,19,20,21,23,24,25,26]
U=[1,3,4,5,6,7,14,15,16,17,18,19,25].
```
Both have ω3(0,0)=66, unmarked rooted rank 1860 (1794 distinct), but the entire rooted endpoint vector is different even after sorting:
```
S: 66,76,81,84,88,85,89,90,89,88,88,85,81,77,65,60,55,52,50,50,48,48,52,49,52,54,58
U: 66,57,56,48,49,54,60,69,82,88,93,92,84,75,60,52,44,45,50,58,72,81,87,91,89,80,78
```
In particular the maximal rank is 90 vs 93, and the minimal 48 vs 44. This holds integrally and in every characteristic. Since root translations act freely and every root has the same endpoint profile, the unmarked ordered-pair deck is just 27 copies. The standard and distinct conventions both split the same full spectral collision. No counterexample to the unmarked eigenspace-rank conjecture follows.

Census: exact sorted cyclotomic keys give these collision groups among multiplier classes.
| n | collision groups | split total Ω3 | split sorted endpoint Ω3 |
|---|---:|---:|---:|
|9|1|0|0|
|15|0|0|0|
|21|0|0|0|
|25|1|0|0|
|27|63|0|54|

All primes are excluded by the rigidity argument. Hence the first composite order with this marked separation is 27, among odd cyclic tournaments. For additional evidence, degree-four rooted total ranks over F101 also tie throughout the 63 order-27 collision groups. On the displayed pair they tie over F2 as well (22165 standard,19537 distinct); the endpoint maxima/minima differ again. These finite modular calculations do not establish rational rank or universal higher-degree invariance. The true next target is to distinguish unmarked higher homology or demonstrate a proved structural reason for these ties.

## Replay

```js
function omega(n,S){let A=new Uint8Array(n);for(let i of S)A[i]=1;let g=(i,j)=>A[(j-i+n)%n];let out=[];for(let y=0;y<n;y++){let P=Array.from({length:2*n+1},(_,i)=>i),N=new Set([2*n]),E=0;function f(x){while(P[x]!==x){P[x]=P[P[x]];x=P[x]}return x}function u(a,b){a=f(a);b=f(b);if(a!==b)P[a]=b}for(let a of S)for(let b=0;b<n;b++)if(g(a,b)&&g(b,y)){let L=g(0,b)?2*n:b,R=g(a,y)?2*n:n+a;N.add(L);N.add(R);u(L,R);E++}let C=new Set([...N].map(f)).size;out.push(E-N.size+C);}return [out.reduce((a,b)=>a+b,0),out.slice(1).reduce((a,b)=>a+b,0),out[0],out];}


function phi(n){let P=new Map();for(let d=1;d<=n;d++)if(n%d===0){let a=Array(d+1).fill(0);a[0]=-1;a[d]=1;for(let [e,b]of P)if(d%e===0){let q=Array(a.length-b.length+1).fill(0);for(let i=a.length-b.length;i>=0;i--){q[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=q[i]*b[j]}if(a.some(x=>x))throw Error("bad division");a=q}P.set(d,a)}return P.get(n)}
function key(n,S,phi){let m=phi.length-1,C=Array(n).fill(0);for(let a of S)for(let b of S)C[(a-b+n)%n]++;let K=[];for(let k=0;k<n;k++){let f=Array(n).fill(0);for(let j=0;j<n;j++)f[k*j%n]+=C[j];for(let d=n-1;d>=m;d--){let c=f[d];for(let l=0;l<=m;l++)f[d-m+l]-=c*phi[l]}K.push(f.slice(0,m).join(","))}return K.sort().join(";")}
function gcd(a,b){return b?gcd(b,a%b):a}
function groups(n){let m=(n-1)/2, seen=new Set(), bank=new Map(), P=phi(n);for(let mask=0;mask<2**m;mask++){if(seen.has(mask))continue;let S=Array.from({length:m},(_,i)=>mask>>i&1?i+1:n-i-1);for(let a=1;a<n;a++)if(gcd(a,n)===1){let k=0;for(let s of S){let j=a*s%n;if(j<=m)k|=1<<(j-1)}seen.add(k)}let K=key(n,S,P);if(!bank.has(K))bank.set(K,[]);bank.get(K).push([mask,S]);}return [...bank.values()].filter(x=>x.length>1)}
function census(n){let G=groups(n),un=0,marked=0,first=null;for(let g of G){let R=g.map(([mask,S])=>[mask,omega(n,S)]);if(new Set(R.map(r=>r[1].slice(0,3).join(","))).size>1)un++;if(new Set(R.map(r=>r[1][3].slice().sort((a,b)=>a-b).join(","))).size>1){marked++;if(!first)first=R}}return [n,G.length,un,marked,first,G]}

console.log([9,15,21,25,27].map(census).map(x=>x.slice(0,5)));
function om4(n,S,p,distinct=false){const V=new Uint8Array(n);for(let s of S)V[s]=1;const g=(a,b)=>V[(b-a+n)%n];const inv=Array(p).fill(0);inv[1]=1;for(let i=2;i<p;i++)inv[i]=(p-(Math.floor(p/i)*inv[p%i])%p)%p;let out=[];for(let y=0;y<n;y++){let P=new Map(),R=new Map(),num=0;for(let a of S)for(let b=0;b<n;b++)if(g(a,b))for(let c=0;c<n;c++)if(g(b,c)&&g(c,y)){let w=[0,a,b,c,y];if(distinct&&new Set(w).size!==5)continue;num++;let v=new Map;for(let j=1;j<=3;j++){if(w[j-1]===w[j+1]||g(w[j-1],w[j+1]))continue;let f=w.filter((_,i)=>i!==j).join(",");if(!R.has(f))R.set(f,R.size);let t=R.get(f),u=((v.get(t)||0)+(j%2?p-1:1))%p;if(u)v.set(t,u);else v.delete(t)}while(v.size){let k=Math.min(...v.keys()),z=v.get(k);if(!P.has(k)){for(let [i,x]of v)v.set(i,x*inv[z]%p);P.set(k,v);break;}for(let [i,x] of P.get(k)){let q=((v.get(i)||0)-z*x)%p;if(q<0)q+=p;if(q)v.set(i,q);else v.delete(i)}}}out.push([num-P.size,num,P.size,R.size]);}return out}

for (const pair of groups(27)) {
 const ranks = pair.map(([mask,S])=>om4(27,S,101).reduce((a,b)=>a+b[0],0));
 if (new Set(ranks).size>1) throw Error("degree-four collision",pair);
}
```

Three archive lenses: [matrix expansion atlas, edge-perspective lift](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/tournament_matrix_expansion_atlas_codex_s212.out) retains joint labels; [lag-two unimodular binary clock](https://github.com/eliottcassidy2000/math/blob/297b152572b53b9e3365c7456fb737ef5dc80796/05-knowledge/results/hardy_rule30_lag_two_unimodular_binary_clock_20261211.md) separates inversion from unmarked recovery; [rooted triangle frame](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/hadamard-odd-cut-matching-slack-minimum-root-triangle-frame.md) preserves the actual root. The [Paley step graph](https://github.com/eliottcassidy2000/each-problem/commit/74afbb7f0614c39a682b03b68fcc02db6adc76d8) is exactly the return factor above. No general topology or Hamilton-extremal theorem follows from the marked separation.
