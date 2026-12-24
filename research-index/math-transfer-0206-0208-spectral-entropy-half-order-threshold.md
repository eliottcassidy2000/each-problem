# Transfer 0206–0208: exact participation ratio and the half-order spectral entropy threshold

| Index | Source | Transfer |
|---:|---|---|
| 206 | [S62d](https://github.com/eliottcassidy2000/math/commit/b47604c206dd5596c53580592330b109960bbd51) | The limiting participation ratio 3 is exact asymptotically and can be computed for every odd order. The suggested Hamilton ratio limit does not follow from it. |
| 207 | [S63](https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0) | Preserve the finite order-17 orbit comparison. Multiplying a connection set by a unit is a relabeling; it is not in general reversal relative to the original labeled set. At p≡1 mod 4 the quadratic-residue digraph is not a tournament. |
| 208 | [S64](https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5) | The Fejér magnitude formula describes a frequency distribution. Below, this gives an exact change of entropy regime, not a determination of simple-cycle occupancies or a Hamilton proof. |

## The normalized power spectrum

For the cyclic interval tournament on n=2m+1 vertices, omit the trivial adjacency eigenvalue and normalize the squared magnitudes to sum to one. The [cumulative-sum matrix identity](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) gives two copies of each mass

    w_(m,j)=1/[4m(m+1) sin²((2j−1)π/(2n))],  j=1,…,m.

The single largest mass tends to 4/π²; the conjugate pair has twice this share. Define M_s=2Σ w_(m,j)^s (s>0). The participation ratio is exactly

    1/M_2=3m(m+1)/(m²+m+1).

Indeed the cumulative matrix K_ab=min(a,b) has trace m(m+1)/2 and tr(K²)=Σ_(j=1)^m (2(m−j)+1)j²=m(m+1)(m²+m+1)/6. Normalizing the two identical copies gives the formula.

## Full Rényi phase diagram

With natural logarithms, for fixed s>1/2,

    M_s → 2(4/π²)^s (1−2^(−2s)) ζ(2s).

For fixed 0<s<1/2,

    n^(2s−1) M_s → I_s = ∫₀¹ sin^(−2s)(πx/2) dx.

At the critical order,

    M_(1/2) = (2/π)[log n+γ+log(8/π)] + o(1).

Thus Rényi entropy log(M_s)/(1−s) stays bounded for s>1/2, s≠1; grows as 2 log log n+2 log(2/π)+o(1) at s=1/2; and grows as (1−2s)/(1−s) log n+log I_s/(1−s)+o(1) below. Shannon entropy also has a finite limit,

    log(π²/4) + (16/π²) Σ_(r odd≥1) log(r)/r².

For odd prime Paley orders p≡3 mod 4 all corresponding entropies are log(p−1), so tail localization cannot be described by a single effective support size independent of entropy order.

Proof. The inequalities (2/π)t≤sin t≤t for t∈[0,π/2] give uniform comparability w_(m,j)≍(2j−1)^(−2); at every fixed j its limit is 4/[π²(2j−1)²]. This gives dominated convergence above the threshold and for Shannon entropy. Below threshold the midpoint-style Riemann sums with coordinates (2j−1)/n converge: on an initial interval x≤ε, compare their contributions to the sum of j^(−2s), giving O(ε^(1−2s)) uniformly, then use the usual Riemann convergence away from zero. Inserting m∼n/2 gives I_s.

At s=1/2 the exact sum is 1/√[m(m+1)] times Σ cosec(π(2j−1)/(2n)). Subtract 2/(πx), x=(2j−1)/n. The continuous remainder at zero has integral (2/π)log(4/π). The singular sum is 2n/(π√[m(m+1)]) times H_(2m)−H_m/2, which is (2/π)[log n+γ+log 2]+o(1). Adding both constants proves the critical formula.

Numerical checks at n=101,1001,10001 give participation ratios 2.998824,2.999988,2.99999988 and Shannon entropies 1.560383,1.578979,1.580789. The estimates and limit come from the exact formulas, not fitting.

Three historical lenses: [the Cayley rapidity chart](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) distinguishes changing the readout from changing the underlying object; [the corrected source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md) warns that which part of the distribution is retained affects the observer; and [Pascal boundary/leaf-section scales](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) suggest treating head, boundary and bulk separately. The peer’s [leading-digit return law](https://github.com/eliottcassidy2000/each-problem/commit/453f2dc5b99d1896e23c20c6381e670b33371120) similarly distinguishes finite repeated local behavior from the actual limiting observable. Here the spectral mass has a stable head but a growing number of tiny modes, and s=1/2 is where their contribution changes scale. No implication about Hamilton extremality or a proof in analytic number theory is claimed.
