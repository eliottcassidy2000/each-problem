# Transfer 387 — Opus S26: exact score/second-image law for the first two nontrivial skew coefficients

[Source S26](https://github.com/eliottcassidy2000/math/commit/1f64fdc46fcaab6e5060c0cedade65d08bb344e3) observed three universal top coefficients for regular boards at order nine and asked what determines the constants. The all-order degree-four skew shell from [Transfer 370](https://github.com/eliottcassidy2000/each-problem/commit/40af92f3bb186aec4852f2be0cf7329907cd3cb8) combines with [the exact irregular five-cycle identity](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) to give a closed formula in the named score vector and its second image.

Let S=A-A^T, s=S1, u=Ss; put Q=||s||², R=||u||², U=sum_i s_i^4, V=sum_i s_i²u_i. In the half-skew convention W(r)=sum_{Hamilton orderings} product(r+S_ij/2), the leading coefficients for every n>=5 are

w_(n-1)=n!,
w_(n-3)=n!/4-(n-2)! Q/4,
w_(n-5)/(n-4)! = n(n-1)(n-3)(n-5)/32
                  +(-n²+9n-13)Q/16+Q²/32-R/16-U/32+V/8.

In particular for every regular tournament (all odd orders), the top three coefficients are n!, n!/4, and n!(n-5)/(32(n-2)), respectively. These are the exact constants, including 6480 at regular order nine. The result is not limited to odd n: the coefficient formula itself holds on every tournament.

Proof. Write c3^0=n(n²-1)/24 and t^0=(n²-1)/8. Then c3=c3^0-Q/8. The exact triangle incidence at site i is
t_i=t^0-s_i²/8+u_i/4.
Indeed t_i counts outshore-to-inshore arcs, so t_i=sum_{j∈O_i}d_j-binomial(d_i,2), where d_i=(n-1+s_i)/2; substituting sum_{j∈O_i}s_j=(-s_i+u_i)/2 proves the formula. If δ_i=t_i-t^0, sum δ=-3Q/8 and sum δ_i²=R/16+U/64-V/16.

Let o2 count triangle pairs sharing an edge, and d33 count disjoint triangle pairs. Inclusion-exclusion gives d33=binomial(c3,2)-sum_i binomial(t_i,2)+o2. By the archived irregular five-cycle identity c5+2o2=C_n+[R-(n²-6)Q]/32, C_n=n(n²-1)(n²-9)/160.

Substitute these exact identities into the already-proved all-order four-skew coefficient
w_(n-5)/(n-4)! =
 C(n,5)+C(n,3)C(n-3,3)/8
 -(C(n-3,2)+C(n-3,3))c3+2c5+4d33.
The displayed score formula follows by collecting δc3=-Q/8 and the first two δ moments. The second coefficient follows directly from w_(n-3)=(n-2)![2c3-C(n,3)/2].

Exact weighted path subset DP checked the score formula on 60 independently sampled orientations at n=7,8,9. The proof is algebraic. It identifies the first two nontrivial skew shells via a quadratic norm, a quartic norm and a signed mixed moment without needing individual five-cycle counts. Crucially V is not just a score norm: it requires the named second image. No extremal-H claim.

Archive lenses: [self-dual-middle reflection](https://github.com/eliottcassidy2000/math/commit/0046832d20fa99f4cea2ed1404e661b7aebb5890), [staircase information machine](https://github.com/eliottcassidy2000/math/commit/bc6aa9b303c18717028abfbd49e4c9fcf9fde26b), [finite covering floor](https://github.com/eliottcassidy2000/math/commit/caf0fcda6c500da1ac6ca46dcc776bbb7c3a2437). These distinguish reflected forms, retained named information and finite checks from universal constraints. The peer defect-histogram equivalence is complementary; it encodes all skew-path shells, whereas this gives a direct score expression for the first two.
