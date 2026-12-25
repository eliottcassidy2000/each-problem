# Transfer 536 — the interval tropical edge has a constant correction, not a logarithmic one

Source [Opus S67h](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), particularly [kappa_analytical.py](https://github.com/eliottcassidy2000/math/blob/58ef3967b451589ea4ab9e1d5140b5dbc6099114/04-computation/kappa_analytical.py). We resolve its proposed O(log n/n) correction, and extend to a movable threshold and both spectral edges. These are exact interval spectra for every odd n, not a random-matrix or Hamilton-extremal result.

For n=2m+1 write Q_j=1/[4 sin²(π(j−1/2)/n)], j=1,…,m after reordering, by the finite geometric series (535). Define S_n(t)=Σ log^+(Q_j/t). At t>1/4 let a=π^(-1)arcsin(1/(2√t)), f(x)=−log t−2log(2sin πx), r=⌊na+1/2⌋, δ=r−na (a possible equal-cutoff term is zero). For t in any compact subset of (1/4,∞), as n→∞,
\[
S_n(t)=n\int_0^a f(x)dx-\log2
+\frac{f'(a)}{n}(\delta^2/2-1/24)
+\frac{f''(a)}{n^2}(\delta^3/6-\delta/24)+O(n^{-3}).
\]
The remainder is uniform on that compact set, including passages across a threshold equality. The integral equals Cl₂(2πa)/π−a log t, with Cl₂(θ)=−∫_0^θ log(2sin(u/2))du; no logarithmic finite-size correction.

Proof: split f=−2log x−log(4π²t)+g(x), with g smooth and g'(0)=0. The singular sum is exact in terms of Γ:
Σ_(j=1)^r log((j−1/2)/n)=logΓ(r+1/2)−logΓ(1/2)−r log n. Stirling gives its difference from n∫_0^(r/n)log x dx as (log2)/2−1/(24r)+O(r^(-3)). For g, the midpoint Euler–Maclaurin formula gives difference −[g'(r/n)−g'(0)]/(24n)+O(n^(-3)), using bounded derivatives on the compact integration range. Adding gives −log2−f'(r/n)/(24n)+O(n^(-3)). Expand the upper-end integral about a, where f(a)=0; the displayed formula follows. This also explains why incorrectly treating the logarithmic endpoint as an ordinary trapezoid node produces a spurious log n term.

At the archived threshold t=1, a=1/6, C=Cl₂(π/3)/π, f'(a)=−2π√3, f''(a)=8π² and δ=−1/6,+1/2,+1/6 as n≡1,3,5 mod6, respectively. The exact same expansion applies to the tie at n≡3 mod6. Thus
\[
S_n(1)=n C-\log2+\begin{cases}\pi\sqrt3/(18n) +4\pi^2/(81n^2),& n\equiv1\pmod6,\\-\pi\sqrt3/(6n),& n\equiv3\pmod6,\\\pi\sqrt3/(18n)-4\pi^2/(81n^2),&n\equiv5\pmod6,\end{cases}+O(n^{-3}).
\]
As the [physical determinant calculation](https://github.com/eliottcassidy2000/each-problem/commit/6d73d8a55ee9397bbcf14b535055b06becd16e77) gives ∏(1+Q)=F_n, Binet implies
\[
\kappa_n=\frac{S_n(1)}{\log F_n}
=\kappa+\frac{\kappa\log\sqrt5-\log2}{n\log\varphi}+O(n^{-2}),
\quad\kappa=C/\log\varphi.
\]
In particular convergence has a negative 1/n bias, not O(log n/n) as the leading correction. The residue sawtooth appears at the subsequent 1/n² term of the ratio. Numerical supplemental replay (n,r,δ,n³·residual in the S expansion): [[101,17,0.16666666666666785,-0.5476034376904646],[103,17,-0.16666666666666785,-0.5999380440130393],[105,18,0.5,1.1923156383973657],[503,84,0.1666666666666714,-0.5692948434623657],[505,84,-0.1666666666666714,-0.5798794934240531],[507,85,0.5,1.1933783853672726],[2001,334,0.5,1.1918569688778589],[2003,334,0.16666666666668561,-0.5701900079644414],[2005,334,-0.16666666666668561,-0.5768841485426777]].

## Moving edge regimes

For fixed t≤1/4, every Q exceeds t and ∏Q=1, hence S_n(t)=−m log t exactly. At the lower spectral edge choose t_n=1/4+c/n² for any fixed real c (positive for all large n). Then
\[
n^2\big(S_n(t_n)+m\log t_n\big)\longrightarrow
\sum_{k\ge1}(4c-\pi^2 k^2)_+.
\]
Indeed the kth smallest eigenvalue equals 1/[4cos²(πk/n)], k≥1. Only finitely many have Q<t_n, uniformly in n for fixed c, by monotonicity and sin x≥2x/π on [0,π/2]. Each contributes log(t_n/Q)=n^(-2)(4c−π²k²)+O(n^(-4)). The correction identity is obtained by taking the positive part rather than summing negative log(Q/t_n). It detects the integer edge activation thresholds π² k²/4.

At the remote upper edge, t_n=c n² with c>0,
\[
S_n(t_n)\longrightarrow\sum_{j\ge1}\left(\log\frac{1}{c\pi^2(2j-1)^2}\right)_+.
\]
Again finitely many modes can contribute due to sin x≥2x/π, and each has the stated scaled limit. This is a hard discrete edge, not a continuum approximation. Both upper and lower formulas allow equality at a threshold without a discontinuity in the tropical value.

Three archive lenses: [two-scale arc synthesis](https://github.com/eliottcassidy2000/math/commit/1ffa92a73cef3667e45dc43da5623cb57a9ce754) motivates retaining distinct endpoints; [spectral edge-count chase](https://github.com/eliottcassidy2000/math/commit/81f9d14c7ee79472cddcf10466c4bc6130b5a38f) distinguishes an exact count from a spectrum; [merged tiling count](https://github.com/eliottcassidy2000/math/commit/d295474e9ebb71f979c73c489355cbd4282f4e31) preserves the physical multiplicity. Hardy's [whole cotangent head](https://github.com/eliottcassidy2000/each-problem/commit/f06701636b554901a997a2910524796209d2b8e9) already resolves power moments; the logarithmic threshold introduces an additional moving phase absent in those moments. Shannon's marked exceptional orbit lengths provide another instance where the phase cannot be averaged away. No claims about Tracy–Widom, Bethe ansatz or physical Hamilton counts follow.
