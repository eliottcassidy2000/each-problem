# Exact Rule-90 eligibility count and cubic cancellation

Source [three-point resonance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_vertical_pair_independence_three_point_resonance_20261210/README.md). Work in its limiting affine sign-coset distribution on an unwrapped consecutive run of k targets. Boundary outer signs are free, and for the purposes of counting eligibility we can realize them by two independent ghost inner signs. This applies to k>=2; k=1 is the separate one-target law.

Let x_0,...,x_(k+1) be independent fair bits, 1 meaning positive first-cubic sign. In the negative arithmetic twist the indicator for both signs positive at target i is E_i=x_i (x_(i-1) XOR x_(i+1)). In the positive twist replace XOR by its complement. Thus the negative eligibility count is a literal overlap of a Rule-90 stencil with its center bit, not just the parity stencil.

**Theorem.** For negative twist let P_k(u)=E[u^K], K=sum E_i. Then
```
P_0=1, P_1=(3+u)/4, P_2=(3+u)^2/16,
P_(k+3)=P_(k+2)+(u^2-1)P_k/8.
```
In both twists the E_i are pairwise independent Bernoulli(1/4). Their third joint centered moment vanishes for all distinct triples except consecutive triples, where it is +/-1/64 with sign equal to the twist. Consequently E K=k/4, Var K=3k/16, and for k>=2 the third cumulant is exactly 3/16 (negative twist), or 3(k-1)/16 (positive twist). The negative-twist standardized skewness is O(k^(-3/2)), despite a local nonzero third mixed moment at every successive triple.

If an eligible site is independently accepted with probability q, the retained count has generating polynomial P_k(1-q+qu). In the negative twist its third cumulant is
    k q(1-q)(q+4)/16 + 3 q^3/16.
In particular either extreme B=6 or -3 has acceptance probability 5/9 (one identity pair or one 3-cycle pair). Actual extreme counts do not inherit the constant third cumulant. These statements refer to the limiting coset law; the archived bounded-k Chebotarev estimate transfers them for fixed k, not uniformly for arbitrary growing runs.

## Proof
Observe the two-bit states 00,01,10,11. For negative twist, transitions append a bit with fair probability, carrying a weight u if the old second bit is 1 and the appended bit differs from the first. Rows 00 and 10 coincide. Lump them into state A, use B=01,C=11. The unnormalized weighted transfer is
```
M = [[1,1,0],[1,0,u],[u,0,1]]
```
and P_k=(1/2,1/4,1/4)(M/2)^k(1,1,1)^T. The characteristic polynomial of M is lambda^3-2lambda^2+1-u^2. Cayley-Hamilton proves the recurrence. Substitute u=1-q+qu to thin independently.

For pair separation at least 3 the windows are disjoint. At separation 1 or 2, the two selected centers and two independent affine constraints fix four independent bits, giving probability 1/16. With three selected centers, write each successive gap as d,e. If either is >=3 one cluster is independent of the other, giving 1/64. For remaining patterns (1,2),(2,1),(2,2), the three center-pin equations and three neighbor equations have rank six and are consistent in either twist. For (1,1), the middle constraint is forced by the two selected neighbors: it fails in negative twist, and the remaining equations have rank five in positive twist. This yields joint probability 0 or 1/32, hence centered third moment -/+1/64, since all pairs are independent. The Bernoulli third cumulant is 3/32; ordered distinct triples contribute 6(k-2) times the signed centered moment. All repeated-index cross terms vanish by pairwise independence. In the thinned model the single-site cumulant is (q/4)(1-q/4)(1-q/2), and each distinct third covariance is multiplied by q^3; summing proves the formula.

A central limit theorem follows from the bounded two-dependent sequence (or splitting into long blocks of length o(sqrt(k)) with two-space gaps, taking the block length to infinity): the discarded gaps have variance O(k/block length) by pairwise independence, while independent centered block sums satisfy Lindeberg. Hence normal fluctuations coexist with exact non-Gaussian three-site dependence.

## Exact replay
The following checks 2,097,144 ghost-extended sign words through k=18 and the exact polynomial recurrence via integer counts H_k=2^(k+2)P_k.
```js
let cases=0, H=[[4]];
for(let k=1;k<=18;k++){
  let hist=Array(k+1).fill(0);
  for(let m=0;m<1<<(k+2);m++){
    let s=0;
    for(let i=1;i<=k;i++)if((m>>i&1)&&((m>>(i-1)^m>>(i+1))&1))s++;
    hist[s]++;cases++;
  }
  const [s1,s2,s3]=[1,2,3].map(j=>hist.reduce((a,x,i)=>a+x*i**j,0));
  let N=2**(k+2);
  if(s1*4!=N*k||s2*16!=N*(k*k+3*k)||k>=2&&s3*64!=N*(k**3+9*k*k+12))throw Error('moment');
  if(k>=3)for(let j=0;j<=k;j++)
    if(hist[j]!=2*(H[k-1][j]||0)+(H[k-3][j-2]||0)-(H[k-3][j]||0))throw Error('recurrence');
  H.push(hist);
}
console.log(cases);
```

Three archive lenses: [three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa), [conditional independence by reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), and [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [peer's conditional cubic law](https://github.com/eliottcassidy2000/each-problem/commit/7781439bb92d706fafda21cf3924b3d1a1114649) also separates pair silence from cubic response; here the negative consecutive triple contribution cancels exactly the extensive Bernoulli skew. No Pollock integer coverage follows.
