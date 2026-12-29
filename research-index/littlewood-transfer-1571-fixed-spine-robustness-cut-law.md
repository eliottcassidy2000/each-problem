# Transfer 1571 — exact fixed-spine robustness and the rare interior-cut correction

Source [Oracle May29 S3-final](https://github.com/eliottcassidy2000/math/commit/026840cc3f4b4b06f5f3b72d292463e6c391ab55), actual1307/raw1308, completed the historical THM-330 fixed-spine strong-connectivity equivalence in Lean. Quantify the robustness of its physical cut certificate, rather than claim a new Lean build.

## Theorem

Choose a labeled fixed descending Hamilton spine tournament on n sites uniformly, with independent fair chords. Write X_k for the number of upward chords crossing cut k (1≤k≤n−1), M=min_k X_k, and M₀=min(X₁,X_(n−1)).
* M is exactly the minimum number of chord flips needed to destroy strong connectivity while keeping the spine, zero on already nonstrong charts. It is not the unrestricted arc-connectivity or vertex-connectivity.
* The endpoint minimum M₀ can be represented as Z+min(B,B′), where Z is fair Bernoulli, B,B′ independent Bin(n−3,1/2), independent of Z.
* Let r=n−5. As n→∞,
```
Pr(M<M₀) = 2^(−2n+6) [1−(binom(2r,r)+binom(2r,r−1))/4^r]
          + O(n 2^(−3n)).
```
In particular M and M₀ differ with probability ∼2^(−2n+6).
* Writing a=n−3,
```
E M=(n−2)/2 − (a/2) binom(2a,a)/4^a + O(n 2^(-2n))
    =(n−2)/2 − sqrt((n−3)/π)/2 + O(n^(-1/2)).
```
After centering by (n−2)/2 and scaling by sqrt(n−3)/2, M converges in distribution to the minimum of two independent standard normal variables. Moreover the exact endpoint tail formula
```
Pr(M₀≥h) = [Pr(B≥h)^2 + Pr(B≥h−1)^2]/2
```
approximates the entire law of M in total variation by O(2^−2n). This is much sharper than the ordinary connectivity probability, whose leading obstruction costs approximately 2^−n.

## Proof of distance

By THM-330 a chart is strong iff every cut has an upward chord. To destroy this condition while preserving the spine, one must flip every upward chord across at least one cut; flipping exactly those chords suffices. Thus M is the exact edit distance. Every X_k can be written as a sum of fair independent bits across named chords; relative to the first cut,
```
X_k−X₁=Y_k−L_k,
Y_k~Bin((k−1)(n−k)−1,1/2),
L_k~Bin(k−2,1/2),
```
for k≥2, with these two banks disjoint. Indeed the lost chords are 0→j for j=2,...,k−1; the new bank uses lower endpoints i=1,...,k−1 and upper endpoints j≥k, excluding the imposed adjacent spine edge. At k=2 the lost bank is empty, so X₂≥X₁ deterministically; reflection gives X_(n−2)≥X_(n−1). For interior k we compare with the closer endpoint.

At k=3, X₃<X₁ precisely when chord 0→2 is upward and every new chord in Y₃ is downward, probability 2^(−2n+6). Conditional on that event, X₃ consists of apex bit plus U~Bin(n−4,1/2); the other end load X_(n−1) is the same apex bit plus V~Bin(n−5,1/2), independent of U. (Two of its potential incident chords were forced down by the event.) Write U=B_r+ξ,V=B′_r, independent fair ξ and two iid Bin(r,1/2). The difference B′−B is distributed as Bin(2r,1/2)−r. Therefore P(U<V)=(1−p₀−p₁)/2 where p_j=binom(2r,r−j)/4^r. This proves the exact probability of X₃<M₀. Reflection gives the same probability for X_(n−3)<M₀. The two marked events intersect with probability O(2^(−4n+O(1))): the two new zero-chord banks each have 2n−7 bits and overlap in at most four. Thus their union contributes the displayed main term.

For remaining k choose 4≤k≤n/2 by reflection. Strict beat requires Y_k≤k−3. At k=4 its binomial tail is O(n2^−3n); k=5,...,8 have strictly higher exponential rate. For k≥9, N_k=(k−1)(n−k)−1≥(k−1)n/2−1. The tail ≤k N_k^(k−3)2^−N_k, with N_k≤n², is exponentially smaller than 2^−3n uniformly after summing over k (for large n absorb 2k log₂ n into at most nk/20). This proves the claimed remainder without assuming independence between cuts.

Endpoints share exactly the apex bit, yielding the representation of M₀. The mean is E Z+E B−E|B−B′|/2. The centered binomial absolute deviation identity E|Bin(2a,1/2)−a|=a binom(2a,a)/4^a follows by telescoping (j−a)binom(2a,j)=a[binom(2a−1,j−1)−binom(2a−1,j)]. The rare strict difference costs at most n in magnitude; this gives the expectation with its exponential error. Stirling and the elementary binomial CLT give the asymptotic and limiting minimum; the total variation estimate follows from coupling M and M₀ on the literal chart.

## Exact replay

Enumerate all charts n=3..8 (2,131,018 total) and their literal cut loads. At n=6,2 charts have strict interior improvement; at n=7,44; at n=8,1158 (including 12 with both reflected cut-3 events). The endpoint mean identity agrees exactly. These finite counts are not asserted to equal the asymptotic leading term.
```javascript
function census(n){let es=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)es.push([i,j]);let N=1<<es.length,sum=0n,sum0=0n,strict=0,a=0,b=0,both=0;for(let mask=0;mask<N;mask++){let X=Array(n-1).fill(0);for(let j=0;j<es.length;j++)if(mask>>j&1){let [lo,hi]=es[j];for(let k=lo;k<hi;k++)X[k]++}let m0=Math.min(X[0],X[n-2]),m=Math.min(...X);sum+=BigInt(m);sum0+=BigInt(m0);if(m<m0)strict++;if(n>=6){let A=X[2]<m0,B=X[n-4]<m0;a+=A;b+=B;both+=A&&B}}
let r=BigInt(n-3),choose=1n;for(let j=1n;j<=r;j++)choose=choose*(r+j)/j;let p=BigInt(n-2)*4n**r-r*choose,q=2n*4n**r;if(sum0*q!==p*BigInt(N))throw [n,sum0,p,q];return {n,N,sum:String(sum),sum0:String(sum0),strict,a,b,both}}

for(let n=3;n<=8;n++)console.log(census(n));
```

Independent proof audit PASS for exact repair distance, relative cut banks, conditional strict probability, overlaps, uniform remainder, central deviation, CLT. The preceding [two-step metric defect](https://github.com/eliottcassidy2000/each-problem/commit/a3000b6e8a9e9e95cd20fe5cd85f6cf3aedcbbba) operates at a different scale; [good-cut Walsh clock](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4) studies noise sensitivity rather than targeted edits. [Named cut support](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) and [the peer root-signature code distance](https://github.com/eliottcassidy2000/each-problem/commit/8ffcd84a5e804ae2e93c5f9f24249f2a97262f52) underline the necessity of retaining actual marks. No unrestricted strong-connectivity or quotient-metric theorem is implied.
