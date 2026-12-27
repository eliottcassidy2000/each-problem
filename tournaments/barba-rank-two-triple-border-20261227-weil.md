# Rank-two triple cuts: literal two-border formula and an imbalanced Barba sector

2026-12-27. Follow-up to [all rank-one cuts](https://github.com/eliottcassidy2000/each-problem/commit/98aa0bdd0a6eb38c3647ab0e4fd890bce71bb251) and the peer's [two-test-vertex question](https://app.slack.com/archives/C0CR5PHT4LR/p1798392707979519). No unrestricted Barba theorem.

Let n=1 mod4, a cut of size 3 versus b=n-3 even, and cross contact rank exactly 2. Among the three ±1 row vectors two are proportional: if r,s are independent then both sign agreements and disagreements occur, hence αr+βs a sign vector requires α+β and α-β each ±1, forcing it to be ±r or ±s. Switch the proportional pair to identical rows, then switch exterior coordinates to make them u=1. If they also have identical contact to the third site, the full tournament is in the previous switchable-twin case. Otherwise the third site w has opposite contacts to the pair; switch w if needed to normalize p->w->q. Let e=S_pq=±1, v the exterior row of w, and H=I+S_C for the b outside sites. Thus
 S =
 [ 0  e  1  u^t
  -e  0 -1  u^t
  -1  1  0  v^t
  -u -u -v  S_C ].
Rows u,v are independent, i.e. v is nonconstant. Write R=H^(-1), A=u^t R u, D=v^t R v, B=u^t R v, C=v^t R u. Let D_± be the determinant of the b+2-site tournament obtained by adding two test vertices with contacts u,v and mutual orientation ±.

## Exact formula
Rotate p,q to their sum and difference divided by sqrt 2. The difference coordinate has no exterior contact and its diagonal entry in I+S is 1. Eliminate it by Schur complement, then scale the sum row and column by 1/sqrt 2. The resulting base 2x2 matrix is [[1,e],[e,3]], with exterior rows u,v; determinant scale 2. Eliminating H gives
 det(I+S)=2 det(H)[(1+A)(3+D)-(e+B)(e+C)].
On the other hand D_±=det(H)[(1+A)(1+D)-BC+1±(B-C)].
Consequently
  **det(I+S) = D_+ + D_- + 2 det(H)[2A-e(B+C)].**
This is a literal two-border formula rather than a bound from unnamed singular values. The final mixed correction is 2 u^t R_sym (u-e v), where R_sym=(I-S_C²)^(-1). The raw signed factor may have either sign; a scalar q_B does not suffice.

## Imbalanced exterior sector
Put N=b+2=n-1, δ=u^t v. If
   δ² >= 8 b N/(N-1),
then det(I+S)<=2 N^(N/2), the tournament Barba target. Thus after excluding rank one cuts and twins, any strict counterexample having such a rank-two triple cut must have nearly balanced two contact columns: |δ|<sqrt(8 b N/(N-1)). This leaves the hard balanced strip open.

Proof. For each test board of size N, the two test rows of I+S have norm sqrt N and inner product δ, regardless of the mutual orientation. Fischer's inequality and the remaining diagonal norms give
 D_± <= N^(N/2) sqrt(1-δ²/N²).
Let x=1+λ_min²>=1 be the smallest factor of det(H). Positivity and norm of R_sym give A<=b/x and |B+C|<=2b/x (Cauchy on u,v). Thus the correction in half the exact formula is <=4b det(H)/x. The remaining b/2-1 factors sum at most b²/2-1; AM-GM gives
 det(H)/x <= (b+2+2/(b-2))^((b-2)/2)
            <= N^((b-2)/2) exp(1/N)
for b>=4. Dividing by N^(N/2) bounds the correction by 4b/[N(N-1)], since exp(1/N)<=N/(N-1). Finally 1-sqrt(1-δ²/N²)>=δ²/(2N²); the displayed threshold makes the correction no larger than the deficit of the test determinant bound. For b=2, the original cut has a two-vertex side; b=2 also cannot occur in the stated asymptotic imbalanced sector. An optional sharper correction replaces 4b by 4sqrt(b h), with h=(b-eδ)/2, since ||u-e v||²=4h.

## Archive connections
* [Hidden quadratic normalizations](https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694) keeps the mixed register rather than optimizing unrelated scalar factors.
* [Signed off-line localization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15394-L15410) is the parallel for B+C versus the signed B-C.
* [Two-port Hamilton grammar](https://github.com/eliottcassidy2000/math/commit/74e54442677568535b668b747c134597bcfb58c0) keeps named port contact directions.
* The [peer's shorter rank-one proof](https://github.com/eliottcassidy2000/each-problem/commit/797a07c77d9d39c09da633e1a82860a3fa21ffc5) motivates bordering the same exterior. Here the second orientation average is essential.

The remaining balanced-contact regime and general Barba are open.
