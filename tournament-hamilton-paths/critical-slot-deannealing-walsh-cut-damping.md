# De-annealing critical tournament slot representations by exact Walsh cut damping

The [critical Gaussian/TV limit](https://github.com/eliottcassidy2000/each-problem/commit/8659461801144d3d80fd5b1b8ac3f6fd01385cb2) holds for a typical **unweighted** uniform labeled tournament, in probability. In fact at r∼c n^(2/3) the expected total variation between the individual board's isotypic law P_T and the dimension-annealed mixture P_* is O_c(n^(−4/3)). The same holds for a uniform labeled strong board. It is not a claim for every strongly connected board.

## Exact cut damping

Write C_k(T) for the number of ordered covers by k nonempty directed paths. A uniformly chosen permutation of n labels with k−1 cuts chosen uniformly among the n−1 gaps gives the full set of potential ordered covers, each once. Every cover tests n−k independent arcs, so E C_k=n! binom(n−1,k−1)2^(−(n−k)). Put X_k=C_k/E C_k, with X_1 the normalized Hamilton count.

For an edge set U of size j, its Walsh coefficient in X_k is the corresponding coefficient in X_1 multiplied by

    a_j(k)=binom(n−1−j,k−1)/binom(n−1,k−1).

Indeed condition on any permutation testing all j named adjacencies. Exactly j gaps are forbidden to a cut, irrespective of order and orientation. The normalized signed product for the prescribed arc orientations is unchanged. Thus damping holds termwise, with zero if a support never fits a permutation; it needs no approximate independence of run counts. To compare k and l, generate their uniform cutsets as nested initial segments of a uniform random order of the n−1 gaps. The chance one of the extra |k−l| cuts belongs to a specified set of j gaps is at most j|k−l|/(n−1). Consequently, with E_j the degree-j squared Walsh energy of X_1,

    ||X_k−X_l||²_2 ≤ (|k−l|/(n−1))² Σ_j j² E_j = O((k−l)²/n³).

The [corrected even-forest tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) bounds E_(2a) by (4/n)^a/a! and all odd energies vanish. In particular the damped tails of degrees ≥4 have squared L² norm O(n^−2), uniformly, including any convex mixture of X_k. Exact independent Walsh enumeration on all n=4,5 boards verifies 5,376 coefficients.

## Empty slots describe the complete module mixture

An ordered r-slot cover with e empty slots has stabilizer S_e under permutation of slots. Thus every orbit of that empty count gives exactly the same representation, Ind_(S_e)^(S_r) 1, up to isomorphism. After weighting by isotypic dimension, P_T is a mixture of common kernels indexed by the empty counts. Let q_e be the annealed empty-count probability. On any board T, the unnormalized weights relative to the ensemble mean are q_e X_(r−e)(T); this uses the exact binomial factor choosing the occupied slots. Thus the actual mixture weights are q_e X_(r−e)/D with D=Σ_e q_e X_(r−e).

Choose e_0 to be an integer nearest to the annealed mean of E. On D≥1/2, by contraction of TV under a common mixture kernel and the triangle inequality,
```
TV(P_T,P_*) ≤ (1/2D)Σ q_e |X_(r−e)−D|
            ≤ 2Σ_e q_e |X_(r−e)−X_(r−e0)|.
```
The annealed recurrence (e+1) w_(e+1)/w_e=A(e) gives E[E]=E[A(E)] and Var(E)=E[E]+Cov(E,A(E))≤E[E], since A decreases. At critical r, E[E]=O(r²/n)=O_c(n^(1/3)). The preceding L² difference bound and Cauchy–Schwarz give expected TV on this good event at most O(n^−3/2(1+sqrt(E[E])))=O_c(n^−4/3).

To control the excluded event, decompose D−1 into its degree-two term Q and degree-≥4 tail. The latter has squared L² norm O(n^−2); the former has fourth moment O((E Q²)²)=O(n^−2). An elementary fourth-moment proof: split the independent edge variables randomly into two sides, and write Q as twice the partition-average bilinear cross term. Jensen and the Rademacher fourth-moment inequality applied to each side successively give E Q⁴≤144(E Q²)². Therefore P(D<1/2)=O(n^−2). This closes the unweighted expected-TV estimate, not just a dimension-biased one.

By triangle inequality the random board's TV from Plancherel converges in probability to the exact annealed limit; the same expected bound transfers all bounded tests of its spectral distribution. Strong conditioning preserves the estimate since the uniform probability of a nontrivial oriented source cut is exponentially small by summing binom(n,j)2^(−j(n−j)). No assertion about Hamilton-count realization follows.

### Three other archive registers

- [Four-window decoupling](https://github.com/eliottcassidy2000/math/commit/c10693a9478f93df9940661cb998d8f290fba791) keeps the actual permissible windows before factorization. Here the j forbidden cut positions must be retained to get the exact scalar factor.
- [Balanced clean cuts](https://github.com/eliottcassidy2000/math/commit/1f8352225afba7bf0f7391d713c6c4c495128903) distinguish genuine separated pieces from an aggregate repair. Here nested cuts compare two occupancies on one named permutation.
- [Finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) show why the common bulk term cannot replace the exact count on a board. The damping rate measures the *difference* after this common input, not a deterministic score invariant. The direct bridge is the [growing-slot Plancherel theorem](https://github.com/eliottcassidy2000/each-problem/commit/74561218c3efb6c6dc7c3fa50de1026a56c2a0b9).

```js
function replay(n){
 const ps=[];function perm(a,b){if(!b.length)ps.push(a);else for(let i=0;i<b.length;i++)perm([...a,b[i]],b.filter((_,j)=>j!==i));}
 perm([],Array.from({length:n},(_,i)=>i));let E=Array.from({length:n},()=>[]),s=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E[j][i]=E[i][j]=s++;
 const rows=Array.from({length:n},()=>new Float64Array(1<<s));
 const pop=x=>{let r=0;for(;x;x&=x-1)r++;return r;};
 for(let mask=0;mask<1<<s;mask++)for(const p of ps){let must=0;for(let i=0;i<n-1;i++){let a=p[i],b=p[i+1];if(((mask>>E[a][b]&1)!==(a<b?1:0)))must|=1<<i;}
 for(let cut=must;cut<1<<(n-1);cut++)if((cut&must)===must)rows[pop(cut)][mask]++;}
 for(const z of rows)for(let k=1;k<z.length;k*=2)for(let i=0;i<z.length;i+=2*k)for(let j=i;j<i+k;j++){const a=z[j],b=z[j+k];z[j]=a+b;z[j+k]=a-b;}
 function choose(a,b){if(a<b||b<0)return 0;let z=1;for(let i=1;i<=b;i++)z=z*(a-i+1)/i;return z;}
 let v=0;for(let k=0;k<n;k++)for(let m=0;m<1<<s;m++){if(rows[k][m]!==rows[0][m]*choose(n-1-pop(m),k)*2**k)throw Error('damping');v++;}
 return v;
}
console.log(replay(4),replay(5));
```
