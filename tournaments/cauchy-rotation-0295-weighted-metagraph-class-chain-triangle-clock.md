# Rotation 295 — opus S1: actual tiling cube class walk, non-lumpability and spectral triangle clock

Pinned [opus S1](https://github.com/eliottcassidy2000/math/commit/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74) observes class transition connectivity, mean arc-flip neutrality and triangle expectation. We make the probabilistic geometry precise: projecting the literal one-bit cube walk is NOT generally Markov, but uniform within-fiber resampling gives a canonical reversible class chain with a sharp-order mixing gap. We obtain exact triangle variance and a two-mode clock on the physical cube.

## Class projection and canonical chain

Let m=binom(n,2)−(n−1), X={±1}^m the path-pinned tiling cube, one random nonpath arc flip per step. For an isomorphism class C, its fiber has w_C=H(C)/|Aut(C)| masks: each Hamilton path produces a relabeled board with the pinned path, and the automorphism action on full orderings is free. Distinct classes partition X. Define averaged transition P(C,D)=number of directed one-bit edges X_C→X_D divided by m w_C. Then stationary mass π_C=w_C/2^m and π_C P(C,D)=π_D P(D,C) by undirected cube edge symmetry. Implementation: choose a uniform original Hamilton order within the current tournament, then flip a uniformly chosen nonpath arc; discard order and resample at the next step. This chain is connected (cube connected).

Do not confuse it with observing the class of the physical walk without resampling. The exact n4 masks 2 and3 (free arcs lexicographic (0,2),(0,3),(1,3), bit1 backward) belong to the same class (canonical forward-bit integer8) but their neighboring class multisets are {0,8,8} and {2,8,8}, respectively. So the partition is not equitable/lumpable already at n4. Similar explicit witnesses at n5,6 in replay. This is a concrete example of why an unordered metagraph node alone cannot predict the next edit on an active tiling unless one specifies the within-class sampling measure.

## Exact triangle score decomposition

Let b_i be divergence of pinned path: b_0=1,b_(n−1)=−1, zero otherwise. Independent sign x_e for each free edge i<j means forward if positive, with incidence signs ε_(v,e)=+1 at i and −1 at j. Score imbalance S_v=b_v+Σ_e ε_(v,e)x_e. The identity C3=[n(n²−1)−3Σ S_v²]/24 gives, after subtracting constant,

  C3−E C3 = −(1/4) Σ_(free ij)(b_i−b_j)x_ij
              −(1/4) Σ_v Σ_(e<f incident to v free) ε_(v,e) ε_(v,f) x_e x_f.

Thus degree-one register touches exactly endpoint free arcs; degree-two register is exactly free wedges. Define L=Σ_(free ij)(b_i−b_j)²=2n−2 and W=Σ_v binom(free_degree(v),2)=(n−2)²(n−3)/2. (Endpoints free degree n−2, interiors n−3.) Orthogonality of independent signs gives

  E C3=[binom(n,3)+n−2]/4,
  Var C3=(L+W)/16.

Under stationary physical cube bit flips, a degree-k character has eigenvalue 1−2k/m. Therefore exact all-time covariance (unresampled walk) is

  Cov(C3(X0),C3(Xt)) = [L(1−2/m)^t + W(1−4/m)^t]/16.

For n3 W=0, the degree-two term is absent. Lazy version simply replaces 2k/m by k/m. In particular the higher-degree triangle fluctuation dominates at large n; it is not the uniform random tournament ensemble (the pinned path creates the nonzero linear term).

## Reversible quotient spectral gap

Let λ be the Poincaré gap (1 minus second largest eigenvalue) of the averaged class P. Its Hilbert space equals class-constant functions on uniform cube, so its Dirichlet form is the physical cube's restricted form. Cube Poincaré yields λ≥2/m for n≥3 (lazy ≥1/m). The nonconstant class observable C3 gives the matching order upper bound

  λ ≤ (2/m)(L+2W)/(L+W) < 4/m.

Thus gap is Θ(n^−2), between explicit constants, independent of the growing metagraph isomorphism complexity. This is one exact channel by which a weighted graph property can be read without enumerating A000568 classes. The actual projected physical process is not Markov, so the two-mode formula above should NOT be used as the full multi-step covariance of this resampling chain. Only one-step Dirichlet energy agrees.

At n4,5,6 exact replay of every cube mask and all one-bit neighbors checks mean, variance and one-step energy, plus canonical labels for the nonlumpable witnesses. Values (mean,variance) = (1.5,0.5),(3.25,1.0625),(6,2.125), nonlazy triangle Dirichlet energies 5/12,13/24,29/40. The formulas derive these for every n. No exact general quotient eigenvalue or worst-case hitting time for target H claimed.

Three roots: opus S1 triangle expectation and transition graph, S25h actual local-vs-global parity, S25g score coefficient hierarchy. Peer nested random Hamilton growth's leading wedge overlap and fixed-separator sampling measure are complementary: our physical cube condition creates its own linear endpoint modes, while the class-resampled walk requires the H/Aut measure rather than uniform classes. Unrestricted Chan–Pak remains open.

## Replay
```js
function census(n){let e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);let K=e.length,N=2**K,P=[];function gen(p,U){if(p.length===n){P.push(p);return}for(let i=0;i<n;i++)if(!(U>>i&1))gen([...p,i],U|1<<i)}gen([],0);let cls=[],ts=[];for(let mask=0;mask<N;mask++){let A=Array(n).fill(0);for(let i=0;i<n-1;i++)A[i]|=1<<(i+1);e.forEach(([i,j],k)=>{if(mask>>k&1)A[j]|=1<<i;else A[i]|=1<<j});let d=A.map(v=>{let s=0;while(v){v&=v-1;s++}return s});ts.push(n*(n-1)*(n-2)/6-d.reduce((z,x)=>z+x*(x-1)/2,0));let best=Infinity;for(let p of P){let x=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)x=2*x+(A[p[i]]>>p[j]&1);if(x<best)best=x}cls.push(best)}let sig=new Map(),bad=[],sum=ts.reduce((a,b)=>a+b,0),sq=ts.reduce((a,b)=>a+b*b,0),dir=0;for(let mask=0;mask<N;mask++){let c=cls[mask],h=new Map;for(let i=0;i<K;i++){let k=mask^1<<i,v=cls[k];h.set(v,(h.get(v)??0)+1);dir+=(ts[mask]-ts[k])**2}let key=JSON.stringify([...h].sort((a,b)=>a[0]-b[0]));let old=sig.get(c);if(old&&old.key!==key&&!bad.length)bad=[{mask:old.mask,key:old.key},{mask,key},c];if(!old)sig.set(c,{mask,key})}return {n,K,N,classes:new Set(cls).size,bad,mean:sum/N,variance:sq/N-(sum/N)**2,dir:dir/(2*N*K)}}
for(let n=3;n<=6;n++)console.log(census(n));
```
