# S168b — two sharp occupancy thresholds for marked round-tournament extensions

Source: [actual S168b expanded tournament technique index](https://github.com/eliottcassidy2000/math/blob/0c6f91368988961667f0960d27b8a1810d768708/00-navigation/LRC-TOURNAMENT-TECHNIQUE-INDEX.md), especially LTT-048 (automorphism-aware tiling normalization) and LTT-056 (round realizability). The prior [S537 exact marked extension fibers](https://github.com/eliottcassidy2000/each-problem/commit/c67c2461f096a206253f22469412bda617530ada) established that, on a fixed named m-site nondegenerate half-turn core, the k labelled incoming sites choose among m antipodal gap pairs, with uniform weak-composition occupancy under a uniform legal locally transitive extension. If occupancies are l_j, the compatible remaining arc charts are exactly product l_j! after known switches. We derive two distinct limiting scales and an exact variance formula from that literal marked law.

## Exact ambiguity and distribution moments

Keep the named gap of every added vertex but forget the order inside each antipodal gap pair. Exactly U=Σ_j binom(l_j,2) added arcs are unresolved. After the named switch these arcs form transitive orders, not independent bits. Under the uniform legal extension law, l is uniform over all m-part weak compositions of k. The bivariate counting series for U is

    [z^k] (Σ_{j≥0} z^j q^binom(j,2))^m / binom(k+m−1,m−1).

Here q is a formal marker, not a prime or a probability. For distinct boxes and nonnegative exponents r_i, stars-and-bars or generating-function differentiation gives

    E(product (l_i)_{r_i}) = (k)_{sum r_i} product r_i! / (m)^{overline(sum r_i)}.

In particular

    E U = k(k−1)/(m+1),
    Var U = k(k−1)(m−1)(k+m)(k+m+1) / [(m+1)^2(m+2)(m+3)].

For the variance expand U², using (l)_2²=(l)_4+4(l)_3+2(l)_2 and the two-box mixed factorial moment. Simplification yields the displayed formula. This prices the number of unknown arcs, not the number of independent binary choices.

## Pair ambiguity scale and the later triple incompatibility scale

For integer r≥2 let X_r be the number of boxes with occupation at least r. For any fixed integer j≥1, specifying j named boxes each with ≥r consumes rj of the k items, leaving a weak composition. Hence

    E (X_r)_j = (m)_j binom(k−rj+m−1,m−1)/binom(k+m−1,m−1)
              = (m)_j (k)_{rj}/(k+m−1)_{rj},

with zero when k<rj. If m→∞ and k^r/m^{r−1}→τ finite, then k/m→0 and these factorial moments converge to τ^j (for τ=0 all positive moments go to zero; for τ>0, k grows). The factorial-moment method gives convergence X_r→Poisson(τ); the next level X_{r+1} vanishes in probability by its first moment. Consequently:

* At k²/m→λ, U=X_2 with probability tending to one and U→Poisson(λ). There are unresolved arcs but almost surely no gap pair of size≥3. The unresolved binary choices are all compatible, since a size-two order has exactly the two possible orientations.
* At k³/m²→τ, X_3→Poisson(τ) and no size-four gap pair survives with high probability. Now the **first actual compatibility deficit** appears, not the first arc ambiguity.

Given a marked gap assignment from the uniform legal extension, fill all U unresolved edges with independent fair binary bits. The exact conditional probability that the resulting full row is still a legal locally transitive extension is

    R(l) = product(l_j!)/2^U.

This is a comparison experiment, not the uniform legal law itself. A pair costs no deficit, while a triple costs 3/4 because only six of the eight possible orientations are transitive. Therefore at k³/m²→τ,

    R(l) converges in distribution to (3/4)^Pois(τ),
    E R(l)→exp(−τ/4),
    Pr(R(l)=1)→exp(−τ).

The expectation follows by bounded convergence in distribution; the last identity uses directly the event X_3=0, since l!/2^binom(l,2)<1 precisely for l≥3. At k²/m→λ the mean compatibility probability still tends to one. Thus the first *ternary* obstruction scale is m^{2/3}, later than the pair ambiguity scale m^{1/2}. No analogous arbitrary-row independence assumption is needed. The user’s 2→3 structural theme is literal here: going from pairs to triples changes the local count of legal edge assignments, not merely a numerical sequence.

## Exact checks

Enumerated all 31,823 occupancy words for m=1..7,k=0..10; 847 exact tests of size, mean, variance and first three factorial moments of X_1,X_2,X_3. Replay:

```js
console.log((()=>{
const choose=(n,k)=>{if(k<0||n<k)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x};
const fall=(n,r)=>{let a=1n;for(let i=0;i<r;i++)a*=BigInt(n-i);return a};
let counts=0,checks=0;for(let m=1;m<=7;m++)for(let k=0;k<=10;k++){let N=0n,S=0n,S2=0n,fac=Array.from({length:4},()=>Array(4).fill(0n));function rec(i,left,A){if(i===m-1){A=[...A,left];let U=BigInt(A.reduce((a,x)=>a+x*(x-1)/2,0));N++;S+=U;S2+=U*U;for(let r=1;r<=3;r++){let v=A.filter(x=>x>=r).length;for(let t=1;t<=3;t++)fac[r][t]+=fall(v,t)}return}for(let x=0;x<=left;x++)rec(i+1,left-x,[...A,x])}rec(0,k,[]);counts+=Number(N);if(N!==choose(k+m-1,m-1)||S*BigInt(m+1)!==N*fall(k,2))throw Error("mean");
let den=BigInt((m+1)**2*(m+2)*(m+3)),num=BigInt(k*(k-1)*(m-1)*(k+m)*(k+m+1));if((S2*N-S*S)*den!==N*N*num)throw Error("var");checks+=2;
for(let r=1;r<=3;r++)for(let t=1;t<=3;t++){let z=fall(m,t)*choose(k-r*t+m-1,m-1);if(fac[r][t]!==z)throw Error("factorial");checks++}}
return{counts,checks};
})())
```

These are laws on a marked locally transitive extension ensemble. They do not assert a given velocity row realizes every extension in its own time movie, or solve general Chan–Pak/LRC. They refine the prior exact extension-count theorem by distinguishing missing edge information from the first jointly incompatible fill.
