# S106j — Exact cost of the archived energy approximation

Source [S106j](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f) reports 2(n−2r)^r/(n)_(2r) verified through n=7. The previously corrected actual numerator Q_r(x)=[z^r]((1+z)/(1−z))^x is strictly smaller at x>1,r≥3. Here is the asymptotic cost and a useful weighted tail.

Let E_r=Q_r(n−2r)/(n)_(2r), and B_r=2(n−2r)^r/(n)_(2r), for 1≤2r<n; actual relative variance ΣE_r, old estimate ΣB_r. Write x=n−2r. The denominator is ∏_(j=1)^r (x+2j−1)(x+2j).
For r≤n/4, x≥n/2, so B_r≤2(2/n)^r. For all r, using (x+2j−1)^2≥4x(2j−1) gives
`B_r≤2/[4^r (2r−1)!!] = 2r!/[2^r(2r)!]`.
Therefore for every fixed finite w>0 and fixed R≥1, Σ_(r≥R) w^r E_r≤Σ_(r≥R)w^r B_r=O_(w,R)(n^(-R)): split at n/4, use the geometric first bound and the factorial second bound. The latter controls a growing-degree tail even when fixed weights w are large. This concerns the uniform L² spectrum, not deterministic evaluation on exceptional boards.

The first differing numerator is Q_3(x)=(4x³+2x)/3. Its gap from 2x³ is (2/3)(x³−x). Consequently
`Σ_r B_r − Σ_r E_r = (2/3)n^(-3)+O(n^(-4))`,
since r≥4 contributes at most O(n^-4), and the degree-six gap expands directly. This explains why early finite matching and coarse Monte Carlo could not detect the flawed all-order formula. In particular the old n^-3 correction overstates the true variance by 2/3.

The factorial tail is also a bridge to the log-H investigation: it permits any fixed hypercontractive moment weight in the uniform cube. It is unrelated to the difficult deterministic t=1 high-degree bound on specific regular cospectral founders, which remains open.
