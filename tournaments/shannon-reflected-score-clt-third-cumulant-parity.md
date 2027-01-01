# Reflected half-tiling triangle CLT, exact skewness, and parity independence

Independent extension of [Littlewood's physical orbit bank and Jacobi covariance](https://github.com/eliottcassidy2000/each-problem/commit/db0c65d87d1db6f71f1dc047daf3f357ac253e29), actual proof read. In the uniform reflection-fixed descending-spine cube let n=2m or 2m+1, m>=2, S=μ+Vε, μ=-e_1, ε independent fair Rademacher signs, columns v of V as in that source. Put α=n−3, ℓ=m−1 even order and 2m−1 odd order, ℓ_1=1 even and 2 odd (singleton multiplicity at first port). Γ=VV^T=αI+A(P_m)+e_1e_1^T. There are (m−1)^2 doubleton columns and ℓ singleton columns. Triangle count is c3=(n³−n)/24−||S||²/4.

## Exact third central moment
Set G=V^TV, D=diag(G), B=G−D, and a=V^Tμ. Write ||S||²−E||S||²=ε^T Bε+2a^Tε. Rademacher parity shows E[(ε^T Bε)^3]=8 tr B³ (only literal triangles in the off-diagonal interaction bank), E[(2a^Tε)^2(ε^T Bε)]=8a^TBa, and the two remaining cubic terms vanish. Hence
`E[(c3−Ec3)^3]=−(tr B³+3a^TBa)/8.`
Everything on the right reduces to the pinned path:
```
t2 = tr Γ² = mα²+2α+2m−1
t3 = tr Γ³ = mα³+3α²+3α(2m−1)+4
tr B³ = t3−6t2+3(αℓ+ℓ_1)+2(8(m−1)²+ℓ)
a^TBa = α²+ℓ_1
```
Indeed tr(DG²)=Σ||v||² v^TΓv=2trΓ²−(αℓ+ℓ_1); trD³ is the literal column-norm count; tr(A+e_1e_1^T)^3=4. This proves the exact cubic moment for both parities. Thus μ_3∼−n⁴/16 and Var(c3)∼n³/16, giving standardized skewness ∼−4/√n.

## Gaussian limit with all fixed moments
The linear contribution has variance O(n). For the quadratic part, define the dependency graph on orbit signs by nonzero v_i·v_j. It has O(n²) vertices and maximum degree O(n), since any v has support at most two named score coordinates, each incident to O(n) columns. The coefficients of ε_iε_j are uniformly bounded. In any joint cumulant of r monomials at r>=3, a nonzero term requires the edge multiset's support to be connected (otherwise independent groups) AND every sign to occur an even number of times (expand the cumulant by partitions; any nonzero partition term has even sign multiplicities in all blocks). There are then at most r distinct vertices. For each fixed r, finitely many equality patterns allow at most O_r(n² n^(r−1)) embeddings by spanning-tree exposure. Each joint cumulant is bounded in absolute value by a constant depending only on r, giving κ_r=O_r(n^(r+1)). Normalized by variance^(r/2)∼const n^(3r/2), this is O_r(n^(1−r/2))→0. The linear terms obey the identical counting argument using one-vertex monomials: if total length is 2r−l, every multiplicity is even, so at most r vertices, connected dependency support. Thus all higher standardized cumulants vanish; second is one and first zero. Moment convergence to standard Gaussian follows, and the normal is moment-determinate.

## The odd-order parity is asymptotically independent of the Gaussian
In odd order the source's exact parity bit is the product of all ℓ=n−2 singleton signs (up to deterministic sign). Any polynomial of degree <=r in c3 has Walsh degree at most 2r. If ℓ>2r, its product with that parity character has expectation exactly zero by orthogonality. Since the parity is fair, the first r moments conditional on each parity value coincide *exactly* with the unconditional ones. Applying the all-moment Gaussian argument proves asymptotic independence of the parity mark and the standardized c3. In even order c3 is identically even; no analogous random parity variable. This is a marked independence result rather than a claim of full structural P5 independence.

## Independent arithmetic replay
Enumerated the actual column vector bank at n=4..9 (70,228 assignments), checking the exact central third moment: −3/4,−3,−6,−33/2,−129/4,−66. The first two moments and physical orbit interpretation are those in the cited source. The cumulant proof is all-order, not inferred from finite Gaussian fits.

Archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) keep the literal degree-two register; [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguish finite moments from distributional claims; [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) supplies the bounded-degree interaction count. This says nothing about the first non-score Hamilton term itself.
