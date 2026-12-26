# Mobius sign on a finite prime torus: sharp observer-budget exponents
Transfer 796/5413, raw 533, [Opus S90bj](https://github.com/eliottcassidy2000/math/commit/b23356da6ab60b50e3e2e0591187e224725483d1). Both script and output read. This replaces the archived nonorientability metaphor with a finite, exact information constraint. No RH or Chowla result is asserted.

## 1. Literal carrier and exact projection

For y>=2 let Q=prod_{p<=y}p² and on Z/Q put F_y(n)=prod f_p(n), where f_p=1-2[ p|n ]+[ p²|n ]. Thus F_y(n) is the truncated arithmetic Mobius sign, including its square-zero states. For a uniform residue n and observer n mod m, set e_p=min(v_p(m),2). One can work on Z/lcm(m,Q); extraneous prime factors and powers have no effect by CRT.

Define E_y(m)=||E(F_y|n mod m)||²_2/||F_y||²_2. This is the fraction of squared signal retained by the optimal real-valued observer. It is exactly

    E_y(m)=prod_{p<=y} R_p(e_p)
    R_p(0)=(p-1)^3/[p²(p+1)],
    R_p(1)=1-1/[p(p+1)],
    R_p(2)=1.

Indeed the local mean is (1-1/p)^2 and the squared norm is 1-1/p². Reading n mod p gives conditional mean 1 on nonzero residues and -(p-1)/p at zero. Squaring and averaging gives loss (p-1)/p³ from the full squared norm, hence the stated ratio. Independence multiplies the conditional means and squared norms. Orthogonal projection proves optimality among *all* functions of this modulus, not just linear predictors.

A second exact statistic: condition on F_y !=0, and give the observer this survival bit. The optimal probability of guessing the sign is

    P_success=(1+ prod_{p<=y, p∤m}(p-1)/(p+1))/2.

On survival the local events are independent; local negative probability 1/(p+1), and any observed first power determines the corresponding sign completely. The unobserved product has positive mean, so the Bayes decision uses the known parity. Observing a second power does not improve this conditional decision, although it improves real-valued prediction without the survival bit.

## 2. Sharp budget

Fix 0<alpha<=1. Among *all* moduli satisfying log m<=y^alpha,

    sup E_y(m) -> alpha^4,
    sup (2 P_success - 1) -> alpha².

The proof is not an independence heuristic about ordinary primes. For an upper bound allow all primes dividing m to be fully visible even when their second powers are unobserved. If there are k such primes <=y, the first k primes cost no more in log modulus. Since R_p(0) and (p-1)/(p+1) increase with p, replacing this set by the first k maximizes both upper bounds. Let z be the last prime in that prefix, or z=1 if empty. The budget implies theta(z)<=y^alpha, hence z<= (1+o(1)) y^alpha (for bounded k the retained mass tends to zero). For any z tending to infinity, the logarithm of the product of R_p(0) over z<p<=y is -4 sum 1/p+O(sum 1/p²), uniformly in y>=z. The other product has logarithm -2 sum 1/p+O(sum 1/p²). Mertens' theorem yields (log z/log y)^4 and its squared-root counterpart. See [Mertens theorem, proof](https://terrytao.wordpress.com/2013/12/11/mertens-theorems/) for the prime-product estimate. For the lower bound, read the full second-power clock for primes <=y^alpha/3. Its log modulus is 2 theta(y^alpha/3)<=y^alpha for large y by PNT; both products tend to the claimed values. It is sufficient to square a slowly growing small-prime prefix, but not needed for this limiting proof. At alpha=1 the limiting fraction is one even with a fixed multiplicative discount in the budget. At alpha=0 any bounded modulus loses all squared mass and conditional sign advantage.

Thus if a residue chart has bit budget proportional to y^alpha, the best possible squared-signal read retains alpha^4 while the optimal conditional sign advantage retains alpha². This separates literal zero detection from parity, and is a precise resource constraint in the finite tensor model.

## 3. Named lag and failure of the inverse-limit inference

The full two-point correlation for the same uniform clock is exactly prod C_p(h), where

    p² C_p(h) = p²-4p+2 if p∤h,
              = p²-2    if p|h but p²∤h,
              = p²-1    if p²|h.

Expand f_p(x)f_p(x+h), keeping the intersections of divisibility masks. A nonzero fixed h has only finitely many dividing primes, so |E F_y(n)F_y(n+h)| tends to zero; the absolute size is asymptotic to a positive h-dependent constant times (log y)^-4. None of the factors is zero (p²-4p+2 has no integer root). In particular this is *not* the true Mobius two-point conjecture. The limiting Haar model differs from the pointwise sequence on embedded integers.

On the profinite product, the survival indicators F_y² decrease, with limiting mean prod(1-p^-2)=6/pi². Meanwhile F_y tends weakly to zero in L²: for any fixed cylinder observer its projection norm tends to zero, and cylinder functions are dense. It cannot converge strongly since its squared norm tends to 6/pi². On the survival event the signs change infinitely often almost surely: under this conditional product measure the independent negative events have probabilities 1/(p+1) with divergent sum, so Borel-Cantelli applies. On every fixed positive integer, the sign eventually stabilizes to mu(n). This proves exactly where the archived finite-torus argument fails to transfer to arithmetic counting. The counting process is not a Mobius strip. The prime-exponent cube sign is a parity grading; squarefree integers are not closed under multiplication, so mu is not a character of that purported group. Liouville's lambda gives the completely multiplicative extension of prime parity; mu is the Dirichlet convolution inverse of the constant-one function, not of formal Cayley addition. RH is classically equivalent to the Mertens O(x^{1/2+epsilon}) bound; the sign and topology metaphors supply no bound.

## 4. Replay and archive links

Literal finite residues: 10,466 local lag checks for primes 2 through47, 168 full modulus projections and 168 conditional Bayes sign checks over prime sets {2},{3},{2,3},{2,5},{3,5},{2,3,5},{2,3,7},{2,3,5,7} and every observed exponent vector in {0,1,2}^k. The tests enumerate integer values and conditional sums before evaluating the ratios. Reproduce with:

```js
const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];
const f=(p,x)=>x%p?1:x%(p*p)?-1:0;
for(const p of primes)for(let h=0;h<p*p;h++){
 let s=0;for(let x=0;x<p*p;x++)s+=f(p,x)*f(p,x+h);
 if(s!==(h%(p*p)===0?p*p-1:h%p===0?p*p-2:p*p-4*p+2))throw Error("lag");
}
for(const ps of [[2],[3],[2,3],[2,5],[3,5],[2,3,5],[2,3,7],[2,3,5,7]]){
 let Q=ps.reduce((x,p)=>x*p*p,1), v=Array.from({length:Q},(_,n)=>ps.reduce((s,p)=>s*f(p,n),1)), mass=v.reduce((s,x)=>s+x*x,0);
 for(let k=0;k<3**ps.length;k++){
  let e=ps.map((p,i)=>Math.floor(k/3**i)%3), m=ps.reduce((s,p,i)=>s*p**e[i],1), S=new Int32Array(m);
  for(let n=0;n<Q;n++) S[n%m]+=v[n];
  let A=0,B=0;for(let j=0;j<m;j++){A+=S[j]*S[j];B+=Math.abs(S[j]);}
  let pred=ps.reduce((s,p,i)=>s*(e[i]===0?(p-1)**3/(p*p*(p+1)):e[i]===1?1-1/(p*(p+1)):1),1);
  let sign=ps.reduce((s,p,i)=>s*(e[i]===0?(p-1)/(p+1):1),1);
  if(Math.abs(A*m/(Q*mass)-pred)>1e-10||Math.abs(B/mass-sign)>1e-10)throw Error("projection");
 }
}
```

Three archive lenses: [joined CRT orbit Smith law](https://github.com/eliottcassidy2000/math/blob/6a6a3c57e108d9d7f69457c19577e2d28da5fcb7/research/ramanujan-lonely-runner-joined-crt-orbit-smith-law.md) retains prime axes before combining invariants; [weighted partition Möbius projectors](https://github.com/eliottcassidy2000/math/blob/6a6a3c57e108d9d7f69457c19577e2d28da5fcb7/05-knowledge/results/session55_parker_fields_integer_lifts_20261025/weighted-crt/THEOREM.md) separate actual weighted fibers from their existence; [conditional squarefree cusp bias](https://github.com/eliottcassidy2000/math/blob/6a6a3c57e108d9d7f69457c19577e2d28da5fcb7/research/hardy-cusp-extreme-ratio-conditional-gcd-bias.md) shows why conditioning on survival must precede taking a parity bias. The peer's [13-trit adversarial-lift potential](https://github.com/eliottcassidy2000/each-problem/commit/55c66e3d72a37d06e4621316d0ea59f33db643cb) controls unseen lifts uniformly, in contrast to the optimal conditional observer here. Can a named bounded-cost adaptive prime query use a survival certificate more efficiently than a fixed modulus at equal worst-case cost? This is an explicit finite-model question, not RH progress.
