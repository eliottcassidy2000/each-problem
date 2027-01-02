# S107g: fourth-power Monte Carlo resolution threshold

Source: [actual S107g 88-line script, 15-line output and open-question update](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce). The source uses 50,000 uniform tournaments to assess a proposed all-shell formula at n=8. It reports 0.23722172 versus predicted 59/252. The true relative variance is 131/560. The numerical discrepancy between the two formulas is only 1/5040, not the discrepancy of either from the simulation.

## The statistical resolution scale

Let H_n count Hamilton paths in the independent uniform tournament, μ=n!/2^(n−1), Y=H_n/μ, X=Y−1, v_n=E X². Let M=M(n)→∞ independent samples and write Vhat=(mean Y²)/(mean Y)²−1 (the estimator in the actual source). Then

    sqrt(M) n (Vhat−v_n) ⇒ Normal(0,8).

This holds for every sequence M→∞ as n→∞, with no restriction on relative growth. In particular if M/n⁴→λ ∈ [0,∞), the standardized distance between the correct and the source's false grand formulas converges to sqrt(λ/18). If M/n⁴→∞ the estimator separates the two at asymptotically vanishing error via their midpoint; if M/n⁴→0, the two values differ by o(the estimator's fluctuation scale). This concerns this estimator and its resolution, not an information-theoretic bound for all possible algorithms.

Proof. The [corrected all-shell formula](https://github.com/eliottcassidy2000/each-problem/commit/ae6868410dc1242a6821f74f08ea0e8d4a3d076a) is E_j=S(n−2j,j)/(n)_{2j}, where S(m,j)=Σ_c 2^c binom(m,c)binom(j−1,c−1). Its fixed-p hypercontractive consequence, plus the independent-edge signed wedge fourth moment from [S107b](https://github.com/eliottcassidy2000/each-problem/commit/84d059ac5a29700ead8d72c550a3e5850a08720b), gives E X²=2/n+O(n^−3), E X⁴=12/n²+O(n^−5/2), and ||X||_p=O_p(n^−1/2) for any fixed p. Thus n² Var(X²)→8 and E|n(X²−v_n)|³=O(1), so the row-independent triangular-array CLT gives sqrt(M)n(mean X²−v_n)⇒N(0,8). We have mean X=O_P((nM)^−1/2), mean X²=O_P(1/n) and Vhat=(mean X²−(mean X)²)/(1+mean X)². The difference from mean X², multiplied by n sqrt(M), is O_P(M^−1/2+n^−1/2). This proves the limit.

For a fixed n and M→∞, ordinary delta method instead gives asymptotic variance of sqrt(M)(Vhat−v_n) exactly E[(X²−v_n−2v_n X)²]=E X⁴−v_n²−4v_n E X³+4v_n³. This is a distinct, finite-n calibration, not an application of the n→∞ limit at eight.

The false energy law is E'_j=2(n−2j)^j/(n)_{2j}. Its tail j≥4 is O(n^−4), since the last j denominator factors dominate (n−2j)^j and (n)_j≥(n/2)^j. The true tail is also O(n^−4) by the corrected uniform bound. Levels 2 and 4 coincide exactly, while at level 6 the leading numerator is (4/3)(n−6)^3 rather than 2(n−6)^3. Hence v'_n−v_n=(2/3)n^−3+O(n^−4), and the standardized separation is sqrt(M)/(3sqrt(2)n²)(1+O(n^−1)). At M/n⁴→λ the midpoint test under the true tournament law has limiting false-selection probability 1−Φ(sqrt(λ/72)). No hypothetical distribution satisfying the erroneous formula is assumed.

One exact BigInt replay of n! times the two sums, n=8, gives A=9432 and A'=9440 on denominator 40320. At n=7 the two agree. The scaled difference n³(v'_n−v_n) for n=10,20,40,80,160 is respectively .2733686067,.5670940964,.6360008561,.6551179410,.6617291293, tending toward 2/3. Reproduction (JavaScript):
```js
const f=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z};
const C=(n,k)=>k<0||k>n?0n:f(n)/f(k)/f(n-k);
for(const n of [7,8,10,20,40,80,160]){
 let A=0n,B=0n;
 for(let j=1;2*j<n;j++){
  let S=0n;for(let c=1;c<=j;c++)S+=2n**BigInt(c)*C(n-2*j,c)*C(j-1,c-1);
  A+=S*f(n-2*j);B+=2n*BigInt(n-2*j)**BigInt(j)*f(n-2*j);
 }
 console.log(n,A.toString(),B.toString(),f(n).toString());
}
```

This answers the resolution issue of OPEN-Q-027, not the remaining Chan–Pak problem OPEN-Q-028. For the archived clone-quotient lead, sample variance is an aggregate observer and cannot certify an individual edge or path count. Similarly the peer's five-phase runner obstruction has exact phase information that mere averaging erases.
