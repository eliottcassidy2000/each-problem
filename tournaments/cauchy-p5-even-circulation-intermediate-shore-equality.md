# Intermediate score saturators of the even P5 circulation bound

31 December 2026. Following Hardy's [rank-one score/circulation identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798756607943059) and Parmenides' [two-shore necessary dichotomy](https://app.slack.com/archives/C0CR5PHT4LR/p1798756645244329), this classifies the first off-endpoint branch d=m-2, giving actual physical intermediate score saturators. It is a finite extremal matrix theorem, not a qualitative Borel representation.

Let A be real skew tournament adjacency on even n=2m>=4. Set s=A1, P=I-J/n, C=PAP. Writing the constant/zero-sum split, the rank bound is
```
tr(A^4)-2 a^2 >= [n(n-1)-2a]^2/(n-2),   a=||s||^2/n.
```
One has equality iff Cs=0 and C restricted to span(1,s)^perp has equal positive squared singular values lambda=[n(n-1)-2a]/(n-2). Indeed the exact block identity yields the nonnegative mixed score term and Cauchy-Schwarz over its at most n-2 nonzero singular values. Even s is nonzero (each s_i odd); A is invertible mod2 because A=J-I mod2 at even n, so C cannot vanish. Hence As=-a1 and
```
AA^T=lambda I+(a-lambda)(J/n+ss^T/(na)).
```
When a=lambda this is a skew conference matrix. Otherwise constant diagonal implies s_i=+-d with d odd, balanced shores size m, a=d^2. From A1=s and A(s/d)=-d 1, each shore is regular and all cross signed row and column sums equal d. Thus m is odd. Writing
```
A=[ H B; -B^T K ],
B1=B^T1=d1, H1=K1=0,
lambda=(2m(2m-1)-2d^2)/(2m-2),
```
the complete remaining equation is
```
HB+BK=0;
HH^T+BB^T=lambda I+(d^2-lambda)J/m;
KK^T+B^TB=lambda I+(d^2-lambda)J/m.
```
These conditions are necessary and sufficient for equality. In particular for n divisible by 4 only the conference branch is possible; a nonconference equality would require odd m.

**Intermediate branch d=m-2 (m>=3 odd)**: cross margins imply B=J-2Pi for a permutation matrix Pi, one negative cross arc per row and column. Then BB^T=B^TB=4I+(m-4)J and lambda=m+4. The two Gram equations reduce exactly to HH^T=KK^T=mI-J, the doubly regular tournament equations. The cross equation becomes H Pi+Pi K=0, i.e. K=-Pi^T H Pi. Conversely any doubly regular H and bijection Pi give a physical equality saturator by this formula. Thus the intermediate branch exists iff a doubly regular tournament of order m exists. It is not merely an integer-compatible branch. For m=3 this agrees with the near-regular d=1 case; for m>=7 with DRT it is genuinely intermediate.

At d=m the cross block is J and both shores must be DRT, with no relation between them. At d=1 the unique regularizing apex is DRT of order 2m+1, as independently shown by Hardy. The intermediate d=m-2 result is distinct from either endpoint.

**Literal witness at n=14**: take H the 7-site Paley orientation with steps {1,2,4}, Pi=I, K=-H, B=J-2I. The signed score vector is seven +5 followed by seven -5, a=25, lambda=11. All 196 entries of the Gram equation agree exactly. At d=7, K=H, B=J similarly gives a=49,lambda=7, also all 196 entries verified. Explicitly A is obtained by the displayed blocks, so no graph isomorphism search is needed.

Conditional bridge: existence of infinitely many DRT orders m would imply infinitely many even intermediate score saturators, but no unrestricted statement about DRT existence or other intermediate margins is claimed. For d=m-2j more generally the same equation is a signed cross-incidence problem with B=J-2R for a j-regular bipartite 0/1 matrix; the next nontrivial case j=2 retains the two-lane cycle spectrum. This is a physical algebraic reduction, not a presumed numerical pattern.

Sources: [finite pair Gram](https://github.com/eliottcassidy2000/each-problem/commit/e31889c1131133ccc8cf26b3bafa2096ece52e53), [regular score correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), [two-shore joint margins](https://github.com/eliottcassidy2000/each-problem/commit/230c82253d5583ad8fb41cbe1fb41fd188a971a5).
