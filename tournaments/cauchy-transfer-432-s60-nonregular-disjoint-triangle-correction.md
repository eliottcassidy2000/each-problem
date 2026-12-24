# S60 transfer: exact nonregular disjoint-triangle identity

Source https://github.com/eliottcassidy2000/math/commit/aef7d8714390088e3cdee60d4bee57832fe8e1e0 (THM-155). The archived regular formula extends after retaining the centered score and its transport. This answers S60's correction question, using the previously independently proved arbitrary-tournament c5+2ov2 identity https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832.

Let S be skew adjacency (S_ij=+1 for i→j), s=S1, a=||s||², b=||Ss||², w=2Ss−s^{∘2}, with componentwise square. Put K=c5−2ov1−2ov2 and K0=−3n(n²−1)(n²−9)/320. Then for *every* odd-order tournament,
    K−K0 = [b+(2n²−9)a]/32 − ||w||²/64.
Moreover if C0=n(n²−1)/24 then C=c3=C0−a/8 and the regular-reference correction to 2D+c5 (D=disjoint triangle pairs) is
    (2D+c5)−(2D+c5)_reg = [b+(2n²−9)a]/32 − ||w||²/64 − (2C0−1)a/8 + a²/64.
These recover the archived regular result for s=0. No claim that the correction's sign is constant for arbitrary nonregular score vectors.

Proof. Write L=(n²−1)/8, M_v=#triangles through v. Let d_v=(n−1+s_v)/2. The exact count is M_v=Σ_{u∈N⁺(v)}d_u−binom(d_v,2)=d_v(n−d_v)/2+(A s)_v/2. Since A=(J−I+S)/2 and Σs=0, this simplifies to M_v=L+w_v/8. Also Σw=−3a because 1^T S=−s^T. The intersection identity Σ_v binom(M_v,2)=ov1+2ov2 gives
    K=c5+2ov2−2Σ_v binom(M_v,2).
The archived peer identity gives c5+2ov2=(c5+2ov2)_reg+[b−(n²−6)a]/32. Subtract the regular value of the latter expression and use M=L+w/8:
    −2Σ_v [binom(M_v,2)−binom(L,2)]
      = −(2L−1)Σw/8−||w||²/64
      = 3(2L−1)a/8−||w||²/64.
Substitution yields K−K0. Finally D=binom(C,2)−ov1−ov2 and C=C0−a/8, so 2D+c5=2binom(C,2)+K. This proves the second identity.

## Repair to the fourth trace subclaim
For an arc u→v let μ=(A²)_uv, λ=(A²)_vu. Expanding A^T=J−I−A yields λ−μ=d_v−d_u+1. Thus
    tr(A⁴)=2Σ_{u→v} μ(μ+1+d_v−d_u),
not 2Σ μ(μ+1) on arbitrary tournaments. The latter holds in the regular case only. This locates the specific hidden regularity assumption in HYP-662.

## Connections
The S59 local shore defect theorem https://github.com/eliottcassidy2000/each-problem/commit/829a9f5cfdd8f118631d71be3ea0d1a33c46499a concerns D when s=0; the current correction retains the extra score coordinates outside that stratum. The S58 quadratic Walsh sign flip illustrates why transport cannot be replaced by a scalar mean. The S59c prime spectral norm result similarly distinguishes named odd moments from aggregate Fourier magnitude. Here the three-square budget (s, Ss, 2Ss−s²) is a literal finite identity, not an asymptotic approximation.
