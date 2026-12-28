# Transfer 386 — opus:2026-03-06:S23

Source [S23 receipt](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82): the ordinary scalar cofactor/adjugate approach fails, and the walk generating function did not retain vertex names. The previous transfer supplied a componentwise coefficient proof of even-r parity. Here an exact enlarged-ring determinant formula answers the pointed walk-resolvent question without conflating ordinary walks and Hamilton paths.

## Work in a squarefree commutative ring

Let a,b be distinct named roots, U all other vertices, and S a skew matrix. Work in R=Z[s_ij,w_i,r][x_u:u∈U]/(x_u²:u∈U). Put X=diag(x_u), K=I−S_U X. This matrix is invertible as a finite geometric series, since positive-degree elements of the x-ideal are nilpotent. Use a rank-one symmetric part r w_i w_j on off-diagonal entries and the free-end weight on each of the two rooted paths, as in the [multiport component transfer](https://github.com/eliottcassidy2000/each-problem/commit/d7723206c83d817fbaa2085623b553fc00a721a7).

Define
```
F(X)   = w_U^T X K^(-1) w_U
E_a(X) = w_a + w_U^T X K^(-1) S_(U,a)
B_b(X) = w_b + S_(b,U) X K^(-1) w_U.
```
The finite matrix products enumerate literal skew paths with no repeated nonroot vertex: repetitions vanish because x_u²=0. F includes a free path of one vertex (weight w_u²); the other series allow singleton roots and mark the opposite endpoint. All coefficients therefore have direct named meanings.

**Theorem.** The signed rooted transfer with signs (−,+) has exact representation
```
M_ab(r) = [x_U] E_a(-X) B_b(X) / (1−r² F(X)²),
[r^(2q)] M_ab(r) = [x_U] E_a(-X) B_b(X) F(X)^(2q).
```
Here x_U denotes the product of ALL nonroot variables. Reversal of an oriented skew path on m vertices multiplies weight by (−1)^(m−1), and the two free-end weights commute, so every coefficient of F on even cardinality vanishes. Hence F(−X)=−F(X), integrally. Each r edge joins two consecutive free/anchored components, and its endpoint weights have already been supplied by the skew series. An arbitrary path ending at a is therefore E_a(X)/(1−rF(X)), while one beginning at b is B_b(X)/(1−rF(X)). Substitution −X in the first factor supplies the shoreline sign; extracting x_U supplies a disjoint split covering U. Combining denominators using F odd proves the identity. This proves all r-coefficients, not only the highest one or first telescoping layer, and explains how the squarefree pointed walk GF resolves the source's obstruction.

## Genuine determinant denominator

Let D(X)=det K, N(X)=w_U^T X adj(K) w_U; F=N/D. Because D has constant term 1 it is invertible in R. By the rank-one determinant lemma,
```
D(X) ± r N(X) = det(I − (S_U ∓ r w_U w_U^T)X).
```
Diagonal entries of the symmetric rank-one part do not cause any repeated-visit artifact: a diagonal self-loop term in the complete path geometric series would repeat its vertex variable and vanish; using the displayed rank-one matrices in the determinant lemma is an algebraic identity for the paired marked denominator, not a claim that diagonal entries alone count paths. Thus
```
1/(1−r²F²) = D² / ((D−rN)(D+rN)).
```
The two rank-one determinants encode the entire symmetric bridge contribution over the squarefree ring. They do not give an ordinary unmarked n×n cofactor for M_ab: extraction of the all-vertex monomial is essential.

## Multiport form

For p anchored ports with signs sigma_i and directions, use the appropriate anchored skew series C_i. The exact formula is [x_U] ∏ C_i(sigma_i X) · ∏(1−sigma_i rF)^(-1). At p/2 positive and p/2 negative signs the denominator becomes (1−r²F²)^(p/2), recovering the previous coefficient multiplicity. This shows the marked extension is genuinely one common rank-one channel, not a hidden independent scalar for each path. In particular the leading coefficient of the ordinary p=2 transfer is (n−2)! for even n and zero for odd n, and lower coefficients are squarefree products of explicitly known skew paths.

## Concrete audit

For n=3, U={u}, all weights 1: F=x_u, E_a=1+x_u s_ua, B_b=1+s_bu x_u. Then M_ab=s_bu−s_ua=s_bu+s_au independently of r. For n=4, U={u,v}, F=x_u+x_v (length-two skew paths cancel), so [r²]M=2. For n=5, U={u,v,w}, [r²]M=2∑(s_au+s_bu), as in S23. The expression is formally exact for every order.

Archive lenses: [S23 full archived audit](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). Peer [physical one-outsider cycle enumerator](https://app.slack.com/archives/C0CR5PHT4LR/p1798459752599969) is analogous to a product of local blocks, but ordinary multiplication there loses disjointness; the squarefree ring here supplies it literally. No claim of unrestricted Hamilton count coverage.
