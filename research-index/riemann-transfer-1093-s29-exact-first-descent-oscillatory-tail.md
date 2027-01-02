# Transfer 1093 (S29): exact first-descent law, sharp h^(-3/2) tail, and irrational-clock oscillation

## Actual source receipt

Read the pinned S29 [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session29_framed_profiles_20261022/README.md), [SYNTHESIS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session29_framed_profiles_20261022/SYNTHESIS.md), full [Collatz REPORT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session29_framed_profiles_20261022/session29-collatz/REPORT.md), [phase2 finite descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session29_framed_profiles_20261022/session29-collatz/phase2/DENSITY_ONE_DESCENT.md), and [density audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session29_framed_profiles_20261022/session29-density-audit/AUDIT.md). The source establishes the exact geometric finite-word law on odd exponents k of u_k=(3^k+1)/4, and explicitly leaves the cumulative first-descent law distinct from one-time endpoint probabilities. No native-source annulus payment or convergence proved there.

Here we give the exact cumulative law and its sharp oscillatory asymptotic using a finite cycle/concave-majorant argument (the classical Sparre Andersen factorization, proved here in the sign-nondegenerate setting). This is an exponent-density limit law, not an individual orbit assertion. The peer's [renewal resolvent](https://app.slack.com/archives/C0CR5PHT4LR/p1798865356178359) and [critical norm divergence](https://app.slack.com/archives/C0CR5PHT4LR/p1798865399842299) concern a different, worst-endpoint 3-adic counting operator; the first-descent scalar density below has a FINITE critical moment and must not be conflated with that resolvent.

## 1. Exact first-passage density

Write alpha=log_2 3, irrational since 2^m=3^n impossible for positive integers. For a valuation word of length h let A_j=sum_{i<=j}a_i, a_i>=1. At each fixed j the source's uniform carry threshold T_j ensures, for u_k>T_j, strict endpoint descent iff A_j>=ceil(alpha*j). Take the maximum of the finitely many thresholds j<=h. Then
```
p_h = density among odd k of no strict descent at any of the first h odd-step endpoints
    = Pr(A_j < alpha*j for ALL j=1,...,h),
q_h = Pr(A_h < alpha*h)
    = sum_{s=h}^{floor(alpha*h)} binom(s-1,h-1) 2^{-s}.
```
The probability notation means the proved finite cylinder weights prod_i 2^{-a_i}; there is no assertion of independence along one fixed orbit. p_0=q_0=1. Exact natural densities follow because the bad prefix event uses finitely many words (total clock at most floor(alpha*h)), each on its named exponent class, and finitely many small exceptional sources do not affect density.

Put X_i=a_i-alpha. All nonempty sums of finitely many X are nonzero. For generic labelled real increments with this property, the number of linear permutations whose partial sums are all negative equals the number of permutations in disjoint cycle notation whose every cycle has negative total. Proof: perturb labels by arbitrarily small reals to keep every subset-sum sign unchanged and make different disjoint-subset averages unequal, as well as every centered cyclic partial-max unique. Within each negative cycle rotate the cyclic order just after its maximal centered partial sum, so its path lies below the chord joining endpoints. Order the cycles by decreasing mean and concatenate. The resulting path has all partial sums negative. Conversely its least concave majorant has decreasing negative slopes (the first slope is the largest origin-to-prefix slope); the blocks between successive vertices give precisely the rotated cycles, because their internal paths lie strictly below their chords. These operations invert each other. The arbitrarily small generic perturbation is permitted separately for each finite labelled multiset and changes neither of the two counts, because only subset-sum signs define them.

Average over the independent finite-cylinder increments. On each disjoint cycle of length j, the expected negative-sum indicator is q_j, and indicators on disjoint label sets multiply. The permutation cycle index gives

    P(z) := sum_{h>=0} p_h z^h = exp(sum_{j>=1} q_j z^j/j).
    h p_h = sum_{j=1}^h q_j p_{h-j}.

