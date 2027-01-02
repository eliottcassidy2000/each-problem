# Random finite-prime Lonely Runner witness counts: an exact 1/p variance constant

Chronological transfer 2556, [mac-mini S35 source](https://github.com/eliottcassidy2000/math/commit/cc065e1579abe4e72c8b24b3e931e07d1e781525). The source correctly withdrew a naive exponential small-prime covering probability, but conjectured a constant per-prime rate and tried to multiply it on a bounded bank. There is a rigorous asymptotic vanishing law in the **uniform independent nonzero residue** model, with an explicit convergent arithmetic constant. It does not settle individual bounded tuples or LRC.

## Exact random model and variance

For prime p let G_p={a in F_p: 14 min(a,p-a)>=p}, using the canonical residue 0<=a<p. Write q=p-1, g=|G_p|, mu_p=g/q. Take k independent uniformly distributed nonzero labels s_1,...,s_k. Let X count a in F_p^* such that all a*s_i are in G_p. Define c_p(r)=|G_p intersect r G_p|/q for r nonzero.

Then E X=q mu_p^k and E X^2=q sum_r c_p(r)^k, by reading the relative ratio of two candidate times. Also sum_r c_p(r)=q mu_p^2 (ordered pair counting). Put D_p(r)=c_p(r)-mu_p^2 and F_{k,mu}(D)=(mu^2+D)^k-mu^{2k}-k mu^{2k-2}D. Thus

q Var(X)/(E X)^2 = mu_p^{-2k} sum_r F_{k,mu_p}(D_p(r)).

This is an exact second-moment law, including the antipodal duplicates. Since 0<=c_p(r)<=mu_p, Taylor bounds F between zero and [k(k-1)/2] mu_p^{k-2}D^2 for k>=2. For k=1 variance is zero.

## Uniform square-summability: no logarithmic loss

Let f_p be the indicator of the single good interval in F_p and normalize its additive Fourier coefficients by 1/p. Put alpha_p=g/p. Additive orthogonality gives
C_p(r)=(1/p) sum_x f_p(x) f_p(rx) = alpha_p^2 + sum_{h!=0} fhat_p(h)fhat_p(-h/r).
Since f_p(0)=0, c_p(r)=p C_p(r)/q. The geometric sum for an interval gives |fhat_p(h)|<=1/(p|sin(pi h/p)|)<=1/(2 distance(h,pZ)). Therefore b_p(h)=|fhat_p(h)| on nonzero frequencies has S_p=sum_h b_p(h)^{4/3}<=2^{-1/3} zeta(4/3)<=2^{5/3}, independent of p.

For any nonnegative b on the multiplicative group, B(r)=sum_h b(h)b(rh) satisfies sum_r B(r)^2 <= (sum_h b(h)^{4/3})^3. To see this, Hölder with exponents 2,4,4 bounds B(r)^2 by S sum_h b(h)^{4/3}b(rh)^{4/3}; sum over r. More generally for two banks b,e the same argument yields ||sum_h b(h)e(rh)||_2 <= ||b||_{4/3} ||e||_{4/3}. Hence sum_r D_p(r)^2 <= (p/q)^2 S_p^3 <=32(p/q)^2; centering at the true mean minimizes square error compared with the constant p alpha_p^2/q.

Combined with the exact variance identity, this proves Var(X)/(E X)^2=O_k(1/p), and therefore P(X=0)=O_k(1/p) by Cauchy-Schwarz (Paley-Zygmund). There is no independence assumption between different times. The O(1/p) rate is an upper bound on failure probability, not an asymptotic for that probability.

## Exact limiting relative variance

Put mu=6/7. For positive coprime u,v define
Delta(u,v)=[B_2({(u-v)/14})-B_2({(u+v)/14})]/(uv),
where B_2(t)=t^2-t+1/6 and braces mean fractional part. The continuous interval f=1_[1/14,13/14] has nonzero-frequency coefficients -sin(2pi h/14)/(pi h). The rational-slope same-phase correlation is
integral_0^1 f(ux)f(vx) dx - mu^2 = 2 sum_{j>=1} sin(2pi u j/14) sin(2pi v j/14)/(pi^2 uv j^2)=Delta(u,v),
by additive orthogonality and the elementary Bernoulli cosine series. Since |Delta|<=1/(4uv), the squared differences have a convergent sum over all rational slopes.

**Theorem.** For fixed k>=2,
lim_{p prime -> infinity} (p-1) Var(X)/(E X)^2 =
L_k = 2 sum_{u,v>=1, gcd(u,v)=1} [(1+t)^k-1-kt],  t=Delta(u,v)/mu^2.
The factor 2 counts the two slope signs. The terms are nonnegative. No assertion about the higher moments or the exact failure probability follows.

Proof of the limit rather than just its formal series: truncate both additive frequencies |h|,|l|<=H using centered integer representatives. The discarded Fourier coefficient bank has ell^{4/3} norm O(H^{-1/4}) uniformly in p, because sum_{h>H} h^{-4/3}=O(H^{-1/3}). The two-bank convolution bound shows the resulting error in the unnormalized ell^2 norm of correlations over r is O(H^{-1/4}), plus O(p^{-1/2}) from the difference between the principal term p alpha_p^2/q and mu_p^2. The retained correlations have uniformly bounded ell^2 norm and uniformly bounded pointwise values (also by additive Parseval). The exact Taylor remainder polynomial has derivative zero at 0, with bounded second derivative on the common bounded range, so the difference of its sums on the full and truncated correlations is at most a constant times the ell^2 error times the sum of their ell^2 norms. It tends to zero uniformly as H increases and p grows. For fixed H and p>2H^2, the residues -h/l from the retained terms coincide exactly when the rational slopes coincide: cross products have absolute value <=2H^2. For each finite rational slope the normalized discrete Fourier coefficients converge to the continuous coefficients by the elementary Riemann sum. Thus the finite truncated sum converges term by term. For the limiting continuous bank the same ell^{4/3} truncation estimate (or the summable 1/(uv)^2 bound) lets H tend to infinity in the quadratic-remainder sum. This proves the displayed limit.

## k=13 numerical enclosure with exact integer floors

For a mod14 representative a in {0,...,13}, write w(a)=a^2-14a. Then t=[w(u-v)-w(u+v)]/(144uv). Truncate at u,v<=3000, exploit symmetry and round each nonzero term down at scale 10^14. The sum of integer floors was 1266905267041011 over 2052233 terms (counting symmetry weights 2 on the diagonal and 4 off it); the exact truncated sum lies in [12.66905267041011,12.66905269093244]. Outside the square, the normalized |t|<=49/(144uv), and hence the total tail is at most
78 (1+49/(144*3001))^11 * 4(49/144)^2 * (5/3)/3000,
using zeta(2)<5/3 and sum_{n>N}1/n^2<=1/N. This rational upper bound is <0.021. Thus rigorously 12.66905 < L_13 < 12.69006. In particular the random covering failure satisfies limsup p P(X=0) <= L_13 <12.69006, not a fixed ~10 percent probability. This is a second-moment upper bound only.

At finite primes the exact Cauchy-Schwarz failure bound is 1-(E X)^2/E X^2. Literal correlation census gives these numerical readings:

| p | g | expected X | upper bound P(X=0) |
|---:|---:|---:|---:|
| 83 |72|15.120|0.084177|
| 89 |76|13.085|0.119903|
| 101 |86|14.076|0.100257|
| 211 |180|28.308|0.056492|
| 503 |432|71.260|0.022635|
| 1009 |864|135.879|0.012449|
| 2003 |1716|269.871|0.006242|
| 5003 |4288|675.442|0.002522|
| 10007 |8578|1351.738|0.001262|

The integer correlation counts satisfy sum c_count=g^2 at every one of these primes. Here are finite and limit replay kernels:

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const w=a=>{a=(a%14+14)%14;return a*a-14*a};
const N=3000,Q=10n**14n,K=13n;
let S=0n,ct=0n;
for(let u=1;u<=N;u++)for(let v=1;v<=u;v++){
  if(gcd(u,v)!==1)continue;
  let a=w(u-v)-w(u+v);if(!a)continue;
  let h=BigInt(144*u*v),A=BigInt(a),h13=h**K;
  let z=(h+A)**K-h13-K*A*(h13/h);
  if(z<0n)throw Error("convexity");
  S+=Q*(u===v?2n:4n)*z/h13;ct++;
}
if(S!==1266905267041011n||ct!==2052233n)throw Error("sum");
let n=3000n,a=49n,b=144n;
let num=78n*(b*(n+1n)+a)**11n*4n*a*a*5n;
let den=(b*(n+1n))**11n*b*b*3n*n;
if(num*1000n>=21n*den)throw Error("tail");
for(const p of [83,89,101,211,503,1009,2003,5003,10007]){
  let F=new Uint8Array(p), G=[];
  for(let a=1;a<p;a++)if(14*Math.min(a,p-a)>=p){F[a]=1;G.push(a)}
  let sum=0n,powSum=0n;
  for(let r=1;r<p;r++){
    let c=0;for(const a of G)c+=F[(r*a)%p];
    sum+=BigInt(c);powSum+=BigInt(c)**13n;
  }
  if(sum!==BigInt(G.length)**2n)throw Error("correlation");
  let denominator=powSum*BigInt(p-1)**12n;
  let numerator=BigInt(G.length)**26n;
  console.log(p,1-Number(numerator)/Number(denominator));
}
```

## Scope of CRT extrapolation

For independent uniform vectors over the full CRT torus (nonzero in each prime coordinate), prime events are exactly independent and the beta_p=P(X=0) factors multiply. A fixed bounded integer box is not that distribution. If Q is the product of the primes and one uses the full residue-bank count with box [1,M]^k, the general crude bound is (floor(M/Q)+1)^k times the number of simultaneous bad residue vectors. It does not yield the archived M^k product of marginal failures when Q is much larger than M. The previous [denominator bank construction](https://github.com/eliottcassidy2000/each-problem/commit/cd56024510b5c50d1fa2de39b2f0cc36b9a57a81) gives explicit primitive tuples missing every denominator in an arbitrary finite bank by a speed divisible by them all. Conditioning the independent model to distinct nonzero (or distinct up to sign) residues costs only a factor 1+O_k(1/p), and including zero adds at most k/p to failure, but neither is a deterministic compact-reduction theorem. The rational-slope limit identifies the rare ratio geometry behind the corrected probability route, without establishing the needed uniform bounded-box statement.
