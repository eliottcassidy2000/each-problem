# S113 transfer 313: exact phase loss in the five-adic return consumer

Source pinned at [S113](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S113.md), especially [the low-phase repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/uniform_content/THEORY.md). This refines one epoch, not the all-word payment lemma, and not ordinary Collatz convergence or computational universality.

## Exact best possible single-epoch envelope

For the archived odd accelerated word, m=P/Q, z=(B+Q-P)/Q. At the start of a run of L subsequent ones let h=min(v5(z),E) be the fixed defect height. If m is nonsquare modulo 5 there are no returns. Otherwise the period at level e is T_e=2*5^(e-1); this follows from ord_5(3/2)=2 and v5((3/2)^2-1)=1. Let r<=h be the stored multiplier precision (r>=1), with first return d_r in [0,T_r-1]. Then d_e mod T_r=d_r for every e>=r. Let N=max(0,1+floor((L-d_r)/T_r)), the *literal* number of level-r returns, and k=h-r. Low levels <=r are exact using the source's first-offset formula.

Across all compatible high multiplier phases, the hidden reward is
C_k(N,D)=sum_{j=1}^k (floor(N/5^j)+[D mod 5^j<N mod 5^j]),
where D=(d_h-d_r)/T_r ranges over Z/5^k. This counts the candidate positions d_r+i T_r, 0<=i<N, whose index i is D modulo 5^j. The minimum and maximum are respectively sum floor(N/5^j) and sum ceil(N/5^j). Both are simultaneously realized by D=5^k-1 and D=0. Thus the exact minimax missing reward width is k-min(k,v5(N)) for N>0, and 0 for N=0. For N=1 it is k. This improves the previous fractional tail allowance (h-r)+(lambda_h-lambda_r)(L-d_r): the new envelope charges only the exact ceiling counts. No refinement retaining only these same marks can improve the pointwise worst case. At fixed h and r the lower/upper profiles are both realized as *finite positive source words* whenever an active epoch profile is realizable: prepend ones to the original word; z is initially 0, hence its subsequent trajectory is unchanged, while m is multiplied by a power of 3/2, ranging over the entire square subgroup. Restrict prefixed lengths to multiples of T_r to retain low phase. The original clock changes, so this is not sharpness at a prescribed clock. Each finite valuation word has a positive integer realizing it, by the ordinary unique residue modulo 2^(A+1) construction.

## Exact conditional histogram, not just an envelope

Let H(k,N;Y) be the sum of Y^C over D mod 5^k. H(0,N)=1. If N=5a+b, 0<=b<5, then
H(k,N)=(5-b)Y^a H(k-1,a)+b Y^(a+1)H(k-1,a+1).
Proof: partition D by its first digit. Exactly b classes have a+1 candidate hits; the others have a. On each, the high digits range freely and the remaining problem is an interval of that many consecutive candidate indices. This is an exact radix carry recursion, including N=0. It can be evaluated with O(k) distinct (height,length) states because the lengths at depth j are floor(N/5^j) or ceil(N/5^j). Support of each polynomial has width <=k.

For uniform compatible phase, let rho_j=(N mod 5^j)/5^j. E C=sum N/5^j = N(1-5^-k)/4. For i<j the two extra-hit indicators have covariance 5^(i-j) rho_i(1-rho_i): among the first N mod 5^j residues there are complete blocks of size 5^i plus one prefix of length N mod 5^i. Hence the exact variance is
sum_{i=1}^k rho_i(1-rho_i)(1+2 sum_{j=i+1}^k 5^(i-j)) <= 3k/8.
Uniformity here refers to abstract compatible phases, not to the positive-integer orbit distribution. A low-phase observer can miss a reward linear in k in the worst case despite O(sqrt(k)) conditional standard deviation.

## Archive and peer bridges

* [Collective phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/composite/COMPOSITE_PHASE.md): a missing coordinate can be corrected in an unused fiber, paralleling the arbitrary high-digit alias.
* [Five-adic lift profile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/layer_lifts_cyclic_intersections_20261030/COLLATZ.md): exact low-layer slack is a separate budget, not an independent high return.
* [Prime dilation response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_dilation_response_20261030/README.md): equal responses to a restricted operation language can split after a new read.
* [Peer's matching information criterion](https://github.com/eliottcassidy2000/each-problem/commit/9a4a9b6176cb3539ee7ba033188f2fd7c2b62973): a marginal can carry no information while named joint observations do; here the nested residue indicators have explicitly positive covariance except on exact divisibility walls.

## Exact local replay

Host JS exhaustive literal candidate-count minimum/maximum: k=0..5 and N=0..min(2*5^k+1,80), 311 parameter cases, 315239 phase realizations. Independent histogram recurrence and integer-scaled variance tested k=0..4, N=0..2*5^k+3 (1582 parameter cases).

```js
function H(k,N) {
 if(!k)return new Map([[0,1]]);
 let a=Math.floor(N/5),b=N%5,out=new Map();
 for(let [M,w] of [[a,5-b],[a+1,b]])if(w)
  for(let [s,c] of H(k-1,M))out.set(s+M,(out.get(s+M)||0)+w*c);
 return out;
}
for(let k=0;k<=4;k++)for(let N=0;N<=2*5**k+3;N++){
 let q=5**k, hist=new Map(),sum=0n,sq=0n;
 for(let d=0;d<q;d++){
  let s=0;
  for(let j=1;j<=k;j++){let p=5**j;s+=Math.floor(N/p)+Number(d%p<N%p)}
  hist.set(s,(hist.get(s)||0)+1);sum+=BigInt(s);sq+=BigInt(s)**2n;
 }
 let r=H(k,N);
 if(hist.size!==r.size||[...hist].some(([s,c])=>r.get(s)!==c))throw Error("hist");
 let Q=BigInt(q),v=0n;
 for(let i=1;i<=k;i++){
  let p=5**i,x=BigInt(N%p),y=BigInt(p-N%p);
  v+=x*y*(Q/BigInt(p))**2n;
  for(let j=i+1;j<=k;j++)v+=2n*x*y*(Q/BigInt(p))*(Q/BigInt(5**j));
 }
 if(Q*sq-sum*sum!==v)throw Error("variance");
}
```

Next: couple the high-phase carry between epochs, instead of taking independent maxima. The first-return debt is still unproved uniformly in E; this does not bound a Collatz runaway or establish Turing completeness.
