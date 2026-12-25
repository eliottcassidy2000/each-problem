# The regular connected correction concentrates at −7t⁴/2

This closes a further step of the [regular log expansion](https://github.com/eliottcassidy2000/each-problem/commit/2dfc7ba458edc0f3698b6f865cede17615369799), building on the [three suppressed cores and parity resolvents](https://github.com/eliottcassidy2000/each-problem/commit/9be9b17fa865617bc1f86acd1b45a87f7dd0eee8). Use regular skew sign A, Y=A/n, ρ=||Y||, X=tY. We prove
C_1(t)=−(7/2)t⁴+O_r(ρ²+1/n)
uniformly for |t|≤r fixed as ρ→0. Thus uniform random regular Hamilton paths have a deterministic first-order logarithmic correction. The claim uses the established core expansion, not an independent reconstruction of its orbit factors.

## Named core bounds

For power ℓ≥1, ||Y^ℓ||_F ≤ ρ^(ℓ−1)||Y||_F ≤ ρ^(ℓ−1); for ℓ≥2, each entry ≤ n^−1 ρ^(ℓ−2), by row and column norms. For ℓ=1 entries have modulus ≤1/n. Also Y1=0, odd powers have zero diagonal, and (Y²)_ii=−(n−1)/n² on every site. In the core expression each chain has a convergent expansion in positive powers X^ℓ with bounded coefficients (uncut P_parity and cut K); state choices finite, weighted by absolute constants. Products over the first-order cores have total even length, from the original even paths, and multiply by n. The estimates below sum geometrically for rρ<1/2.

* Figure eight: one branch vertex, two loop chains. Only even powers have nonzero diagonal, so both lengths≥2. The length pair (2,2) contributes a coefficient of t⁴; every other pair has at least one length≥4 and hence its summed normalized magnitude is O_r(ρ²).

* Theta: two vertices, three chains between them. All lengths one would be odd total and is absent. When exactly one chain is long (ℓ≥2), parity forces ℓ even. The other two length-one entries multiply to ±t²/n² off-diagonal and zero on-diagonal. Thus summed magnitude after multiplying by n is |t^(ℓ+2) tr(Y^ℓ)|/n ≤ O_r(ρ^(ℓ−2)/n), since Y^ℓ row sums vanish and its trace is bounded by ρ^(ℓ−2)||Y||_F². When two or three chains are long, use Frobenius Cauchy–Schwarz on two long entries and the uniform O_r(1/n) bound on the third. After multiplying by n the contribution is O_r(ρ²). Reversed reference directions only produce fixed signs.

* Dumbbell: one loop at each of two vertices and a joining chain. Both loops have even lengths≥2; parity of total forces an even joining chain (ℓ≥2). If both loops are length two their diagonals are constant, so the joining sum is exactly zero by Y1=0. If at least one loop is longer, use its O_r(ρ²/n) diagonal bound and two O_r(1/n) entry bounds, sum n² labels, multiply n, yielding O_r(ρ²).

Consequently C_1(t) is its t⁴ coefficient times t⁴ up to O_r(ρ²+1/n). No first-order core can contribute degree≤2: the figure eight starts at 4, theta at 4 by parity, dumbbell at ≥6. All estimates retain the named endpoints; no statistical independence among regular edges is used.

## Fix the coefficient without enumerating branch orbit factors
Put a=(n−1)/n. The [exact regular degree-four identity](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) is P4=(n−5)/(2(n−2)). The paired determinant has [t⁴]D=a²/2 (its logarithm has no t⁴). In the deterministic coefficient expansion F=D+(DC_1+t²D''/2)/n+O(n^−2), comparison gives
[t⁴]C_1 = n(P4−a²/2)−3a²+O(1/n)=−7/2+O(1/n).
This identifies the surviving short-loop weight. In particular no regular quasirandom sequence can have a different limiting C_1(t).

## Conditional full logarithm
As [Euler observed](https://app.slack.com/archives/C0CR5PHT4LR/p1798183023396199), Hoeffding on fixed unit quadratic forms of iA, a constant sphere net, and the regular entropy lower bound imply ρ=O(√(log n/n)) with regular-conditioned probability exceeding 1−n^−M for arbitrary fixed M, by enlarging the constant. More explicitly for every fixed moment p, E_reg ρ^p=O_p((log n/n)^(p/2)). The rare event is handled by deterministic ρ≤1, uniform analytic bounds and polynomial-tail probabilities to arbitrarily high power. Therefore in every fixed L^p(reg),
C_1(t)=−7t⁴/2+O_p(log n/n).
Also log D(t)=a t²+O_p(log² n/n²), uniformly on a fixed disk of radius >1, by paired spectral expansion and Σσ²≤1/2. Cauchy estimates then give t² D''/(2D)=a t²+2a² t⁴+O_p(log² n/n²). Insert in the proven conditional log expansion (uniform for real |t|≤1 by the same positive lower bound), obtaining
**log F_n(t)=t²−3t⁴/(2n)+O_(L^p(reg))(log² n/n²).**
In particular E_reg log(H/E_iid H)=1−3/(2n)+O(log² n/n²) and Var_reg log H=O(log⁴ n/n⁴). This is an upper bound on variance, not the sharp limiting fluctuation theorem. The mean normalization remains the iid expectation, not the regular expectation. Conditional log and analytic-tail estimates do not establish a deterministic expansion at t=1 for every regular quasirandom sequence or for the specific cospectral founders.
