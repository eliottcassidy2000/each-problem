# Four-form large-cutoff Laplace mod-Poisson law

Deduction from the [exact-order uniform mixer](https://github.com/eliottcassidy2000/each-problem/blob/0698117259fdd6d3ec13265efb6b31082052fe16/chan-pak/lagrange-exact-order-uniform-mixing-and-almost-prime-hamilton-counts.md) and [four-factor Gaussian law](https://github.com/eliottcassidy2000/each-problem/commit/e449579981b259625a8ce199bcab1ae6d6345c29). Read the published proofs; this is conditional on their stated uniform orbit/mixing theorem, not an independent expansion-theorem verification.

Let L=(H,H+2K,H+4K,H+8K) from the uniformly sampled exact-cost n words, and W_i=sum_{3<=p<=y}1_{p|L_i}. Put y=exp(n/(log n)^(1/4)). Then uniformly for z in the REAL closed cube [0,1]^4,
```
E product_i z_i^W_i = (1+o(1)) product_{3<=p<=y} F_p(z),
F_p(z)=E_orbit product_i z_i^1[p|L_i].
```
The convention 0^0=1 is used. This larger cutoff and relative error on the negative Laplace orthant are complementary to complex-disk Taylor estimates at smaller cutoffs.

For p>=5 exactly one vanishing form has probability p/(p^2+p+1) for each i, and all four vanish with probability 1/(p^2+p+1), because simultaneous distinct-form zeros imply H=K=0 and the primitive triple has E nonzero. Thus
```
F_p(z)=1+(p sum_i(z_i-1)+(product_i z_i-1))/(p^2+p+1).
```
At p=3 the coefficients 2 and8 coincide, so use the three groups z_0,z_2,z_1 z_3 and the same formula with the sum over those groups. At p=2 all physical counts are odd. All local factors are uniformly positive on the real cube: for instance the event K=0,H nonzero suffices. The normalized Euler product
```
product_{p>=3} F_p(z) exp(-sum_i(z_i-1)/p)
```
converges uniformly and to a positive continuous function on the real cube by O(p^-2) local errors. Equivalently the law has a real Laplace mod-Poisson normalization with intensity sum_{3<=p<=y} 1/p.

## Relative-error proof at the enlarged cutoff

At each prime define b_p=1-product_i z_i^{1[p|L_i]}. Because z_i in [0,1], b_p in [0,1] even for actual, dependent physical words. Split the primes into blocks y^(2^(-j-1))<p<=y^(2^-j), stopping when all primes >=3 are covered. Let
```
k_j=2(K+j), K=ceil(log log n),
I_j=product_{p in block j}(1-b_p),
U_j=sum_{S subset block j, |S|<=k_j} (-1)^|S| product_{p in S} b_p,
E_j=sum_{|S|=k_j+1} product_{p in S} b_p.
```
Bonferroni holds even for these real b_p: regard the product as the probability of zero successes in independent auxiliary Bernoulli trials with parameters b_p, and condition on the actual word. Thus 0<=I_j<=U_j and 0<=U_j-I_j<=E_j. Telescoping gives
```
product U_j - sum_j E_j product_{l!=j} U_l <= product I_j <= product U_j.
```
All expanded terms depend on residues modulo d=product_{p in S}p with log d <= log y * sum_j (k_j+1)2^-j = O(K log y)=o(n). To compare expectations, expand b_p using
```
1-product_i(1+(z_i-1)1[p|L_i]).
```
There are at most 15 nonempty monomials per prime, each coefficient <=1 in absolute value. For a fixed prime support S the block expansion selects it at most once in U and at most once among all exceptional-block terms, since an exceptional block is identified by |S cap block|=k_j+1. Thus the total coefficients at modulus d are bounded by 2*15^omega(d)<=2d^3. The uniform mixer error summed over d<=exp(o(n)) is exponentially small. The comparison is uniform in z.

In the independent prime model E b_p<=sum_i P(p|L_i)<=4/p up to an absolute constant, every block total <=B by the same prime reciprocal block estimate used in the source mixer. Block product mean P_j=product_{p in j}F_p is bounded below by an absolute c>0, uniformly in n,j,z: use log F_p>=-2 E b_p for large primes and treat finitely many small primes via their positive local factors. Independence gives E E_j<=B^(k_j+1)/(k_j+1)!. Therefore for the upper product
```
1 <= (product_j E U_j)/(product_j P_j)
   <= exp(sum_j c^(-1) B^(k_j+1)/(k_j+1)!) = 1+o(1),
```
and the subtracted exceptional sum is o(product P_j) by the same convergent factorial tail, since K tends to infinity. CRT independence is used only for the model; the actual expectations were compared by the mixer. Finally the main product is at least inverse-polynomial in n (local factors >=1-C/p for large p, sum 1/p=O(log log y)); the exponentially small mixer error is negligible relatively.

At z=0, this proves the precise relative asymptotic for simultaneous absence of all four small-prime factors up to y, of order (log y)^-4 by Mertens. At this cutoff the omitted factors on any of the four forms are deterministically O((log n)^(1/4)), by their exponential height bound. This does NOT provide a global full-omega mod-Poisson law: multiplying by z_i raised to the omitted counts can alter relative Laplace asymptotics, particularly at z_i=0. Nor does it prove bounded Omega at this asymptotically larger than polynomial but subexponential sieve cutoff. A fixed epsilon n log-cutoff retains only a fixed Bonferroni order, and relative convergence then requires additional ideas.

The exact-zero local factor and the distinction between independent prime events and simultaneous marked-state tests are the significant bridge. No primality or integer surjectivity is claimed.

## Multiplicities at the same enlarged cutoff

The real-cube proof also handles the sum of all valuations at primes p<=y (rather than just distinct prime indicators). Let V_i=sum_{3<=p<=y} v_p(L_i), and let F_p^Omega be the expectation of product z_i^{v_p(L_i)} under the primitive p-adic triple law. Then uniformly z in [0,1]^4,
```
E product z_i^V_i = (1+o(1)) product_{3<=p<=y} F_p^Omega(z).
```
Here is the required precision refinement. Fix A>10. For primes p<=n^A retain valuations up to a_p=ceil(3A log n/log p); for p>n^A retain at most 1. Under the uniform p-power orbit law, a primitive unit-coefficient linear form satisfies P(p^j divides L_i)<=2/p^j. The probability that any truncated valuation differs from the full valuation up to y is thus O(n^-A)+exp(-Omega(n)), by the union bound on p>n^A at p^2 and on p<=n^A at p^(a_p+1). There are at most y tests, each modulus <=max(y^2,n^(5A))=exp(o(n)); the uniform mixer error is exponentially small. The same estimate holds in the independent prime model. The generating monomial is in [0,1], so these errors are negligible relative to the at-least-inverse-polynomial main product (in fact the zero-event product is of order (log y)^-4).

The Bonferroni comparison now expands each capped single-form factor as
```
z^min(v,a)=1-(1-z)sum_{j=1}^a z^(j-1) 1[p^j divides L].
```
Its nonconstant coefficient absolute sum is <=1, so b_p's expanded coefficient absolute sum remains <=15, regardless of a_p. The only change in the modulus bound is at small p: each selected small prime contributes log(p^a_p)<=4A log n instead of log p; the total number of selected primes in a block-truncated product is O((log n)^2) because there are O(log n) blocks and k_j=O(log n). Thus the total additional log modulus is O_A((log n)^3)=o(n). Even if many expanded terms share a modulus, the coefficient absolute sum for a fixed prime support d is still <=2*15^omega(d), and all resulting moduli are exp(o(n)); the same exponential comparison error follows. The expectation of b_p is bounded by 4P(p divides L_i)=O(1/p) as before, so the model's factorial-tail relative approximation works unchanged. This prices actual prime-power precision without treating every p as having the largest exponent.

For p>=5, write Z=product z_i and R_i=z_i(1-1/p)/(1-z_i/p). The unrestricted Haar pair (H,K) has generating function [1-(4p-3)/p^2+ (p-1)/p^2 sum_i R_i]/(1-Z/p^2), by the four nonzero zero-lines and recursion on the common zero. Conditioning on primitive triples subtracts the scaled all-divisible contribution Z/p^3 and divides by 1-p^-3. Therefore the exact ratio F_p^Omega differs from the distinct-factor local polynomial by O(p^-2) uniformly on the cube. The p=3 factor must retain the actual p-adic forms (two coalesce mod 3 but not over Z_3). It is simply the corresponding primitive Haar expectation; finite exceptions do not affect convergence. The entire truncated multiplicity Euler product has the same first-order normalization. Full Omega remains outside this result.
