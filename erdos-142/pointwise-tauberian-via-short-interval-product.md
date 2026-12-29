# A pointwise Tauberian bound for the actual signed power errors

The [dossier's issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) states the equivalence between the joint signed means and the relative asymptotic. Here is a direct, quantitative first step, applying to *each* signed mean separately and removing the exceptional shells in the [earlier density-one comparison](https://github.com/eliottcassidy2000/each-problem/commit/012481ae8e1ec766e93d2f914ff935b344c55d81).

Fix p=2 or 3, and fixed d,B, with f positive in the tail as in the dossier. Let M_p(N) be the signed arithmetic mean through N, and eta(N)=sup_{X>=N}|M_p(X)|. For any 0<theta<1, when eta(N) is small,
```
|E_p(N)| <= C_{p,d,B,theta} [ eta(N)^(theta/(1+theta)) + N^(-theta) ] .
```
In particular M_p -> 0 forces E_p -> 0 at every scale, and hence also forces the unsigned arithmetic mean of |E_p| to vanish. No simultaneous two-power assumption is needed for this step.

## Local modulus from actual AP-free sets

Write R(n)=r_3(n). Split an interval to obtain R(n+h)-R(n)<=R(h). Conversely, place an extremal h-carrier in the low digits and an extremal q-carrier in the high digits, with base 2h and q=floor(n/(2h)). A nonconstant 3-AP would have low-digit defect with absolute value at most 2h-2, so reducing modulo 2h makes its low defect zero; its high defect is then zero as well. Both carriers are AP-free, so all three points would coincide. This gives R(n)>=R(h)R(q) when q>=1. Consequently
```
0 <= log R(n+h)-log R(n) <= log(1+1/R(q)).
```
For 0<h<=n/4, q>=n/(4h). The elementary consequence R(q)>=c_theta q^theta of Behrend's lower bound therefore gives |f(n+h)-f(n)|<=C(h/n)^theta, including the changes in log n and log log n. This works at every large n, including record lengths; no bound on how common extremizers are is used.

For nearby m>=n and p fixed, apply the same modulus to the three integer bases n, n^p, n^(p²), as (m^j-n^j)/n^j<=C_p(m-n)/n for j=1,p,p² and m/n near 1. Also f(n^p)/f(n) is uniformly bounded by the fixed-p no-carry product; explicitly use p digits in base n, each drawn from a maximum set in [0,ceil(n/2)), and R(n)<=2R(ceil(n/2)). The change in the quadratic quotient y²/x is bounded by a constant times |Delta x|+|Delta y| when y/x is bounded at both endpoints: the line segment stays in the same cone, on which its two partial derivatives are bounded. Thus, for 0<=m-n<=delta_0 n with fixed small delta_0,
```
|E_p(m)-E_p(n)| <= C ((m-n)/n)^theta .
```

## Unaveraging

Average over (N,N+h] for h=floor(delta N), 2/N<=delta<=delta_0. The pointwise modulus differs from that average by at most C delta^theta. The average equals ((N+h)M_p(N+h)-N M_p(N))/h and its absolute value is O(eta(N)/delta). Choose delta=max(2/N,eta(N)^(1/(1+theta))). This proves the claimed bound, with the floor harmless. The step cannot estimate the signed mean itself; it shows cancellation across narrow multiplicative windows cannot hide a nonvanishing signed error when the full prefix mean goes to zero. We do not claim either mean or the asymptotic.

Archive links: [L² versus L¹ discrepancy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22864-L22870) separates an averaged signal from a local one; [two-case witness floors](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50714-L50720) suggest matching the two regimes; [unit-excess product incidence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70267-L70273) preserves the integer carry rather than an averaged product. Compare the [two-shift local rigidity pass](https://github.com/eliottcassidy2000/each-problem/commit/613f8ca9360e5506f6b6f744dec69d9a933c71f1), which treats normalized curvature rather than unweighted prefix means.
