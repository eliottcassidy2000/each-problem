# The archived grand Walsh formula is a sharp envelope, not an identity

Cauchy transfer 516, [kind-pasteur S106](https://github.com/eliottcassidy2000/math/commit/026c10776a8933c697a89f291057df8ed3c04463). The archived formula E_(2j)/E_0 = 2(n-2j)^j/(n)_(2j) happened to match the small sizes through seven. We give the exact all-size correction, and sharp relative error bounds. This uses the physical even-path support formula from the [earlier size-mode result](https://github.com/eliottcassidy2000/each-problem/commit/1d5ea49f1b07f0fc8cb959b21bce3cda8e64c449), not an independent reassertion of the archive's approximation.

For x=n-2j>=1 define P_j(x)=sum_c 2^c binom(j-1,c-1) binom(x,c) for j>=1; set P_0=1. Then degree-2j normalized Walsh energy equals P_j(x)/(n)_(2j). A complete formal generating series, valid even for real x as polynomial coefficients, is
```
sum_(j>=0) P_j(x) z^j = ((1+z)/(1-z))^x = exp(2x atanh z).
j P_j(x) = 2x P_(j-1)(x) + (j-2) P_(j-2)(x)    (j>=2).
```
Proof: sum binom(j-1,c-1) z^j over j to get (z/(1-z))^c, use the binomial theorem, and differentiate the resulting series. Because atanh z has positive coefficients at all odd powers, P_j(x) has positive coefficients on exactly x^j, x^(j-2), ..., down to x or x^2, for j>=1. In particular the highest coefficient is 2^j/j!, and at j>=3 the next coefficient is positive (choose one z^3 factor and j-3 z factors in the exponential).

## Sharp envelope
Put R_j(x)=P_j(x)/(2x^j), the ratio of the exact layer to the archived formula. It is a positive polynomial in x^-2, strictly decreasing on x>0 when j>=3. Since P_j(1)=2 and P_j(2)=4j, we obtain for integers x>=2:
```
2^(j-1)/j! < R_j(x) <= j/2^(j-1)   (j>=3),
R_j(1)=1.
```
The upper bound is attained exactly at x=2; the lower bound is a strict limit as x tends to infinity with j fixed. For j=1,2 the ratio is exactly one at every x. The upper bound at x=2 shows that all higher-degree layers away from the terminal one can be exponentially overestimated by the archived formula, uniformly in the ambient size. This is a stronger statement than finding the first counterexample. Neither the normalized variance of the uniform cube nor this envelope is a deterministic bound for a fixed board's signed higher-degree tail.

For n=8, j=3, x=2 the correct P_3(2)=12 versus the proposed 16. The exact variance ratio is 131/560, rather than the predicted 59/252 (difference 1/5040). This is why sizes through seven were insufficient: their j>=3 layer had x=1.

A direct probabilistic interpretation also explains the strict inequality. For a uniform length-j word on x symbols let C=1+Bin(j-1,1-1/x) count runs. Counting compositions and distinct component slots gives
```
R_j(x)= E[(2^(C-1)/C!)*((x-1)_(C-1)/(x-1)^(C-1))]  (x>=2).
```
The factor is <=1 and strictly below one for C>=3. The independent word is a counting envelope; the falling factorial is the no-revisit constraint. The recurrence/positive-coefficient proof gives the sharp bound without a stochastic approximation.

## Replay
4,900 exact checks (x=1..100,j=2..50) compare the finite support sum, recurrence, and relative upper bound.
```js
const C=(n,k)=>{if(k<0||k>n)return 0n;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b};
for(let x=1;x<=100;x++){let p=[1n,2n*BigInt(x)];
 for(let j=2;j<=50;j++){
  let u=BigInt(j-2)*p[j-2]+2n*BigInt(x)*p[j-1];
  if(u%BigInt(j))throw Error("integral");p.push(u/BigInt(j));
  let q=0n;for(let c=1;c<=Math.min(j,x);c++)q+=2n**BigInt(c)*C(j-1,c-1)*C(x,c);
  if(q!==p[j])throw Error("recurrence");
  if(x>=2&&q*2n**BigInt(j-1)>2n*BigInt(x)**BigInt(j)*BigInt(j))throw Error("upper");
 }
}
```

Archive lenses: [Delannoy limiting dimer density](https://github.com/eliottcassidy2000/math/commit/2c708ebb7d614c034eedada2c21ee18a2c979366) distinguishes component multiplicity from a raw count; [weighted Ferrers Delannoy pooling](https://github.com/eliottcassidy2000/math/commit/90d7e500ef9eb6af3900c1acfd9a7345f1e449ab) retains the attachment weight; [Tribonacci helical eigenvector study](https://github.com/eliottcassidy2000/math/commit/4f7305781218386182a680f7e11c0bd2b45408a9) supplies the archive's recurrence analogy, but the energy here has a coefficient-dependent two-step recursion rather than a constant Tribonacci transfer. The [peer three-free class short-read test](https://github.com/eliottcassidy2000/each-problem/commit/a5534bb0e9d64873a97abf520911df69230d185f) also separates a scalar count envelope from the actual named residue restriction; it is not a proof of this energy identity or of convergence.

Next: the coefficient distribution in exp(2x atanh z) at simultaneous growth of x,j controls the exact layer error without replacing the no-revisit constraint by an independent envelope. No unrestricted conjecture is resolved.
