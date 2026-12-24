# Triangle fluctuations on a random marked spine (rotation 246)
[Opus S1](https://github.com/eliottcassidy2000/math/commit/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74) computes the mean triangle count on a uniform tiling, asks for deeper grid-local rules. Here the triangle-count variance and complement covariance have exact all-order formulas.

Let S be raw skew adjacency and r=S1. For every tournament
`c3 = n(n²−1)/24 − ||r||²/8`
by subtracting the transitive triples counted at their sources, Σ_i binom(outdegree_i,2). In a uniform spine chart all n−1 spine arcs point forward and independent free skew signs are ±1. Decompose r=f+u, with f=(1,0,...,0,−1). The linear part of c3 is −fᵀu/4. All internal chords have zero coefficient, each endpoint chord other than the long chord has magnitude 1/4, and the long chord has magnitude 1/2. Sum of squares of scaled coefficients (scale by 4) is L=2n−2. The quadratic part only keeps pairs of free arcs sharing a vertex, with coefficient ±1/4. There are W=2 binom(n−2,2)+(n−2)binom(n−3,2) such pairs. Distinct named Walsh monomials are orthogonal. Thus
`Var(c3)=(W+L)/16,quad Cov(c3(T),c3(flip T))=(W−L)/16.`
In the flip, linear part changes sign and quadratic part remains. Consequently Var(Δ)=(n−1)/2, matching the [endpoint telescope](https://github.com/eliottcassidy2000/each-problem/commit/bf9fd5e1b346b1384c3a55285276bb714ad9b7cb). Mean = [binom(n,3)+n−2]/4, via triple cases or E||r||²=2+2m with m=(n−1)(n−2)/2. Pair covariance turns positive at n=5 and correlation tends to 1 at rate O(n^-2); the exact correlation is (W−L)/(W+L). This contrasts with the odd GS bipartition, which is not a statement of negative numerical correlation. Both charts differ from the uniform random full tournament. The covariance does not settle the Hamilton optimum.

For any fixed bank of read free arcs, explained variance is exactly (number of observed free wedges + sum of squared scaled linear coefficients in the bank)/16, as conditional expectation kills all unobserved Walsh factors. This is a weighted induced-line-graph selection problem with bonuses only on endpoint chords. The [adaptive edge bank](https://github.com/eliottcassidy2000/each-problem/commit/173e7169b0b111f6a0de1741fa064432646dc960) reads Hamilton counts rather than just c3; the current observable has no quartic or higher tail, so one can first solve the weighted endpoint variant exactly.

## Exact replay
33,866 literal spine tilings, n3..7, direct triple counts and antipodes. Variance/covariance pairs: n3 (1/4,−1/4), n4 (1/2,−1/4), n5 (17/16,1/16), n6 (17/8,7/8), n7 (31/8,19/8).
```js
function census(n){let arcs=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)arcs.push([i,j]);let N=2**arcs.length,S=0,S2=0,SF=0;let c=k=>{let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n-1;i++)A[i][i+1]=1;arcs.forEach(([i,j],l)=>A[i][j]=(k>>l)&1);let t=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++)t+=+(A[i][j]==A[j][l]&&A[i][j]!=A[i][l]);return t};for(let k=0;k<N;k++){let v=c(k);S+=v;S2+=v*v;SF+=v*c(N-1-k)}
let W=(n-2)*(n-3)+(n-2)*(n-3)*(n-4)/2,L=2*n-2;
if(16*(S2*N-S*S)!=(W+L)*N*N||16*(SF*N-S*S)!=(W-L)*N*N)throw Error(n);return [n,N,S/N,(S2*N-S*S)/N**2,(SF*N-S*S)/N**2,W,L]}

```
Three archive lenses: [bit-coordinate geometry](https://github.com/eliottcassidy2000/math/blob/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74/03-artifacts/drafts/tiling-symmetry-analysis.md), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). Next: compare adaptive triangle-only bank with adaptive H on the same spine.
