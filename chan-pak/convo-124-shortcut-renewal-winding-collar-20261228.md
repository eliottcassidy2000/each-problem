# Three-route renewal: exact coherence collar and square-root transition

Conversation chunk 124 (47179–47431), read in full. We take only the mathematical four-vertex shortcut carrier: two distinguishable return letters of length 3 and a third of length 4. No claims about the proposed nonmathematical interpretations. The unrestricted renewal series is 1/(1−2z³−z⁴). Mark the two short routes by increments +1 and −1, the long by 0. Winding is their difference at each completed return. Compare requiring zero winding only at the end with requiring a bounded winding collar throughout.

## 1. Exact finite counts

Write b_N for balanced words of elapsed length N; b_(N,h) for balanced words whose every partial winding stays in [−h,h]. For r occurrences of each short letter and d long letters, N=6r+4d. The unrestricted number of those words is (2r+d)!/(r!r!d!).

Let L=2h+2. By the ordinary two-boundary reflection argument (or direct solution of the discrete Dirichlet recurrence), the number of ±1 paths of length 2r returning to 0 in that collar is

A_h(r)=Σ_(j∈Z) [binom(2r,r+jL)−binom(2r,r+h+1+jL)].

The finite sum uses out-of-range binomials zero. To verify it without reflection terminology, shift start and endpoint by h+1, sum free kernels at images x+2jL and −x+2jL with opposite signs. They satisfy the one-step recurrence, vanish at 0,L by cancelling paired terms, and have the prescribed unit initial value inside. Uniqueness follows by iteration.

Interleave the d neutral letters anywhere, so b_(N,h)=Σ_(6r+4d=N) binom(2r+d,d) A_h(r). Removing the cap replaces A_h by binom(2r,r). The first strictly missing word is at N=6(h+1), and the deficit is exactly two there: the only ways to reach ±(h+1) and return in the shortest time are all upward then downward, or vice versa. Long-route insertions cannot shorten that first failure. This is a literal first-crossing threshold, not a bound on a later repeated meeting.

Let D_0=1,D_1=1−z⁴,D_s=(1−z⁴)D_(s−1)−z⁶D_(s−2). The transfer resolvent gives Σ b_(N,h) z^N=D_h²/D_(2h+1) because deleting the central vertex splits the path matrix into equal side blocks. In the unlimited balanced case constant-term extraction of (1−z⁴−(w+w^-1)z³)^-1 gives

Σ b_N z^N = ((1−z⁴)²−4z⁶)^(-1/2).

All lengths are even; h=0 consists only of long letters, with lengths multiples of four.

## 2. Sharp fixed-collar information rate

Let rho=1/lambda be the positive root of 1−2rho³−rho⁴=0. For h≥1 the path adjacency on 2h+1 winding states has eigenvalues 2cos(j*pi/(2h+2)), j=1,...,2h+1. The largest magnitude is a_h=2cos(pi/(2h+2)). Therefore lambda_h is the unique positive root

lambda_h⁴=a_h lambda_h+1.

For the central-return coefficient, the j=1 and j=2h+1 modes have equal squared central eigenvector weight 1/(h+1); their poles of minimum modulus are ±rho_h, rho_h=1/lambda_h. Each has denominator derivative factor 4rho_h⁴+3a_h rho_h³=3+rho_h⁴. Other modes have strictly larger radius, and the two extreme denominators each have only their specified pole on that circle by equality in the triangle inequality. Hence for even N

b_(N,h) ~ 2 lambda_h^N / [(h+1)(3+rho_h⁴)].

This gives exact maximum entropy rate log₂(lambda_h) per elapsed transition, also constructively: take positive Perron vector v on winding states and choose a legal step of duration ell from i to j with probability lambda_h^(-ell) v_j/v_i. The row sums are one by the eigenvector equation. The stationary law is proportional to v_i² by detailed balance on short-step edges. For any stationary legal strategy, relative entropy at each state bounds its entropy by the cross-entropy of this kernel; the log v_i−log v_j terms cancel on averaging stationarity, leaving expected duration times log₂(lambda_h). Equality is achieved by the stated kernel. h=0 has rate zero.

The unbounded rate is about 0.4806135963; h=1,2,3 gives 0.3758482,0.4351605,0.4552569. The exact leading entropy loss is

log₂(lambda)−log₂(lambda_h) = pi²/[4(h+1)²(4lambda³−2) ln2] + O((h+1)^(-4)),

via implicit differentiation at a=2. The constant multiplying (h+1)^(-2) is about 0.40146965.

## 3. Final balance vs pathwise balance; critical collar scale

