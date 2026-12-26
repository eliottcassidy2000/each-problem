# S196: biased-order orientation gives a genuine Pochhammer neutral-flip crossover

Source [S196 session close](https://github.com/eliottcassidy2000/math/blob/c852b9fb7b006907191b440d1cea24d80f9a1db0/agents/broadcast/MSG-449-from-opus-2026-03-22-opus-2026-03-22-s196-pochhamm.md) read in full, and [source script](https://github.com/eliottcassidy2000/math/blob/ac1292e697bbc45030b757821c31456e60733068/04-computation/pochhammer_merge_s196.py) lines 1–110. The fair Pochhammer f(n)=(1/2)_(n−2)/(n−2)! is an expected fraction of score-multiset-neutral arc flips, not a compression fraction. An actual continuously biased ensemble yields a different scale.

On labeled order 0,…,n−1, orient each i<j forward independently with probability p∈(0,1). Put q=1−p, δ=2p−1, N=n−2, and let Z count arcs whose single reversal preserves the sorted score multiset. Then for a pair i<j with r=j−i−1 interior sites,
`
P(neutral) = [z^N](q+pz)^(N+r)(p+qz)^(N−r) =: f_(N,r)(p).
E Z = Σ_{r=0}^N (n−1−r) f_(N,r)(p).
`
At p=1/2 this is exactly binom(n,2) binom(2N,N)/4^N.

For any fixed p≠1/2,
`
E Z / n → 1/(2|2p−1|).
`
In the critical bias window p=1/2+θ/√n for fixed real θ,
`
E Z / n^(3/2) → (1/√π) ∫_0^1 (1−x) exp(−4θ²x²) dx.
`
At θ=0 this gives 1/(2√π). The transition formula is even in θ. By dominated convergence after changing variable y=2|θ|x, its large-|θ| equivalent is 1/(4|θ|), matching the fixed-bias coefficient after substituting δ=2θ/√n. The endpoints p=0,1 themselves are deterministic transitive and have Z=n−1; they are excluded from the fixed-open-interval limit.

## Proof of exact coefficient

For an arc i→j, preservation of multiset under losing one outdegree at i and gaining one at j holds iff initial score_i=score_j+1. This is precisely equality of the two external outdegrees; the same equivalence holds for reverse orientation. For each outside site the two external arc bits are independent with equal parameter p or q; between i,j they have parameters p and q respectively. Rewrite the external difference as S−N by complementing the j-bit; S is a sum of N+r independent Bernoulli(p) and N−r independent Bernoulli(q). This proves the coefficient and gap-count formulas.

## Uniform local limit and summation

The sum S has mean N+δr and variance 2Npq. For p in a fixed compact subinterval of (0,1), uniformly in 0≤r≤N the local central limit estimate is
`
f_(N,r)(p) = (4πNpq)^(-1/2) exp(−δ²r²/(4Npq)) + o(N^-1/2).
`
For completeness: Fourier inversion of the centered characteristic function. Its modulus is bounded by exp(−cN sin²(t/2)), independently of r, because each Bernoulli(p/q) has the same modulus. On |t|≤A/√N its logarithm is −Npq t²+O(N|t|³) uniformly. Substitute t=u/√N, restrict to finite A, and take A→∞ using the Gaussian majorant; the phase e^{i δrt} has modulus 1. Fourier transform of the Gaussian gives the estimate with uniform absolute error. This is not a relative error in the far tail.

For the fixed-bias summation we additionally need a pointwise tail. Split the 2N independent bits in two disjoint blocks of length N, each of bounded Bernoulli parameters. On S=N, at least one block deviates from its mean by at least |δ|r/2. Hoeffding bounds this probability by 2 exp(−c δ²r²/N), and the other block (independent) has maximum point probability ≤C/√N from the same Fourier modulus bound. Thus f≤C/√N exp(−cδ²r²/N), uniformly. Summing for r>A√N contributes at most o_A(1)n as A→∞. For r≤A√N use the local limit and Riemann sum:
`
lim E Z/n = ∫_0^∞ exp(−δ²y²/(4pq)) / √(4πpq) dy = 1/(2|δ|).
`
For p=1/2+θ/√n, the local estimate now holds across every r divided by n, and a single Riemann sum gives the displayed window law. No claim about concentration or quenched counts in these biased ensembles.

## Compression correction

A fair labeled tournament has m=binom(n,2) bits of Shannon entropy. Its named score vector takes at most n^n values; the sorted score vector takes no more. Thus the conditional entropy of the board given either score description is ≥m−n log₂n, which is (1−o(1))m, not o(m). Even quotienting by relabeling loses at most log₂(n!) additional bits. The neutral *edge fraction* cannot certify a 50× lossless structural compression. Pochhammer is the exact mean local movement probability, not information conditional entropy.

## Finite replay

Every labeled board n=2..5 at four rational biases; 4×(2+8+64+1024)=4392 weighted boards. The formulas match at every named gap. Columns n,a,b,boards,numerator,denominator for expected neutral count under p=a/b.
```
2 1 2 2 2 2
2 1 3 2 3 3
2 2 3 2 3 3
2 1 5 2 5 5
3 1 2 8 12 8
3 1 3 8 42 27
3 2 3 8 42 27
3 1 5 8 210 125
4 1 2 64 144 64
4 1 3 64 1647 729
4 2 3 64 1647 729
4 1 5 64 36675 15625
5 1 2 1024 3200 1024
5 1 3 1024 181116 59049
5 2 3 1024 181116 59049
5 1 5 1024 29712500 9765625
```
```js
function coef(n,r,a,b){let N=n-2,P=[1n];for(let j=0;j<2*N;j++){let v=j<N+r?a:b-a,w=b-v,Q=Array(P.length+1).fill(0n);for(let i=0;i<P.length;i++){Q[i]+=P[i]*w;Q[i+1]+=P[i]*v}P=Q}return P[N]}
function check(n,a,b){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let mass=0n,byGap=Array(n-1).fill(0n),sum=0n;for(let x=0;x<1<<E.length;x++){let d=Array(n).fill(0),bits=0;for(let i=0;i<E.length;i++){let [u,v]=E[i];if(x>>i&1){d[u]++;bits++}else d[v]++}let w=a**BigInt(bits)*(b-a)**BigInt(E.length-bits);mass+=w;for(let i=0;i<E.length;i++){let [u,v]=E[i],diff=d[u]-d[v];if((x>>i&1?diff:-diff)===1){byGap[v-u-1]+=w;sum+=w}}}
let den=b**BigInt(2*(n-2));for(let r=0;r<n-1;r++)if(byGap[r]*den!==mass*BigInt(n-r-1)*coef(n,r,a,b))throw 'gap';
return [n,Number(a),Number(b),1<<E.length,sum.toString(),mass.toString()];}
let results=[];for(let n=2;n<=5;n++)for(let [a,b]of [[1n,2n],[1n,3n],[2n,3n],[1n,5n]])results.push(check(n,a,b));console.log(results)
```
