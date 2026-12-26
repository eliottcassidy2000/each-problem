# Regular tournament likelihoods: a sharper uniform high-degree window

[Lagrange’s exchangeable-overlap argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798313036579399) controls the high-degree gap left by the [regular-founder profile](https://github.com/eliottcassidy2000/each-problem/commit/fd50ac0e8f584a51ba6b8f115f66554114e07a47) for c<1/(15e). Keeping the exact Doob increments of the conditional assignment improves the uniform comparison to **c<1/√(2e)≈0.42888**. This still does not reach c=1.

Let S,T be skew adjacency matrices of any two regular n-tournaments, π uniform, Q=Σ_(i<j) S_ij T_(π(i),π(j)). Interchange the images at a uniform unordered pair i,j to obtain π′ and Q′. As in the overlap argument, Δ=Q−Q′ has conditional regression E(Δ|π)=λ Q, λ=4/(n−1). For completeness the edge term summed over pairs is 2Q; the other terms summed over pairs equal 2(n−1)Q, by applying Σ_(i<j)(x_i−x_j)(y_i−y_j)=(n−1)Σ_i x_i y_i to the two centered columns with the common diagonal omitted.

Given i,j and their images, Δ is the fixed edge term 2st plus a uniform assignment sum of m=n−2 entries x_k y_(π(k)), where x and y are row-difference lists in [−2,2], s=S_ij, t=T_(π(i),π(j)). Their sums are −2s and −2t respectively, so the conditional mean of Δ is (2+4/m)st and has absolute value ≤6.

## Use exact assignment exposure increments

Reveal the assigned list in any fixed order. With r entries still unrevealed immediately before assigning position k, the centered Doob increment is exactly
```
(x_k−mean of the r−1 later x entries) · (assigned y−mean of the r remaining y entries).
```
For r=1 the increment is zero. Denote the first factor by d_k; conditional range length of the increment is ≤4|d_k|. Hoeffding’s lemma and iterated conditioning give a sub-Gaussian assignment proxy 4Σd_k², not the worst slot-swap proxy. The deterministic centered-square decomposition is Σ ((r−1)/r)d_k²=Σ(x_k−mean x)²≤4m. Since d_k²≤16, we obtain proxy σ_m²≤16m+64H_m, where H_m is harmonic. Thus
```
||Δ||_(2p) ≤ 6 + σ_m (2^(p+1) p!)^(1/(2p)).
```
Here one integrates the standard two-sided sub-Gaussian tail conditional on the exposed positions/images and then uses Minkowski. The same σ_m works in each conditioning.

## Exchangeability and the sharp constant of this bound

The secant slope of x↦x^(2p−1) is bounded by (2p−1)(|x|^(2p−2)+|y|^(2p−2))/2, using the trapezoid inequality on the convex derivative. Regression, exchangeability and Hölder therefore give
```
||Q||_(2p)² ≤ (2p−1)/(2λ) · ||Δ||_(2p)².
```
Using Stirling, the resulting upper bound on ||Q/n||_(2p)/(2p) has joint limsup at most √(2/e) as n,p→∞. More explicitly σ_m/√n→4 in the upper proxy and (2^(p+1)p!)^(1/(2p))/√p→√(2/e). Monotonicity supplies the same asymptotic bound for odd moment indices. The exponential series thus gives sup E exp(a|Q|/n)<∞ for each a<1/√(2e), uniformly over both regular founders. For all high terms take n,p above fixed cutoffs so the limiting moment-root bound has uniform slack; finitely many small n have deterministically bounded |Q|/n, and the bounded-order moments for large n follow from the same inequality.

## Likelihood consequence

For a single founder the squared ordinary lifted likelihood norm at q=c′/n equals (1−q²)^(M/2) E exp(atanh(q)Q), where now T=S and M=binom(n,2). It stays uniformly bounded for 0<c′<1/√(2e). At any fixed c<c′, Parseval bounds the squared norm above any Walsh degree K by O((c/c′)^K). Switching keeps exactly the Eulerian supports by orthogonal projection. On any finite degree bank, the non-Eulerian contribution vanishes for exactly regular founders by the [fixed-degree leaf cancellation](https://github.com/eliottcassidy2000/each-problem/commit/fd50ac0e8f584a51ba6b8f115f66554114e07a47). Taking first n→∞ then K→∞ gives o(1) L² difference throughout the stated subwindow. In particular the switching Gaussian cycle profile transfers to the ordinary quotient there when the normalized even traces converge. This argument leaves high-degree ordinary tails above the subwindow open and does not apply to merely near-regular founders without extra work.

The exact cross-regression and two-row change were replayed across all 5,040 relabelings and 21 transpositions of a seven-site carousel versus Paley:
```js
function audit(){
 const n=7,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:(j-i+n)%n<=3?1:-1));
 const B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:[1,2,4].includes((j-i+n)%n)?1:-1));
 const P=Array.from({length:n},(_,i)=>i);let count=0;
 const Q=()=>A.reduce((v,r,i)=>v+r.slice(i+1).reduce((s,k,j)=>s+k*B[P[i]][P[i+j+1]],0),0);
 function perm(k){
   if(k===n){
    const q=Q();let total=0;
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
      let z=2*A[i][j]*B[P[i]][P[j]];
      for(let k=0;k<n;k++)if(k!==i&&k!==j)z+=(A[i][k]-A[j][k])*(B[P[i]][P[k]]-B[P[j]][P[k]]);
      [P[i],P[j]]=[P[j],P[i]]; if(q-Q()!==z)throw Error("change");
      [P[i],P[j]]=[P[j],P[i]];total+=z;count++;
    }
    if(total!==2*n*q)throw Error("regression");return;
   }
   for(let j=k;j<n;j++){[P[k],P[j]]=[P[j],P[k]];perm(k+1);[P[k],P[j]]=[P[j],P[k]];}
 }
 perm(0);return count;
}
if(audit()!==105840)throw Error("cross-overlap audit");
```

Archive parallels: [Gaussian Fermat exchange spheres](https://github.com/eliottcassidy2000/math/commit/0c7879c7e4971b73da14ab0fccafe3e70852ab6f) preserve the involution before splitting the read; [paired row differences in the safe lattice](https://github.com/eliottcassidy2000/math/commit/95341588d8e097d3f2ac729f13db88b401e5b162) keep the differences rather than only the lattice index; [paired-exchange cover fibers](https://github.com/eliottcassidy2000/math/commit/f86aaf2ec2a57e9a61c7c65bbcf9f5986a3392f9) isolate the named exceptional pair instead of summing over unrelated disturbances.
