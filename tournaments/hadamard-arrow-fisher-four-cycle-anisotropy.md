# Directed tournament Fisher geometry and exact four-cycle anisotropy

24 December 2026. Companion to [the grid domination Fisher overlap](https://github.com/eliottcassidy2000/each-problem/commit/62c297f0956df536fe28a97104911c80a2f2e845), answering the same-prime comparison between arithmetic symmetry and information geometry. Unlike a uniform categorical experiment, this one depends on actual arrows.

## Physical observation channel
Let A be the zero-one directed adjacency of a regular tournament on n=2k+1 vertices (n≥3). Each vertex i has independent source Poisson events of tunable mean θ_i, each routed uniformly along one of its k outgoing arrows. An observer records only destination totals. Poisson splitting makes those totals independent with means A^T θ/k. At θ=1, all means equal one, so the Fisher matrix in the named source-rate coordinates is
F=AA^T/k².
Writing c_ij for common out-neighbors of distinct i,j, its off-diagonals are c_ij/k² and diagonals 1/k. Furthermore kF=kI−L, where L is the graph Laplacian with edge weights c_ij/k. This is the same overlap-loss construction as the grid.

Set P=I−J/n. F1=1, and the centered Fisher F₀=F−J/n has trace (k+1)/k. It is isotropic on 1-perp precisely when
F₀=((k+1)/(2k²))P.
Entrywise comparison holds exactly when c_ij=(n−3)/4 for every distinct pair, i.e. the tournament is doubly regular. Prime-order Paley tournaments for p≡3 mod4 satisfy this; being prime order alone does not.

## Exact four-cycle bridge
Let c₄ count directed 4-cycles up to rotation, and C₀=n(n−1)(n−3)(n+1)/64. Then
k⁴ ||F₀−((k+1)/(2k²))P||_F² = 4(c₄−C₀).
In particular, the centered collision entropy (Rényi order 2 after normalizing by trace) is ordered oppositely to c₄. An old short-cycle inequality becomes literally a Fisher isotropy deficit.

Proof: set S=A−A^T, S1=0. On 1-perp, A=(−I+S)/2 and AA^T=(I−S²)/4. The skew odd powers have zero trace and tr(S²)=−n(n−1). Thus tr((AA^T)²)−tr(A⁴)=n(n−1)/2, with the constant eigenmode canceling. Since no closed directed four-walk in a tournament repeats a vertex, tr(A⁴)=4c₄. Centering removes k⁴ from tr((AA^T)²); subtracting the square trace (n−1)(k+1)²/4 of the isotropic centered Gram gives the assertion. Equivalently the left hand side equals 2Σ_(i<j)(c_ij−(n−3)/4)². When n≡1 mod4 this immediately gives c₄≥C₀+n(n−1)/16, with equality iff each c_ij is one of the two nearest integers.

This reinterprets classical cycle inequalities, not a priority claim about those inequalities. See [Savchenko's account of earlier extrema](https://www.sciencedirect.com/science/article/pii/S0012365X16302102) and [Reid–Brown skew Hadamard equivalence](https://doi.org/10.1016/0097-3165(72)90098-2).

## Same prime, different symmetry
At n=23, the prime shore of the 46-site grid:
- Paley: all 253 unordered pairs have 5 common out-neighbors. Centered eigenvalues all 6/121, effective rank 22; c₄=3795.
- Cyclic interval steps 1,...,11: exactly 23 pairs have each overlap 0,...,10. Centered participation ratio is 396/133≈2.97744; c₄=5060.

In general the carousel pair overlaps are k−r at circular distance r=1,...,k, n pairs per r. The centered participation ratio is 3k(k+1)/(k²+k+1), recovering the [interval tournament spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) in a physical Fisher experiment. The symmetry contrast at one fixed prime is much sharper than a shared-number analogy.

Finally, observing only head totals loses arrow direction for converse regular tournaments: AA^T=A^TA by regularity. If one records both source counts X_i and destination counts Y_j from the same events, with no individual matching, Cov(X_i,Y_j)=θ_i A_ij/k. Thus those named joint marginals recover adjacency at positive rates; Fisher isotropy is not equivalent to full directed information.

## Replay
For n=23, literal integer cycle and overlap checks:
```js
let n=23,k=11,rs=new Set(Array.from({length:k},(_,i)=>(i+1)**2%n));
for(let name of ["Paley","carousel"]){
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(name==="Paley"?rs.has((j-i+n)%n):(j-i+n)%n>0&&(j-i+n)%n<=k)));
 let c4=0,ss=0,over={};
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let c=A[i].reduce((s,x,t)=>s+x*A[j][t],0);
  ss+=c*c;if(i<j)over[c]=(over[c]||0)+1;
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)c4+=A[i][j]*A[j][a]*A[a][b]*A[b][i]
 }
 let tr=n*k-k*k,sq=ss-k**4;
 if(4*(c4/4-n*(n-1)*(n-3)*(n+1)/64)!==sq-(n-1)*(k+1)**2/4)throw Error("anisotropy");
 console.log(name,c4/4,over,tr**2/sq);
}
```
Archive connections: [skew residue geometry](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [finite spectral projections](https://github.com/eliottcassidy2000/math/blob/2c2e4917d0f26d05404960fe766560bafb23385f/05-knowledge/results/spectral_projections_s191.out), [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4). Suggested by independent mathematical research and verified above. No Chan–Pak, prime supply, or Collatz assertion is inferred.