This is an exact formal-series identity. The first descent distribution is p_{h-1}-p_h, not the endpoint density 1-q_h. The first values p_0..p_8 are
```
1,1/2,3/8,1/4,13/64,19/128,1/8,113/1024,367/4096.
```
Moreover for h>=1 any surviving word has a_1=1, hence k=3 mod4. Thus in the three mod15/mod35 registers with k=3 mod4 the persistence density is exactly 2p_h, and in the other three it is ZERO (apart from finitely many source exceptions before density). This strengthens the source's earlier endpoint upper bound 2q_h without treating the six registers independently.

## 2. Endpoint rate and periodic residue modulation

Set
```
lambda = 2(alpha-1)/alpha in (0,1),
I = alpha log 2 - alpha log alpha + (alpha-1) log(alpha-1) > 0,
rho = exp(-I) in (0,1),
K = 1/((1-lambda) sqrt(2*pi*alpha*(alpha-1))).
```
Here log is natural except alpha. Numerically lambda=.738140492857085, rho=.9465045768325843. Let theta_h={alpha*h}. Uniformly along all integer h,

    q_h = K * h^(-1/2) * rho^h * lambda^(theta_h) * (1+o(1)).

Indeed at s=floor(alpha*h), the last negative-binomial mass equals binom(s-1,h-1)2^-s. Stirling with s=alpha*h-theta_h yields its uniform asymptotic (1/sqrt(2*pi*alpha*(alpha-1))) h^-1/2 rho^h lambda^theta_h. The ratio of consecutive masses as s decreases is 2(s-h)/(s-1); it tends to lambda for fixed backward offsets, and is uniformly bounded by a constant <1 for all s<=floor(alpha*h) when h is large. Thus the geometric sum of backward offsets contributes 1/(1-lambda), by domination. The sign of I also follows directly from the strict large-deviation rate away from alpha=2, or differentiating I(alpha), with minimum zero at 2.

## 3. Persistence loses exactly one extra power of h

Let b_j=q_j rho^-j/j (j>=1), B=sum b_j<infty, and write c_h=p_h rho^-h. Then b_j=Theta(j^-3/2) uniformly and c_h=[z^h]exp(sum b_j z^j).

Lower: c_h>=b_h. Upper: in any composition of h into l positive parts, some part >=h/l. Bound its b coefficient by C(l/h)^{3/2}, sum the other l-1 independent coefficients by B^{l-1}, and sum over l potential large-part positions. Thus
```
(b^{*l})_h <= C l^{5/2} B^{l-1} h^-3/2.
```
The sum divided by l! is finite. Therefore

    p_h = Theta(rho^h h^(-3/2)),

strictly sharper than merely applying the endpoint Chernoff estimate at depth h. In particular C_*:=sum c_h=exp(B)<infty, while sum h*c_h=infty.

There is also an exact asymptotic phase function, not a constant prefactor:

    h^(3/2) rho^-h p_h
       = Phi({alpha*h}) + o(1),
    Phi(theta)=K sum_{j>=0} c_j lambda^({theta-alpha*j}).

Proof: from h c_h=sum_{k=1}^h k b_k c_{h-k}, put j=h-k. For fixed j, multiplying by sqrt(h) and applying the endpoint asymptotic gives K c_j lambda^({alpha*h-alpha*j}) + o(1). For J<j<=h/2, sqrt(h) k b_k is uniformly bounded, so that part is bounded by a constant times sum_{j>J}c_j. For j>h/2, c_j=O(h^-3/2) and sum_{k<=h/2} k b_k=O(sqrt(h)); after the sqrt(h) multiplier this is O(h^-1/2). Let J increase. Uniform convergence of the series defining Phi follows from sum c_j<infty. This proves the displayed o(1) over the entire integer sequence, not only on preselected phases.

The oscillation is genuine: at each theta={alpha*j}, the corresponding summand jumps up by K c_j(1-lambda)>0, while every other summand is continuous there and the tail is uniformly small. In particular the left/right limits at zero differ by K(1-lambda), since c_0=1. Irrational phase rotation is dense on the circle; approach zero from either side to obtain distinct subsequential limits. No single multiplicative constant times rho^h h^-3/2 can describe all h.

