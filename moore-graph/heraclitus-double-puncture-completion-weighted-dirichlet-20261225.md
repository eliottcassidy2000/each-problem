# Double-puncture chart completion-weighted Dirichlet law

Extends the [full old-corner completion classification](https://github.com/eliottcassidy2000/each-problem/commit/c0fa72e4098b60d04c3fac670f9b254beaa32c27) and [Parmenides's all-order extremal partition theorem](https://github.com/eliottcassidy2000/each-problem/commit/8f44c8d0ee22c9d177b56cbdc4a4762f31a971dc). This is an exact population law for **named derangement return permutations and chart completions**, not an assumption that a hypothetical Moore graph has uniform or independent return permutations.

Take all derangements Q of n named labels. Give every pair (Q,one labeled order-(n+1) completion in its prescribed double-puncture chart) equal weight. Let W_n be the count whose new corner is the new symbol and T_n the count of all pairs. For cycle lengths ℓ≥2 the two counts use factors t_2=4, t_ℓ=3 for ℓ≥3, h_2=8, h_ℓ=ℓ²(ℓ−1)/2 for ℓ≥3. The old-corner choice marks exactly one special cycle as proved previously.

## Exact exponential generating function

The labeled cycle rule gives
    W(z)=Σ W_n z^n/n! = exp(−3z+z²/2)/(1−z)^3,
    T(z)=W(z)[1+z²/(1−z)^3+3z²].
Indeed one unmarked cycle of length ℓ supplies t_ℓ z^ℓ/ℓ; a marked special cycle supplies h_ℓ z^ℓ/ℓ. The latter sum is z²/(1−z)^3+3z², where the 3z² correction is the six-site binary cube. An independent cycle-recurrence replay is given below. The uniform derangement EGF is D(z)=exp(−z)/(1−z).

Entire analytic exponential multipliers and positive real pole at one give
    W_n/n! ∼ e^(−5/2) n²/2,
    T_n/n! ∼ e^(−5/2) n⁵/120.
For example expand the analytic numerators in a Taylor series at 1, separating one fewer pole power; the entire remainder contributes lower order. Hence the mean completion count over uniform named derangements is ∼e^(−3/2)n⁵/120, whereas among uniform completion pairs the new-corner probability is ∼60/n³. This contrasts with the extremal maximum exponential in n; no concentration assumption on an actual graph is used.

## Exact marked lengths, and the 3+1 simplex

If the corner is old, and the special cycle has length ℓ≥2, the joint pair count is
    V_(n,ℓ)= [n!/(ℓ(n−ℓ)!)] h_ℓ W_(n−ℓ).
This is exact even when the complement is empty (W_0=1,W_1=0). For ℓ≥3, fixing the old symbol z specifies one of ℓ shore positions. The three doubled starts occur at successive circular distances 2+3r_1,2+3r_2,2+3r_3 with r_i≥0 and sum ℓ−2. Shore order is forced by the gap congruence; each triple determines the unique completion on that cycle. With z fixed, there are binom(ℓ,2) choices, in bijection with these weak compositions. Thus conditional on ℓ≥3, the three r's are uniform on that exact discrete simplex. The remaining chart length j=n−ℓ and these three coordinates satisfy r1+r2+r3+j=n−2, and each such coordinate vector (except the ℓ=2 correction) gets weight proportional to W_j/j!. This is an exact four-coordinate marked simplex, including the complement as its fourth leg.

As n→∞ under the completion-pair law, the old-corner probability tends to one and ℓ/n converges in distribution to Beta(3,3), density 30 x²(1−x)² on [0,1]. To prove it, on any closed subinterval of (0,1), V_(n,ℓ)/n! is asymptotic uniformly to e^(−5/2) ℓ²(n−ℓ)²/4. Normalizing by T_n/n!∼e^(−5/2)n⁵/120 gives the Riemann sum. A uniform O((1+ℓ)²(1+n−ℓ)²) bound makes the omitted end intervals have arbitrarily small mass; the ℓ=2 patch and new corner are negligible. Given ℓ→∞ the discrete uniform compositions normalized by ℓ−2 converge to the uniform triangular simplex, Dirichlet(1,1,1), by elementary lattice Riemann sums. Equivalently for the joint law,
    (r1/n,r2/n,r3/n,j/n) ⇒ Dirichlet(1,1,1,3),
whose simplex density is 60·j_fraction² in the first three coordinates. This is the exact 3+1 asymmetry: three equally weighted internal short-gap distances, but a complement with quadratic multiplicity. It is not a model for actual physical vertex existence; chart/gluing feasibility still has to be imposed.

## Exact n=18 and n=56 comparison

|n|new corner probability|conditional mean special-cycle length|mode special length|mean completions per derangement|
|--:|--:|--:|--:|--:|
|18|0.006850100979…|10.719321258058…|12|7508.138539491831…|
|56|0.000297971065…|29.932886418929…|30|1325057.576536735954…|

These decimals are truncated from exact integer ratios, not fitted. Literal recurrence:
```js
let W=[1n],D=[1n],fac=[1n];
for(let n=1;n<=56;n++)fac[n]=BigInt(n)*fac[n-1];
for(let n=1;n<=56;n++){
 W[n]=0n;D[n]=0n;
 for(let l=2;l<=n;l++){let a=fac[n-1]/fac[n-l];W[n]+=a*(l===2?4n:3n)*W[n-l];D[n]+=a*D[n-l]}
}
for(let n of [18,56]){
 let T=W[n],num=0n,arr=[];
 for(let l=2;l<=n;l++){let h=l===2?8n:BigInt(l*l*(l-1)/2),c=fac[n]/(BigInt(l)*fac[n-l])*h*W[n-l];T+=c;arr.push([l,c]);num+=BigInt(l)*c}
 const dec=(a,b)=>{let q=a*10n**12n/b;return (q/10n**12n)+"."+(q%10n**12n).toString().padStart(12,"0")};
 const mode=arr.reduce((a,b)=>a[1]>b[1]?a:b)[0];
 console.log(n,dec(W[n],T),dec(num,T-W[n]),mode,dec(T,D[n]))
}
```

Three archive roots actually read: [OR-cycle rare bias and rooted gaps](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/research/nemenyi-or-cycle-rare-bias-parity-deficit-law.md) shows how choosing a named minority root makes compositions uniform; [Gilbreath pointwise simplex cut](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/research/weil-gilbreath-simplex-pointwise-certificate-dense-adaptive-threshold.md) separates known total and observed interval; [NIM dyadic simplex ranks](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/nim39_fraction_dynamics_20261210/SIMPLEX-DYADIC.md) distinguishes independent summands from common indices. Here the new measure is on completions rather than on bare permutations. It supplies a baseline for checking the named cycle-length bias of any future three-branch gluing test; no Moore-57 existence or nonexistence is inferred.
