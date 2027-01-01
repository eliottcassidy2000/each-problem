# Finite quota weak independence: exact minimum positive likelihood ratio
2027-01-01. Extends Riemann's physical rooted width-shell P5 witness threshold (https://github.com/eliottcassidy2000/each-problem/commit/827b90000b8a1deff5f92fd768c7959c46da1ff2). This is a finite conditional-width law, not a proof of Glazer's infinite prognostic statement.

Let N binary sites be uniformly distributed subject to exactly k ones, and suppose 1<=k<=N/2 (swap colors otherwise). Let two disjoint named banks A,B have a,b>=1 sites and a+b<=N. For patterns P,Q with positive individual probability define
    R(P,Q)=Pr(P,Q)/(Pr(P) Pr(Q)).
Then the exact minimum over patterns is
    R_min(a,b)= [(N)_a (N)_b/(N)_(a+b)] * [(k)_(a+b)/((k)_a (k)_b)]
if a+b<=k, and R_min=0 if a+b>k. Here (x)_r is falling factorial. Thus all minority-one patterns are the worst possible pair whenever the support threshold has not yet been crossed.

Proof. If P has r ones and Q has s ones, the exact hypergeometric probability ratio is the common N-factor times
    (k-r)_s/(k)_s * (N-k-a+r)_(b-s)/(N-k)_(b-s).
When a+b<=k all patterns are attainable. The first ratio is product_{j=0}^{s-1}(1-r/(k-j)), at least product_{j=0}^{s-1}(1-a/(k-j)). The second ratio is product_{j=0}^{b-s-1}(1-(a-r)/(N-k-j)), at least product_{j=0}^{b-s-1}(1-a/(k-s-j)): its numerator loss is <=a and denominator >=k-s-j, since N-k>=k. Their product is at least (k-a)_b/(k)_b, with equality for r=a,s=b. If a+b>k choose individually allowed patterns containing min(a,k),min(b,k) ones; both are feasible (their zero demands do not exceed N-k), but their combined ones exceed k. So ratio zero.

## Quantitative scale
If k/N→theta∈(0,1/2] and a+b=o(N), then
    log R_min = -ab(1/k-1/N) + O_theta(ab(a+b)/N²).
This comes directly by expanding the exact product
    R_min=prod_{j=0}^{b-1} (1-a/(k-j))/(1-a/(N-j)).
In particular:
* if ab=o(N), the worst joint/product ratio tends to 1;
* if a/sqrt(N)→A and b/sqrt(N)→B, it tends to exp(-AB(1/theta-1));
* if ab/N→infty, while a+b=o(N), it tends to zero even though all pairs of patterns are still strictly possible.
This locates the square-root scale where quantitative weak independence fails, long before the linear size needed to witness strict support incompatibility.

## Many disjoint banks
For bank sizes a_i, total T<=k, the minimum ratio of joint pattern probability divided by the product of individual probabilities is
    [(prod_i (N)_(a_i))/(N)_T] * [(k)_T/prod_i(k)_(a_i)].
Apply the two-bank bound successively, treating the previous banks' combined pattern as one bank; the common factors telescope. All-minority patterns attain equality simultaneously. If T>k each bank demanding its maximum feasible number of ones yields total >k (assuming at least two nonempty banks), so the minimum is zero. At fixed number of banks and T=o(N), the first logarithmic loss is -(1/k-1/N) sum_{i<j} a_i a_j, with O_theta(T^3/N²) error.

The family in the peer's root-transitive-width problem has exactly such a uniform quota on transformed half-bits, so these formulas apply to its actual named projections at every finite order. This does not give the same ratio for nontrivial internal modules unless their conditioned bit law is separately proved to be a uniform quota.

Archive lenses: finite score corrections dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8, Pascal boundary layers e13c4223c944e5a7c8c9e542522393d0ea2d20d9, marked Vandermonde 25155afa4b2099c7e80367009c7b0e8de3f83a95.