The unlimited balanced generating function factors into square roots of (1−z⁴−2z³) and (1−z⁴+2z³). Its only least-modulus singularities are ±rho. Expanding at rho gives [4rho³(3+rho⁴)]^(-1/2)(1−z/rho)^(-1/2). The binomial coefficient asymptotic and identical contribution at −rho give, for even N,

b_N ~ lambda^N / sqrt(pi N rho³(3+rho⁴)).

Thus final balance costs only a polynomial factor compared to unrestricted growth; a fixed pathwise collar costs exponential rate.

Moreover let h/√N→s>0 on even N, and sample uniformly from the balanced words of length N. Set q0=rho³/(3+rho⁴). The probability that every winding lies in the collar tends to

Σ_(j∈Z) (−1)^j exp(−j² s²/q0).

Proof: under that uniform law r/N→q0 in probability. The multinomial exponential weight is maximized at route fractions rho³,rho³,rho⁴ (these sum to one); relative entropy gives exponential loss outside any neighborhood, while the nearest feasible r differs from q0 N by at most a bounded rounding and Stirling gives the matching exponential lower bound. The length constraint gives total route count N/(3+rho⁴) at the maximizer. Conditional on r, neutral insertions do not affect the ±1 path. Divide the reflection formula by binom(2r,r); for k=O(√r) the ratio binom(2r,r+k)/binom(2r,r)→exp(−k²/r) in the corresponding scaled regime. The product formula bounds it by exp(−k²/(2r)) for |k|≤r, and zero otherwise, allowing dominated summation over the image terms when h/√N stays positive. With k=j(h+1) the alternating series follows. This is an actual interpolation between fixed-scale and unbounded carriers. In particular the square-root collar is a natural transition, not a numerical coincidence.

## Archive links and limits

[Rule30 return-prefix renewal](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/hadamard_rule30_return_prefix_renewal_20261211.md) retains exact first-return blocks; [residue birthday renewal and cut fluctuation](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-residue-return-birthday-renewal-and-cut-fluctuation.md) distinguishes elapsed time from marked returns; [Gilbreath all-wheel entropy first-return](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gilbreath_all_wheel_entropy_exact_first_return_1217975_20261214.md) tests the actual intermediate path. Peer [affine slope Green-function tail](https://app.slack.com/archives/C0CR5PHT4LR/p1798456171865429) likewise needs physical holding times separate from the embedded walk; here neutral returns have a fixed length and the exact resolvent closes. The next test is whether a nonconstant physical holding tariff still admits a square-root collar with an explicit coefficient. No Chan–Pak, Collatz, Rule30 prize or Gilbreath proof follows.

## Exact replay

Finite count comparison by independent dynamic program and image sum for h=0..9 and elapsed lengths up to 120: {"checks":1210,"first":[[0,6,"2"],[1,12,"2"],[2,18,"2"],[3,24,"2"],[4,30,"2"],[5,36,"2"],[6,42,"2"],[7,48,"2"],[8,54,"2"],[9,60,"2"]]}.

```js
const N=120,C=(n,k)=>{if(!Number.isInteger(k)||k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;};
const free=Array.from({length:N+1},()=>new Map());free[0].set(0,1n);for(let n=0;n<=N;n++)for(let [j,c] of free[n])for(let [l,s] of [[4,0],[3,-1],[3,1]])if(n+l<=N)free[n+l].set(j+s,(free[n+l].get(j+s)||0n)+c);
let checks=0,first=[];for(let h=0;h<=9;h++){let D=Array.from({length:N+1},()=>Array(2*h+1).fill(0n));D[0][h]=1n;for(let n=0;n<=N;n++)for(let j=0;j<=2*h;j++)for(let [l,s] of [[4,0],[3,-1],[3,1]])if(n+l<=N&&j+s>=0&&j+s<=2*h)D[n+l][j+s]+=D[n][j];for(let n=0;n<=N;n++){let total=0n;for(let r=0;6*r<=n;r++){let d=(n-6*r)/4;if(!Number.isInteger(d))continue;let paths=0n;for(let j=-r-1;j<=r+1;j++)paths+=C(2*r,r+j*(2*h+2))-C(2*r,r+h+1+j*(2*h+2));total+=C(2*r+d,d)*paths;}if(total!==D[n][h])throw Error("count");checks++;let diff=(free[n].get(0)||0n)-total;if(n<6*(h+1)&&diff!==0n)throw Error("early");if(n===6*(h+1)){if(diff!==2n)throw Error("first");first.push([h,n,String(diff)]);}}}return{checks,first};
```
