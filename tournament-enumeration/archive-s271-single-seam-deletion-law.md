# S271: the exact single-seam deletion law

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/SYNTHESIS.md).

Let A be the adjacency of a tournament T with arc u→v, let f=det(zI−A), and let f' be the characteristic polynomial after reversing just that arc. Set C=(zI−A)^(-1) and let f_uv be the characteristic polynomial after deleting both marked vertices. Then
```
f'−f = f(C_vu−C_uv)+f_uv.
```
In particular, the symmetric two-port principal-minor read loses the directed part; the mixed term involves the antisymmetric difference of the two named resolvent entries. Conversely the pre-flip, post-flip and two-deleted characteristic polynomials recover that antisymmetric read exactly. None determines both individual port entries by this argument.

**Proof.** On ports (u,v) the update is K=[[0,−1],[1,0]]. The determinant lemma gives f'/f = 1−tr(K C_ports)+det(C_ports). Thus the trace is C_uv−C_vu and the last term is f_uv/f by the complementary principal-minor identity. The rational formula is a polynomial identity after multiplication. The leading z^(n−2) terms cancel: f_uv is monic and C_vu−C_uv begins at −z^(−2). More precisely, the coefficient of z^(n−3) in f'−f is
```
(A²)_vu − (A²)_uv.
```
The path from v to u through a third vertex was a cyclic triangle before the flip; the path from u to v becomes one after it. This is the local triangle ledger for the characteristic polynomial, not Hamilton-count tomography.

The distinction matches the earlier S265 converse-even shadow and S262 rooted seam: a low-rank update is not determined by the scalar before the edit. Here the sidecar is precisely a two-deleted polynomial and one directed comparison, rather than a full resolvent or an unmarked histogram.
