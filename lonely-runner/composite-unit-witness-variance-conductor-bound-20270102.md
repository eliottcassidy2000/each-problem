# Composite-denominator random witness variance: a multiplicative-order correction

Chronological transfer 2565. The manifest S44 metadata commit f5d90f542ff92d78219f5fd23d8503fa7db64d37 returns no content; the actual [S44 close](https://github.com/eliottcassidy2000/math/commit/487e05468287cdfbb0ab8d55e7e6d0944b10d866) and [totient source artifact](https://github.com/eliottcassidy2000/math/commit/5cd94ef8262ecbda4d290f0b59e9ab7856f46065) give the substantive record. The small-denominator killing rule is correct: for reduced a/b, b<=Q, a speed s kills it at threshold 1/Q iff b|s. But this is not an exact formula for maximum clearance at arbitrary denominators. Also sum phi(b)/b^2 diverges logarithmically; a totient density alone does not imply a universal positive safe-neighborhood mass. We extend the [prime-only random residue variance law](https://github.com/eliottcassidy2000/each-problem/commit/6ebfdb4cab610e6c3061eddd17c04a7b7d0b28b6) to actual composite denominator units, including fixed smooth-axis towers.

## 1. Exact random unit model

Fix k>=2 and Q>2 (use Q=14 for the physical threshold). For arbitrary denominator b, write U_b=(Z/b)^*, q=phi(b), G_b={x in U_b: ||x/b||>=1/Q}, mu_b=|G_b|/q. Choose k independent uniform labels in U_b. Let X count primitive good times a in U_b (all k products in G_b), and c_b(r)=|G_b intersect r G_b|/q for r in U_b.

Then E X=q mu_b^k, E X^2=q sum_r c_b(r)^k, and sum_r c_b(r)=q mu_b^2. By the exact centered Taylor identity, whenever mu_b>0,

Var(X)/(E X)^2 <= k(k-1)/(2 mu_b^(k+2) q) * sum_r (c_b(r)-mu_b^2)^2.

Cauchy-Schwarz bounds P(X=0) by 1-(E X)^2/E X^2, hence by this relative variance. The same formulas as at prime p survive only because we sample both runner labels and tested numerators in the unit group.

## 2. Bounding composite correlation with all conductor axes retained

For m>=1 let I_m be the good interval indicator on the FULL additive group Z/m (include zero only if good, which it is not here), and put C_m(r)=(1/m) sum_{x mod m} I_m(x) I_m(rx) for unit r modulo m. Möbius removal of nonunits gives the exact identity on U_b

c_b(r)=(1/phi(b)) sum_{m|b} mu(b/m) m C_m(r mod m),

where mu in the sum is the arithmetic Möbius function. Indeed expand 1_{gcd(x,b)=1} by its divisor sum and substitute x=(b/m)y; the good fractions are y/m. This is the correct multiplicative bridge, rather than identifying unrelated signs with an unexplained recursion.

Normalize additive Fourier on Z/m by 1/m. A nonzero frequency h of additive conductor l=m/gcd(h,m) is h=(m/l)u with u a unit mod l. Since I_m is an interval, its coefficient has modulus <=1/[m |sin(pi u/l)|]<=l/(2m distance(u,l Z)). Thus within the conductor-l orbit the ell^(4/3) norm of the additive coefficients is at most (l/m) S0^(3/4), where S0=2^(-1/3) zeta(4/3)<=2^(5/3). Additive orthogonality splits the nonprincipal part of C_m into the marked conductor-l correlations
sum_(u in U_l) I_hat((m/l)u) I_hat(-(m/l)u/r).
For a group correlation the counting-measure ell^2 norm is <= product of the two ell^(4/3) norms, by Hölder (2,4,4) followed by summation over the multiplier, as in the prime proof. It is therefore <=sqrt(32)(l/m)^2 on U_l. Reduction U_b -> U_l is surjective (CRT prime-power lifting), so lifting multiplies the counting-measure norm by sqrt(phi(b)/phi(l)). Centering by the actual U_b mean can only reduce each norm. Triangle inequality in the Möbius sum yields

||c_b-mu_b^2||_2 <= sqrt(32)/sqrt(phi(b)) * sum_{m|b} |mu(b/m)| m * sum_{l|m,l>=2} (l/m)^2 /sqrt(phi(l)).

Use phi(l)/l >= phi(b)/b for l|b. Dropping |mu| gives
sum_{m:l|m|b} 1/m <= (1/l) sigma_(-1)(b/l),
and the resulting outer expression is bounded by

sqrt(32) * (b/phi(b)) sum_{d|b} d^(-1/2) sigma_(-1)(d)
<= sqrt(32) * (b/phi(b)) sigma_(-1/2)(b) sigma_(-3/2)(b).

The last inequality expands d into a product and drops the product-divisibility restriction. All norms here are unnormalized counting norms on the named group; the denominator phi(b) belongs at the last variance step.

Combining proves the uniform explicit bound

P(X=0) <= [16 k(k-1)/mu_b^(k+2)] * b^2/phi(b)^3 * [sigma_(-1/2)(b) sigma_(-3/2)(b)]^2,

or 1 if the bound is larger than 1. This controls prime powers and the multiplicities of the nonunit conductor orbits, without assuming that all additive frequencies are primitive.

Elementary unit interval inclusion-exclusion gives mu_b=1-2/Q+O(tau(b)/phi(b)). In particular for fixed Q it is bounded away from zero at large b. Since b/phi(b)=b^{o(1)}, sigma_(-1/2)(b)<=tau(b)=b^{o(1)}, and sigma_(-3/2)(b)<=zeta(3/2), the random failure bound is b^(-1+o(1)) as arbitrary b grows. More specifically if the number of distinct prime factors is bounded, all divisor factors in our bound are bounded by products over the same number of smallest primes, and P(X=0)=O_(k,Q,omega-bound)(1/b). This includes every fixed smooth-axis tower, with no logarithmic loss even on arbitrary powers of a small fixed prime. No claim that these are exact asymptotics for failure probabilities.

## 3. Finite replay

For b=14,32,81,125,343,512,840,1024,2048,2187,2310,3125,4096,5005,8192 and k=13,Q=14, exact integer counts of |G_b intersect rG_b| for all units r verify sum_r c_count=|G_b|^2. The exact Cauchy-Schwarz failure bounds (shown numerically) include:
b=32:0.2745844; b=343:0.04671972; b=512:0.03911843; b=840:0.06507862; b=2187:0.00851505; b=3125:0.00549391; b=5005:0.00545003; b=8192:0.00267379. Composite denominators can have larger constants than the prime model, as expected.

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
for(const b of [14,32,81,125,343,512,840,1024,2048,2187,2310,3125,4096,5005,8192]){
  let U=[],G=[],F=new Uint8Array(b);
  for(let a=1;a<b;a++)if(gcd(a,b)===1){U.push(a);if(14*Math.min(a,b-a)>=b){G.push(a);F[a]=1}}
  let sum=0n,powSum=0n;
  for(const r of U){let c=0;for(const a of G)c+=F[r*a%b];sum+=BigInt(c);powSum+=BigInt(c)**13n;}
  if(sum!==BigInt(G.length)**2n)throw Error("count");
  console.log(b,1-Number(BigInt(G.length)**26n)/Number(powSum*BigInt(U.length)**12n));
}
```

## 4. The actual totient-floor correction

The archived count Phi(14)=64 includes the unique circle root with denominator 1, hence 63 nonzero reduced circle points. Via phi(n)=sum_(d|n) mu(d)n/d,
sum_(b<=Y) phi(b)/b^2 = sum_(d<=Y) mu(d)/d^2 * H_floor(Y/d) = (log Y)/zeta(2)+O(1),
since the sum of log(d)/d^2 converges. Thus an unqualified fixed 1/b^2 weight is not a convergent unit-density proof. There is a genuine disjoint circle interval construction: give each reduced fraction of denominator b<=Y a radius 1/(2bY). Two distinct such points a/b,c/d have circular distance at least 1/(bd), and the radii sum to (b+d)/(2bdY)<=1/(bd). These interiors are disjoint and their total length sum phi(b)/(bY) tends to 1/zeta(2) by Möbius summation. They are unmarked Farey neighborhoods, NOT automatically safe for any physical speed set. A physical safety margin and boundary slopes would still need separate control.

For b<=Q every unit numerator survives iff b divides none of the literal speeds. Above Q, nonzero residues can themselves be unsafe; those marked multiplier correlations are exactly what the random composite model measures. Independence across coprime whole moduli holds on their full CRT unit product, not on a small fixed integer bank. No deterministic LRC implication, Sierpiński prime witness, or exact interpretation of the user's tournament recursion sizes follows.
