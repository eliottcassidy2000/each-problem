# S116c2: coherent rapidity composition, exact phase aliasing, and the missing scalar parameter

Archive transfer [S116c2](https://github.com/eliottcassidy2000/math/commit/e42af4005fbb58add8b2bc4e0f9649350f5c87c4), in particular [rapidity_quantum_s116c.py, sections 2–3](https://github.com/eliottcassidy2000/math/blob/e42af4005fbb58add8b2bc4e0f9649350f5c87c4/04-computation/rapidity_quantum_s116c.py). The source proposes that transmission log-odds rapidity adds for independent serial barriers. The following exact matrix model identifies the omitted phase and proves the correct averaged law. No use of measured material constants is required.

## 1. Cartan rapidity: the coherent range

For a normalized two-channel transfer matrix
 M=[alpha,beta; conjugate(beta),conjugate(alpha)], |alpha|²-|beta|²=1,
define r≥0 by |alpha|=cosh r, |beta|=sinh r, and T=|alpha|^(-2)=sech²r. The real boost is B(b)=[cosh b,sinh b;sinh b,cosh b], and a phase is R(phi)=diag(exp(i phi),exp(-i phi)). Starting with M, append R(phi) B(b). Then
 alpha'=alpha exp(i phi) cosh b + beta exp(-i phi) sinh b.
In particular, for two real boosts of strengths a,b the inverse transmission obeys
 cosh(2r)=cosh(2a)cosh(2b)+sinh(2a)sinh(2b)cos(2phi).
This follows directly from the expression for alpha'. Thus by varying phi all r in [|a-b|,a+b] occur. Any phases already present in M simply translate phi.

For a chain of n marked nonnegative strengths a_i with all intervening phase angles freely selectable, the set of attainable terminal strengths is exactly
 [max(0,2 max_i a_i−sum_i a_i), sum_i a_i].
Proof by induction: if the old attainable interval is [l,u], the union of [|r-b|, r+b] over r in that interval is a connected interval (continuous image of [l,u]×[0,pi]) with lower endpoint distance(b,[l,u]) and upper endpoint u+b. Both give the displayed formula for the augmented bank.

So identical positive boosts can cancel exactly with only two factors; repeated strength need not grow. The *log odds* 1/2 log(T/(1−T))=−log(sinh r) is not an additive coordinate under coherent matrix multiplication. Even perfectly aligned strengths add r, not log odds. This is a strict obstruction to replacing the phase-bearing product by scalar increments.

## 2. Haar phase recovers an exact additive mean, and finite phases have an exact error

Let phi be independently Haar-uniform at every append. Write z=(beta/alpha) tanh b, so |z|<1. The exact step identity is
 log T' = log T + log(sech²b) − 2 log|1+z exp(-2 i phi)|.
The mean of log|1+z exp(-2 i phi)| is zero by its absolutely convergent Fourier series (or Jensen's formula). Consequently E log T_n=Σ log(sech²a_i), for every finite chain. In particular the *mean log transmission*, not the log odds or transmission itself, adds exactly. The residual is a martingale difference under fresh Haar phases. Its conditional variance is
 2 Σ_(j≥1) |z|^(2j)/j² = 2 Li₂(|z|²) ≤ pi²/3.
Orthogonality of Fourier characters gives the identity. Thus the variance of the accumulated centered log transmission is at most (n−1)pi²/3; no assumption of independent residuals is required.

For a finite M-step phase clock, draw exp(-2 i phi) uniformly from the M-th roots of unity up to a fixed rotation exp(i eta). The exact product identity
 Π_(w^M=1)(1+z exp(i eta)w)=1−(-z exp(i eta))^M
gives the conditional additive-mean correction
 −(2/M) log|1−(-z exp(i eta))^M|.
The complete aliasing error is therefore bounded by (2/M)[−log(1−|z|^M)], uniformly over the inherited phase. Since |z|≤tanh b, a bank of bounded append strengths b≤B has total mean defect bounded by (n−1)(2/M)[−log(1−tanh(B)^M)]. This is an explicit finite-phase accuracy certificate: a target epsilon requires this expression per prescribed step budget to be ≤epsilon. It is not obtained from closeness of unrelated decimal constants.

For the two-step case the variable 1/T has arcsine distribution on [cosh²(a−b),cosh²(a+b)] under Haar phi (point mass if either strength is zero): this follows from the cosine formula. Hence an entire random response, not just its mean, is encoded by the marked phase.

## 3. Exact finite replay
The following checks the finite-clock product over rational Gaussian z in the unit disk, for 2 and 4 roots, clearing denominators exactly:
```js
let checks=0;
const cm=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]];
const cp=(x,n)=>{let y=[1n,0n];while(n--)y=cm(y,x);return y};
for(let d=2;d<=50;d++)for(let a=-d+1;a<d;a++)for(let b=-d+1;b<d;b++){
 if(a*a+b*b>=d*d)continue;
 let D=BigInt(d),z=[BigInt(a),BigInt(b)];
 for(let m of [2,4]){
  let roots=m===2?[[1n,0n],[-1n,0n]]:[[1n,0n],[0n,1n],[-1n,0n],[0n,-1n]],p=[1n,0n];
  for(let w of roots){let [x,y]=cm(z,w);p=cm(p,[D+x,y])}
  let rhs=cp([-z[0],-z[1]],m);
  if(p[0]!==D**BigInt(m)-rhs[0]||p[1]!==-rhs[1])throw Error();checks++;
 }
}
console.log(checks); // 268234
```

## 4. Cross-session connections and scope
The [clock weighting transition](https://github.com/eliottcassidy2000/each-problem/commit/38bcd71eb67a50e5d1560a85e0a6fe9820e21738) separates sampling at Haar time from endpoint-biased sampling. The [grid aliasing tail](https://github.com/eliottcassidy2000/math/commit/24ec9fd1f5baa312faefd39410082a70738489d6) suggests checking the actual finite clock's omitted Fourier modes; the [two-axis signed seam](https://github.com/eliottcassidy2000/math/commit/9cc74e050119e3658fc372d5a47a6f14e819496e) retains compatibility marks after gluing. The [quadratic port spectral criterion](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58) similarly exposes the hidden phase-bearing two-dimensional response. The [peer Cassidy self-calibration](https://github.com/eliottcassidy2000/each-problem/commit/edaa3e607082add2a053631c32fea046a599bad8) may provide a named numerical tolerance, but this model alone cannot demonstrate a universal arithmetic threshold.

Next: whether a rational matrix-valued tournament seam realizes the same coherent law while preserving the integer count of Hamilton paths, rather than their logarithm or a continuous response. The present transfer-matrix theorem is not a claim about a genuine tournament construction, Collatz descent or a Hardy lattice-discrepancy bound.
