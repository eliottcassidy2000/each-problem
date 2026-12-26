# Logarithmic prime gaps have a sharp moment and entropy transition at order one

Transfer 822/5413, [Opus March 16 S90cj](https://github.com/eliottcassidy2000/math/commit/55440270a53cee8c73265caaf77228b5eea41bab). The archived prime census computes 78,497 log-gaps up to 10^6 and their very large coefficient of variation 22.8258. We identify its asymptotic law and a coordinate-specific entropy transition. It is not a statement that raw normalized local prime gaps fluctuate at that scale.

## 1. The exact telescope and the finite second moment

Write p_i for consecutive primes, d_i=ln(p_(i+1)/p_i)>0, and let P be the largest prime ≤X, N=π(X)−1. For this prefix,
    T=Σ_(i≤N)d_i=ln(P/2).
The exact population mean is T/N, hence asymptotic (ln X)²/X by PNT. This statistic is not the ordinary local average gap ln X.

For every real q>1, the total C_q=Σ_(i≥1)d_i^q is finite and positive. Indeed [Baker, Harman and Pintz (2001)](https://doi.org/10.1112/plms/83.3.532) give the short-interval prime-gap estimate p_(i+1)−p_i=O(p_i^0.525). Thus on a dyadic shell Y≤p_i<2Y, max d_i=O(Y^−0.475); the sum of the d_i on that shell is ≤ln 2+O(Y^−0.475) by the telescope, including a possible crossing gap at the end. Multiplying the maximum to power q−1 by the sum, and summing dyadic shells, gives the tail O_q(X^(−0.475(q−1))). This argument uses the published gap theorem, not a new gap estimate.

The population variance of the d_i is C_2(X)/N−(T/N)², where C_2(X)=Σ_(i≤N)d_i². The exact coefficient of variation is therefore
    CV(X)² = N C_2(X)/T² − 1.
Consequently
    CV(X) ~ √C_2 · √X/(ln X)^(3/2).
It diverges because a finite early-gap energy is being spread over a growing number of tiny gaps. It is not a Brownian or RH inference.

**Certified constant interval:** a rational enclosure of the exact finite sum gives
    1.145127283800 < C_2(10^6) < 1.145127283801.
The first 24 gaps (through 97) already contribute between 1.062739795352 and 1.062739795353, over 92% of the displayed finite sum. The first 167 gaps (through 997) contribute between 1.133042640530 and 1.133042640531, over 98.9%. This strong head concentration is why a pooled CV is misleading.

For a simple explicit infinite tail, [Dusart (2010), Proposition 6.8](https://arxiv.org/pdf/1002.0442) supplies p_next≤p(1+1/(25 ln²p)) for p>396738. With a_i=ln p_i and a_(i+1)=a_i+d_i, for a_i≥a_0=ln P this yields
    d_i² ≤ d_i/(25 a_i²)
           ≤ [1+1/(25 a_0³)]/25 · (1/a_i−1/a_(i+1)).
Sum from p_i=P=999983. Since a_0>13.8, the tail is <0.002899. Thus, unconditionally,
    1.145127283800 < C_2 < 1.148027.
This is deliberately a simple effective enclosure, not a claim that the numeric finite prefix already equals the infinite constant.

## 2. Three regimes of weighted gap location

For fixed q≥0 choose one gap of the prefix with probability proportional to d_i^q and retain the named left endpoint. The normalized logarithmic location Z_X=ln(p_i)/ln X has three distinct limiting laws:
* 0≤q<1: Z_X→1 in probability.
* q=1: Z_X converges to uniform on [0,1].
* q>1: Z_X→0 in probability. In fact the index distribution converges in total variation to the fixed measure d_i^q/C_q on the infinite gap list.

For q<1, Bertrand (or the eventual short-interval bound) gives d_i≥1/(2p_i) for all p_i. The denominator is at least N/(2X)^q. On p_i≤X^t with t<1, concavity of x^q (for q=0 use the actual count) and the telescope bound the numerator by O(π(X^t)^(1−q)(ln X)^q). The ratio tends to zero by PNT. At q=1 the exact telescope makes the cumulative weight through p_i≤X^t asymptotic to t ln X, yielding the uniform law. At q>1 the finite total gives tightness on fixed initial indices and the claimed total-variation convergence by normalizing the finite truncations.

Thus even marked residue-class statistics on high-order log-gap weights are dominated by small prime labels, not by uniformly sampled large primes. At order one the sampled variable is intrinsically logarithmic height. This explains which measure must be specified before discussing hyperbolic gaps.

## 3. Rényi entropy of the logarithmic-gap mass

Normalize w_i=d_i/T, and let H_q=(1/(1−q))ln Σ w_i^q for q≥0, q≠1, and H_1=−Σ w_i ln w_i. These are nats. The exact order-one transition is
    H_q = ln X + O_q(ln ln X)                    (0≤q<1),
    H_q = q/(q−1) ln ln X − ln C_q/(q−1) + o(1) (q>1).
For q<1, the lower bound N/(2X)^q and the upper Jensen bound N^(1−q)T^q yield the stated two-sided logarithmic rate. For q>1, use convergence to C_q directly. This is a different measure and transition from the spectral Rényi half-order threshold.

For Shannon entropy at the critical order we have the unconditional bounds
    (0.475/2) ln X − O(ln ln X) ≤ H_1 ≤ (1/2) ln X + O(ln ln X).
Indeed
    Σ d_i ln p_i = [ln²P−ln²2−C_2(X)]/2,
by expanding each difference of squares. From the integer gap lower bound and the published gap upper bound,
    0.475 ln p_i−O(1) ≤ −ln d_i ≤ ln p_i+ln2.
Now H_1=ln T + (−Σ d_i ln d_i)/T. Substitute the sum-of-squares telescope. Under the extra hypothesis g_i=p_(i+1)−p_i=O((ln p_i)²) (a Cramér-type bound), both upper and lower become (1/2)ln X+O(ln ln X). We do not assert this sharper coefficient unconditionally, or use RH as a substitute for that stronger gap hypothesis. It is the endpoint logarithmic gap weight, not just individual gap frequency, that must be controlled.

## 4. Exact finite audit

The archived mod-8 counts are not exactly equal: they are 19552,19653,19623,19669 in residues 1,3,5,7 (and one prime 2). Similarly its reported 1898 Mertens “zero crossings” through 100000 counts both entering and leaving zero runs. Exact integer replay gives 949 zero runs and only 491 strict sign changes after suppressing the zero entries; M(100000)=−48, maximum 96 and minimum −132. Equal residue proportions are asymptotic results, while a zero touch is not necessarily a sign crossing. Nor does the archived collision census match its asserted birthday prediction (see [symbolic fold audit](https://github.com/eliottcassidy2000/each-problem/commit/9df1c6a373c9a6360d04cbc4c003d93bef193560)). No finite census proves a Brownian model or RH.

The finite log-gap energy uses **directed rational enclosures**, not floating logarithm subtraction. Set z=(q−p)/(q+p), so ln(q/p)=2Σ_(j≥0) z^(2j+1)/(2j+1). Sum twelve exact rational terms rounded outward at scale 10^18 and bound the remaining geometric tail by 2z^25/[25(1−z²)]. Square each positive lower/upper endpoint before summing. For reference the unweighted finite gap count is 78,497 and the approximate CV is 22.8257752355.

```js
let N=1000000,sieve=new Uint8Array(N+1),ps=[];
for(let p=2;p<=N;p++)if(!sieve[p]){
 ps.push(p);if(p*p<=N)for(let j=p*p;j<=N;j+=p)sieve[j]=1;
}
let lo=0n,hi=0n,S=10n**18n,D=10n**24n;
for(let i=0;i+1<ps.length;i++){
 let p=ps[i],q=ps[i+1],a=BigInt(q-p),b=BigInt(q+p),an=a,bn=b,l=0n,u=0n;
 for(let j=0;j<12;j++){let num=2n*S*an,den=BigInt(2*j+1)*bn;
  l+=num/den;u+=(num+den-1n)/den;an*=a*a;bn*=b*b;}
 let num=2n*S*an*b*b,den=25n*bn*(b*b-a*a);
 u+=(num+den-1n)/den;lo+=l*l;hi+=u*u;
}
console.log(ps.length,ps.at(-1),String(lo/D),String((hi+D-1n)/D));
// 78498, 999983, 1145127283800, 1145127283801 (scale 10^12)

let M=100000,mu=new Int8Array(M+1),lp=new Int32Array(M+1),qs=[];mu[1]=1;
for(let i=2;i<=M;i++){if(!lp[i]){lp[i]=i;qs.push(i);mu[i]=-1;}
 for(let p of qs){if(i*p>M||p>lp[i])break;lp[i*p]=p;mu[i*p]=i%p===0?0:-mu[i];}}
let v=0,prev=0,touch=0,strict=0,runs=0;
for(let i=1;i<=M;i++){let old=v;v+=mu[i];
 if(v===0&&old!==0)runs++;
 if(i>1&&v*old<=0&&v!==old)touch++;
 if(v){let s=Math.sign(v);if(prev&&prev!==s)strict++;prev=s;}
}
console.log(v,touch,strict,runs); // -48,1898,491,949
```

## 5. Archive connections

* [Positive RH prime-knot energy](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/rh_prime_knot_gap_energy_outside_dilations_20261209.md): it retains actual consecutive endpoints and its RH-equivalent energy has a different normalization. The simple log-gap C_2 is already finite unconditionally, hence is not such an RH read.
* [Near-logarithmic actual prime-gap variation](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/gilbreath_near_logarithmic_prime_gap_variation_tail_20261214.md): it prices the literal j+2 prime labels. The present high-order weights instead collapse toward a small endpoint bank.
* [Square-sum weighted gap moments](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/square_sum_center_two_weighted_gap_moments_all_log_rates_20261214.md): keeping the weighting scheme explicit separates a variance calculation from a physical existence event.
* [Interval tournament spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c): the earlier spectral half-order threshold and this gap-weight order-one threshold both reflect a stable head and growing tail, but their exponents are distinct.

Next: sharpen the critical Shannon coefficient using genuinely length-weighted large-gap control rather than an unweighted fixed-gap histogram. No new prime-gap bound or proof of RH/Gilbreath claimed.