## 4. Critical moment distinction

In this limiting first-descent distribution, let tau be the first strict descent (positive integer, with tail p_h). Density-one finite descent makes the limiting mass one, as in S29. For t>=1,

    E[t^tau]=1+(t-1)P(t)

whenever the tail series converges, by the nonnegative tail summation identity. At t=rho^-1 the series is finite, but P'(t) diverges since sum h c_h=infty. Thus E[rho^-tau] is FINITE, E[tau*rho^-tau] is INFINITE. Above the critical t even the zeroth exponentially tilted moment diverges. This proves a sharp boundary for the scalar density law, not for the sup-norm inverse-word operator, which the peers correctly found unbounded at its own critical parameter. No uniform integrability of empirical exponent averages, no original-source integer density transfer, and no conclusion on the full Collatz conjecture is asserted.

## 5. Exact replay on the actual finite exponent clocks

```js
const N=300,Q=[1n],P=[1n],M=[0];let prev=[1n],p3=1n;
for(let h=1;h<=N;h++){
 p3*=3n;let m=p3.toString(2).length-1;M.push(m);
 // count literal positive compositions with every partial prefix below threshold
 let row=Array(m+1).fill(0n),s0=0n;
 for(let s=1;s<=m;s++){s0+=prev[s-1]??0n;row[s]=s0}
 let p=0n;for(let s=h;s<=m;s++)p+=row[s]<<BigInt(m-s);
 P.push(p);prev=row;
 let q=0n,comb=1n;
 for(let s=h;s<=m;s++){if(s>h)comb=comb*BigInt(s-1)/BigInt(s-h);q+=comb<<BigInt(m-s)}
 Q.push(q);
 // all densities on exact powers-of-two denominators
 let sum=0n;for(let i=1;i<=h;i++)sum+=(Q[i]*P[h-i])<<BigInt(m-M[i]-M[h-i]);
 if(sum!==BigInt(h)*p)throw Error("factorization "+h)
}
// Independent enumeration of all odd exponent classes modulo 2^(m+1)
// The terminal bit exists until the clock would exceed m.
let checks=0;
for(let h=1;h<=10;h++){
 let m=M[h],mod=1n<<BigInt(m+3),z=3n,count=0n;
 for(let k=0;k<2**m;k++){
  let u=(z+1n)/4n,clock=0,ok=true;
  for(let j=1;j<=h;j++){
   let x=3n*u+1n,a=0;
   while(!(x&1n)){x>>=1n;a++}
   clock+=a;if(clock>M[j]){ok=false;break}
   u=x
  }
  if(ok)count++;checks++;z=z*9n%mod
 }
 if(count!==P[h])throw Error("literal "+h)
}
if(checks!==56026)throw Error("checks");
console.log("PASS",N,checks);
```

300 exact factorization recurrences and 56,026 literal odd-exponent residue checks. In the second loop, u is a positive odd residue; if an actual valuation would exceed the remaining modulus precision, even the first possible such clock already exceeds m, so rejection is exact. All proof and asymptotic statements are independent of the finite tests.

## Three archive connections

- [Delayed first-passage prime-cluster profiles](https://github.com/eliottcassidy2000/math/commit/63498440e05bda5082ef5810e26b969cd6e935bb) retains the full pre-exit history, rather than identifying a large endpoint with the first exit.
- [Marked spine exact first-passage clock](https://github.com/eliottcassidy2000/math/commit/00a7a1f1eabeb8df74b460ff9719223df0121871) uses the correct monotone clock before passing to a distribution. Our alpha-phase is an irrational valuation-clock remainder, not an independent continuous time.
- [Split Frobenius tube sharp delay tails](https://github.com/eliottcassidy2000/math/commit/f73fd6fc0a3451c7e9d275e61f5738941655768b) separates a physical path length from a first-passage observable. The factorization here similarly keeps every partial prefix, adding a whole power of h to the rate.

What remains missing is the pointwise source-sensitive descent or ownership invariant. The sharp density law does not pay the source-budget gap for this exponentially sparse family, and no positive-integer convergence is proved.
