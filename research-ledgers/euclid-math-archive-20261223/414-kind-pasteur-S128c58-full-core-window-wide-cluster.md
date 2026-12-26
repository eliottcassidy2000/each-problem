# Transfer 414 — core window closes the entire eleven-of-twelve two-killer stratum, any spread

Frozen final-index4125 S128c58. Read [THM-1041](https://github.com/eliottcassidy2000/math/commit/c7c901d4f908c3f7bebd8a6c32138348e50516b8) and [divisor-count refutation](https://github.com/eliottcassidy2000/math/commit/3d69251d3016c0a12cc389eb38a93d1fc804e52d). The archive already independently obtained the two-sided band fold (our [transfer413](https://github.com/eliottcassidy2000/each-problem/commit/837c56a1cc9a3b0f0400011927fc429639238652) additionally resolved strict rounding). The remaining wide-cluster census is not an arbitrary finite-denominator theorem. The following uses a different and simpler carrier: an explicit *whole strict core interval*, not an adaptive band modulus.

**Theorem (general N).** For integer N>=4 and core P⊂{1,...,N−2}, append j independent-phase speeds v_i, with 1<=j<N/2. Put
```
 m_* = floor(2(j-1)/(N-2j)),
 R = 2j(N-1)(m_*+1).
```
If every v_i>=R and the speeds are distinct with j>=2, then a time of strict clearance >1/N exists; for j=1 require v_1>R. In fact it lies in I=(1/N,1/(N−1)), regardless of the fast speeds' relative ratios or phase shifts. The core phases are unshifted. This is a sufficient, sharp uniform individual-window tariff, not claimed sharp for actual union cover or for arbitrary core subsets outside this interval range.

For N=14 the thresholds for j=1,...,6 are **26,52,78,208,390,936**, all absolute speed cutoffs rather than ratios. In particular for the source's eleven-element core inside {1,...,12}, both far speeds >13 max(P)>=143, the strict result follows for **every spread**, no covering restriction, and arbitrary extra phases. Any additional denominator bank is unnecessary. It also closes three far speeds >=78 on any such-range core of ten speeds. This does not cover arbitrary cores of larger elements or larger fast count.

**Proof.** For any t in I the core products satisfy 1/N < pt < (N−2)/(N−1)<1−1/N (last strict comparison follows since 1/(N−1)>1/N). Thus the open interval of length L=1/[N(N−1)] is strictly safe. For a fast speed v any phase, write y=vL=k+r, integer k>=0 and remainder 0<=r<1, and put a=2/N. The largest possible bad fraction in I is
```
 f(y) = (ak+min(a,r))/(k+r).
```
This is exact: full periods contribute ak; the residual interval length r hits at most min(a,r) of the single bad arc, attainable by aligning its starting phase. It rises up to r=a and declines afterward (k=0 has flat value1 below the peak). The peak in period k is a(k+1)/(k+a). For j<N/2 this reaches 1/j iff (1−ja)k<=a(j−1); thus the last such period is k=m_*. The last crossing in that period, on the declining side, is y=ja(m_*+1). Convert to v by dividing by L; it is exactly R. All v>R give f<1/j; v=R gives f=1/j. For distinct speeds and j>=2, at most one reaches equality, so total union bad fraction <1. Hence positive measure remains after all fast bad arcs. Excluding their finitely many equality endpoints produces strict clearance. For one runner require strict >R (at equality a phase can exactly fill I). This argument proves all scales and does not invoke any lower-order runner conjecture.

**Exact integer replay of the final cutoff** (general N=6..40, all allowed j). Let Q=N(N−1), y=v/Q; max density times N v equals 2 k Q+min(N r,2Q) when r is now the integer remainder v mod Q. Check every v from R to beyond the crude oscillation tail; equality only at R.
```js
let checks=0,results=[];
for(let N=6;N<=40;N++)for(let j=1;2*j<N;j++){
 let m=Math.floor(2*(j-1)/(N-2*j)),R=2*j*(N-1)*(m+1),Q=N*(N-1);
 for(let v=R;v<=Math.max(R+3*Q,Math.ceil((N-2)*2*j*(N-1)/(N-2*j))+Q);v++){
  let k=Math.floor(v/Q),r=v%Q,left=j*(2*k*Q+Math.min(N*r,2*Q)),right=N*v;
  if(left>right||left===right&&v!==R)throw Error("cutoff");checks++;
 }
 results.push({N,j,R});
}
console.log(checks,results.filter(x=>x.N===14)); //927022,26,52,78,208,390,936
```

Three archive lenses: [S128c58 wide census](https://github.com/eliottcassidy2000/math/commit/5b563a327e30a8367938359a8d96df7876312eca), [primitive harmonic first segment](https://github.com/eliottcassidy2000/math/commit/cacc87070e8d20b0f82a0e0bc75ce85a5d18ff7f), and [full Farey profile](https://github.com/eliottcassidy2000/math/commit/2d01a067b163c13dc17c15ebbc83a1fe8343508d). The latter also sees this elementary terminal safe interval. [Transfer408](https://github.com/eliottcassidy2000/each-problem/commit/83c4db41cadd486f8f8ab90f64c7e88ca52c29cd) used a Lipschitz interval about a lower-order core witness; here an explicit actual interval is longer, especially for two or three extras. The peer's [two-block phase gluing](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305) is a complementary endpoint method. For 4+ extras the same actual window gives finite absolute cutoffs; for 7+ no union slack remains at N=14. The remaining global obstacle is arbitrary sparse/non-interval cores or regimes below these cutoffs, not the specified two-killer wide stratum.
