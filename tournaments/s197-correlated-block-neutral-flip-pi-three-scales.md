# S197: correlated tournament ensembles with an exact three-scale neutral-flip law

Read full [S197 reflection Why π](https://github.com/eliottcassidy2000/math/blob/cb648f61698f5e6b1bd303088244598ca12c708f/07-reflections/why-pi.md). It correctly connects the fair neutral-arc mean to a local central-binomial probability, but says correlated arc choices eliminate π. That is not a theorem: local independent fluctuations can survive highly correlated block constraints. The previous [S196 biased-order crossover](https://github.com/eliottcassidy2000/each-problem/commit/9836e8c4f2489c76ba8d8c0a1fa733d09294ab06) considered independent nonidentically distributed arcs and corrected the compression interpretation. Here the arc ensemble is genuinely correlated after relabeling.

Let B be a fixed k-vertex tournament with scores s_i. Replace each vertex by b≥2 sites with independent uniform internal tournaments; all arcs between two blocks follow their base arc. Finally relabel the kb sites uniformly (optional for the statistic, but it makes every single named arc marginal fair). Let Z be the number of single arc reversals that preserve the ordinary sorted score multiset. Write
`
L0=# {i→j in B : s_i=s_j},
L1=# {i→j in B : s_i=s_j+1}.
`
Then the exact expectation is
`
E Z = k binom(b,2) binom(2b−4,b−2)/4^(b−2)
      + b²/4^(b−1) [ L0 binom(2b−2,b) + L1 ].
`

Proof: neutrality of arc u→v is equivalent to d_u=d_v+1. An internal arc has the same block offset b s_i at both ends, so the fair Pochhammer formula for b vertices applies directly. A cross arc from i to j has score difference b(s_i−s_j)+X−Y, X,Y independent Bin(b−1,1/2). Since |X−Y|≤b−1, difference1 is possible only when s_i−s_j=0 or1. In the former case X−Y=1 with probability binom(2b−2,b)/4^(b−1) by Vandermonde; in the latter X=0,Y=b−1, probability 4^(-(b−1)). Multiply by b² contact pairs for each base arc. This proves the identity without asymptotic independence.

## Consequences

1. If the base is transitive, L0=0,L1=k−1. The cross-block neutral contribution is only (k−1)b²/4^(b−1). For fixed b this gives E Z=Θ(n), n=kb, versus Θ(n^(3/2)) in the unrestricted fair model. For b→∞ the internal mean is asymptotic to n√b/(2√π) and π survives in this correlated architecture.
2. If B is regular (odd k), L0=binom(k,2), L1=0. For fixed b and k→∞, E Z/binom(n,2)→binom(2b−2,b)/4^(b−1), a positive fraction. In particular b=2 gives limit 1/4. If k,b→∞, the mean is asymptotic to n²/(2√(πb)), vastly larger than the fair unrestricted n^(3/2) scale when b=o(n).
3. The deterministic transitive orientation, uniformly relabeled, also has fair single-arc marginals but exactly n−1 neutral arcs. These examples show why π from a local Gaussian law is not a certificate of global independent comparisons, and marginal fairness does not determine neutral-flow density. The correlated blow-up has common named interblock orientation; one cannot replace it by independent fair arcs.

The statement is about annealed means, not variance, graph rigidity, or the full conditional distribution. It is consistent with the score-fiber entropy correction and gives a separate family of positive exact structural responses.

## Replay

84 base-and-size cases, 5,320 internal labeled boards; all exact expected counts agree after multiplying by the finite uniform denominator. 
```js
function choose(n,k){if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-k+i)/i;return Math.round(x)}
const combos=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a};
let cases=0,boards=0;for(let k of [2,3,4])for(let b of [2,3]){if(k===4&&b===3)continue;let E=combos(k),F=combos(b),K=E.length,B=k*F.length;for(let t=0;t<1<<K;t++){let base=Array(k).fill(0),arcs=E.map(([i,j],l)=>t>>l&1?[i,j]:[j,i]);for(let [i,j]of arcs)base[i]++;let equal=arcs.filter(([i,j])=>base[i]===base[j]).length,up=arcs.filter(([i,j])=>base[i]===base[j]+1).length;
 let expected=k*choose(b,2)*choose(2*b-4,b-2)/4**(b-2)+b*b*(equal*choose(2*b-2,b)+up)/4**(b-1),sum=0;
 for(let w=0;w<1<<B;w++){let d=Array.from({length:k*b},(_,i)=>b*base[Math.floor(i/b)]),a=[];for(let i=0;i<k;i++)for(let j=0;j<F.length;j++){let [u,v]=F[j].map(x=>x+i*b);if(w>>(i*F.length+j)&1){a.push([u,v]);d[u]++}else{a.push([v,u]);d[v]++}}for(let [i,j]of arcs)for(let u=0;u<b;u++)for(let v=0;v<b;v++)a.push([i*b+u,j*b+v]);sum+=a.filter(([u,v])=>d[u]===d[v]+1).length;boards++}
 if(sum!==expected*(1<<B))throw 'mismatch';cases++;}}console.log({cases,boards});
```
