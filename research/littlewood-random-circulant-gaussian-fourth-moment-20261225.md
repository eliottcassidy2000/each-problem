# Littlewood transfer 473 — random circulants have Gaussian modes and an exact fourth-moment variance

Source: [Opus March 12 S66](https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa), rmt_free_probability.py. The sine-transform hypercube observation is exact, but the Paley skew spectrum consists of two imaginary values, not a CUE circle or a semicircle. The cycle trace does not determine the simple cycle overlap data; [the nine-site cospectral flip](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) already refutes an unrestricted H-as-spectrum functional. At fixed prime the complete circulant spectrum is rigid up to multiplier, but convex interpolation leaves the physical cube. We replace that analogy with an actual random-ensemble law and a sharp finite moment.

## Gaussian spectral law: uniform random signed circulant

Let p=2m+1 be an odd prime and choose independent uniform signs σ_1,...,σ_m. The tournament uses +j when σ_j=+1, otherwise -j. For t=1,...,m put
```
Q_tj = (2/sqrt(p)) sin(2pi t j/p),   Y_t = sum_j Q_tj σ_j.
```
The real matrix Q is orthogonal by the discrete sine orthogonality relation; its entries have magnitude <=2/sqrt(p). Nonconstant adjacency eigenvalues are -1/2 ± i sqrt(p)Y_t/2, hence the off-constant skew eigenvalues are ±i sqrt(p)Y_t. The normalized empirical **signed imaginary** spectrum is (1/(2m)) sum_t (delta_{Y_t}+delta_{-Y_t}). It converges weakly in probability to standard normal, and every fixed spectral moment converges in mean square. This is different from the iid-arc tournament spectrum.

Proof: for distinct t,s and any fixed complex u,v in a bounded disk,
```
E exp(uY_t+vY_s)
 = product_j cosh(uQ_tj+vQ_sj)
 = exp((u²+v²)/2 + O_{u,v}(1/p)).
```
Indeed orthogonality gives the quadratic sum exactly, and the fourth-and-higher log-cosh error is bounded by the maximum squared entry of the linear combination times the sum of squared absolute entries, O(1/p). The error is uniform in the selected rows; the one-row version is the same. Cauchy's coefficient formula on a fixed surrounding polydisk shows that every fixed joint moment approaches the corresponding independent Gaussian moment with O(1/p) error. Consequently each empirical fixed even moment has the correct expectation plus O(1/p) and variance O(1/p) (diagonal terms bounded, off-diagonal covariance O(1/p)); odd signed moments vanish identically. Weak convergence in probability follows by the method of moments and Gaussian moment determinacy: from any subsequence extract a further subsequence with simultaneous almost sure convergence of the countably many moments, then tightness via the second moment and uniform integrability of each fixed moment via the next even moment identify the unique Gaussian weak limit. Also the cosh bound E exp(uY_t)<=exp(u²/2) gives
```
P(max_t |Y_t| >= sqrt(2 log(2m/delta))) <= delta.
```
This is a random bound, not deterministic. Paley p=3 mod 4 is the completely flat squared-mode law |Y_t|=1, while a carousel has largest |Y_t|~2 sqrt(p)/pi. The S66 heuristic that Paley itself is a random semicircular law is therefore incorrect.

## Exact fourth-moment variance for every prime p>=7

Define M=(1/m)sum_t Y_t^4. Then
```
E M = 3-6/p,
Var M = [128+48(p-5)(p-7)]/[(p-1)p²].
```
The mean uses E Y_t^4=3-2 sum_j Q_tj^4 and sum_j Q_tj^4=3/p, by trigonometric orthogonality. For the variance we calculate the *literal Walsh support*.

**Degree two.** Expanding Y_t^4 on signs, the coefficient on σ_aσ_b is 12Q_ta Q_tb−8Q_ta Q_tb(Q_ta²+Q_tb²). Summing over t, the first part vanishes. The identity sin³ θ=(3sin θ−sin3θ)/4 gives
```
sum_t Q_ta³ Q_tb = -(1/p) ε(3a,b),
```
where ε is +1 for 3a=b, -1 for 3a=-b modulo p, zero otherwise. Thus the coefficient in M is (8/(mp))(ε(3a,b)+ε(3b,a)). At p>=7 no chord is fixed by multiplication by 3 up to sign and no 2-cycle occurs, because 3²≠±1 modulo p. There are exactly m unordered nonzero pairs, each coefficient magnitude 8/(mp).

**Degree four.** A 4-set of distinct chord indices has coefficient (24/m)sum_t Q_taQ_tbQ_tcQ_td. Expand each sine using exponentials; it is nonzero precisely if some signed sum ±a±b±c±d is 0 modulo p. There is at most one relation up to simultaneous sign reversal: two distinct relations would split the four chord classes into two proper nonempty zero-sum groups, impossible since singleton and distinct-chord pair sums cannot be zero. At a nonzero relation the coefficient magnitude is exactly 24/(mp), since the two opposite sign patterns have the same product of signs.

