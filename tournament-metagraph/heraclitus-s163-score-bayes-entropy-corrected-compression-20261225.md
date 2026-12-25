# S163: score sorting is Bayes-optimal, but the random residual tends to one half

25 Dec 2026. Actual historical source: [S163](https://github.com/eliottcassidy2000/math/commit/cf5025f4cafbd7fac0a5ca6255f994eca2508bac), arc_flip_compressor_v2.py L1–524, output L1–35, and broadcast MSG-409. The S163 score-shadow predictor, sparse XOR and temporal compressor motivate an exact distinction between prediction and lossless entropy. It is not a Hamiltonian-count result.

## Exact Bayesian score predictor

Let T be a uniform labeled tournament on n vertices, m=binom(n,2), and S its named score vector. Given S=s, score ordering (ties broken by any fixed rule) minimizes conditional expected Hamming arc error among *all* score-based predictors, even ones not required to be transitive.

Proof: for a named pair i,j, freeze all arcs avoiding i,j. Each other vertex has its remaining two incident arc wins prescribed by its score. Some force both arcs, while t vertices have exactly one win against {i,j}. For these t mixed vertices the choice of which one i beats is unconstrained except by s_i,s_j. With i→j the number a of mixed vertices beaten by i satisfies 2a=t+s_i−s_j−1. With j→i it must be a+1. The two conditional extension counts are binom(t,a) and binom(t,a+1), taking out-of-range indices as zero. Their ratio for valid consecutive indices is (a+1)/(t−a), ≥1 exactly when s_i≥s_j. At boundary cases the same inequality follows from unimodality/symmetry; equality when the scores tie. Summing over frozen subgraphs proves the conditional comparison. Linearity of loss then proves simultaneous Bayes optimality for all arcs.

The exact *unconditional* minimum residual fraction is
    r_n = 1/2 − [binom(2n−4,n−2)+binom(2n−4,n−3)] / 2^(2n−3),
where binom(0,−1)=0. Condition on the arc winner. The two scores differ by 1+X−Y, for independent X,Y~Bin(n−2,1/2). A fixed tie order averages to fair tie handling over the two possible winners. The correct probability is P(X−Y≥0)+P(X−Y=−1)/2. Vandermonde gives the displayed formula. Thus
    r_n = 1/2 − (1+o(1))/sqrt(π n).
The apparent 25% residual is not an asymptotic law. At n=6, optimal correctness is 191/256=0.74609375; at n=8 it is about 0.70947. Eventually random accuracy approaches 1/2, not 3/4 or 97%.

## Actual information carried by the score shadow

H(T)=m bits and S is a deterministic function of T, so H(T|S)=m−H(S). In fact
    H(S)=(n/2) log₂ n + O(n).
Upper bound: all individual scores are Bin(n−1,1/2), with entropy at most (1/2)log₂(n)+O(1) by the usual variance bound (add an independent uniform width-one noise and maximize differential entropy by a Gaussian).
Lower bound: order vertices 1,…,n and expose all arcs incident to the previously processed vertices. These reveal their scores and the contributions to the next score from previous vertices. The remaining n−i independent fair arcs give
    H(S_i | S_1,…,S_{i−1}) ≥ H(Bin(n−i,1/2)).
The largest binomial atom is O(1/sqrt(n−i+1)), giving entropy ≥(1/2)log₂(n−i+1)−O(1). Sum and use Stirling. Hence even the full named score vector retains a vanishing fraction of the uniform tournament's quadratically many bits. Choosing a transitive score predictor does not change this conditional entropy. A genuine score-fiber index has exactly the relevant conditional code length; naive sparse positions are not that index.

## Archive audit and a clean delta code

S163's generator L~299 caps randomness at min(m,30), so for n=15 only 30 of 105 arc bits are random; the reported 38% compression of IID n=15 does not concern uniform tournaments. The output also terminates at n=30 with an OverflowError: a position ≥256 cannot fit in one byte. The predictive-plus-diff logic is valid for in-range fields, but not an arbitrary-order format. Fixed 32-bit score packing and 1-byte chunk lengths add separate limits. The binary-matrix demo computes residual weight, not a lossless residual bit length.

Exact replacement for the known-distance update: if the XOR has weight h, its position subset is one of binom(m,h) equiprobable possibilities under uniform h-flip evolution. Enumerative rank needs ceil(log₂ binom(m,h)) bits, with h transmitted separately if unknown. This fixed-length conditional length is optimal by pigeonhole; a uniform trajectory with first frame uniform and independent h-flip subset at each step has entropy m+(L−1)log₂ binom(m,h) for L frames. This is a genuine advantage for small h without any score assumptions. For independent uniform frames the entropy is exactly Lm; no lossless injective code saves bits on average (prefix-free or fixed-length).

## Exhaustive replay

The following checks the exact conditional sign on all named score vectors and arcs through order six (47,141 score-vector/arc checks; 33,866 labeled boards), as well as the exact uniform optimum.

```js
let vals=[];
for(let n=2;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let m=E.length,G=new Map(),c=0;
 for(let x=0;x<(1<<m);x++){
  let s=Array(n).fill(0);
  for(let [k,[i,j]] of E.entries())s[(x>>k)&1?i:j]++;
  let key=s.join(","),r=G.get(key);
  if(!r){r={s,total:0,win:Array(m).fill(0)};G.set(key,r)}
  r.total++;
  for(let [k,[i,j]] of E.entries()){
   let v=(x>>k)&1;if(v)r.win[k]++;
   if(v===(s[i]>=s[j]?1:0))c++;
  }
 }
 let hits=0;for(let r of G.values())for(let [k,[i,j]] of E.entries()){
  let d=r.win[k]*2-r.total;
  if((r.s[i]-r.s[j])*d<0||r.s[i]===r.s[j]&&d!==0)throw Error("Bayes");
  hits++;
 }
 let comb=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
 let p=(1+(comb(2*n-4,n-2)+(n>2?comb(2*n-4,n-3):0))/2**(2*n-4))/2;
 if(c!==p*m*2**m)throw Error("risk");
 vals.push([n,G.size,hits,p,2**m]);
}
if(vals.map(x=>x[2]).join()!=="2,21,228,2910,43980")throw Error("census");
```

Three other archive lenses: [S314 residual conditional entropy](https://github.com/eliottcassidy2000/math/commit/c49f25f11b2fe4bb9f9cc32096eb0b1ed35877ad), [class-number arithmetic entropy](https://github.com/eliottcassidy2000/math/commit/18d96e72375bb1b249810c621070e6789ee4c95a), and the [compact popcount-level storage](https://github.com/eliottcassidy2000/math/commit/b06cab687f83e7f791c04818c10c203bf22020b8). The first two motivate separating an actual residual class entropy from a marginal statistic; the last motivates enumerative weight-conditioned delta coding. The recent [named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) similarly distinguishes the physical names from a compressed spectrum. A next question is how a named triangle deck in addition to scores changes the Bayes risk, without conflating this with Hamilton count determination.
