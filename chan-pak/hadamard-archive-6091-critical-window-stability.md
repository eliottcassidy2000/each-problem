# Critical-window outlier height: heterogeneous cuts and necessary stability
Source [record 6091, sharp critical window](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_outlier_sharp_critical_window_20261210/README.md). Retain its notation r=k+1, b=1−1/r, n/(2r)−log k→u, and normalized height h/(k!r^n). Let A_i be the vertices beaten by outlier i, B_i their complement. Write P0=exp(−2exp(−u)), the sharp maximum limit.

**Heterogeneous monotone cut theorem.** Suppose every A_i is a prefix of length a_i, possibly different across outliers. Let λ=Σ_i(b^a_i+b^(n−a_i)), assume λ=O(1) and max_i max(b^a_i,b^(n−a_i))=o(1). Then the normalized height is exp(−λ)+o(1), uniformly over outlier-outlier orientations. In particular, when a_i=n/2+c_i r with bounded c_i, and k^(-1)Σ cosh(c_i)→C, the height tends to exp(−2C exp(−u)). Optimality in this bounded monotone class is equivalent to c_i→0 in empirical probability.

Proof. Fix outlier order. The 2k absence tests require that the successor slot hits A_i and predecessor slot hits B_i. For monotone cuts these are both necessary and sufficient for path validity except when a full slot is empty, whose probability is at most r b^n=o(1). Each test's failure probability is the corresponding power of b. Two tests in one slot have simultaneous failure probability at most the product of their marginals plus b^n: a prefix and suffix are disjoint (then union cardinality is their sum) or their union fills the backbone. The sum of all same-slot pair failures is therefore o(1), by the maximum marginal and λ bound.

For any fixed j tests in distinct slots, joint absence is the product of marginals times 1+O_j(n/r²), uniformly: per backbone vertex the exact joint factor is 1−t/r with t≤j, and its product counterpart is b^t. Here n/r²→0. Tuples repeating a test contribute o(1) to the power of the sum of marginals by the maximum bound. Tuples of distinct tests but repeated slots also contribute o(1): group by slot, use the two-test failure bound just obtained, and negative association for decreasing events on disjoint slot coordinates (as in the source). Thus the j-th factorial moment of the missing-test count is λ^j+o(1) for each fixed j. Bonferroni truncation and bounded λ yield the stated void probability, even if λ varies with k. All errors are independent of the outlier order. Expansion b^(n/2+c_i r)=k^(-1)exp(−u−c_i)(1+o(1)) is uniform on bounded c_i. The conclusion follows.

**Necessary stability for arbitrary near-maximizers.** If normalized height tends to P0, then for each ε>0 the fraction of outliers with ||A_i|−n/2|≥εr tends to zero. Moreover, define the far-tail disorder D_i(C) as the number of A_i vertices after n/2+Cr plus the number of B_i vertices before n/2−Cr (round the endpoints). For each ε>0,
lim_(C→∞) limsup_(k→∞) (1/k) #{i:D_i(C)≥εr}=0.
These are necessary constraints on arbitrary boards, not a monotonicity assumption.

Proof. The source's early/late bad-object argument shows any near-maximizer has o(k) bad outliers by its fixed 3n/8 endpoint tests; otherwise its validity probability is o(1). For the remaining slots, the sum of same-slot simultaneous failures is o(1), uniformly over order. Both slots of all but o(k) outliers are retained. Each retained outlier contributes
2b^(n/2) cosh((|A_i|−n/2) log b)
to the marginal sum. A fraction α with deviation at least εr therefore raises the asymptotic sum above 2 exp(−u) by at least 2 exp(−u) α(cosh ε−1), and the source's negative association upper bound strictly beats P0 for α>0. This proves size stability.

For the second assertion, replace A_i by A_i intersect the prefix of length floor(n/2+Cr), and B_i by B_i intersect the suffix of that length. These are still necessary hit tests except when the designated slot has no vertex in the relevant prefix/suffix at all: union bound for that event is at most 2r b^floor(n/2+Cr)→2 exp(−u−C). The shortened sets still contain the source's good 3n/8 endpoint sets for all fixed C≥0 and large k, so the same-slot joint-failure sum is o(1). Their total cardinality for outlier i is n−D_i(C)+O(1) (the prefix and suffix overlap but A_i,B_i are disjoint). Convexity then lower bounds its pair of marginal failures by 2b^(n/2) exp((D_i(C)/r)/2+o(1)). If α_C is a subsequential limit of the fraction with D_i(C)≥εr, the upper bound on the normalized height becomes
P0 · exp(−2 exp(−u) α_C (exp(ε/2)−1)) + 2 exp(−u−C).
Since the height tends to P0, letting C grow forces α_C→0 as asserted. This is a tightness statement on the transition band, not yet a proof that all contacts converge to the balanced cut inside any small band.

## Finite literal controls
For k=2..7, n=round(2r log k), choose a_i=round(n/2+(i mod3−1)r/2), clipped to [1,n−1]. Exact inclusion-exclusion over all 2^(2k) absence patterns uses product over backbone vertices of the number of available slots. The exact test-pass fractions are respectively 0.02469136,0.05626678,0.07997728,0.07989394,0.08592057,0.09013657. The Poisson expression is not exact at finite k. Here is the integer replay.
```js
for(let k=2;k<=7;k++){
 let r=k+1,n=Math.round(2*r*Math.log(k));
 let a=Array.from({length:k},(_,i)=>Math.max(1,Math.min(n-1,Math.round(n/2+(i%3-1)*r/2))));
 let tests=[];
 for(let i=0;i<k;i++){tests.push([i+1,0,a[i]]);tests.push([i,a[i],n])}
 let sum=0n;
 for(let mask=0;mask<1<<tests.length;mask++){
  let forbidden=Array(n).fill(0),parity=0;
  for(let j=0;j<tests.length;j++)if(mask>>j&1){
   parity^=1;let [slot,l,h]=tests[j];
   for(let x=l;x<h;x++)forbidden[x]|=1<<slot;
  }
  let prod=1n;
  for(let z of forbidden){
   let pc=0;while(z){z&=z-1;pc++}
   prod*=BigInt(r-pc);
  }
  sum+=parity?-prod:prod;
 }
 console.log(k,Number(sum)/Number(BigInt(r)**BigInt(n)));
}
```

This adds a stability and heterogeneous-height law to the source's extremal result. The two-half seam is asymptotically rigid in the size statistic, but the stronger literal contact stability within the critical r-scale window and the unrestricted integer-target selector remain unresolved.