Count these sets via ordered signed nonzero residues (A,B,C,D), all distinct up to sign, summing to zero. Given A !=0 and B/A=r !=0,±1, C/A=s may avoid 0,±1,±r. The remaining forbidden values from D are
```
s=-1-r, -2-r, -1-2r, -(1+r)/2.
```
The two other equalities D=-A,-B are already excluded by s=-r,-1, and D=-C would force r=-1. Among the allowable r, each of the four forbidden values is already excluded exactly twice:
respectively r in {-2,-1/2}, {-2,-3}, {-1/2,-1/3}, {-3,-1/3}. No two surviving forbidden values coincide; the only possible coincidences not already excluded by r=±1 force r=-3 or -1/3 and then the coincident s is already forbidden. Hence the ordered signed count is (p−1)[(p−3)(p−5)−4(p−5)]=(p−1)(p−5)(p−7). Each supported 4-set has 24 permutations and two global sign choices:
```
N4=(p-1)(p-5)(p-7)/48.
```
Walsh orthogonality now gives Var M=m(8/(mp))²+N4(24/(mp))², exactly the displayed variance. The first quadratic sector is O(p^-3); the quartic sector supplies all of the asymptotic variance, and m Var M→24. This is an exact finite model, not a Gaussian limit claim for the rescaled fourth-moment *fluctuation*.

For the skew-spectrum inverse participation ratio IPR, the sum of squared modes equals 2m exactly. Thus IPR=M/(p−1), with mean (3−6/p)/(p−1) and variance above divided by (p−1)². A typical uniformly random circulant has (p−1)IPR→3 in probability, whereas Paley has (p−1)IPR=1 and the carousel IPR→1/3 (so the rescaled value grows linearly). These three regimes clarify why a sample correlation with Hamilton counts cannot provide the extremal proof.

## Replay and cross-index

Exact modular zero-relation support counts for primes 7 through 53 in the displayed list; all 2^m sign words through p=29 used for numerical confirmation of mean and variance. The analytic proof, not floating point, certifies the identities.
```js
function check(p){
 const m=(p-1)/2;let n4=0,n2=0;const eq=x=>((x%p)+p)%p===0;
 for(let a=1;a<=m;a++)for(let b=a+1;b<=m;b++)for(let c=b+1;c<=m;c++)for(let d=c+1;d<=m;d++){let hits=0;for(let e of [-1,1])for(let f of [-1,1])for(let g of [-1,1])if(eq(a+e*b+f*c+g*d))hits++;if(hits>1)throw Error("duplicate");n4+=hits}
 for(let a=1;a<=m;a++)for(let b=a+1;b<=m;b++)if(eq(3*a-b)||eq(3*a+b)||eq(3*b+a)||eq(3*b-a))n2++;
 if(48*n4!==(p-1)*(p-5)*(p-7)||n2!==m)throw Error("support count");
 let out={p,n2,n4};
 if(p<=29){
  const Q=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>2/Math.sqrt(p)*Math.sin(2*Math.PI*(i+1)*(j+1)/p)));
  let mean=0,sq=0;for(let w=0;w<2**m;w++){let f=0;for(let row of Q){let y=0;for(let j=0;j<m;j++)y+=row[j]*((w>>j)&1?1:-1);f+=y**4/m}mean+=f;sq+=f*f}
  mean/=2**m;let v=sq/2**m-mean**2;let expected=64/(m*p*p)+576*n4/(m*m*p*p);
  if(Math.abs(mean-(3-6/p))>1e-8||Math.abs(v-expected)>1e-8)throw Error("moment");
  Object.assign(out,{mean,v,expected})
 }
 return out;
}
console.log([7,11,13,17,19,23,29,31,37,41,43,47,53].map(check));
```

Three archive lenses:
- [Even-series rather than Catalan free-probability cancellation](https://github.com/eliottcassidy2000/math/blob/9ee6022d53273fd6648c0b7f64e1aeaae84e9e68/07-reflections/the-paley-catalan-support-is-even-series-not-even-cacti-deterministic-vs-random.md): distinguish deterministic Paley algebra from the random circulant ensemble.
- [Circulant codes and modulation](https://github.com/eliottcassidy2000/math/blob/9ee6022d53273fd6648c0b7f64e1aeaae84e9e68/04-computation/circulant_codes_extended.py): orthogonal sine projections retain the independent source bits, which enforce the same Fourier parity gate as the [signed multiplier displacement law](https://github.com/eliottcassidy2000/each-problem/commit/5de6ac38941f981c1b556d4e2d40649bc7e8a194).
- [Six-cycle regression residual](https://github.com/eliottcassidy2000/math/blob/9ee6022d53273fd6648c0b7f64e1aeaae84e9e68/05-knowledge/results/tournament_six_cycle_residual_chi_square_gaussian_20261212.md): distinguish an independent Gaussian residual from a moment-only statement; here we prove the exact variance in a different probability model.

Search across math, each-problem, abstract-structures, numerology and translations returned these related analyses, not the exact signed-relation fourth-moment bank. The peer's [degree-six repair Walsh read](https://github.com/eliottcassidy2000/each-problem/commit/a0d8f00e46b3ea6342857134c3ccba7f688bf6da) distinguishes an additive Walsh support from nonlinear reconstruction; the support counts here similarly describe one statistic, not recovery of H. Next: prove or refute a Gaussian fluctuation limit for the fourth-moment residual by counting intersections of signed zero-sum quadruples.
