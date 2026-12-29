# Cassidy-width prime tent: 520-spoke obstruction, growing zero clusters, and local log-density

Extend [Hadamard's signed eventual-positivity obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798512352974019) and [Euler's two-spoke PSD test](https://app.slack.com/archives/C0CR5PHT4LR/p1798512376904159). All quantitative oscillation estimates below assume RH; no independent-zero or simplicity hypothesis is used. The prime-center tent is not the original Gauss circle Hardy discrepancy.

Let 0<eps<1/2 and H(s)=((1-eps)^s-2+(1+eps)^s)/(s(s-1)), the Mellin transform of f(u)=(eps-|u-1|)_+/u, with removable singularities filled in. Put h=H(1/2)>0. Define
```
D(X)=X H(1)-sum_p log(p) (eps X-|p-X|)_+/p.
F(t)=D(exp t) exp(-t/2).
```
The conventional smoothed explicit formula, obtained by testing -zeta'/zeta against H(s)X^s (or integrating the usual Chebyshev explicit formula), gives under RH F(t)=h/2+Z(t)+o(1), Z(t)=sum_gamma m_gamma H(1/2+i gamma) e^(i gamma t), for fixed eps. The series is uniformly absolutely convergent from H=O((1+gamma²)^(-1)) and Riemann–von Mangoldt. The square term is h/2 by PNT applied at sqrt(X): ∫ f(v²)dv = H(1/2)/2. Higher powers and trivial-zero terms are o(sqrt X). The cited primary background is [Büthe's smoothed explicit-formula framework](https://arxiv.org/abs/1410.7015) and [NIST DLMF zero facts](https://dlmf.nist.gov/25.10); the specific bounds below are derived here.

## 1. Arbitrary conflict-free mode bank
Let Gamma be any finite set of distinct nonzero signed zero ordinates whose pairwise differences are not zero ordinates. For F+B eventually nonnegative, average (F+B)|sum_{lambda in {0} union Gamma} c_lambda e^(i lambda t)|² over long intervals. The limit is a Hermitian matrix with diagonal h/2+B, spokes a_gamma=m_gamma H(1/2+i gamma), and zero cross entries among leaves. Its least eigenvalue is h/2+B-||a||_2. Hence
```
liminf F <= h/2-||a||_2,     limsup F >= h/2+||a||_2.
```
No assumptions on other zero differences, rational independence, or multiplicities enter. For each ordinate the midpoint projection on the support interval in log u gives |H(1/2+i gamma)|/h >= cos(|gamma| atanh(eps)) whenever that cosine is nonnegative.

## 2. 520 leaves at Cassidy width
Use both signs of the first 260 positive ordinates. The [Odlyzko primary data](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) give the first 100000 zeros with error <=3e-9; the [actual data](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1) are in decimal nanounits. The largest required sum is less than 971.078297, and the 627th ordinate is greater than 973.185361. Thus all possible difference coincidences in the signed bank are decided by the first 627 rows. Integer comparison of all positive sums i>=j and positive differences i>j for i,j<=260 against the nearest ordinate gives minimum distance **48615 nanounits**, at gamma_215+gamma_214 versus gamma_521. This is far above the 9 nanounit uncertainty of three ordinates.

For eps<=0.003061 we have atanh(eps)<0.003062. For the first 260 ordinates, x=(gamma+3e-9)*0.003062<=1.49. The alternating cosine series gives cos x >= 1-x²/2+x⁴/24-x⁶/720, positive here. Downward rounding each rational lower bound to six decimals gave sum of squares 115654612055384 / 10^12 for the 260 positive ordinates, doubled for the signed bank. Consequently ||a||_2/h > sqrt(231.309)>15.2088, and
```
liminf F/h < -14.70,       limsup F/h > 15.70.
```
The 520-mode certificate uses the actual supplied table precision, not assumed exact real equality or floating evaluation of trigonometric functions. Reproducible verifier (pass the first 627 lines of the primary text file to check):

```js
function check(raw) {
 const a=raw.trim().split(/\s+/).slice(0,627).map(s=>BigInt(s.replace(".","")));
 const n=260; let min=10n**30n;
 if(a.length!==627 || a[626]<=2n*a[259]+9n) throw Error("short zero bank");
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++)for(let s of [1n,-1n]){
  if(s<0n&&i===j)continue;
  let x=a[i]+s*a[j],lo=0,hi=a.length;
  while(lo<hi){let m=(lo+hi)>>1;if(a[m]<x)lo=m+1;else hi=m;}
  for(let k of [lo-1,lo])if(k>=0&&k<a.length){
    let d=a[k]>x?a[k]-x:x-a[k];if(d<min)min=d;
  }
 }
 const D=10n**15n,D2=D*D,D4=D2*D2,D6=D4*D2;
 let sum=0n;
 for(let i=0;i<n;i++){
  let X=(a[i]+3n)*3062n,X2=X*X;
  let c=(720n*D6-360n*X2*D4+30n*X2*X2*D2-X2*X2*X2)*1000000n/(720n*D6);
  if(c<=0n)throw Error("cosine bound outside positive range");
  sum+=c*c;
 }
 if(min!==48615n || sum!==115654612055384n)throw Error("certificate mismatch");
 return {min:String(min),sum:String(sum)};
}
```

## 3. Growing bank without any numerical nonresonance check
Let L be any fixed length in (0,gamma_1), where gamma_1 is the first positive zero ordinate. As eps→0 put T=1/(eps log(1/eps)). Partition [T,2T] into intervals of length <=L. Riemann–von Mangoldt gives a block containing at least (L/(2pi)+o(1)) log(1/eps) zeros counted with multiplicity. Their distinct positive ordinates form a valid spoke bank because all positive pair differences are <gamma_1. Moreover gamma*atanh(eps)=o(1) across the block, so every modulus is >=(1-o(1))h. Grouping multiplicities can only increase the squared norm. Therefore
```
limsup_{eps→0} (liminf_{t→infty} F_eps(t)/h_eps)/sqrt(log(1/eps))
 <= -sqrt(gamma_1/(2pi)).
```
The statement follows by taking fixed L arbitrarily close to gamma_1. The analogous liminf of limsup is >=sqrt(gamma_1/(2pi)). This improves a fixed first-zero obstruction to a diverging normalized signed excursion, with no checked pair differences beyond the very first zero gap. The order of limits matters.

## 4. Uniform logarithmic windows and gap-weighted prime-center density
For small eps the one-spoke test itself gives a uniform window bound. Write Aeps=sum_gamma |a_gamma|=O(eps log(1/eps)), using |H|<<min(eps²,gamma^-2) and Riemann–von Mangoldt. Also
sum_gamma |a_gamma|/|gamma| + sum_{gamma != gamma_1}|a_gamma|/|gamma-gamma_1| = O(eps² log²(1/eps)).
To prove this use the bounded finitely many small ordinates, then |gamma-gamma_1| comparable to |gamma| on the tail, and partial summation with zero counting N(t)=O(t log t). Thus on every interval of logarithmic length U the mean and the first Fourier coefficient of Z converge to their limiting values uniformly in the start, with error O(eps² log²(1/eps)/U). With phase chosen for a_gamma1, the nonnegative test w=1-cos(gamma_1 t-arg a_gamma1) has weighted mean for F+h/4 at most -c h on any interval U>=C log²(1/eps), once its start is sufficiently large (for each fixed eps). Since 0<=w<=2, and |F+h/4|<=Aeps+O(h), the subset with F<-h/4 has logarithmic relative measure >=c' eps/log(1/eps), uniformly in such intervals. Constants are absolute for sufficiently small eps; the start threshold may depend on eps.

For every B>0, D(X)+B sqrt(X) is concave between consecutive primes: each negative tent has only downward slope jumps except at its prime center, and sqrt(X) is concave. Thus the -14.70h bound from section 2 gives infinitely many actual prime centers p with D(p)<-14.70h sqrt(p), and section 4 gives a stronger gap-weighted abundance at threshold -h/4. Each negative real logarithmic location is adjacent to a prime endpoint with the same negative inequality (otherwise concavity forbids it). Weight each such prime p by log(p_next/p_prev), with the usual two neighbors; their weighted sum over the slightly enlarged log interval is at least the continuous negative log-measure just proved. Bertrand's postulate suffices for fixed log2 enlargement at either end once the start is large. This is a gap-weighted density statement under RH, not a natural-density assertion on primes.

All these statements concern the explicitly defined multiplicative tent, not a proof or disproof of Hardy's Gauss circle conjecture. The mode PSD obstruction explains why this specific positive local smoothing cannot replace the physical lattice discrepancy.
