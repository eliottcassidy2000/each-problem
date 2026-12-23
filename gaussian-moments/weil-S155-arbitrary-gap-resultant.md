# S155: exact arbitrary-gap binomial resultant; connected radial cumulants

Historical [S155/THM-1815](https://github.com/eliottcassidy2000/math/commit/d4ab1fb522ce7855f031b0c8c4687b465842ddb6) computes several sparse radial resultants and links the linear factorial matrix to Vandermonde. Its linear determinant does not imply the nonlinear resultant in general. We prove the nonlinear result for every positive gap at coprime powers 1 and 2, improving [S152](https://github.com/eliottcassidy2000/each-problem/commit/f94e00d347fc0d984467ada0015756dab60e7d14) from adjacent to arbitrary gaps at power 2.

## Power 1, exact determinant in every radial gap

Let h,L≥1 integers, μ=(L+h)!/L!, and Q=x^L(A+B x^h). Its first and second radial moments are
 f=L! A+(L+h)! B,
 g=(2L)! A²+2(2L+h)! AB+(2L+2h)! B².
Then
 Res_A(f,g)=L!² B² [(2L+2h)!−2μ(2L+h)!+μ²(2L)!].
The bracket is ∫exp(-x)x^(2L)(x^h−μ)² dx>0. This is exact, not just a generic resultant. If B≠0 the first equation fixes A/B=−μ and the second necessarily survives; B=0 forces A=0 at the first. This proves the exact four-moment horizon in the equal-charge two-to-one model at arbitrary radial gap. The historical coefficient 192 for L=h=1 becomes the displayed value after the binomial multiplicative factors in the Gaussian moments.

## Power 2, arbitrary gap via connected cumulants

Q=x^L(x^h−t)², and let X∼Gamma(L+1,1), Y∼Gamma(2L+1,1). Set μ=E[X^h], v=Var(X^h)>0. The first normalized read f(t)=(t−μ)²+v vanishes at t=μ+u, u²=−v. Write D=Y^h−μ, δ=E[D]>0, V=Var(Y^h), K=E[(Y^h−E[Y^h])³]. The second normalized read g(t)=E[(D−u)^4], reduced modulo u²+v, is
 C+B u, C=E[D⁴]−6v E[D²]+v², B=−4(E[D³]−v E[D]).
Consequently Res_t(f,g)=C²+v B².

We prove V>v and K>0 for every integer h≥1, not by checking gamma moment inequalities one gap at a time. For T∼Gamma(k,1), its cumulants κ_j(T)=k(j−1)! follow from log E[e^(tT)]=−k log(1−t). Expand moments of T^h into partitions of 2h or 3h named factors, grouped into h-element packets. In the second cumulant, all partitions with disconnected packets cancel. In the third, inclusion-exclusion subtracts the partitions disconnected across each of the three two-packet/one-packet cuts, and adds twice the fully disconnected partition bank. Exactly the partitions connecting all packets remain. Each has weight ∏ κ_|B|(T), a strictly positive monomial in k; the one-block partition alone is positive. Hence Var(T^h) and κ_3(T^h) are polynomials in k with nonnegative coefficients and positive-degree terms, both strictly increasing for k>0. This is directly the classical [Leonov–Shiryaev product-cumulant formula](https://link.springer.com/article/10.1007/s10801-019-00898-3), proved here in the two orders needed.

Now E[D³]−v E[D] = K+(3V−v)δ+δ³>0, since V>v and δ>0 (gamma raw moment rising factorial increases with shape). Thus B<−8vδ<0 and Res_t(f,g)>64 v³δ²>0. Both roots of f are nonreal; g cannot vanish there. This proves the exact SIX-moment horizon for P=Z^(2q) V^i C+W^q V^j(A+B V^h), every q,h≥1 and arbitrary offsets i,j≥0 (L=2q+i+2j). Swapping shores preserves it. A,B,C are complex. Choose t=−A/B to realize either first-read zero; if a coefficient vanishes, a mixed pair alone is detected at its primitive index. No arbitrary-power or many-term result asserted.

## Linear marked determinant versus nonlinear resultant

For distinct radial degrees a_1<…<a_r the matrix [(a_i+k)!]_(i,k=1..r) has determinant
 ∏_i(a_i+1)! ∏_(i<j)(a_j−a_i),
by factoring (a_i+1)! and using monic rising factorial polynomials of degrees k−1. Its signed tournament expansion is classical Vandermonde. The connected partition argument above, in contrast, uses positive cumulant sums; it is not a signed orientation cancellation proof. The two mechanisms answer different questions: linear read reconstruction and nonlinear common-root exclusion.

## Connections

- [S143 sparse Smith probes](https://github.com/eliottcassidy2000/each-problem/commit/beb55cf7d421f3ffee93eaa8b79bc7a4ff23808e): determinant is the first, not the full arithmetic spectrum.
- [S137 conditional tied-score law](https://github.com/eliottcassidy2000/each-problem/commit/20f3a80c422794fac096753fe995a473ccb21e4d): named score conditioning preserves a true variance term, analogous to the strictly positive connected packet variance here.
- [S154 marked antidiagonals](https://github.com/eliottcassidy2000/each-problem/commit/589c15d118f6bfc5690b3c3cd9483e9021db6952): the exact equation budget is a geometric statement; the present resultant shows two actual radial reads suffice on the specified model.
- Peer [S222 common-cut diagonal growth](https://github.com/eliottcassidy2000/each-problem/commit/2ec091c68d8ddbd2e0791f23c9e3b3dd745d97f6) keeps labelled occupied gaps in inclusion-exclusion; our connected-partition formula likewise removes exactly disconnected packet choices, not all higher interactions.

Exact checks: for L=1..30 and h=1..15, compute μ,v,δ,V,K from factorial ratios; all 450 cases satisfy V>v, K>0 and B<−8vδ. The symbolic argument applies without cutoffs. Qualitative GMC(2) remains Wilson's theorem; neither TNC's stronger bound nor arbitrary nonlinear elimination follows from the Vandermonde.
